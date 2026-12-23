# Maida Kosser portfolio

The static homepage runs directly in a browser. Run `vercel dev` from this directory for the full site with the Node.js contact endpoint. Opening the HTML file alone supports design previews only.

## Structure

- `index.html` contains the semantic page content, project dialogs, credentials and form.
- `style.css` and `portfolio.js` handle the hero, loader, navigation and theme.
- `styles/sections.css` and `scripts/sections.js` handle the content sections, filters, dialogs and carousel.
- `scripts/activity-data.js` contains a dated snapshot of public GitHub contributions. The grid is historical and does not update automatically.
- `scripts/contact.js` manages validation feedback and submission state.
- `api/contact.js` accepts same-origin JSON requests and forwards to a fixed FormSubmit mailbox. The site has no message database. The provider and Gmail process the messages. Throttling is per running instance and resets on a cold start.
- `assets/` contains the About photo and skill icons. The Outfit font license is in OFL.txt.

## Checks and release

Run `node --test tests/contact.test.js` with Node 22. These tests use a mock mail provider and send no email.

Deploy from the repository root using Vercel with no framework or build command. The production branch is frontend. Check the homepage, download link, mobile menu and form after deployment. Confirm a test notification in Gmail before announcing the site.

The form will retain text if delivery is uncertain. A timeout can occur after email has arrived. Check the inbox before retrying. Changing the mailbox requires a new FormSubmit activation. Never add SMTP passwords or other credentials to the frontend.
