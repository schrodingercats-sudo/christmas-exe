import { put } from '@vercel/blob';
import { randomUUID } from 'node:crypto';

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }
  // A visitor must explicitly press Send; requests from other websites are rejected.
  if (req.headers['sec-fetch-site'] === 'cross-site') return res.status(403).json({ error: 'Forbidden' });
  if (req.headers.origin) {
    try { if (new URL(req.headers.origin).host !== req.headers.host) return res.status(403).json({ error: 'Forbidden' }); }
    catch { return res.status(403).json({ error: 'Forbidden' }); }
  }
  if (!String(req.headers['content-type'] || '').startsWith('application/json')) {
    return res.status(415).json({ error: 'JSON required' });
  }
  let data = req.body;
  if (typeof data === 'string') {
    try { data = JSON.parse(data); } catch { return res.status(400).json({ error: 'Invalid JSON' }); }
  }
  const message = typeof data?.message === 'string' ? data.message.trim() : '';
  if (!message || message.length > 2000) return res.status(400).json({ error: 'A message of 1–2000 characters is required' });
  if (!process.env.INBOX_ADMIN_PASSWORD || (!process.env.BLOB_READ_WRITE_TOKEN && !process.env.BLOB_STORE_ID)) {
    return res.status(503).json({ error: 'Inbox not configured' });
  }
  try {
    const createdAt = new Date().toISOString();
    await put('replies/' + createdAt.replace(/[:.]/g, '-') + '-' + randomUUID() + '.json',
      JSON.stringify({ message, createdAt }), {
        access: 'private', contentType: 'application/json', addRandomSuffix: false
      });
    return res.status(201).json({ ok: true });
  } catch (error) {
    // Log only the SDK's error class; never log message content, request headers, or credentials.
    console.error('Inbox storage write failed:', error?.name || 'UnknownError');
    return res.status(503).json({ error: 'Message could not be saved' });
  }
}
