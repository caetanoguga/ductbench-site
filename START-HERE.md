# DuctBench Phase 2A — Website SEO & organic acquisition
Prepared for Luiz's review, December 30, 2026.

## Upload scope
This is an incremental update to the website already verified after Phase 1. It is not a complete website or a new application build. Back up your current site before deployment. Copy only the files inside website/ into the same public website root, retaining all existing CSS, scripts, media, privacy policies and hosting configuration. If your latest source has changed since Phase 1, merge the provided website-seo-phase2.patch rather than overwriting newer work; check it first. Do not upload the planning files in the ZIP.

### New guides (five)
- check-undersized-ductwork.html
- round-vs-rectangular-duct-sizing.html
- flexible-duct-sizing-guide.html
- return-air-duct-sizing-guide.html
- duct-velocity-and-friction-rate.html

### Updated files (four)
- index.html: improves calculator link wording and adds links to each field guide.
- hvac-duct-sizing-calculator.html: links the new guides; preserves calculator, actual video and existing content.
- sheet-metal-duct-area-takeoff.html: adds an order-review checklist and sizing/clearance links; preserves existing tool and copy.
- sitemap.xml: 12 preferred HTTPS marketing URLs, including all seven existing ones and the five new ones.

## Deployment and verification
1. Review these files first. Retain the existing approved design and all assets. Stage or preview them with existing CSS/scripts. All new pages reuse existing authentic website images only where already supplied by the site's verified guides; there are no generated visuals or new worked examples.
2. Deploy all nine files together. Use the existing hosting workflow; confirm that extensionless routes serve the matching HTML and that no new link returns a 404. Check desktop and mobile display.
3. Check every destination in sitemap.xml opens, serves the intended page, has exactly one self-referencing HTTPS canonical, and is not unintentionally noindexed. Test both sample job links, the existing 600 CFM / 600 FPM calculator input (the Phase 1 live result was 13.54 inches), the approved demo and each download CTA. Confirm the new guides' images load.
4. Review existing robots.txt (Phase 1 live check found Allow: / and the correct sitemap declaration; no replacement is supplied). Submit or re-submit https://ductbench.com/sitemap.xml in the Search Console property. Inspect the homepage, calculator and new URLs, then request recrawl for key updates if appropriate. Indexing is not guaranteed.
5. Confirm HTTP paths redirect permanently to equivalent HTTPS URLs, preserving paths/query strings; Phase 1 confirmed one HTTP path reached HTTPS, not its status code. Do not alter hosting redirects with this upload.
6. Review privacy-canonical-instructions.md separately. Do not replace privacy policies.
7. Send the live URL/deployment confirmation back to Marketing Lead for a fresh QA pass.

## What is NOT in this upload
App telemetry or analytics snippets, revised App Store listing, ad campaigns, privacy page files, new videos, new visual assets, or hosting rules. Those need separate verification/approval. No live changes or publication have been made.

## Quality checks
Local structural checks validate sitemap uniqueness, one title/H1/canonical per changed marketing HTML page, valid intended internal destinations, CTA destination, and unchanged calculator form/script. Full rendered and network tests require the real website assets and staging/live hosting. New content is based on the verifiable existing website workflow and general field considerations, without new feature availability, pricing, compliance or performance claims. Luiz should review technical copy before publishing.
