// Decap CMS GitHub OAuth — step 1: redirect to GitHub.
// Env vars (Vercel dashboard mein dalen, code mein kabhi nahi):
//   GITHUB_CLIENT_ID, GITHUB_CLIENT_SECRET
import crypto from 'node:crypto';

// Sirf apne domain par callback bane; Host header par andha bharosa nahi.
const ALLOWED_HOSTS = new Set([
  'abu-tahir-portfolio-virid.vercel.app',
  'localhost:4321', 'localhost:3000', '127.0.0.1:4321',
]);

export default function handler(req, res) {
  const clientId = process.env.GITHUB_CLIENT_ID;
  res.setHeader('Cache-Control', 'no-store');
  if (!clientId) {
    res.status(500).send('Admin login is not configured yet.');
    return;
  }
  const host = req.headers.host || '';
  if (!ALLOWED_HOSTS.has(host)) {
    res.status(400).send('Bad request.');
    return;
  }
  const proto = host.startsWith('localhost') || host.startsWith('127.') ? 'http' : 'https';
  const state = crypto.randomBytes(24).toString('hex');
  const redirectUri = `${proto}://${host}/api/callback`;
  res.setHeader('Set-Cookie',
    `decap_oauth_state=${state}; Path=/api; HttpOnly; Secure; SameSite=Lax; Max-Age=600`);
  const url = 'https://github.com/login/oauth/authorize'
    + `?client_id=${encodeURIComponent(clientId)}`
    // Least privilege: repo public hai, is liye full 'repo' ki jagah
    // 'public_repo' + sirf profile parhne ke liye 'read:user'.
    + `&scope=${encodeURIComponent('public_repo,read:user')}`
    + `&redirect_uri=${encodeURIComponent(redirectUri)}`
    + `&state=${state}`;
  res.writeHead(302, { Location: url });
  res.end();
}
