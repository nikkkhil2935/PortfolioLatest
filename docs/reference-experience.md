# Reference experience adaptation

Reference: https://kartiksabale.com/. Successful GitHub Actions browser and REA evidence from December 6, 2026, run 47699099201, artifact 16008213537. A fresh audit run 47907436190 received HTTP 403. The reference desktop capture from the earlier run also encountered a browser challenge. On December 8 IST, a separate Vercel sandbox retrieved the public stylesheet (https://kartiksabale.com/assets/index-DPePO4T5.css) and inspected its layout rules; its headless browser again received HTTP 403. Responsive grid measurements are therefore based on published CSS, not a newly rendered desktop screenshot. No third-party code, photos, graphics, or proprietary font files are copied.

## Confirmed mobile design measurements
- Grid starts 8px from viewport edges, with 8px gaps; cards use 16px radii and 12px content padding.
- Reference avatar island: 229 × 44px, 32px avatar, 12px bottom clearance.
- Font roles: dot-matrix headline and clock, monospace labels, display titles, sans-serif body. Implementation uses Doto, Geist Mono, Georgia, and DM Sans as alternatives to the reference's Ndot 57, Lettera Mono, NType 82, and DM Sans roles.
- REA observed same-origin routes /projects, /story, /content and an email-based Hire me control. Those routes map to Nikhil's existing information, preserving legacy paths with redirects.
- Homepage has intro, portrait, status, theme, works, contact, about, journal, resources, tools. Keep the original full-color portrait and shorter mobile intro requested by Nikhil.

## Published responsive layout
- 640px+ portrait tablet: four equal columns, six rows, intro and portrait side by side; tools full width.
- 640px+ landscape: five unequal columns (35:11:20:10:24), six rows, bottom journal/resources/tools band.
- Aspect ratio 1.9:1 and wider: six equal columns and four rows.
- Gap increases to 10px at 640px and 14px at 1800px. Headline scales with the card's inline width and viewport height.
- The mobile intro is intentionally shorter than the original's 44svh rule to satisfy the owner's explicit request. Original photo colors remain intact.
 
## Adaptation, not verified parity
- Secondary page surfaces, shared navigation, journal graphics, animated icon rail, hover and menu transitions are independent approximations.
- Rendered desktop verification, secondary page layouts, precise animation curves, outbound tab behavior, and full pixel parity need successful rendered observations or user-provided recordings/screenshots. No claim of exact matching.
- Existing portfolio data, project descriptions, résumé details, and external personal URLs are preserved. Generic X/YouTube links are not added to the visible UI because personal profile URLs are not verified.
- Use the Reference experience audit (REA) workflow for new captures and Portfolio quality for route and accessibility regression checks.
