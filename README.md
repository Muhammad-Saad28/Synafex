# Synafex

Synafex is an omnichannel SaaS platform for WhatsApp, Messenger, and Instagram operations. It is split into a standalone Vite React frontend and a standalone Next.js backend with Resend email handling and a Supabase PostgreSQL schema with RLS.

## Stack

- Frontend: React 18, TypeScript, Vite, React Router, TailwindCSS, shadcn-inspired UI primitives, Framer Motion, TanStack Query, Zustand, React Hook Form, Zod, Recharts, Lucide icons.
- Backend: Next.js 15, TypeScript, API route handlers, Server Actions.
- Database: Supabase PostgreSQL, Auth-ready users, Realtime tables, Storage-compatible metadata fields, Row Level Security.
- Email: Resend contact admin notification and auto responder.
- Deployment: Vercel.

## Run Locally

```bash
npm --prefix frontend install
npm --prefix backend install
npm run dev:frontend
npm run dev:backend
```

The web app runs on `http://localhost:3000`. The API runs on `http://localhost:3001`.

## Environment

Copy `frontend/.env.example` to `frontend/.env.local` and `backend/.env.example` to `backend/.env.local`. The frontend uses `VITE_API_URL` to submit contact requests to the backend.

## Vercel Deployment

Deploy as two Vercel projects that point at the same repository:

- Frontend: set the Vercel root directory to `frontend`, publish `dist`, and set `VITE_API_URL` to the backend deployment URL.
- Backend: set the Vercel root directory to `backend` and configure Supabase, Resend, and contact email environment variables.

## Included Surfaces

- Landing website: home, about, pricing, contact, login, register, forgot password, reset password.
- Dashboard: analytics, channels, contacts, leads, orders, campaigns, automation, team inbox, settings.
- Backend API: `POST /api/contact`, `GET /api/v1/health`, `GET/POST /api/v1/contacts`.
- Database: workspace-scoped tables, indexes, constraints, audit logs, soft deletes, RLS policies, and realtime publication entries.

## Supabase Setup

1. Create a Supabase project.
2. Run `backend/supabase/schema.sql` in the SQL editor or through the Supabase CLI.
3. Enable Google and GitHub OAuth providers in Supabase Auth.
4. Add the Supabase URL, anon key, and service role key to Vercel environment variables.

## Notes

The referenced UI design PDF was not present in the attached files, so the visual system follows the written SaaS requirements: modern, responsive, enterprise-oriented, light/dark theme, card-based dashboards, accessible controls, empty/error states, and premium spacing.
