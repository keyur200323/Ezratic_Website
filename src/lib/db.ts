// src/lib/db.ts
// Server-only Postgres connection (Neon in production).
// Import this only from Route Handlers, never from client components.

import { Pool } from 'pg';

declare global {
  var __ezraticPool: Pool | undefined;
}

function createPool() {
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error('DATABASE_URL is not set');
  }
  const isLocal = /@(localhost|127\.0\.0\.1)[:/]/.test(url);
  return new Pool({
    connectionString: url,
    ssl: isLocal ? false : true,
    max: 5,
    idleTimeoutMillis: 10_000,
  });
}

// Reuse one pool across hot reloads and warm serverless invocations
export function getDb(): Pool {
  if (!globalThis.__ezraticPool) {
    globalThis.__ezraticPool = createPool();
  }
  return globalThis.__ezraticPool;
}

export type MessageStatus = 'new' | 'read' | 'replied' | 'archived';

export const MESSAGE_STATUSES: MessageStatus[] = ['new', 'read', 'replied', 'archived'];

export type ContactMessage = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  company: string | null;
  service: string | null;
  message: string;
  status: MessageStatus;
  note: string | null;
  source_page: string | null;
  created_at: string;
  updated_at: string;
  cursor?: string; // position in the list, used for "Load older"
};
