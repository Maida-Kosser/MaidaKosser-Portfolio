# Phase 1 audit: Maida Kosser portfolio

Audited 25 December 2026, branch `frontend` at `52e1c8a`. No production file was changed.

## What is actually here

| Topic | Finding |
|---|---|
| Framework | None. One `index.html`, three stylesheets, seven scripts. No `package.json`, no build. Next.js will be new, not retained. |
| Hosting | Vercel, no framework preset. Production tracks the `frontend` branch, so any push there deploys. |
| Routes | `/`, `/Maida-Kosser.pdf`, `/api/contact`, and in-page anchors (`#projects`, `#about`, `#contact` and others). |
| Server code | `api/contact.js` validates the message. The browser then posts to FormSubmit, which emails Gmail. 3 of 3 tests pass. |
| Security headers | A strict Content-Security-Policy in `vercel.json`. |
| SEO | Title and description only. No canonical, Open Graph, structured data, sitemap or robots file. |
| Analytics | None. |

## Keep

- The contact flow: validation, same-origin check, honeypot, rate limit, receipt check, email-draft fallback, and its tests.
- The résumé URL, the anchor links people may have shared, and the external and certificate verification links.
- Project facts, internship dates, the LinkedIn recommendation, the privacy note.
- The cutout portrait. It is the best visual asset on the site.

## Redesign

- Projects come after skills, education and eight certificates. They should lead.
- SolarIQ, the strongest project, is represented by a splash screen. Real app screens exist in the team's demo video.
- Six equal project cards hide which work matters most.

## Remove

- Fake loading screen with a percentage, typing effect, cursor glow, orbiting technology icons, two marquees.
- Gradient text on every heading, glowing buttons, pill labels above every heading.
- The invented `maida.ts` code window, and the row of statistics.
- Nineteen skill tiles with one-line definitions.
- The GitHub contribution player: 145 contributions on 25 active days in a year. It is a frozen snapshot and works against her.
- "How I can help", which repeats the skills list.

The design detector reports 25 findings on the current site, 12 of them gradient text.

## Performance and accessibility

- `portrait.png` is 1.47 MB and loads first. One certificate image is 1.42 MB, shown as a small thumbnail.
- The intro overlay delays content on first visit.
- The font is an unsubsetted 111 KB TTF.
- Lighthouse was not run on the current site.

## Constraints for the Next.js build

- The current CSP would block the inline scripts Next.js emits. It needs a deliberate update, not removal.
- `api/contact.js` becomes a route handler, and its tests move with it.
- The Vercel project's framework setting must change at the same time as the merge.
- Work on a separate branch, because `frontend` is production.

## Content that needs Maida's answer

1. **Point of Sale.** The site says she built it in JavaScript, PHP and MySQL. The repository README describes a Figma prototype and a requirements document only.
2. **Phishing Detection.** The README says 80,000+ records; the app screenshot says 280,000. It also describes both using and avoiding a whitelist. No accuracy figure is used in the concepts for that reason.
3. **Point of Sale screenshot.** Nine of ten visible products have broken images. The concepts crop to the working part. A new capture is needed.
4. **SolarIQ screens** come from the four-person team's demo video. The team should agree to publishing them, and fresh captures from the app would be sharper. The poster's accuracy and savings figures were not used, because nothing backs them up.
5. **SolarIQ dates.** The poster says spring 2026. Concept B draws that as February to June, which is an estimate.
6. **555 Management System.** The site never says what she personally did. React and TypeScript were read from the local project.
7. **LabLink** has no screenshot.

## References studied

| Site | What was useful |
|---|---|
| rauno.me | The opening is one sentence set large enough to be the layout. |
| paco.me | Plain text with strong hierarchy needs almost no decoration. |
| leerob.io | One large image balances a dense column of links. |
| dennissnellenberg.com | The portrait and name are the whole first screen. |
| brittanychiang.com | Role, dates and stack can be scanned in one pass. |
| minimal.gallery, siteinspire.com, godly.website, awwwards.com | Used to see what is common now, so the concepts could avoid it. |

First screens were viewed, not every page or animation. No code or assets were copied.

## Fonts

Brygada 1918, Schibsted Grotesk and Mona Sans, all from Google Fonts. Include their licence files when one is chosen.
