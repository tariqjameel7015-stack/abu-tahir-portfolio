// Decap CMS GitHub OAuth — step 1: redirect to GitHub.
// Env vars (Vercel dashboard mein dalen, code mein kabhi nahi):
//   GITHUB_CLIENT_ID, GITHUB_CLIENT_SECRET
import crypto from 'node:crypto';

export default function handler(req, res) {
  const clientId = process.env.GITHUB_CLIENT_ID;
  if (!clientId) {
    res.status(500).send('GITHUB_CLIENT_ID is not configured in Vercel environment variables.');
    return;
  }
  const state = crypto.randomBytes(24).toString('hex');
  const proto = req.headers['x-forwarded-proto'] || 'https';
  const host = req.headers['x-forwarded-host'] || req.headers.host;
  const redirectUri = `${proto}://${host}/api/callback`;
  res.setHeader('Set-Cookie',
    `decap_oauth_state=${state}; Path=/api; HttpOnly; Secure; SameSite=Lax; Max-Age=600`);
  const url = 'https://github.com/login/oauth/authorize'
    + `?client_id=${encodeURIComponent(clientId)}`
    + `&redirect_uri=${encodeURIComponent(redirectUri)}`
    + `&scope=${encodeURIComponent('repo,user')}`
    + `&state=${state}`;
  res.writeHead(302, { Location: url });
  res.end();
}
