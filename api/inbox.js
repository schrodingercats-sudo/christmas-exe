import { get, list } from '@vercel/blob';
import { createHash, timingSafeEqual } from 'node:crypto';

const hash = value => createHash('sha256').update(value).digest();
export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'private, no-store, max-age=0');
  res.setHeader('X-Robots-Tag', 'noindex, nofollow, noarchive');
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });
  const password = process.env.INBOX_ADMIN_PASSWORD;
  if (!password) return res.status(503).json({ error: 'Inbox not configured' });
  const auth = String(req.headers.authorization || '');
  if (!auth.startsWith('Bearer ') || !timingSafeEqual(hash(auth.slice(7)), hash(password))) {
    return res.status(401).json({ error: 'Incorrect password' });
  }
  try {
    const result = await list({ prefix: 'replies/', limit: 100, cursor: typeof req.query?.cursor === 'string' ? req.query.cursor : undefined });
    const entries = await Promise.all(result.blobs.map(async blob => {
      const file = await get(blob.pathname, { access: 'private' });
      if (!file || file.statusCode !== 200) throw new Error('Could not read message');
      return JSON.parse(await new Response(file.stream).text());
    }));
    entries.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    return res.status(200).json({ messages: entries, cursor: result.hasMore ? result.cursor : null });
  } catch {
    return res.status(503).json({ error: 'Inbox unavailable. Try again.' });
  }
}
