> Historical audit of candidate v1.1. Candidate v1.2 changes the copy to the founder's whole-item tokenized ownership target. Its fresh `validation.json`, `board-validation.json`, and `share-and-token-validation.json` cover that exact revision. The original v1.1 source and receipts remain in commit `db038391c06edf291759f492bcb2d22235af808b`.

## Whole-item demo audit — 2026-12-02

A later founder request extended the new design into the existing collecting demo. The initial implementation's shipped-item ownership flow and authentication claims were replaced with an explicitly simulated vaulted ownership, transfer and redemption journey. The independent audit found and reproduced a stale-tab ownership overwrite; generation/revision synchronization and modal-close refresh corrected it, including reset resurrection. A missing arrow glyph and portrait crop were also corrected.

Full details and exact tested/final source hashes: [DEMO-AUDIT.md](DEMO-AUDIT.md) and [demo-validation.json](demo-validation.json). These results apply to the browser simulation only. The earlier homepage, board and Bible audit below remains a historical record of those deliverables.


# PROOVD design audit — 2026-12-02

## Verdict

Keep the art direction. The initial package had a strong homepage opening and a coherent type/palette choice, but the reusable applications and Bible were less complete than the presentation implied. A real tablet-layout defect, legacy social image, and weak document composition needed correction.

## Inspected baseline

- Prototype branch commit: b840c175be605b47feba63d44c0c9670e2bcc9e8.
- Engineering guidance commit: 3b5b5c1a26448ec8f44936fb1ef5b29ce2b1994f.
- Canonical knowledge commit: ce8fc815036af47e3d0060a353f4d436651af379.
- Original PDF: 27 pages; SHA-256 dcd244e7c1686c545823a78ebf9c80071d91fbbd2833022f7f38c2e510540d12.
- Review included actual desktop, mobile and tablet renders, source, record interactions, board artwork geometry, share metadata and the exported PDF.

## Findings and corrections

1. **High: clipped application content at tablet widths.** At 768 px, three 212 × 265 px art frames held 389 px of editorial content and 399 px of record content. Campaign text overlapped the logo. At 900 px the record status could still be cut off. The original page-width check missed this because the panels hid overflow. Corrected with appropriate three/two/one-column breakpoints and typography scaled to the artwork canvas. Retest checks text bounds and collisions, not only document width.
2. **Medium: weak slide and insert geometry.** The slide had no standard aspect ratio and its folio could overlap its heading. Forced insert columns exceeded the 320 px page. Corrected to 16:9, with a flow-based folio and a narrow-screen stacked insert. The 4:5 social canvases remain intact.
3. **Medium: social-sharing brand drift.** home/og.jpg still used a typed serif PROOVD name and an old “Real items” headline over the concept photo. Replaced the draft asset with a 1200 × 630 rendered HTML share card using the recovered linked-O mark, current type/headline and explicit concept status. Public social previews remain unchanged until the branch is released.
4. **Medium: the Bible read like an implementation manual.** Sparse continuation pages, a split reference table, three pages of CSS inside the narrative, and a tiny record screenshot made the first PDF feel automatically assembled. Revised the publication into logical chapter groups, an intact reference register, visual foundations, a full-size record study, and linked code appendices; added PDF outline navigation and isolated screen styles from print.
5. **Medium: reuse instructions were incomplete.** Added proposed measurable web-logo clear space/minimum, specific candidate channel canvases, asset pointers, a Paper surface token, and a font-gating recipe that retains the fallback until all four selected faces load. Tested that the PROOVD font gate does not replace Freight's existing typography or inverse colors. Clarified that a normal Adobe stylesheet may still delay first paint; no instant-render or field-performance result is claimed.
6. **Polish: repetitive decoration and internal production copy.** Reduced the mobile decorative 25 panel so the record information appears earlier. Added the actual mark to the record-explainer artwork. Moved the effect of internal production instructions out of the editorial/insert face and used original brand copy; concept labels remain in the appropriate captions.

## Retest and evidence

| Area | Completed result | Durable receipt |
|---|---|---|
| Homepage | All 12 named layout/behavior checks passed; four Adobe faces loaded; zero page errors; zero automated axe violations at 1440 and 390 px | [validation.json](https://github.com/gameonc/proovd-prototype/blob/db038391c06edf291759f492bcb2d22235af808b/design/validation.json) |
| Application board | Six widths: 320, 390, 768, 900, 1024 and 1440 px, each with Adobe fonts and blocked-font fallback; no artwork text clipping, tested element collisions or page overflow. The 390 px text-spacing override passed | [board-validation.json](https://github.com/gameonc/proovd-prototype/blob/db038391c06edf291759f492bcb2d22235af808b/design/board-validation.json) |
| Final record-card color | The only post-matrix change was #171813 to #000 behind the supplied black-backed logo. Reversing that declaration reconstructs the tested source hash. A fresh 768 px check with all four Adobe faces loaded also passed | [board-validation.json](https://github.com/gameonc/proovd-prototype/blob/db038391c06edf291759f492bcb2d22235af808b/design/board-validation.json) |
| Social share and font reuse | Exported 1200 × 630 with four loaded Adobe faces. PROOVD uses Adobe after loading and Georgia on failure; Freight retains its own font-family and inverse colors | [share-and-token-validation.json](https://github.com/gameonc/proovd-prototype/blob/db038391c06edf291759f492bcb2d22235af808b/design/share-and-token-validation.json) |

The original matrix inspected page width but missed overflow hidden inside artwork. The revised checks inspect text ranges and relevant element intersections within the actual canvases. This is targeted evidence, not a claim that every possible content length or assistive technology has been tested.

The revised Bible is maintained at the [canonical LacVault path](https://github.com/gameonc/LacVault/blob/main/06-Content/CLD%20Design%20Bible.md). The working implementation remains in [prototype PR #9](https://github.com/gameonc/proovd-prototype/pull/9), with PROOVD guidance in [engineering PR #48](https://github.com/gameonc/proovd-engineering/pull/48). Both are draft reviews.

## What remains

The homepage is still much stronger photographically in its first screen than below it. A real founder/athlete image, an exact collectible, close-up details and a permitted specific story would supply the missing material. A larger collection of synthetic decoration would not resolve that content gap.

The package remains a candidate visual system. It does not include an approved vector identity, completed editable Adobe Express/InDesign masters, production packaging, verified real inventory, or a launched purchase workflow. Other portfolio chapters define directional profiles; they are not complete brand identities for every company.

The audit did not test the existing Next backend, public deployment, assistive technologies, real devices or field Core Web Vitals. Source-matched receipts accompany the fixes. There is no synthetic design score or full accessibility-conformance claim.
