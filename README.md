# My Pharmacy POS — Phase 1

A responsive Next.js pharmacy POS foundation with PostgreSQL, Prisma, credential authentication, role/permission tables, and an initial dashboard.

## Stack
- Next.js 15 / React 19 / TypeScript
- PostgreSQL + Prisma ORM
- bcrypt password hashing + signed HttpOnly session cookie (Jose)
- Responsive custom CSS and Lucide icons
- PKR currency and Asia/Karachi timezone defaults

## Requirements
- Node.js 20+
- PostgreSQL 15+
- npm

## Local setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Create `.env` from `.env.example`. Set a strong unique `AUTH_SECRET`, a private PostgreSQL `DATABASE_URL`, and a unique administrator password of at least 12 characters. The seed script refuses to run without it.
3. Generate Prisma client and create database tables:
   ```bash
   npx prisma generate
   npx prisma migrate dev --name phase1_foundation
   ```
4. Seed the branch, administrator, roles, permissions, and pharmacy settings:
   ```bash
   npm run db:seed
   ```
5. Start the app:
   ```bash
   npm run dev
   ```
6. Open http://localhost:3000 and sign in using the `ADMIN_EMAIL` and `ADMIN_PASSWORD` values from your `.env`.

**Security:** Do not deploy with the example password. Keep `.env` out of version control. Use HTTPS in production. Rotate the initial admin password after first sign-in. Configure database backups before entering real pharmacy records.

## Included in Phase 1
- Responsive sign-in page
- Password hash verification
- Signed, HttpOnly, SameSite=Lax, eight-hour session cookie
- Protected dashboard route
- Main branch seed
- Administrator role and granular permission seed
- Pharmacy settings seed (name, PKR, English, Asia/Karachi, 80mm)
- Health endpoint at `/api/health`
- PostgreSQL schema covering users, roles, permissions, medicines, batches, stock movements, sales, payments, purchases, suppliers, customers, expenses, accounting, audit logs, and offline sync records

## Phase 1 boundaries
The dashboard is a real authenticated application shell, but its sales, inventory, chart, and quick-action panels intentionally show empty states. POS billing, medicine CRUD, purchase workflows, accounting posting, offline queue processing, and printer integration are subsequent implementation phases. The "Online" indicator is a current UI placeholder, not a live connectivity monitor.

## Important production work before live pharmacy use
- Add MFA, login throttling, password reset, staff management UI, CSRF/origin checks, and security review.
- Enforce role/permission checks on every API route and server action.
- Implement atomic sale posting, batch-level FEFO checks, stock movement invariants, returns and double-entry posting.
- Add prescription controls and configurable local regulatory rules.
- Add offline sync conflict resolution and device enrollment.
- Test the 80mm printer model and connection method on target hardware.
- Configure managed PostgreSQL, encrypted backups, monitoring, and restore drills.

## Database
The Prisma schema is at `prisma/schema.prisma`. Run `npx prisma studio` to inspect the local database.
