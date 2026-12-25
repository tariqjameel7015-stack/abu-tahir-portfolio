// Decap CMS GitHub OAuth — step 2: exchange code, postMessage token to CMS window.
// Token sirf apni hi origin (admin page) ko jata hai, kisi aur window ko nahi.
import crypto from 'node:crypto';

export default async function handler(req, res) {
  const { code, state } = req.query || {};
  const cookies = {};
  for (const part of (req.headers.cookie || '').split(';')) {
    const i = part.indexOf('=');
    if (i > 0) cookies[part.slice(0, i).trim()] = decodeURIComponent(part.slice(i + 1).trim());
  }
  const send = (status, payload) => {
    const message = `authorization:github:${status}:${JSON.stringify(payload)}`;
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Content-Security-Policy', "default-src 'none'; script-src 'unsafe-inline'; frame-ancestors 'none'");
    res.setHeader('Set-Cookie', 'decap_oauth_state=; Path=/api; HttpOnly; Secure; SameSite=Lax; Max-Age=0');
    res.status(200).send(`<!doctype html><html><body><script>
      (function () {
        var origin = window.location.origin;
        function receiveMessage(e) {
          if (e.origin !== origin || e.source !== window.opener) return;
          window.opener.postMessage(${JSON.stringify(message)}, origin);
          window.removeEventListener('message', receiveMessage, false);
        }
        window.addEventListener('message', receiveMessage, false);
        if (window.opener) window.opener.postMessage('authorizing:github', origin);
      })();
    <\/script></body></html>`);
  };
  const expected = cookies.decap_oauth_state || '';
  const stateOk = typeof state === 'string' && state.length === expected.length && expected.length > 0
    && crypto.timingSafeEqual(Buffer.from(state), Buffer.from(expected));
  if (!code || !stateOk) {
    send('error', { error: 'Invalid OAuth state. Please try logging in again.' });
    return;
  }
  try {
    const tokenRes = await fetch('https://github.com/login/oauth/access_token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        client_id: process.env.GITHUB_CLIENT_ID,
        client_secret: process.env.GITHUB_CLIENT_SECRET,
        code,
      }),
    });
    const data = await tokenRes.json();
    if (!data.access_token) {
      send('error', { error: 'GitHub login failed. Please try again.' });
      return;
    }
    send('success', { token: data.access_token, provider: 'github' });
  } catch (err) {
    send('error', { error: 'OAuth callback failed. Please try again.' });
  }
}
