import { isIP } from 'node:net';

const endpoint = 'https://graph.facebook.com/v25.0/2194173557898138/events';
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const clickIdPattern = /^[A-Za-z0-9_-]{1,500}$/;

export default async function viewContent(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).end();
  }
  let origin;
  try {
    origin = new URL(req.headers.origin);
  } catch {
    return res.status(403).end();
  }
  if (origin.host !== req.headers.host || !['https:', 'http:'].includes(origin.protocol)) {
    return res.status(403).end();
  }
  if (req.headers['content-type']?.split(';')[0] !== 'application/json') {
    return res.status(415).end();
  }
  const { eventId, path, clickId } = req.body || {};
  if (typeof eventId !== 'string' || !uuid.test(eventId) || !['/', '/index.html'].includes(path)) {
    return res.status(400).end();
  }
  const token = process.env.META_CAPI_ACCESS_TOKEN;
  if (!token) {
    console.error('ViewContent: META_CAPI_ACCESS_TOKEN ausente.');
    return res.status(500).end();
  }

  const cookies = req.cookies || {};
  const userData = { client_user_agent: req.headers['user-agent'] };
  const address = (req.headers['x-vercel-forwarded-for'] || req.headers['x-forwarded-for'] || '').split(',')[0].trim();
  if (isIP(address)) userData.client_ip_address = address;
  if (/^fb\.\d+\.\d{13}\.\d+$/.test(cookies._fbp)) userData.fbp = cookies._fbp;
  if (/^fb\.\d+\.\d{13}\.[A-Za-z0-9_-]{1,500}$/.test(cookies._fbc)) userData.fbc = cookies._fbc;
  if (typeof clickId === 'string' && clickIdPattern.test(clickId) && userData.fbc?.split('.')[3] !== clickId) {
    userData.fbc = 'fb.1.' + Date.now() + '.' + clickId;
  }
  const event = {
    event_name: 'ViewContent',
    event_time: Math.floor(Date.now() / 1000),
    event_id: eventId,
    action_source: 'website',
    event_source_url: origin.origin + path,
    user_data: userData
  };
  try {
    const upstream = await fetch(endpoint, {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' },
      body: JSON.stringify({ data: [event] }),
      signal: AbortSignal.timeout(5000)
    });
    if (upstream.ok) return res.status(204).end();
    console.error('ViewContent: Meta respondeu HTTP', upstream.status);
    return res.status(upstream.status >= 500 || upstream.status === 429 ? 503 : 502).end();
  } catch {
    console.error('ViewContent: falha de conexão com a Meta.');
    return res.status(503).end();
  }
}
