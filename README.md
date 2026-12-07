# Faustine Neon Glow

Faustine Neon Glow is a creative-services portfolio for a designer and web developer in Dar es Salaam. It showcases logo design, color grading, motion graphics, web work, and livestream services through service pages, portfolio work, and case studies. The public site does not require an account; the separate auth and admin screens use Supabase.

## Run locally

Use Node.js 22 and npm. Create a development Supabase project or use an approved test project. Copy `.env.example` to `.env.local` and fill in the project URL and **publishable** key. A Vite environment variable is visible to browsers; do not put a database service-role key in it.

```sh
npm ci
npm run dev
```

Open http://localhost:8080. Open `/auth` for the authentication UI and `/admin` for the site’s admin interface. Authentication requires a configured test project and an authorized account. The generated database types describe the client’s expected schema; this checkout does not include a complete SQL migration set for provisioning an equivalent database.

## Where to make changes

- `src/pages/Index.tsx` assembles the landing page and its services, portfolio, case studies, testimonials, blog, and contact sections.
- `src/components/` contains the page sections, interface elements, and visual effects. `src/contexts/LanguageContext.tsx` holds the language context.
- `src/integrations/supabase/` contains the typed browser client and generated schema types.
- `src/assets/` has portfolio media. `public/` contains static browser assets.
- `COPPPILLOT/faustine-neon-glow/` is a separate prototype, not the entry point for the root app.

## Checks and preview

```sh
npm run lint
npm run build
npm run preview
```

The Vite production output is `dist/`. A static host needs a fallback to `index.html` for browser routes. Check the landing page, mobile navigation, and direct visits to `/auth` and `/admin` with test credentials before deployment.
