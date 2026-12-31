# Contact form and admin console

Visitors send messages from the **Contact** section (or reach you on WhatsApp, Instagram and LinkedIn).
Messages are stored in a Neon Postgres database. Admins read and manage them at **/admin**.

## What lives where

| Part | File |
| --- | --- |
| Contact section (channels + form) | `src/components/sections/CTA.tsx`, `ContactForm.tsx` |
| Floating WhatsApp button | `src/components/ui/FloatingWhatsApp.tsx` |
| WhatsApp number, social links | `src/lib/constants.ts` |
| Form rules (shared by browser and server) | `src/lib/contact-form.ts` |
| Saves a message | `src/app/api/contact/route.ts` |
| Admin login / logout | `src/app/api/admin/session/route.ts` |
| Admin list, search, CSV | `src/app/api/admin/messages/route.ts` |
| Admin status, note, delete | `src/app/api/admin/messages/[id]/route.ts` |
| Admin screen | `src/app/admin/page.tsx`, `src/components/admin/AdminConsole.tsx` |
| Database table | `db/schema.sql` |

## One-time setup

1. **Create the database.** Sign up at neon.tech, create a project (region: Asia Pacific, Singapore is closest to Mumbai),
   then open **Connect** and copy the **pooled** connection string.
2. **Create `.env.local`** in the project folder by copying `.env.example`, and fill in:
   - `DATABASE_URL`: the Neon connection string
   - `ADMIN_PASSWORD`: a long, unique password for /admin
   - `ADMIN_SESSION_SECRET`: run `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"` and paste the result
3. **Create the table:** `npm run db:setup`
4. **Try it:** `npm run dev`, send a message from the Contact section, then open http://localhost:3000/admin.

## On Vercel

In the Vercel project, go to **Settings → Environment Variables** and add the same three variables
(`DATABASE_URL`, `ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET`), then redeploy.
Vercel's Neon integration can also add `DATABASE_URL` for you.

`.env.local` is never committed. Each teammate who runs the site locally needs their own copy.

## Built-in protection

- Hidden "honeypot" field and a minimum fill time stop most spam bots.
- At most 5 messages per visitor per 10 minutes.
- Admin password check is slowed down after a wrong attempt.
- Admin session is a signed, httpOnly cookie that lasts 7 days.
- Admin changes are rejected if they come from another website.
- `/admin` is hidden from search engines.

## Changing the password

Change `ADMIN_PASSWORD` (locally and on Vercel). To sign everyone out at once, also change `ADMIN_SESSION_SECRET`.
