// Tries out buying a ticket on this computer, before there's a bKash merchant account: npm run dev:pay
// The site and server/pay.js are the real ones. Only bKash is a stand-in, so this shows that our side works, not that bKash accepts it.
// Nothing is saved: every start has a new signing key and no payments. The lock in pay.js isn't touched.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';
import { randomBytes, randomUUID } from 'node:crypto';
import { ALG, to64 } from '../pay.js';
import { openKey, payServer } from './pay.js';

const ROOT = resolve(import.meta.dirname, '..');
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.woff2': 'font/woff2', '.mp3': 'audio/mpeg' };
export const WALLET = '01700001234';

/** The site as it is, but with the lock on and pointing at the server on this computer. */
const siteServer = (pay) => createServer(async (request, response) => {
  try {
    const path = decodeURIComponent(new URL(request.url, 'http://site').pathname);
    const file = resolve(ROOT, `.${path.endsWith('/') ? `${path}index.html` : path}`);
    if (!file.startsWith(ROOT + sep) || !TYPES[extname(file)] || file.startsWith(resolve(ROOT, 'server') + sep)) throw new Error('not part of the site');
    let body = await readFile(file);
    if (file === resolve(ROOT, 'pay.js')) body = `${body}\nObject.assign(PAY, ${JSON.stringify(pay)});\n`;
    response.writeHead(200, { 'Content-Type': TYPES[extname(file)], 'Cache-Control': 'no-store' }).end(body);
  } catch { response.writeHead(404).end('Not found'); }
});

// It must not be mistaken for bKash, and it never asks for a PIN.
const page = (p) => `<!DOCTYPE html><html lang="bn"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>পরীক্ষার পেমেন্ট</title>
<style>body{font:18px/1.5 sans-serif;max-width:24rem;margin:2rem auto;padding:0 1rem}button{display:block;width:100%;margin:.6rem 0;padding:.8rem;font:inherit}</style>
<h1>পরীক্ষার পেমেন্ট</h1><p><b>এটি bKash নয়। কোনো টাকা কাটবে না।</b></p>
<p>৳${Number(p.amount)}, ওয়ালেট ${WALLET}</p>
<form method="post"><button name="do" value="pay">টাকা দিন</button><button name="do" value="cancel">বাতিল করুন</button>
<button name="do" value="fail">পেমেন্ট ব্যর্থ হোক</button><button name="do" value="lost">টাকা কাটুক, কিন্তু উত্তর হারিয়ে যাক</button></form></html>`;

/** Answers the four calls server/pay.js makes to bKash, and shows the page where the customer would approve. */
function fakeBkash(login) {
  const payments = new Map();
  const token = randomUUID();
  const info = (p) => ({ paymentId: p.id, transactionStatus: p.status, amount: p.amount, currency: p.currency, ...(p.trxId ? { trxId: p.trxId, payerAccount: WALLET } : {}) });
  const calls = {
    '/payment/create': (body, base) => {
      const p = { id: randomUUID(), amount: body.amount, currency: body.currency, back: body.callbackURL, status: 'Initiated', approved: false, lose: 0 };
      payments.set(p.id, p);
      return { ...info(p), bkashURL: `${base}/checkout/${p.id}` };
    },
    '/payment/execute': ({ paymentId }) => {
      const p = payments.get(paymentId);
      if (!p?.approved || p.status !== 'Initiated') return { externalCode: 'TEST', errorMessageEn: 'Not approved, or already executed' };
      Object.assign(p, { status: 'Completed', trxId: `TEST${randomBytes(3).toString('hex').toUpperCase()}` });
      return p.lose-- > 0 ? null : info(p);
    },
    '/query/payment': ({ paymentId }) => {
      const p = payments.get(paymentId);
      if (!p) return { externalCode: 'TEST', errorMessageEn: 'No such payment' };
      return p.lose-- > 0 ? null : info(p);
    },
  };
  return createServer(async (request, response) => {
    const { pathname } = new URL(request.url, 'http://bkash');
    const json = (answer, code = 200) => response.writeHead(code, { 'Content-Type': 'application/json' }).end(JSON.stringify(answer));
    let text = '';
    for await (const chunk of request) text += chunk;
    const p = pathname.startsWith('/checkout/') && payments.get(pathname.slice(10));
    if (p && request.method === 'GET') return response.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' }).end(page(p));
    if (p && request.method === 'POST') {
      const choice = new URLSearchParams(text).get('do');
      p.approved ||= ['pay', 'lost'].includes(choice);
      if (choice === 'lost') p.lose = 2; // the answers to execute and to the first query
      const status = { pay: 'success', lost: 'success', cancel: 'cancel' }[choice] ?? 'failure';
      return response.writeHead(303, { Location: `${p.back}?paymentID=${p.id}&status=${status}` }).end();
    }
    if (request.method !== 'POST') return json({}, 404);
    const body = JSON.parse(text);
    if (pathname === '/auth/grant-token') {
      const known = request.headers.username === login.username && request.headers.password === login.password && body.app_key === login.key && body.app_secret === login.secret;
      return json(known ? { id_token: token, expires_in: 3600 } : { statusCode: 'TEST', statusMessage: 'Wrong sign-in' });
    }
    if (request.headers.authorization !== token || request.headers['x-app-key'] !== login.key) return json({ externalCode: 'TEST', errorMessageEn: 'Not signed in' }, 401);
    if (!Object.hasOwn(calls, pathname)) return json({}, 404);
    const answer = calls[pathname](body, `http://${request.headers.host}`);
    if (answer) json(answer); else response.destroy();
  });
}

/** Starts all three, only reachable from this computer. Port 0 picks free ones. */
export async function tryOut(ports = [8001, 8002, 8003]) {
  const servers = [];
  const listen = (server, port) => new Promise((done, failed) => {
    servers.push(server);
    server.once('error', failed).listen(port, 'localhost', () => done(`http://localhost:${server.address().port}`));
  });
  const secret = to64(await crypto.subtle.exportKey('pkcs8', (await crypto.subtle.generateKey(ALG, true, ['sign', 'verify'])).privateKey));
  const pay = { server: '', ways: ['bkash'], key: (await openKey(secret)).public };
  const login = { username: 'test', password: 'test', key: 'test', secret: 'test' };
  const site = `${await listen(siteServer(pay), ports[0])}/`;
  const bkash = await listen(fakeBkash(login), ports[1]);
  const env = { SITE: site, PAY_KEY: secret, DB: ':memory:', BKASH_URL: bkash, BKASH_USERNAME: login.username, BKASH_PASSWORD: login.password, BKASH_APP_KEY: login.key, BKASH_APP_SECRET: login.secret };
  pay.server = await listen(await payServer(env), ports[2]);
  env.URL = pay.server; // read when a payment starts
  return { site, pay, close: () => servers.forEach((s) => { s.closeAllConnections(); s.close(); }) };
}

if (import.meta.main) {
  const { site } = await tryOut();
  console.log(`Open ${site}#plan and buy a ticket. No real money, no real bKash.\nTo bring a ticket back, use its TrxID and ${WALLET.slice(-4)}. Ctrl+C stops it.`);
}
