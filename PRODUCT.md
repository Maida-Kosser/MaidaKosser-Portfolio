# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Recruiters, engineering managers, technical founders, potential clients and fellow developers. They usually arrive from a résumé, LinkedIn or GitHub, have a few minutes, and are deciding whether to contact Maida Kosser.

## Product Purpose

A personal portfolio for Maida Kosser, a software engineer in Gujranwala, Pakistan. It succeeds when a visitor understands what she has built and which part was hers, then writes to her.

## Positioning

Every project is introduced by the question it answers for the person using it: how much the panels made, what is running low, whether a link is safe.

## Capabilities and Constraints

- Next.js App Router, statically rendered. One route handler, `/api/contact`.
- The route validates a message. The browser then sends it to FormSubmit, which emails Gmail. There is no database.
- All content lives in `src/content/portfolio.ts`.
- `/Maida-Kosser.pdf` and the old section anchors must keep working.
- Production deploys from the `frontend` branch on Vercel.

## Brand Commitments

- First person, plain and specific. No slogans, no unmeasured claims.
- SolarIQ was a team of four. Credit the team wherever it appears.

## Evidence on Hand

- SolarIQ screens cut from the team demo video, a store dashboard capture with sample records, a phishing scanner capture, a 555 sign-in capture, part of a Point of Sale capture.
- Commit history for SolarIQ and 555, and public code for Phishing Detection, Point of Sale and LabLink.
- One LinkedIn recommendation, from Moazam Attiq.
- Absent, never to be invented: usage figures, client quotes, outcomes, LabLink screens, model accuracy.
- Open points are listed in `QUESTIONS.md`.

## Product Principles

- Lead with the person who uses the software, then the engineering.
- Say which part was Maida's.
- Show the real interface or show nothing.
- Label sample data and illustrations.

## Accessibility & Inclusion

WCAG 2.2 AA. Full keyboard use, reduced motion respected.
