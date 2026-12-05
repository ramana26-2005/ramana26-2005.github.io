# Ramana S — Engineering Portfolio

Static HTML/CSS/JavaScript portfolio adapted from the supplied editorial reference template. No npm dependencies or backend required. Keep the original reference attribution and confirm permission before publishing the adapted design.

## Run locally
Open `index.html` directly, or run `python -m http.server 8000` in this folder and open `http://localhost:8000`. VS Code Live Server is another option.

## Deploy to GitHub Pages
Create a repository, upload the **contents** of this folder, and choose Settings → Pages → Deploy from a branch → main / (root). The site uses relative asset paths. No secret keys are needed.

## Content and assets
- Latest supplied résumé, the latest supplied crossed-arm professional photograph (unchanged, used for the hero and decorative ID card).
- Five selected projects. Network and Expense Tracker use supplied screenshots. Student Portal, OpenCart and irrigation use generated concept illustrations; sample results and wiring shown are not actual evidence or construction instructions.
- Nine certificate images (seven existing and two Anthropic credentials); Verilog image rotated upright. Internship and research presentation have separate entries.
- GitHub profile/repository links, not a fabricated activity graph. Network repository URL not supplied.
- Contact form opens an email draft; it does not send a message or collect data on a server.
- Credential and repository links are not independently validated online. Obtain Ramana's consent before publishing the résumé and certificate images, which include personal information. The decorative ID card is not an official student ID.

## Files
`index.html` — content; `style.css` — reference styles and adaptation; `script.js` — mobile navigation, filters, role typing, preview dialog and email interactions. `assets/` holds local images and `Ramana_S_Resume.pdf` is the résumé download.

## Version 4.0
- Responsive hero and fixed-header clearance; the supplied portrait and credentials remain unchanged.
- Compact skills layout with technology icons from the pinned Devicon CDN (v2.16.0) when reachable, and local text/symbol fallbacks. Timeline uses category icons rather than unverified institution logos.
- Centred final rows, project detail disclosures, clearer Expense Tracker crop (full original remains in the viewer), and highlighted Azure/NPTEL Elite credentials.
- GitHub navigation and profile card: the public API supplies actual public-repository and follower counts when available. If offline, rate limited, or unavailable, counts stay blank (—), and the four supplied project links remain visible. No credentials or tokens required.
- The static portfolio works offline; remote fonts, logos and GitHub counts are optional. External links, live GitHub results and email delivery should be tested on the published site.

## Version 4.1 — Anthropic credentials
- Added Claude Certified Developer - Foundations (4 December 2026–4 December 2027) and Claude Certified Architect - Foundations (3 December 2026–3 December 2027), with original uploaded WebP images, AI filtering and the Credly links printed on the certificates. Individual badge links have not been independently verified.
- Added 13 foundational AI skill entries based on Anthropic's published badge descriptions, not claims of project or employment experience. Sources: https://www.credly.com/org/anthropic/badge/claude-certified-developer-foundations and https://www.credly.com/org/anthropic/badge/claude-certified-architect-foundations .
- Updated the credential count to nine, about/current focus, rotating role and contact summary. The résumé PDF and all existing images and project content remain unchanged.
- To update the existing GitHub Pages repository, upload index.html, style.css, script.js, README.md and the two new WebP files inside assets/certificates/. Commit to main; the existing Pages configuration will redeploy.
