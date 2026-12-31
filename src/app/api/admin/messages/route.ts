// src/app/api/admin/messages/route.ts
// GET: list messages for the admin console (JSON), or download them (?format=csv).

import { getDb, MESSAGE_STATUSES, type ContactMessage, type MessageStatus } from '@/lib/db';
import { isAdmin, unauthorized } from '@/lib/admin-auth';

const PAGE_SIZE = 50;

const COLUMNS = `id::text, name, email, phone, company, service, message, status, note,
  source_page, created_at, updated_at,
  to_char(created_at AT TIME ZONE 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS.US"Z"') || '|' || id AS cursor`;

function csvCell(value: unknown): string {
  const text = value == null ? '' : String(value);
  // Prefix formula-like values so spreadsheets don't execute them
  const safe = /^[=+\-@]/.test(text) ? `'${text}` : text;
  return `"${safe.replace(/"/g, '""')}"`;
}

export async function GET(request: Request) {
  if (!(await isAdmin())) return unauthorized();

  const params = new URL(request.url).searchParams;
  const statusParam = params.get('status') ?? 'inbox';
  const q = (params.get('q') ?? '').trim().slice(0, 100);
  const before = params.get('before');
  const asCsv = params.get('format') === 'csv';

  const where: string[] = [];
  const values: unknown[] = [];

  if (statusParam === 'inbox') {
    where.push(`status <> 'archived'`);
  } else if ((MESSAGE_STATUSES as string[]).includes(statusParam)) {
    values.push(statusParam as MessageStatus);
    where.push(`status = $${values.length}`);
  } // 'all' adds no filter

  if (q) {
    values.push(`%${q.replace(/[%_\\]/g, (c) => `\\${c}`)}%`);
    const n = values.length;
    where.push(
      `(name ILIKE $${n} OR email ILIKE $${n} OR company ILIKE $${n} OR message ILIKE $${n} OR phone ILIKE $${n})`
    );
  }

  // Cursor for "Load older": "<created_at ISO>|<id>" of the last message shown
  if (before && !asCsv) {
    const [stamp, lastId] = before.split('|');
    if (stamp && !Number.isNaN(Date.parse(stamp)) && /^\d+$/.test(lastId ?? '')) {
      values.push(stamp, lastId);
      where.push(`(created_at, id) < ($${values.length - 1}::timestamptz, $${values.length}::bigint)`);
    }
  }

  const whereSql = where.length ? `WHERE ${where.join(' AND ')}` : '';
  const limit = asCsv ? 5000 : PAGE_SIZE + 1;

  try {
    const db = getDb();
    const list = await db.query<ContactMessage>(
      `SELECT ${COLUMNS} FROM contact_messages ${whereSql}
       ORDER BY created_at DESC, id DESC LIMIT ${limit}`,
      values
    );

    if (asCsv) {
      const header = ['Date', 'Name', 'Email', 'Phone', 'Company', 'Service', 'Message', 'Status', 'Note'];
      const lines = list.rows.map((m) =>
        [
          new Date(m.created_at).toISOString(),
          m.name,
          m.email,
          m.phone,
          m.company,
          m.service,
          m.message,
          m.status,
          m.note,
        ]
          .map(csvCell)
          .join(',')
      );
      const csv = '\uFEFF' + [header.map(csvCell).join(','), ...lines].join('\r\n');
      return new Response(csv, {
        headers: {
          'Content-Type': 'text/csv; charset=utf-8',
          'Content-Disposition': `attachment; filename="ezratic-messages.csv"`,
          'Cache-Control': 'no-store',
        },
      });
    }

    const counts = await db.query<{ status: MessageStatus; count: string }>(
      `SELECT status, count(*) FROM contact_messages GROUP BY status`
    );
    const countMap: Record<string, number> = { new: 0, read: 0, replied: 0, archived: 0 };
    counts.rows.forEach((row) => {
      countMap[row.status] = Number(row.count);
    });

    const hasMore = list.rows.length > PAGE_SIZE;
    return Response.json(
      {
        ok: true,
        messages: list.rows.slice(0, PAGE_SIZE),
        hasMore,
        counts: countMap,
      },
      { headers: { 'Cache-Control': 'no-store' } }
    );
  } catch (error) {
    console.error('Admin list failed:', error);
    return Response.json({ ok: false, error: 'Could not load messages.' }, { status: 500 });
  }
}
