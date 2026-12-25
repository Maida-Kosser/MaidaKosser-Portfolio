# Engineering Blueprint

The existing pink, plum and neutral identity remains the foundation. The
engineering direction is expressed through a connected system diagram, fine
grid lines, restrained motion and project storytelling rather than a dashboard.

## Visual system

- Keep the existing light/dark palettes and global theme switch.
- Use the locally hosted Schibsted family for content and Mona Sans for the
  name signature and selected technical labels.
- The blueprint uses the CSS custom properties --blueprint-line,
  --blueprint-ink, --blueprint-paper and --blueprint-grid. Dark-mode
  overrides are in src/app/globals.css.
- Preserve the original product-specific colors and actual application captures.
- Keep responsive grids, fluid type, visible keyboard focus and reduced-motion
  support. Avoid unnecessary animation or decorative UI.

## Content and implementation

- Site identity, project metadata, credentials and experience are maintained in
  src/content/portfolio.ts.
- EngineeringBlueprint, SolarRoles, SolarScreenExplorer, SkillsExplorer and
  CaseArchitecture are reusable components; case studies use Next.js App Router.
- Do not invent screenshots, experience, performance measurements or project
  responsibilities. Distinguish a logical architecture from deployment topology,
  and illustrative workflows from actual screenshots.
- ASSET-CHECKLIST.md records available and outstanding evidence.

## Verification

Run npm run lint, npm run typecheck, npm run test and npm run build.
Review the homepage and all case-study routes at desktop, tablet and phone
sizes, including keyboard navigation and both color themes.
