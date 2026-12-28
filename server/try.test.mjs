// Buys tickets the way a browser would, in the try-out that npm run dev:pay starts.
import test from 'node:test';
import assert from 'node:assert/strict';
import { DAY, DAYS, PAY, readTicket } from '../pay.js';
import { WALLET, tryOut } from './try.js';

async function setup(t) {
  t.mock.method(console, 'error', () => {});
  const { site, pay, close } = await tryOut([0, 0, 0]);
  t.after(close);
  const ask = async (path, body) => (await fetch(pay.server + path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })).json();
  const follow = async (url, options) => (await fetch(url, { redirect: 'manual', ...options })).headers.get('location');
  /** Presses a button on the pay page and gives the part of the site's address after #. */
  const buy = async (choice) => {
    const { url } = await ask('/bkash/start', {});
    assert.match(await (await fetch(url)).text(), /এটি bKash নয়/);
    return (await follow(await follow(url, { method: 'POST', body: new URLSearchParams({ do: choice }) }))).replace(`${site}#`, '');
  };
  return { site, pay, ask, follow, buy };
}
const inTicket = (hash, pay) => readTicket(hash.replace('ticket=', ''), pay.key);

test('a paid ticket opens the course and can be brought back', async (t) => {
  const { pay, ask, buy } = await setup(t);
  const { until, trx } = await inTicket(await buy('pay'), pay);
  assert.ok(Math.abs(until - Date.now() - DAYS * DAY) < 60000);
  assert.ok((await ask('/restore', { trx, wallet: WALLET.slice(-4) })).ticket);
});

test('cancelled, failed and lost payments end where the app expects', async (t) => {
  const { site, pay, follow, buy } = await setup(t);
  assert.equal(await buy('cancel'), 'pay-cancel');
  assert.equal(await buy('fail'), 'pay-failed');
  const waiting = await buy('lost');
  assert.match(waiting, /^pay-wait-/);
  const again = await follow(`${pay.server}/bkash/back?status=success&paymentID=${waiting.slice(9)}`);
  assert.ok(await inTicket(again.replace(`${site}#`, ''), pay), 'checking again finds the payment');
});

test('only the try-out has the lock on, and it gives out nothing but the site', async (t) => {
  const { site, pay } = await setup(t);
  assert.deepEqual(PAY.ways, []);
  assert.ok((await (await fetch(`${site}pay.js`)).text()).includes(pay.key));
  assert.equal((await fetch(site)).status, 200);
  for (const path of ['server/pay.js', '.git/config', 'package.json', '..%2f..%2fx.js', 'nothing.js']) assert.equal((await fetch(site + path)).status, 404, path);
});
