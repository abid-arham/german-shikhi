// Runs the real server against stand-ins for bKash and bdapps.
import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { ALG, DAY, readTicket, to64 } from '../pay.js';
import { makeTicket, openKey, payServer } from './pay.js';

const START = Date.UTC(2027, 0, 1);
const listen = (server) => new Promise((done) => server.listen(0, '127.0.0.1', () => done(`http://127.0.0.1:${server.address().port}`)));

async function setup(t) {
  t.mock.method(console, 'error', () => {});
  const secret = to64(await crypto.subtle.exportKey('pkcs8', (await crypto.subtle.generateKey(ALG, true, ['sign', 'verify'])).privateKey));
  const signing = await openKey(secret);
  const seen = [];
  const world = { now: START, amount: '150.00', status: 'Initiated', execute: 'ok', sub: 'REGISTERED.', signIn: true };
  const paid = () => ({ transactionStatus: world.status, amount: world.amount, currency: 'BDT', trxId: world.trx ?? 'ABC123DEF4', payerAccount: '01700001234' });
  const answers = {
    '/auth/grant-token': () => (world.signIn ? { id_token: 'token', expires_in: 3600 } : { statusCode: '9999', statusMessage: 'no' }),
    '/payment/create': (b) => ({ paymentId: `P-${seen.length}`, bKashURL: 'https://bkash.example/pay', ...b }),
    '/payment/execute': () => {
      if (world.execute === 'refused') return { externalCode: '2062', errorMessageEn: 'no' };
      world.status = 'Completed';
      return world.execute === 'lost' ? null : paid();
    },
    '/query/payment': () => (world.query === 'lost' ? null : paid()),
    '/otp/request': () => ({ statusCode: 'S1000', referenceNo: 'R1' }),
    '/otp/verify': (b) => (b.otp === '1234' ? { statusCode: 'S1000', subscriptionStatus: world.sub, subscriberId: 'tel:masked' } : { statusCode: 'E1850', statusDetail: 'wrong' }),
    '/subscription/getStatus': () => ({ statusCode: 'S1000', subscriptionStatus: world.sub }),
    '/subscription/send': () => { world.sub = 'UNREGISTERED.'; return { statusCode: 'S1000', subscriptionStatus: world.sub }; },
  };
  const fake = createServer(async (request, response) => {
    let text = '';
    for await (const chunk of request) text += chunk;
    seen.push(request.url);
    const answer = answers[request.url](JSON.parse(text));
    if (answer) response.end(JSON.stringify(answer)); else response.destroy(); // the answer gets lost
  });
  const outside = await listen(fake);
  const server = await payServer({ SITE: 'https://site.example/app/', URL: 'https://pay.example', PAY_KEY: secret, DB: ':memory:', PROXY: '1',
    BKASH_URL: outside, BKASH_USERNAME: 'u', BKASH_PASSWORD: 'p', BKASH_APP_KEY: 'k', BKASH_APP_SECRET: 's', BDAPPS_URL: outside, BDAPPS_APP_ID: 'APP_1', BDAPPS_PASSWORD: 'p' }, () => world.now);
  const base = await listen(server);
  t.after(() => { for (const s of [server, fake]) { s.closeAllConnections(); s.close(); } });
  const ask = async (path, body, ip = '9.9.9.9') => {
    const r = await fetch(base + path, { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Forwarded-For': `1.1.1.1, ${ip}` }, body: JSON.stringify(body) });
    return { code: r.status, ...await r.json() };
  };
  const back = async (id, status = 'success') => (await fetch(`${base}/bkash/back?paymentID=${id}&status=${status}`, { redirect: 'manual' })).headers.get('location').replace('https://site.example/app/', '');
  const buy = async (ticket) => { world.status = 'Initiated'; const r = await ask('/bkash/start', { ticket }); assert.equal(r.url, 'https://bkash.example/pay'); return `P-${seen.length}`; };
  const open = (text) => readTicket(text.replace('#ticket=', ''), signing.public);
  return { world, seen, ask, back, buy, open, server, base, sign: (d) => makeTicket(d, signing.key), count: (path) => seen.filter((p) => p === path).length };
}

test('a ticket opens only with our signature', async (t) => {
  const { sign, open } = await setup(t);
  const good = await sign({ until: 5, trx: 'X' });
  assert.deepEqual(await open(good), { until: 5, trx: 'X' });
  const [, signature] = good.split('.');
  assert.equal(await open(`${to64(new TextEncoder().encode('{"until":9e15}'))}.${signature}`), null);
  for (const bad of ['', 'x', 'a.b', undefined]) assert.equal(await readTicket(bad, 'x'), null);
});

test('paying with bKash gives 30 days, once, and days left are kept', async (t) => {
  const { world, back, buy, open, count } = await setup(t);
  const id = await buy();
  const [a, b] = await Promise.all([back(id), back(id)]); // the page loaded twice
  assert.deepEqual(await open(a), { until: START + 30 * DAY, trx: 'ABC123DEF4' });
  assert.equal((await open(b)).until, START + 30 * DAY);
  assert.equal(count('/payment/execute'), 1);
  world.now += 25 * DAY;
  world.trx = 'SECOND0002';
  assert.equal((await open(await back(await buy(a.replace('#ticket=', ''))))).until, START + 60 * DAY);
  assert.equal(count('/auth/grant-token'), 2, 'one sign-in per hour of use');
});

test('no ticket without a completed payment of the right amount', async (t) => {
  const { world, back, buy, count } = await setup(t);
  assert.equal(await back(await buy(), 'cancel'), '#pay-cancel');
  assert.equal(await back(await buy(), 'failure'), '#pay-failed');
  assert.equal(await back('made-up'), '#pay-failed');
  assert.equal(count('/payment/execute'), 0);
  world.execute = 'refused';
  const id = await buy();
  assert.equal(await back(id), '#pay-failed');
  world.execute = 'ok';
  assert.equal(await back(id), '#pay-failed');
  assert.equal(count('/payment/execute'), 1, 'never charged again after we said it failed');
  world.amount = '1.00';
  assert.match(await back(await buy()), /^#pay-wait-/);
});

test('a payment whose answer got lost is found again', async (t) => {
  const { world, ask, back, buy, open, server, count } = await setup(t);
  world.execute = 'lost';
  assert.equal((await open(await back(await buy()))).until, START + 30 * DAY, 'asks bKash what happened');
  Object.assign(world, { query: 'lost', trx: 'LATER00003' });
  const id = await buy();
  assert.equal(await back(id), `#pay-wait-${id}`);
  world.query = 'ok';
  await server.sweep();
  assert.ok((await ask('/restore', { trx: ' later00003 ', wallet: '1234' })).ticket);
  assert.equal(count('/payment/execute'), 2);
});

test('a ticket can be restored on another phone, but not guessed or handed around', async (t) => {
  const { ask, back, buy } = await setup(t);
  await back(await buy());
  assert.equal((await ask('/restore', { trx: 'ABC123DEF4', wallet: '9999' })).error, 'not-found');
  for (let i = 0; i < 4; i += 1) assert.ok((await ask('/restore', { trx: 'ABC123DEF4', wallet: '1234' })).ticket);
  assert.equal((await ask('/restore', { trx: 'ABC123DEF4', wallet: '1234' })).error, 'phones');
  for (let i = 0; i < 4; i += 1) await ask('/restore', { trx: 'ABC123DEF4', wallet: '0000' });
  assert.equal((await ask('/restore', { trx: 'ABC123DEF4', wallet: '1234' }, '8.8.8.8')).code, 429);
});

test('after a refused bKash sign-in we wait, or bKash blocks us', async (t) => {
  const { world, ask, count } = await setup(t);
  world.signIn = false;
  assert.equal((await ask('/bkash/start', {})).code, 502);
  assert.equal((await ask('/bkash/start', {})).error, 'busy');
  assert.equal(count('/auth/grant-token'), 1);
});

test('a bdapps subscription opens the course until it is stopped', async (t) => {
  const { world, ask, open } = await setup(t);
  assert.equal((await ask('/bdapps/request', { phone: '12345' })).error, 'phone');
  const { ref } = await ask('/bdapps/request', { phone: '+880 1812-345678' });
  assert.equal((await ask('/bdapps/verify', { ref, code: '9999' })).error, 'code');
  const { ticket } = await ask('/bdapps/verify', { ref, code: '1234' });
  const { until, sub } = await open(ticket);
  assert.equal(until, START + 7 * DAY);
  assert.ok(!JSON.stringify(sub).includes('masked'), 'the ticket does not hold the phone number');
  world.now += 8 * DAY;
  assert.equal((await open((await ask('/bdapps/refresh', { ticket })).ticket)).until, START + 15 * DAY);
  world.sub = 'PENDING';
  assert.ok((await ask('/bdapps/refresh', { ticket })).pending);
  world.sub = 'REGISTERED';
  assert.ok((await ask('/bdapps/stop', { ticket })).ended);
  assert.ok((await ask('/bdapps/refresh', { ticket })).ended);
  assert.equal((await ask('/bdapps/refresh', { ticket: 'x.y' })).error, 'no-ticket');
});

test('codes are not sent without end, and wrong requests are refused', async (t) => {
  const { ask, base } = await setup(t);
  for (let i = 0; i < 3; i += 1) assert.ok((await ask('/bdapps/request', { phone: '01812345678' }, `7.7.7.${i}`)).ref);
  assert.equal((await ask('/bdapps/request', { phone: '01812345678' }, '7.7.7.9')).code, 429);
  assert.equal((await ask('/toString', {})).code, 404);
  assert.equal((await ask('/restore', null)).code, 404);
  assert.equal((await ask('/restore', { trx: 'x'.repeat(5000) })).code, 413);
  assert.equal((await fetch(`${base}/restore`, { method: 'POST', body: '{}' })).status, 415);
  assert.equal((await fetch(base)).headers.get('access-control-allow-origin'), 'https://site.example');
});
