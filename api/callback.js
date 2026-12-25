// Decap CMS GitHub OAuth — step 2: exchange code, postMessage token to CMS window.
export default async function handler(req, res) {
  const { code, state } = req.query || {};
  const cookies = Object.fromEntries(
    (req.headers.cookie || '').split(';').map(c => c.trim().split('=').map(decodeURIComponent)).filter(p => p.length === 2));
  const send = (status, payload) => {
    const message = `authorization:github:${status}:${JSON.stringify(payload)}`;
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.setHeader('Set-Cookie', 'decap_oauth_state=; Path=/api; HttpOnly; Secure; SameSite=Lax; Max-Age=0');
    res.status(200).send(`<!doctype html><html><body><script>
      (function () {
        function receiveMessage(e) {
          window.opener.postMessage(${JSON.stringify(message)}, e.origin);
          window.removeEventListener('message', receiveMessage, false);
        }
        window.addEventListener('message', receiveMessage, false);
        window.opener.postMessage('authorizing:github', '*');
      })();
    <\/script></body></html>`);
  };
  if (!code || !state || state !== cookies.decap_oauth_state) {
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
      send('error', { error: data.error_description || 'GitHub token exchange failed.' });
      return;
    }
    send('success', { token: data.access_token, provider: 'github' });
  } catch (err) {
    send('error', { error: 'OAuth callback failed. Please try again.' });
  }
}
