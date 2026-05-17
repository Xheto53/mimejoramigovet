# AGENTS.md

## Project Overview

This project is a TanStack Start website for Mi Mejor Amigo, a hospital veterinario in Playa del Carmen. It is deployed on Netlify and uses a single-page marketing experience focused on urgent veterinary care, consultations, surgery, prevention, location and contact actions.

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | TanStack Start |
| Frontend | React 19 |
| Routing | TanStack Router |
| Build | Vite |
| Styling | Tailwind CSS 4 with custom global CSS |
| Icons | Lucide React |
| Deployment | Netlify |

## Key Directories

- `src/routes/`: file-based routes for TanStack Router.
- `src/routes/index.tsx`: main hospital landing page.
- `src/routes/__root.tsx`: root document, language and SEO metadata.
- `src/styles.css`: global theme tokens, layout rules and responsive styling.
- `src/data/`: starter data remains available for template routes, but the public homepage no longer depends on product data.
- `public/`: static assets served by the site.

## Architecture Notes

The current user-facing site is intentionally concentrated in the homepage route. This keeps the requested hospital website simple and fast while preserving TanStack Start routing for future pages such as services, team, blog or appointment flows.

The design uses custom CSS classes on top of Tailwind's loaded stylesheet rather than a component library. This was chosen because the request required a polished standalone marketing page and the starter did not include an established design system.

Contact actions currently use direct `tel:`, `mailto:` and Google Maps links. There is no persistent form submission or database requirement in the current implementation.

## Conventions

- Components use PascalCase.
- Route files follow TanStack Router file-based routing conventions.
- TypeScript imports should use the `@/` alias when referencing files under `src/`.
- Keep user-facing copy in Spanish for this site.
- Prefer scoped, route-specific React data arrays for simple marketing content.
- Use Lucide React icons for interface symbols.
- Do not introduce persistence unless the feature requires it; if persistence is needed, use Netlify platform primitives and follow the relevant skill instructions.

## Development Commands

```bash
npm run dev
npm run build
```

For Netlify feature emulation, prefer:

```bash
netlify dev
```
