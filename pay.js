// The ticket: what it costs, how it's bought, and how the app checks it.
// A ticket is a small signed text. The app checks the signature itself, so a paid course also opens without internet.
export const PRICE = 150; // taka
export const DAYS = 30;
export const DAY = 86400000;

// The course is free for everyone while `ways` is empty. To start selling, see server/README.md.
export const PAY = {
  server: '', // address of server/pay.js, without a slash at the end
  ways: [], // 'bkash', 'bdapps' or both
  key: 'BC9h43dxTzG582s5lQkvKiKuQcCBW6V0AKPt38dvFV1MJ2dTQ3viqUcBBlr7stvSlg1TGE-4-Jvb6oKOMh5BJlg', // public half of the signing key
};

export const ALG = { name: 'ECDSA', namedCurve: 'P-256', hash: 'SHA-256' };
export const to64 = (bytes) => btoa(String.fromCharCode(...new Uint8Array(bytes))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
export const from64 = (text) => Uint8Array.from(atob(text.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0));

/** What's in a ticket ({ until, and trx, sub or gift }), or null if we didn't sign it. It may have run out: check `until`. */
export async function readTicket(text, key = PAY.key) {
  if (!key || typeof text !== 'string') return null;
  try {
    const [body, signature] = text.split('.');
    const publicKey = await crypto.subtle.importKey('raw', from64(key), ALG, false, ['verify']);
    if (!await crypto.subtle.verify(ALG, publicKey, from64(signature), new TextEncoder().encode(body))) return null;
    return JSON.parse(new TextDecoder().decode(from64(body)));
  } catch { return null; } // not a ticket at all
}

/** Asks the payment server. A refusal is thrown as an Error whose message is the server's short code. */
export async function askServer(path, body) {
  let response;
  try {
    response = await fetch(PAY.server + path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), signal: AbortSignal.timeout(65000) });
  } catch { throw new Error('offline'); }
  const answer = await response.json().catch(() => ({ error: 'server' }));
  if (!response.ok) throw new Error(answer.error ?? 'server');
  return answer;
}
