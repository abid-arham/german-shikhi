// Takes payments through bKash and bdapps and signs tickets. No packages: Node 24 or later. Setup is in server/README.md.
//   node --env-file=pay.env server/pay.js            runs the server
//   node server/pay.js keys                          makes a signing key (once)
//   node --env-file=pay.env server/pay.js gift 30    prints a link that opens the course for 30 days
import { createServer } from 'node:http';
import { DatabaseSync } from 'node:sqlite';
import { randomUUID } from 'node:crypto';
import { ALG, DAY, DAYS, PAY, PRICE, from64, readTicket, to64 } from '../pay.js';

const HOUR = 3600000;
const SUB_DAYS = 7; // a bdapps ticket lasts this long without internet, then the app must ask again
const PHONES = 5; // how many times one payment's ticket can be handed out

/** A refusal the app can explain to the learner. */
class Refusal extends Error {
  constructor(code, status = 400) { super(code); this.status = status; }
}

export async function openKey(secret) {
  const key = await crypto.subtle.importKey('pkcs8', from64(secret), ALG, true, ['sign']);
  const { x, y } = await crypto.subtle.exportKey('jwk', key);
  return { key, public: to64([4, ...from64(x), ...from64(y)]) };
}
export async function makeTicket(details, key) {
  const body = to64(new TextEncoder().encode(JSON.stringify(details)));
  return `${body}.${to64(await crypto.subtle.sign(ALG, key, new TextEncoder().encode(body)))}`;
}

