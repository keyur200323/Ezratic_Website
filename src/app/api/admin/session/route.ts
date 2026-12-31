// src/app/api/admin/session/route.ts
// POST = log in, DELETE = log out.

import { cookies } from 'next/headers';
import {
  SESSION_COOKIE,
  checkPassword,
  createSessionToken,
  sameOrigin,
} from '@/lib/admin-auth';

export async function POST(request: Request) {
  if (!sameOrigin(request)) {
    return Response.json({ ok: false, error: 'Forbidden.' }, { status: 403 });
  }

  let password = '';
  try {
    const body = await request.json();
    password = typeof body.password === 'string' ? body.password : '';
  } catch {
    // fall through with empty password
  }

  if (!password || !checkPassword(password)) {
    // Slow down password guessing
    await new Promise((resolve) => setTimeout(resolve, 800));
    return Response.json({ ok: false, error: 'Wrong password.' }, { status: 401 });
  }

  const { token, maxAge } = createSessionToken();
  const store = await cookies();
  store.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    path: '/',
    maxAge,
  });
  return Response.json({ ok: true });
}

export async function DELETE(request: Request) {
  if (!sameOrigin(request)) {
    return Response.json({ ok: false, error: 'Forbidden.' }, { status: 403 });
  }
  const store = await cookies();
  store.delete(SESSION_COOKIE);
  return Response.json({ ok: true });
}
