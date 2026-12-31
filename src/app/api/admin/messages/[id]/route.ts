// src/app/api/admin/messages/[id]/route.ts
// PATCH: change a message's status or internal note. DELETE: remove it for good.

import { getDb, MESSAGE_STATUSES, type ContactMessage } from '@/lib/db';
import { isAdmin, sameOrigin, unauthorized } from '@/lib/admin-auth';

type Context = { params: Promise<{ id: string }> };

function badId() {
  return Response.json({ ok: false, error: 'Unknown message.' }, { status: 404 });
}

export async function PATCH(request: Request, { params }: Context) {
  if (!(await isAdmin())) return unauthorized();
  if (!sameOrigin(request)) {
    return Response.json({ ok: false, error: 'Forbidden.' }, { status: 403 });
  }

  const { id } = await params;
  if (!/^\d+$/.test(id)) return badId();

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: 'Invalid request.' }, { status: 400 });
  }

  const sets: string[] = [];
  const values: unknown[] = [];

  if (body.status !== undefined) {
    if (!(MESSAGE_STATUSES as unknown[]).includes(body.status)) {
      return Response.json({ ok: false, error: 'Invalid status.' }, { status: 400 });
    }
    values.push(body.status);
    sets.push(`status = $${values.length}`);
  }

  if (body.note !== undefined) {
    const note = typeof body.note === 'string' ? body.note.trim().slice(0, 2000) : '';
    values.push(note || null);
    sets.push(`note = $${values.length}`);
  }

  if (!sets.length) {
    return Response.json({ ok: false, error: 'Nothing to update.' }, { status: 400 });
  }

  values.push(id);
  try {
    const result = await getDb().query<ContactMessage>(
      `UPDATE contact_messages SET ${sets.join(', ')}, updated_at = now()
       WHERE id = $${values.length}
       RETURNING id::text, name, email, phone, company, service, message, status, note,
                 source_page, created_at, updated_at`,
      values
    );
    if (!result.rows.length) return badId();
    return Response.json({ ok: true, message: result.rows[0] });
  } catch (error) {
    console.error('Admin update failed:', error);
    return Response.json({ ok: false, error: 'Could not save the change.' }, { status: 500 });
  }
}

export async function DELETE(request: Request, { params }: Context) {
  if (!(await isAdmin())) return unauthorized();
  if (!sameOrigin(request)) {
    return Response.json({ ok: false, error: 'Forbidden.' }, { status: 403 });
  }

  const { id } = await params;
  if (!/^\d+$/.test(id)) return badId();

  try {
    const result = await getDb().query(`DELETE FROM contact_messages WHERE id = $1`, [id]);
    if (!result.rowCount) return badId();
    return Response.json({ ok: true });
  } catch (error) {
    console.error('Admin delete failed:', error);
    return Response.json({ ok: false, error: 'Could not delete the message.' }, { status: 500 });
  }
}