export async function payServer(env, now = Date.now) {
  const site = env.SITE;
  const signing = await openKey(env.PAY_KEY);
  const sign = (details) => makeTicket(details, signing.key);
  const db = new DatabaseSync(env.DB || 'pay.db');
  db.exec(`
    CREATE TABLE IF NOT EXISTS payments (id TEXT PRIMARY KEY, made INTEGER NOT NULL, after INTEGER NOT NULL, tried INTEGER NOT NULL DEFAULT 0,
      trx TEXT UNIQUE, wallet TEXT, until INTEGER, given INTEGER NOT NULL DEFAULT 0) STRICT;
    CREATE TABLE IF NOT EXISTS subscribers (id TEXT PRIMARY KEY, address TEXT NOT NULL UNIQUE) STRICT;
    CREATE TABLE IF NOT EXISTS kept (name TEXT PRIMARY KEY, value TEXT NOT NULL, until INTEGER NOT NULL) STRICT;`);
  const one = (sql, ...values) => db.prepare(sql).get(...values);
  const run = (sql, ...values) => db.prepare(sql).run(...values);
  const keep = (name, value, until) => run('INSERT OR REPLACE INTO kept VALUES (?, ?, ?)', name, value, until);
  const kept = (name) => one('SELECT value FROM kept WHERE name = ? AND until > ?', name, now())?.value;

  // ponytail: counts live in memory, so a restart clears them. Move them to the database if there's ever more than one server.
  const counts = new Map();
  function limit(name, most) {
    for (const [k, c] of counts) if (c.until <= now()) counts.delete(k);
    const count = counts.get(name) ?? { n: 0, until: now() + HOUR };
    count.n += 1;
    counts.set(name, count);
    if (count.n > most) throw new Refusal('slow-down', 429);
  }

  async function post(url, headers, body) {
    const response = await fetch(url, { method: 'POST', redirect: 'error', signal: AbortSignal.timeout(30000),
      headers: { 'Content-Type': 'application/json', Accept: 'application/json', ...headers }, body: JSON.stringify(body) });
    return response.json();
  }

  // ---------- bKash: ৳150 once, for 30 days ----------

  let signingIn = null;
  /** bKash blocks an app for an hour after more than two sign-ins an hour, so the sign-in is kept, also over a restart. */
  async function bkashToken() {
    const token = kept('bkash-token');
    if (token) return token;
    return signingIn ??= (async () => {
      if (kept('bkash-wait')) throw new Refusal('busy', 503);
      keep('bkash-wait', '1', now() + HOUR / 2);
      const answer = await post(`${env.BKASH_URL}/auth/grant-token`, { username: env.BKASH_USERNAME, password: env.BKASH_PASSWORD },
        { app_key: env.BKASH_APP_KEY, app_secret: env.BKASH_APP_SECRET });
      if (!answer.id_token) throw new Error(`bKash sign-in refused: ${answer.statusCode} ${answer.statusMessage}. Trying again in 30 minutes at the earliest.`);
      keep('bkash-token', answer.id_token, now() + ((Number(answer.expires_in) || 3600) - 300) * 1000);
      return answer.id_token;
    })().finally(() => { signingIn = null; });
  }
  // bKash's samples send the token as it is, its tables say "Bearer token". If the sandbox refuses it, add 'Bearer ' here.
  const bkash = async (path, body) => post(`${env.BKASH_URL}/${path}`, { Authorization: await bkashToken(), 'X-App-Key': env.BKASH_APP_KEY }, body);

  const settling = new Map();
  /** Takes the money for a payment the customer approved, once, and gives its row. Null means it wasn't paid; an error means we don't know yet. */
  function settle(id) {
    if (!settling.has(id)) settling.set(id, collect(id).finally(() => settling.delete(id)));
    return settling.get(id);
  }
  async function collect(id) {
    const row = one('SELECT * FROM payments WHERE id = ?', id);
    if (!row || row.until) return row ?? null;
    await bkashToken();
    let answer;
    if (!row.tried) { // never a second time: a late retry could charge someone who was told it failed
      run('UPDATE payments SET tried = 1 WHERE id = ?', id);
      try { answer = await bkash('payment/execute', { paymentId: id }); } catch (e) { console.error('bKash execute', id, e.message); }
    }
    if (answer?.transactionStatus !== 'Completed') answer = await bkash('query/payment', { paymentId: id });
    if (answer.transactionStatus === undefined) throw new Error(`bKash gave no status for ${id}: ${answer.externalCode} ${answer.errorMessageEn}`);
    if (answer.transactionStatus !== 'Completed') return null;
    if (Number(answer.amount) !== PRICE || answer.currency !== 'BDT' || !answer.trxId) throw new Error(`Payment ${id} doesn't match the price: ${answer.amount} ${answer.currency}`);
    run('UPDATE payments SET trx = ?, wallet = ?, until = ? WHERE id = ?', answer.trxId, String(answer.payerAccount ?? '').slice(-4), Math.max(now(), row.after) + DAYS * DAY, id);
    return one('SELECT * FROM payments WHERE id = ?', id);
  }
  /** Looks again at payments whose answer never came. */
  async function sweep() {
    for (const { id } of db.prepare('SELECT id FROM payments WHERE tried = 1 AND until IS NULL AND made > ?').all(now() - 3 * HOUR)) {
      try { await settle(id); } catch (e) { console.error('Still unknown', id, e.message); }
    }
  }
  function hand(row) {
    if (row.until <= now()) throw new Refusal('ended');
    if (row.given >= PHONES) throw new Refusal('phones');
    run('UPDATE payments SET given = given + 1 WHERE id = ?', row.id);
    return sign({ until: row.until, trx: row.trx });
  }
  async function back(query) {
    const id = query.get('paymentID') ?? '';
    if (query.get('status') !== 'success') return query.get('status') === 'cancel' ? '#pay-cancel' : '#pay-failed';
    try {
      const row = await settle(id);
      return row ? `#ticket=${await hand(row)}` : '#pay-failed';
    } catch (e) {
      if (e instanceof Refusal && e.message !== 'busy') return `#pay-${e.message}`;
      console.error(e.message);
      return `#pay-wait-${encodeURIComponent(id)}`;
    }
  }

  // ---------- bdapps: ৳5 a day from the phone balance, until it's stopped ----------

  const bdapps = (path, body) => post(`${env.BDAPPS_URL || 'https://developer.bdapps.com'}/${path}`, {}, { applicationId: env.BDAPPS_APP_ID, password: env.BDAPPS_PASSWORD, ...body });
  const status = (answer) => String(answer.subscriptionStatus ?? '').replace(/\W+$/, '').toUpperCase(); // their samples end in a dot
  const refused = (what, answer, code) => { console.error(`bdapps ${what}: ${answer.statusCode} ${answer.statusDetail}`); return new Refusal(code); };
  async function subscriber(ticket) {
    const sub = (await readTicket(ticket, signing.public))?.sub;
    const row = sub && one('SELECT * FROM subscribers WHERE id = ?', sub);
    if (!row) throw new Refusal('no-ticket');
    limit(`sub:${row.id}`, 20);
    return row;
  }
  const subTicket = (id, active) => sign({ until: active ? now() + SUB_DAYS * DAY : now(), sub: id });

  // ---------- What the app can ask ----------

  const asks = {
    bkash: {
      '/bkash/start': async ({ ticket }, ip) => {
        limit(`start:${ip}`, 30);
        const old = await readTicket(ticket, signing.public);
        const invoice = randomUUID();
        const made = await bkash('payment/create', { payerReference: invoice, callbackURL: `${env.URL}/bkash/back`, amount: PRICE.toFixed(2), currency: 'BDT', intent: 'sale', merchantInvoiceNumber: invoice });
        const safe = env.BKASH_URL.startsWith('https://') ? 'https://' : 'http'; // without https only in server/try.js and the tests
        if (!made.paymentId || !String(made.bkashURL).startsWith(safe)) throw new Error(`bKash create refused: ${made.externalCode} ${made.errorMessageEn}`);
        run('INSERT INTO payments (id, made, after) VALUES (?, ?, ?)', made.paymentId, now(), old?.sub ? 0 : old?.until ?? 0); // days left are kept
        return { url: made.bkashURL }; // their table spells it bKashURL, but their sample and sandbox send this
      },
      '/restore': async ({ trx, wallet }, ip) => {
        const id = String(trx ?? '').trim().toUpperCase();
        limit(`restore:${ip}`, 30);
        limit(`trx:${id}`, 10); // the last four digits must not be guessable
        const row = one('SELECT * FROM payments WHERE trx = ?', id);
        if (!row || !/^\d{4}$/.test(row.wallet) || row.wallet !== String(wallet)) throw new Refusal('not-found', 404);
        return { ticket: await hand(row) };
      },
    },
    bdapps: {
      '/bdapps/request': async ({ phone }, ip) => {
        const number = /^(?:\+?88)?(01[3-9]\d{8})$/.exec(String(phone).replace(/[\s-]/g, ''))?.[1];
        if (!number) throw new Refusal('phone');
        limit(`code:${ip}`, 30);
        limit(`code:${number}`, 3); // every request sends that person an SMS
        const answer = await bdapps('otp/request', { subscriberId: `tel:88${number}` });
        if (answer.statusCode !== 'S1000' || !answer.referenceNo) throw refused('otp/request', answer, 'refused');
        return { ref: answer.referenceNo };
      },
      '/bdapps/verify': async ({ ref, code }) => {
        if (!/^\d{4,8}$/.test(String(code)) || !ref) throw new Refusal('code');
        limit(`ref:${ref}`, 5);
        const answer = await bdapps('otp/verify', { referenceNo: String(ref), otp: String(code) });
        if (answer.statusCode !== 'S1000' || !answer.subscriberId) throw refused('otp/verify', answer, 'code');
        run('INSERT OR IGNORE INTO subscribers VALUES (?, ?)', randomUUID(), answer.subscriberId);
        const { id } = one('SELECT id FROM subscribers WHERE address = ?', answer.subscriberId);
        return { ticket: await subTicket(id, status(answer) === 'REGISTERED') };
      },
      '/bdapps/refresh': async ({ ticket }) => {
        const row = await subscriber(ticket);
        const answer = await bdapps('subscription/getStatus', { subscriberId: row.address });
        if (answer.statusCode !== 'S1000') throw refused('getStatus', answer, 'refused');
        if (status(answer) === 'UNREGISTERED') return { ended: true };
        return status(answer) === 'REGISTERED' ? { ticket: await subTicket(row.id, true) } : { pending: true };
      },
      '/bdapps/stop': async ({ ticket }) => {
        const row = await subscriber(ticket);
        const answer = await bdapps('subscription/send', { subscriberId: row.address, action: '0' });
        if (answer.statusCode !== 'S1000' || status(answer) !== 'UNREGISTERED') throw refused('unsubscribe', answer, 'refused');
        return { ended: true };
      },
    },
  };
  // Only the ways that have been set up exist.
  const doors = { ...(env.BKASH_URL ? asks.bkash : {}), ...(env.BDAPPS_APP_ID ? asks.bdapps : {}) };

  async function read(request) {
    if (!request.headers['content-type']?.startsWith('application/json')) throw new Refusal('json', 415);
    let text = '';
    for await (const chunk of request) if ((text += chunk).length > 4000) throw new Refusal('long', 413);
    try { return Object(JSON.parse(text)); } catch { throw new Refusal('json'); }
  }
  const server = createServer(async (request, response) => {
    const url = new URL(request.url, 'http://server');
    const send = (code, body, headers = {}) => response.writeHead(code, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff',
      'Access-Control-Allow-Origin': new URL(site).origin, 'Access-Control-Allow-Headers': 'Content-Type', ...headers }).end(JSON.stringify(body));
    try {
      if (request.method === 'OPTIONS') return send(200, {});
      if (request.method === 'GET' && url.pathname === '/bkash/back' && env.BKASH_URL) return send(302, {}, { Location: site + await back(url.searchParams), 'Referrer-Policy': 'no-referrer' });
      if (request.method === 'GET' && url.pathname === '/') return send(200, { ok: true });
      const door = request.method === 'POST' && Object.hasOwn(doors, url.pathname) && doors[url.pathname];
      if (!door) return send(404, { error: 'not-found' });
      // Behind a proxy the last address in the list is the one the proxy saw itself; earlier ones can be made up.
      const ip = env.PROXY ? request.headers['x-forwarded-for']?.split(',').at(-1).trim() : request.socket.remoteAddress;
      send(200, await door(await read(request), ip));
    } catch (e) {
      if (!(e instanceof Refusal)) console.error(e.message);
      send(e instanceof Refusal ? e.status : 502, { error: e instanceof Refusal ? e.message : 'server' });
    }
  });
  const timer = setInterval(sweep, HOUR / 4);
  timer.unref();
  server.on('close', () => { clearInterval(timer); db.close(); });
  return Object.assign(server, { sweep });
}

