# Maida Kosser portfolio

Next.js (App Router), TypeScript and plain CSS. Every page is static. The only server code is the contact route.

```bash
npm install
npm run dev
```

Use Node 22 or newer. Before releasing, run `npm run lint`, `npm run typecheck`, `npm test` and `npm run build`. The tests send no email.

## Where things are

- `src/content/portfolio.ts` holds all home page copy, projects, jobs and certificates. To add a project, add one entry to `projects`. Its question joins the opening and its panel joins the work section.
- `src/app/page.tsx` is the home page. `src/app/work/solariq/page.tsx` is the case study.
- `src/app/globals.css` holds the design tokens and all styles. `DESIGN.md` explains the rules.
- `src/components/` has the top bar, the contact form and the restock slider. Only the last two run in the browser.
- `src/app/api/contact/route.ts` checks a message and returns the permitted fields.
- `src/assets/` holds images and the Mona Sans font, with its licence.
- `QUESTIONS.md` lists what Maida still needs to confirm.

## Contact form

The browser posts to `/api/contact`, then sends the checked fields to FormSubmit, which emails Gmail. The site stores nothing. Throttling is per running instance and resets on a cold start. If delivery isn't confirmed, the visitor gets a prefilled email draft. A message is never retried automatically, because a timed-out one may already have arrived. Changing the mailbox needs a new FormSubmit activation. Never put mail passwords in this repository.

## Release

Vercel deploys production from the `frontend` branch. `vercel.json` sets the framework to Next.js. Check that the Vercel project has no custom build command or output directory left from the static site.

`NEXT_PUBLIC_SITE_URL` sets the address used for canonical links, the sitemap and link previews. It defaults to `https://maidakosser-portfolio.vercel.app`.

After a release, send one real message through the form and confirm it reaches Gmail.

## Project media

SolarIQ screens come from the team's demo video. The recording's tap marker was painted out of the home screen header. The store dashboard uses sample records. Keep private repository links and real customer records out of public images.
