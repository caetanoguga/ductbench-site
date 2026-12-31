# Technical correction — privacy canonical tags (Topic 5.2)
Two HTTPS policy pages lacked canonical tags at the last live check. Their actual source files were not included in Phase 1, so we intentionally did not recreate or replace them.

In the existing source for https://ductbench.com/privacy/, add the following in its existing <head> if no canonical is present:
<link rel="canonical" href="https://ductbench.com/privacy/">

In the existing source for https://ductbench.com/privacy-choices/, add:
<link rel="canonical" href="https://ductbench.com/privacy-choices/">

Check the final preferred paths and any existing canonical before editing. If the template renders another canonical, update that instead of adding a duplicate. Preserve all policy text and existing settings. Do not canonicalize the two distinct pages to each other. Confirm each HTTP variant redirects correctly and each HTTPS page serves its intended content. Privacy pages do not need to appear in this marketing sitemap. If you send the current website source containing both pages, Marketing Lead can prepare a precise patch.
