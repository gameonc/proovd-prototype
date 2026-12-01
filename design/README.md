# PROOVD — The Athlete's Archive

**Date:** 2026-12-02. **Status:** `1.1-candidate`, on the existing draft design branch. This is a marketing and record-presentation prototype, not a production launch or a commerce implementation.

The original page needed a stronger visual hierarchy and a clear relationship between the physical item, athlete story, and item record. This revision preserves the recovered linked-O wordmark and the existing ink/bone/gold identity, introduces actual Adobe typography, and makes that direction reusable across channels.

## Review the work

- `../home/index.html`: responsive homepage with a clearly illustrative, keyboard-operable sample-record dialog.
- `brand-board.html`: campaign, editorial, record, packaging-insert, and presentation studies.
- `proovd-fonts.js`: tested progressive-font recipe scoped to PROOVD surfaces.
- `share-card.html` and `../home/og.jpg`: current 1200×630 social-share master and rendered export.
- `cld-tokens.css`: semantic starter and a complete adapter for CLD Freight's existing dark identity.
- `creative-brief.yaml`: reusable brief template, not an assigned Work Desk job.
- `asset-manifest.json`: actual source assets and Adobe font-project facts.
- `AUDIT.md`: candid findings, fixes, and remaining production inputs.
- `validation.json`, `board-validation.json`, `share-and-token-validation.json`: source-matched local checks and their limits.

Serve the repository with any static web server and visit `/home/` and `/design/brand-board.html`. The existing worker/demo routing remains authoritative. The demo is an existing separate experience; this change does not rebuild it.

## Typography and image treatment

The published Adobe project is `oqu7htv`, supplied through `https://use.typekit.net/oqu7htv.css`:

- `ivypresto-display`: 400 normal and italic, short editorial headings.
- `acumin-pro`: 400 and 600, body, controls, metadata, and records.

The hosted stylesheet currently uses `font-display: auto`. The homepage keeps readable fallback families and adopts Adobe families after all four requested faces load. Font failure was tested. The normal Adobe stylesheet can still delay first paint; this is a font-family fallback strategy, not a measured immediate-paint guarantee. No font binaries are redistributed here.

The existing wordmark and jersey concept are embedded unchanged so this candidate can be reviewed portably. CSS controls framing and text contrast. The jersey remains labeled AI-generated concept artwork. Use actual rights-cleared item photography and responsive derivatives for offered inventory; this placeholder is not evidence or available stock.

## Shared standard and authority

Read the canonical [CLD Design Bible](https://github.com/gameonc/LacVault/blob/main/06-Content/CLD%20Design%20Bible.md), version `1.1-candidate`, and the existing CLD Creative Studio OS before adapting this system. PROOVD's expression is one worked example. Other brands retain their own palettes, type, and user needs; the Freight adapter preserves its existing charcoal/slate/amber direction.

The Bible supplies reference rationale, component/state contracts, channel rules, and a verification format. This repository contains implementation examples rather than a competing copy of the full Bible. Engineering-specific guidance remains in the [existing engineering review](https://github.com/gameonc/proovd-engineering/pull/48).

## Completed validation and practical limits

Local Chromium rendered the homepage at 320, 360, 390, 768, and 1440 CSS px with no horizontal overflow. All 12 named checks passed: layout, dialog open/Escape/focus return, mobile navigation and resize reset, FAQ, keyboard skip link, font-failure/reduced-motion behavior, and no-JavaScript navigation/record fallback. Four Adobe faces loaded. There were no JavaScript page errors.

axe-core 4.14.1 returned zero automated violations at 1440 and 390. Image-background contrast remained a manual-review item; visual inspection led to a stronger mobile scrim and a consistent backing for the desktop concept caption. This is not a complete WCAG-conformance claim. The application board was checked at 320, 390, 768, 900, 1024 and 1440 with the four Adobe faces loaded and with fonts blocked. Text-range clipping, selected content collisions, and page overflow were absent in the tested matrix; the 390 px text-spacing override also passed. The receipt separately records a final color-only change and its 768 px spot check. The earlier page-width-only test did not detect clipping inside fixed artwork canvases.

Full assistive-technology coverage, other browsers/real devices, field Core Web Vitals, and the existing Next application's build and backend behavior were not evaluated by these static-page checks. No inventory, verified authentication, ownership, paid checkout, or working packaging QR code was created. The code stays in the existing draft PR; production deployment is a separate release step.

## Next production inputs

The strongest next creative input is one real collectible: front/back/detail/condition photographs and the athlete's permitted account. Recover or review a proper vector logo master for production print. Build actual channel templates from the reviewed compositions, preserving editable masters and source/rights records.

Use the existing Work Desk and Creative Studio workflow. There is no new task board, scheduler, or automatic agent-adoption mechanism in this change.
