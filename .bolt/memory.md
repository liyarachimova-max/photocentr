# Project memory

## Product intent & audience

- Website with contact information displayed in Russian.
- Audience likely Russian-speaking; content and UI copy in Russian.
- Site includes an order submission form with file uploads; orders are stored in Supabase.

## Brand personality & voice

- Communication tone is direct and practical (user gives terse instructions in Russian).

## Visual design & UX direction

- Contact email shown in at least two locations: a contacts block (main content) and a footer.
- Email rendered as a clickable `mailto:` link for immediate compose-on-click behavior.
- Stack: Vite + React (JSX), Tailwind CSS, Lucide React icons, `@/` path alias → `src/`.

## Decisions, constraints & rationale

- Primary contact email: `vse-0171@yandex.ru`.
- No UI/icon/theme packages beyond built-in template defaults unless explicitly requested.
- Icons sourced from `lucide-react`.
- Backend: Supabase (database + storage).
  - Client created in `src/lib/supabase.ts` via `createClient(supabaseUrl, supabaseAnonKey)`.
  - Env vars: `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` (read via `import.meta.env`).
  - No `.env` file committed; gitignored. Values provided by Vite build environment, not stored in repo.
  - Existing remote DB has `orders` table (created via project migrations) with at least one record.
  - RLS enabled on `orders`: public/anon can insert only — no select or update.
  - Supabase Storage bucket `order-files` used for form file uploads.
- User requires read-only diagnostics for Supabase; no changes, no new DB, no data deletion.

## Open questions & assumptions

- Assumed single-page or small multi-section site with contacts area and footer; exact structure not fully confirmed.
- No other contact channels (phone, address, social) discussed yet.
- Whether admin/auth flows exist for viewing submitted orders is unconfirmed (RLS currently blocks anon select).