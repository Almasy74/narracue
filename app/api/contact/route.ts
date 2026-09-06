import { createHash } from 'node:crypto';

export const runtime = 'nodejs';
const attempts = new Map<string, { count: number; expires: number }>();
const reply = (status: number) => Response.json({ ok: status === 200 }, { status });

export async function POST(request: Request) {
  const origin = request.headers.get('origin');
  const allowed = process.env.NODE_ENV === 'development'
    ? ['http://localhost:3000', 'http://localhost:3001']
    : ['https://narracue.com', 'https://www.narracue.com'];
  if (!origin || !allowed.includes(origin)) return reply(403);
  if (!request.headers.get('content-type')?.startsWith('application/json')) return reply(415);
  if (Number(request.headers.get('content-length')) > 20000) return reply(413);
  let data: Record<string, unknown>;
  try {
    const body = await request.text();
    if (Buffer.byteLength(body) > 20000) return reply(413);
    data = JSON.parse(body);
    if (!data || typeof data !== 'object' || Array.isArray(data)) return reply(400);
  } catch { return reply(400); }
  if (data.website) return reply(400);
  const field = (key: string, max: number) => typeof data[key] === 'string' && data[key].length <= max ? data[key].trim() : '';
  const name = field('name', 120), email = field('email', 254);
  const organisation = field('organisation', 180), platform = field('platform', 20), message = field('message', 4000);
  if (!name || /[\r\n]/.test(name) || !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email) ||
    !['Windows', 'Mac', 'Both'].includes(platform) || message.length < 10) return reply(400);
  const key = process.env.RESEND_API_KEY;
  if (!key) return reply(503);
  const now = Date.now();
  for (const [id, attempt] of attempts) if (attempt.expires < now) attempts.delete(id);
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
  const visitor = createHash('sha256').update(ip).digest('hex');
  const attempt = attempts.get(visitor) || { count: 0, expires: now + 600000 };
  if (attempt.count >= 5 || attempts.size >= 10000) return reply(429);
  attempt.count++; attempts.set(visitor, attempt);
  const text = `Narracue Pilot Programme enquiry\n\nName: ${name}\nEmail: ${email}\nRole / organisation: ${organisation || 'Not provided'}\nPreferred platform: ${platform}\n\nProject / message:\n${message}`;
  // Identical retries within this hour share a provider idempotency key.
  const idempotency = createHash('sha256').update(`${Math.floor(now / 3600000)}:${text}`).digest('hex');
  try {
    const result = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json', 'Idempotency-Key': `pilot-${idempotency}` },
      body: JSON.stringify({ from: 'Narracue <website@narracue.com>', to: ['feedback@narracue.com'], reply_to: email, subject: 'Narracue Pilot Programme — enquiry', text }),
      signal: AbortSignal.timeout(15000),
    });
    if (!result.ok) return reply(502);
    const resultData = await result.json();
    return reply(typeof resultData.id === 'string' ? 200 : 502);
  } catch { return reply(502); }
}
