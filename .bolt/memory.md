# Project memory

## Product intent & audience

- Website with contact information displayed in Russian.
- Audience likely Russian-speaking; content and UI copy in Russian.

## Brand personality & voice

- Communication tone is direct and practical (user gives terse instructions in Russian).

## Visual design & UX direction

- Contact email shown in at least two locations: a contacts block (main content) and a footer.
- Email rendered as a clickable `mailto:` link for immediate compose-on-click behavior.
- Stack: Vite + React (JSX), Tailwind CSS, Lucide React icons, `@/` path alias → `src/`.

## Decisions, constraints & rationale

- Primary contact email: `vse-0171@yandex.ru` (updated this turn).
- No UI/icon/theme packages beyond built-in template defaults unless explicitly requested.
- Icons sourced from `lucide-react`.

## Open questions & assumptions

- Assumed the site is a single-page or small multi-section site with a contacts area and footer; exact structure not yet confirmed.
- No other contact channels (phone, address, social) have been discussed yet.