if (import.meta.main) {
  const { env } = process;
  const [command, days] = process.argv.slice(2);
  if (command === 'keys') {
    const { privateKey } = await crypto.subtle.generateKey(ALG, true, ['sign', 'verify']);
    const secret = to64(await crypto.subtle.exportKey('pkcs8', privateKey));
    console.log(`PAY_KEY=${secret}`);
    console.error(`Public half, for \`key\` in pay.js: ${(await openKey(secret)).public}`);
  } else {
    const missing = ['SITE', 'PAY_KEY', ...(command ? [] : ['URL']), ...(env.BKASH_URL ? ['BKASH_USERNAME', 'BKASH_PASSWORD', 'BKASH_APP_KEY', 'BKASH_APP_SECRET'] : []), ...(env.BDAPPS_APP_ID ? ['BDAPPS_PASSWORD'] : [])].filter((k) => !env[k]);
    if (missing.length) throw new Error(`Missing settings: ${missing.join(', ')}`);
    const signing = await openKey(env.PAY_KEY);
    if (signing.public !== PAY.key) throw new Error('PAY_KEY does not belong to `key` in pay.js, so the app would refuse every ticket.');
    if (command === 'gift') {
      if (!(Number(days) > 0 && Number(days) <= 400)) throw new Error('Say for how many days, from 1 to 400: gift 30');
      console.log(`${env.SITE}#ticket=${await makeTicket({ until: Date.now() + days * DAY, gift: true }, signing.key)}`);
    } else {
      const port = env.PORT || 8080;
      (await payServer(env)).listen(port, () => console.log(`Payment server on port ${port}: ${[env.BKASH_URL && 'bKash', env.BDAPPS_APP_ID && 'bdapps'].filter(Boolean).join(' and ') || 'no way to pay is set up'}`));
    }
  }
}
