# Engineering Blueprint enhancement — asset checklist

Existing evidence retained:
- [x] Portrait (homepage profile)
- [x] SolarIQ home, solar analyzer, battery analytics, billing (team demo captures)
- [x] Store dashboard (sample records)
- [x] Phishing detection screen
- [x] POS partial screen capture
- [x] 555 sign-in screen
- [x] CV PDF and existing linked credentials

Pending from Maida:
- [ ] SolarIQ admin portal and OEM portal (desktop PNG/JPG, original resolution, 1440×900 or larger recommended); for role exploration.
- [ ] SolarIQ Installer Analyzer, satellite roof analysis, reports, chatbot and notifications screens if available (native resolution); for module explorer.
- [ ] LabLink authentication and booking screens (native mobile PNG/JPG; for LabLink case study and project gallery).
- [ ] POS inventory, products, sales/payment and receipt screenshots (original resolution; for case study evidence).
- [ ] 555 data table, orders/payments and ledger screenshots (original resolution; for case study evidence).
- [ ] Certificate previews optional; current credentials use existing verification links.
- [x] DVE name and issuer checked via public LinkedIn index: Digital Video Editor (DVE), InVideo, October 2023. Reused the existing Udemy verification link.
- [ ] Individual LabLink responsibilities and 555 contribution: LabLink team membership verified by public LinkedIn project post; 555 frontend contribution retained from existing records.
- [ ] Confirm public-use permission for team captures and client work.

Do not use real customer records, private addresses, credentials or confidential project information. No synthetic screenshots are displayed. Existing demo screenshots are identified as captures. The architecture diagrams are logical explanations rather than deployment topology.

2026-12-25 update: User supplied live 555 and store URLs; public sign-in screens verified. LinkedIn profile originally redirected to authentication; the later signed-in review found no matching new product screenshots. 555 is ordered second.

Sources for factual updates: https://pk.linkedin.com/in/maida-kosser (public indexed profile: SolarIQ team modules, Point of Sale scope and dates, Digital Video Editor credential); https://pk.linkedin.com/in/mubashir-ali-developer (public indexed post confirming LabLink team composition). No additional verified application screenshots were accessible from these sources.

Signed-in profile review: checked the public profile and 45 activity entries. Confirmed CodeAlpha frontend internship tasks (gallery, calculator, portfolio), U Devs responsive school website and Elevvo internship completion. Google AI Essentials Specialization reported in https://www.linkedin.com/feed/update/urn:li:activity:7540697571665534976/ (certificate link https://lnkd.in/dgU-UWQ7). No matching new application screenshot appeared in the activity reviewed.

Public project repositories reviewed: https://github.com/Maida-Kosser/LabLink (README documents Firebase Auth, Firestore, booking, status tracking and report delivery); https://github.com/Maida-Kosser/Point-of-Sale-System (SRS and Figma prototype, not the PHP implementation source). Prototype linked in the POS case study.

## 2026-12-26: New assets received and integrated

This update supersedes earlier screenshot availability entries above.
- [x] SolarIQ mobile: solar analyzer, billing, battery health, installer analyzer (three modes), roof analysis, chatbot, notifications, optimization, device management and splash screen.
- [x] SolarIQ Admin: login, dashboard, OEM creation and tariff configuration; OEM: login, user list and user detail analytics. Reviewed crops remove desktop/browser chrome.
- [x] LabLink: user home, test selection, checkout and admin capture.
- [x] Store: privacy-conscious crop of the customer management summary.
- [x] 555: retained existing sign-in evidence and live link; remains second in project order.
- [ ] POS: previous screenshot was removed; no new POS screen was supplied. Existing Figma prototype is linked and the workflow is explicitly illustrative.
- [ ] 555 internal spreadsheet/ledger evidence: not supplied.
- [ ] Original captures containing account/contact information or credentials (OEM-Details, OEM-Page, Profile, User-Page, settings, store customer list) and the LabLink video are excluded from public display and Git via narrow ignore rules; originals remain local. Use redacted versions only if needed later.

## 2026-12-26: Evidence presentation and responsive QA
- [x] Real mobile screenshots displayed in multi-screen project previews, with no fabricated app interface.
- [x] SolarIQ and LabLink have keyboard-accessible screenshot enlargement and previous/next controls.
- [x] Silent WebM walkthroughs created from reviewed screenshots, with matching WebP posters. No raw account recording is published. Regenerate via `node scripts/generate-walkthroughs.mjs`.
- [x] Desktop (1440px), mobile (390px), and tablet home (768px) checked in browser. All ten primary routes rendered without horizontal overflow at 1440px and 390px. SolarIQ modules, portal selection, mobile menu, quality filters, theme switching, gallery navigation and both videos were checked.
- [ ] Delivery through the external contact mail provider not exercised with a real message. Required-field validation and API tests checked.
- [ ] No new POS or internal 555 screen supplied; remaining screenshot requests unchanged.

## Updated project presentation
- [x] SolarIQ: 19 actual mobile/Admin/OEM captures included in 92-second annotated video. Repeated team labels removed; personal frontend contribution remains separately identified.
- [x] LabLink: peer project details streamlined; patient app, test selection, checkout and administration are shown in 19-second annotated video and feature explorer.
- [x] 555 and Butt Sanitary: implementation narratives reviewed against the local frontend code, with 7 and 6 interactive feature explanations respectively. Both have 29-second videos with the existing genuine capture and clearly labelled illustrative workflows.
- [ ] User will upload additional 555 and Butt Sanitary screenshots to src/assets. Map them to the appropriate feature in src/content/feature-stories.ts and update scripts/generate-walkthroughs.mjs only after reviewing for private data. Regenerate specific videos with `node scripts/generate-walkthroughs.mjs 555-management-system store`.
- [x] Browser checked four video player durations and feature navigation; mobile store screenshot viewer opened successfully.
