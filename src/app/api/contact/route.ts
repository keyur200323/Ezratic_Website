// src/app/api/contact/route.ts
// Receives the contact form and stores it in the database.

import { createHash } from 'node:crypto';
import { getDb } from '@/lib/db';
import { normalizeContact, validateContact } from '@/lib/contact-form';

const MAX_PER_IP = 5; // messages allowed per IP ...
const WINDOW_MINUTES = 10; // ... in this many minutes
const MIN_FILL_MS = 3000; // real people take longer than 3 s to fill the form

function hashIp(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for') ?? '';
  const ip = forwarded.split(',')[0].trim() || request.headers.get('x-real-ip') || 'unknown';
  const salt = process.env.ADMIN_SESSION_SECRET ?? 'ezratic';
  return createHash('sha256').update(`${salt}:${ip}`).digest('hex').slice(0, 32);
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: 'Invalid request.' }, { status: 400 });
  }

  // Spam traps: a hidden field bots fill in, and a too-fast submission.
  // Pretend success so bots don't learn anything.
  const startedAt = Number(body.startedAt);
  const tooFast = Number.isFinite(startedAt) && Date.now() - startedAt < MIN_FILL_MS;
  if ((typeof body.website === 'string' && body.website.length > 0) || tooFast) {
    return Response.json({ ok: true });
  }

  const input = normalizeContact(body);
  const errors = validateContact(input);
  if (Object.keys(errors).length > 0) {
    return Response.json({ ok: false, errors }, { status: 422 });
  }

  const sourcePage =
    typeof body.sourcePage === 'string' ? body.sourcePage.slice(0, 200) : null;
  const ipHash = hashIp(request);

  try {
    const db = getDb();

    const recent = await db.query<{ count: string }>(
      `SELECT count(*) FROM contact_messages
       WHERE ip_hash = $1 AND created_at > now() - make_interval(mins => $2)`,
      [ipHash, WINDOW_MINUTES]
    );
    if (Number(recent.rows[0].count) >= MAX_PER_IP) {
      return Response.json(
        { ok: false, error: 'Too many messages. Please try again in a few minutes or reach us on WhatsApp.' },
        { status: 429 }
      );
    }

    await db.query(
      `INSERT INTO contact_messages
         (name, email, phone, company, service, message, source_page, ip_hash)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
      [
        input.name,
        input.email,
        input.phone || null,
        input.company || null,
        input.service || null,
        input.message,
        sourcePage,
        ipHash,
      ]
    );

    return Response.json({ ok: true });
  } catch (error) {
    console.error('Contact form save failed:', error);
    return Response.json(
      { ok: false, error: 'Something went wrong on our side. Please try WhatsApp or email instead.' },
      { status: 500 }
    );
  }
}
