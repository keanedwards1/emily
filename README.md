# Emily Murotake Portfolio (Next.js + TypeScript + Tailwind)

Production-ready portfolio blueprint built with:

- Next.js (App Router)
- TypeScript
- Tailwind CSS

## Features

- Fully responsive mobile-first layout
- Cinematic route-based navbar (`/`, `/about`, `/work`, `/services`, `/contact`)
- Full-viewport looping video hero on homepage
- On-load animations and on-scroll reveal animations
- Gritty film-inspired visual direction (dark palette + grain texture)
- Filled-out pages for:
  - Home
  - About
  - Work
  - Services
  - Contact
- SEO baseline:
  - Metadata / OpenGraph / Twitter tags
  - Structured data (`Person` schema)
  - `sitemap.xml` and `robots.txt`
- Placeholder image and YouTube links already wired for fast replacement

## Local development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Deploy to Vercel

1. Push this project to GitHub.
2. Import the repository in Vercel.
3. Deploy with default settings (framework auto-detected as Next.js).
4. Update the domain in:
   - `app/layout.tsx` metadataBase/canonical
   - `app/sitemap.ts`
   - `app/robots.ts`

## Content updates

- Update text/media in `data/site-content.ts`.
- Update contact links in `app/contact/page.tsx`.
