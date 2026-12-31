# Marketing Lead — implementation queue for Luiz
Keep website changes, App Store releases, marketing publication and measurement implementation separate. No live action without Luiz's review.

| Workstream | Next concrete deliverable | Dependency | Stage |
|---|---|---|---|
| 5 Technical SEO | Phase 2 website files; Search Console verification, privacy canonical patch, redirect/404/mobile audit | deployment and missing policy sources | partially prepared |
| 6 Organic content | five new pages, existing calculator/takeoff expansion, internal links and sitemap | approval, live QA | prepared |
| 7 App Store | current listing audit, revised name/subtitle/keyword/description draft and real screenshot sequence | current production release, listing text and confirmed pricing/limits | next |
| 8 Content and video | MKT-002, authentic 60-second demo of sizing from CFM, platform captions and schedule | actual production recording from Luiz | brief below |
| 9 Analytics | event dictionary, conversion dashboard and tracking QA | confirm analytics provider/consent and current app source | specification below |
| 10 Paid | small test plan for high-intent search and Apple Ads; compare cost per activated user | working attribution, budget approval | hold spend |
| 11 Partnerships | shortlist of HVAC creators, trainers and industry sites; personalized outreach drafts | relevance research and approval | prepare next |
| 12 Retention | first-task onboarding, revisit prompts, email sequence drafts | current onboarding, permitted communications/consent, product review | prepare next |

## MKT-002: size a duct from CFM
Goal: drive app downloads and successful first sizing tasks. Audience: field HVAC techs and installers.
Hook: “Have the target CFM? Here's how I check a duct size before choosing what to install.”
0–5 s: hook over genuine app opening/sizing screen.
5–15 s: choose the production sizing workflow; enter job-specific CFM provided by Luiz.
15–35 s: select actual duct shape/material and velocity settings supported in the production release; let actual live result render.
35–50 s: review real result, including only available values; explain why the job's friction, pressure and fit still need checking.
50–60 s: “Download DuctBench and try your first duct sizing calculation.” Use actual recording and approved logo. No price or entitlement claims.
Recording needed: uninterrupted production iPhone screen capture from first launch or actual Tools menu through result. Hide customer/project identifiers; use a non-sensitive real test input inside DuctBench. Do not use generated app screens, outputs, or sample numbers. Final edit and captions require Luiz's approval.

## First four weeks — organic content draft
- Week 1: publish the approved website guides after QA; repurpose already-approved MKT-001 clip/links with updated captions, review before publishing.
- Week 2: MKT-002 first sizing demo plus short follow-up on checking the result; add approved source link in calculator page only after final video is live.
- Week 3: round vs rectangular and joist-bay clearance guides; authentic product recording for clearance, if provided.
- Week 4: return duct sizing and flex installation considerations; authentic video or screenshot(s) only if available; trade outreach drafts.
Aim for two useful posts per week, not a mandatory quota. Use a clear task-specific CTA and consistent DuctBench naming. No new pricing claims, testimonials, or invented field results.

## Measurement specification — proposed event names, not implemented
| Event/metric | Trigger | Definition |
|---|---|---|
| app_store_cta_click | user activates an App Store link on the website | count/unique sessions by page, placement and approved campaign; a click is not a download |
| first_time_download | App Store analytics | actual first-time downloads, segmented only where platform data supports it |
| app_first_open | app successfully first opens | deduplicate by approved pseudonymous installation/account identifier |
| first_duct_sizing_completed | first successful result from the production duct sizing workflow | count one per new eligible user; don't count button presses/errors or website calculator use |
| sizing_activation_rate_7d | first successful sizing within 7 days | numerator: eligible new users completing within 7 days, denominator: observable new-user cohort with full 7-day window |
| retained_active_7d / 30d | meaningful app activity on specified return day | denominator: cohort with complete window; define day and event consistently |
| first_paid_subscription | first confirmed entitlement activation through authoritative billing | report paid conversion separately from trials and complimentary access |

Collect only minimum non-sensitive event properties. No customer names, job addresses, photos, notes, raw duct inputs or project files. No new analytics code until provider, privacy/consent and configuration are confirmed. Attribution across web, App Store and app is not assumed; account for platform reporting thresholds, time windows and unattributed traffic. Validate event counts, deduplication and test/employee exclusions prior to any advertising. Use the existing GSC baseline (3 clicks, 171 impressions, 1.8% CTR, average position 41.1; 11 indexed URLs, 7 excluded) and record a comparable post-launch date range rather than interpreting changes as causal.

## Approval checkpoints
1. Luiz reviews/upload website incremental files.
2. Marketing Lead verifies live pages and sitemap. Luiz submits/validates GSC (or explicitly authorizes account interaction).
3. Luiz confirms app release/entitlements, provides App Store screenshots and actual screen recording; prepare ASO and demo for approval.
4. Developer verifies tracking approach, then deploys and tests with authorization.
5. Marketing Lead brings a paid experiment budget, targeting, measurement and stop criteria for Luiz's explicit approval. No ad spend now.
