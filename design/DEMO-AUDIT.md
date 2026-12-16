# PROOVD demo independent candidate verification

Date: 2026-12-02. Environment: local headless Chromium 158.0.8127.0; browser simulation only.

## Tested source

SHA-256: `713be194742c7948aa3b53d7b6b80f4b9a36459552da4e1a025ec45816d1d2db`
Source: `index.html`; authored source the authored template used to produce `index.html`.

## Executed result

All four viewport journeys passed: 320×720, 390×844, 768×1024 and 1440×1000. Fifteen recorded layout/journey checkpoints per viewport, 60 total, with additional state and UI assertions at each step. No page errors. No horizontal page, phone-screen or dialog overflow at those checkpoints.

Adobe font families loaded at390 and1440. Adobe requests blocked at320 and768. Reduced-motion mode used in all four full journey runs.

Validated through visible UI:
- Fresh discovery; public tap and legacy public hash remain read-only for ownership/payment/custody.
- Native dialog close/Escape and focus restoration; keyboard token flip; background controls not reachable through Tab while modal. Native Chromium may move focus to browser chrome/body between Tab cycles, which is not background-control activation.
- Record tabs operate with arrow keys and End.
- Intake REVIEW blocks collecting; resolving PASS admits to demo vault.
- Sample account gate; simulated payment failure issues no token.
- Refreshing pending payment leaves it pending, unowned and unissued until explicit demo resume.
- Collection assigns token to sample holder while physical item remains vaulted.
- Transfer invitation locks token; cancellation restores original holder; previewing recipient does not assign ownership.
- Only recipient acceptance transfers; old-holder transfer/redemption controls disappear.
- Redemption locks transfer; seal mismatch retains item and lock across reload.
- Holder cancellation restores token while item remains vaulted.
- Seal PASS does not ship; token must retire before dispatch.
- Retired token persists through transit/delivery; public record remains readable afterward.
- Cancelled restart preserves state; confirmed restart clears collection/activity to prepared fixture.

Sixteen axe4.14.1 automated scans (discover, token dialog, collection and fulfilled at four sizes) returned zero violations for selected WCAG A/AA2.0/2.1/2.2 tags. Image contrast requires manual review; these are scoped checks, not full accessibility certification.

## Found and corrected during review

The former holo definition-list semantics were corrected by root. A cross-tab data regression was reproduced in713be194's predecessor: stale dialog tab navigation overwrote Alex's token with the previous holder and lowered revision6 to4. Root added generation/revision guards and modal-close synchronization. The exact reproduction now passes: Alex/revision6 survives stale-tab navigation. A reset during another tab's dialog also propagates the new generation without resurrecting ownership. LocalStorage is still not a production transactional store.

## Final visual patch verified

Root replaced unsupported northeast glyphs with inline SVG and improved the portrait art crop. Final assembled source SHA-256: `19a7987ff164e8d6d01a3015d680f33e9d65aafeb13d6e339be8a2c0670f0278`. Seven scoped checks passed on that source: 390px discovery, holo front and back without overflow, normal-motion pointer tilt, all record tab ArrowLeft/ArrowRight/Home/End keys, wallet with SVG arrow, and1440px discovery. All four Adobe faces were observed loaded and no page errors occurred. Screenshots refreshed for those checkpoints. Visual review confirms the arrow renders and the holo now shows the jersey clearly.

The full60-checkpoint lifecycle suite and16 axe scans belong to the earlier713be194 source; the final patch changed SVG and image framing only. Do not report those entire suites as rerun against the final SHA.

## Evidence

- `demo-audit/check_candidate.py`: executed browser flow and axe checks.
- `demo-audit/candidate-browser-results.json`: results matched to source hash.
- `demo-audit/check_tabs.py`: stale modal navigation and reset-generation repro.
- `demo-audit/candidate-cross-tab.json`: both regression checks passed.
- `demo-audit/check_final_visual.py` and `demo-audit/final-visual-results.json`: final SVG/crop scoped check with normal motion and all tab keys.
- `demo-audit/candidate-{320,390,768,1440}-{discover,holo,record,wallet,redemption,fulfilled}.png`: captured checkpoint screenshots.

No payment processor, wallet, chain, NFC tag, physical vault, shipment or production deployment was exercised.

## Maintained repository regressions

After the final visual patch, the repository's replacement `tests/collecting.cjs` passed all four viewport journeys and both stale-tab/reset regressions against final source `19a7987ff164e8d6d01a3015d680f33e9d65aafeb13d6e339be8a2c0670f0278`. These browser runs block external requests and use reduced motion. The 13 dependency-free transition tests passed. The independent audit scripts and screenshots above are session evidence; the complete JSON result is preserved in `design/demo-validation.json`, and the maintained browser/state scripts are in `tests/`.
