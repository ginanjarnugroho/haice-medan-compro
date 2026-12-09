import crypto from 'node:crypto';

const rawJson = process.env.GSC_SERVICE_ACCOUNT_JSON;
if (!rawJson) {
  console.log('GSC_SERVICE_ACCOUNT_JSON secret not set — skipping automatic Google Sitemap submission.');
  process.exit(0);
}

const SITE_URL = process.env.GSC_SITE_URL || 'https://hiacemedan.com/';
const SITEMAP_URL = 'https://hiacemedan.com/sitemap.xml';

function base64url(input) {
  return Buffer.from(input)
    .toString('base64')
    .replace(/=/g, '')
    .replace(/\+/g, '-')
    .replace(/\//g, '_');
}

try {
  const creds = JSON.parse(rawJson);
  const now = Math.floor(Date.now() / 1000);
  const header = base64url(JSON.stringify({ alg: 'RS256', typ: 'JWT' }));
  const claim = base64url(
    JSON.stringify({
      iss: creds.client_email,
      scope: 'https://www.googleapis.com/auth/webmasters',
      aud: 'https://oauth2.googleapis.com/token',
      exp: now + 3600,
      iat: now,
    }),
  );
  const unsigned = `${header}.${claim}`;
  const sign = crypto.createSign('RSA-SHA256');
  sign.update(unsigned);
  const signature = sign.sign(creds.private_key, 'base64').replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_');
  const jwt = `${unsigned}.${signature}`;

  const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion: jwt,
    }),
  });
  const tokenData = await tokenRes.json();
  if (!tokenData.access_token) {
    throw new Error(`Failed to obtain Google OAuth token: ${JSON.stringify(tokenData)}`);
  }

  const candidates = process.env.GSC_SITE_URL
    ? [process.env.GSC_SITE_URL]
    : ['https://hiacemedan.com/', 'sc-domain:hiacemedan.com'];

  let submitted = false;
  for (const siteUrl of candidates) {
    const endpoint = `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(siteUrl)}/sitemaps/${encodeURIComponent(SITEMAP_URL)}`;
    const gscRes = await fetch(endpoint, {
      method: 'PUT',
      headers: {
        Authorization: `Bearer ${tokenData.access_token}`,
      },
    });

    if (gscRes.ok) {
      console.log(`Successfully submitted ${SITEMAP_URL} for ${siteUrl} (HTTP ${gscRes.status}).`);
      submitted = true;
      break;
    } else {
      const errText = await gscRes.text();
      console.warn(`GSC API for ${siteUrl} returned HTTP ${gscRes.status}: ${errText}`);
    }
  }
  if (!submitted) {
    console.warn('Could not submit sitemap to GSC — verify Service Account permission on hiacemedan.com.');
  }
} catch (err) {
  console.warn('Google Search Console sitemap submission warning (non-fatal):', err.message);
}
