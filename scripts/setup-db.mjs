// scripts/setup-db.mjs
// Creates the contact_messages table in the database named by DATABASE_URL.
// Usage: npm run db:setup   (reads DATABASE_URL from .env.local)

import { readFile } from 'node:fs/promises';
import pg from 'pg';

const url = process.env.DATABASE_URL;
if (!url) {
  console.error('DATABASE_URL is not set. Add it to .env.local first.');
  process.exit(1);
}

const isLocal = /@(localhost|127\.0\.0\.1)[:/]/.test(url);
const client = new pg.Client({ connectionString: url, ssl: isLocal ? false : true });

const schema = await readFile(new URL('../db/schema.sql', import.meta.url), 'utf8');

try {
  await client.connect();
  await client.query(schema);
  console.log('Database ready: contact_messages table exists.');
} catch (error) {
  console.error('Database setup failed:', error.message);
  process.exitCode = 1;
} finally {
  await client.end();
}
