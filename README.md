# Mustafa & Yousra wedding invitation

Static wedding invitation with a private RSVP dashboard. The invitation keeps its existing English/Arabic design and fonts.

## RSVP storage

The Vercel Node functions at `/api/rsvp` and `/api/admin` use Neon Postgres. The `wedding_rsvps` table is created on the first API request. RSVP records contain the guest name, attendance choice, party size, optional note, language, and timestamps. Re-submitting from the same browser updates that browser's existing reply.

Configure these Vercel environment variables for Production and Preview:

- `DATABASE_URL` — supplied by the Neon integration.
- `RSVP_ADMIN_PASSWORD` — a long random password for the dashboard.

Open `/admin/` and sign in with `RSVP_ADMIN_PASSWORD` to view and search the responses. The dashboard API is private and returns no data without the bearer password.

The database schema initializes automatically. Do not commit database credentials or the admin password.
