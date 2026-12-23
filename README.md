# Maida Kosser portfolio

The static homepage runs directly in a browser. Run `vercel dev` from this directory for the full site with the Node.js contact endpoint. Opening the HTML file directly prepares a draft in the default email app. Only the hosted route submits to FormSubmit.

## Structure

- `index.html` contains the semantic page content, project dialogs, credentials and form.
- `style.css` and `portfolio.js` handle the hero, loader, navigation and theme.
- `styles/sections.css` and `scripts/sections.js` handle the content sections, filters, dialogs and contribution timeline.
- `scripts/activity-data.js` contains a dated snapshot of public GitHub contributions. The grid is historical and does not update automatically.
- `styles/profile.css` and `scripts/profile.js` style the About journey and manage credential previews, zoom and the animated toolkit. Original credential artwork is stored in `assets/credentials/`.
- `scripts/motion.js` renders the pointer glow and fading canvas trail for fine pointers with motion enabled.
- `scripts/contact.js` manages validation feedback and submission state.
- `api/contact.js` validates same-origin JSON and returns an allowlisted payload. The browser submits it directly to the fixed FormSubmit address and checks the provider receipt. The site has no message database. The provider and Gmail process the messages. Throttling is per running instance and resets on a cold start.
- `assets/` contains the portrait, project captures and skill icons. The Outfit font license is in OFL.txt.

## Checks and release

Run `node --test tests/contact.test.js` with Node 22. These validation tests send no email.

Deploy from the repository root using Vercel with no framework or build command. The GitHub default branch is frontend. Vercel production tracks frontend with automatic domain assignment. Check the homepage, download link, mobile menu and form after deployment. Confirm a test notification in Gmail before announcing the site.

The form retains the message and offers an email draft if the endpoint is missing or the provider does not confirm delivery. A timeout can occur after email has arrived. Check the inbox before retrying. Changing the mailbox requires a new FormSubmit activation. Never add SMTP passwords or other credentials to the frontend.


## Project media

The store dashboard uses a temporary demo database. SolarIQ shows the original React Native splash component rendered with React Native Web. The 555 sign-in screen, POS catalogue and Phishing Detection homepage are local UI captures. LabLink uses a workflow summary because the public repository did not include screen images. Keep private repository links and real customer records out of public previews.
