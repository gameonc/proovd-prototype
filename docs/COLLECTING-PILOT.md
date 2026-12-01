# PROOVD collecting demo — whole-item ownership

Updated 2026-12-02 (Asia/Jakarta). **Implemented browser simulation; production pilot remains a PLAN.** The founder's current target is preserved in [the business direction record](https://github.com/gameonc/proovd/blob/195fcea397e83b9ee427411b5c075b2c2d541bb8/00_current/03_tokenized_memorabilia_target_v1.md). This document supersedes the November tag-first shipped-item demo journey. It does not change commercial terms or select a production chain.

## Purpose and scope

Make the intended collecting experience understandable with one illustrative item. One whole jersey corresponds to one sample ownership token. The collector can hold or transfer that token while the jersey remains vaulted, or request physical delivery. The public story survives redemption.

The existing `index.html` remains the demo entry point. It is a complete static page; no second app, database, wallet provider or payment integration was created. All actions are labeled **Demo · simulated**. The demo collects no email, card details, private key, delivery address or real signature. A prepared fixture represents completed intake and vault admission; it is not evidence that a real item passed inspection.

## Simple journey

1. **Discover:** see one sample jersey and open its public story.
2. **Collect:** create a sample account, review the illustrative $750 amount and simulate collection. That amount is not an approved pilot price or a live offer.
3. **Collection:** see the sample token holder separately from physical custody. The token is in the demo wallet; the jersey stays in the demo vault.
4. **Transfer:** invite the other sample collector, preview their wallet and accept. The current holder is unchanged while acceptance is pending. Physical custody does not change.
5. **Redeem:** request delivery, lock transfer, preview the vault seal review, retire the sample token, then dispatch and complete delivery. A mismatch pauses release. Cancellation is available before retirement.
6. **Read the story:** public story, item details and custody remain visible after redemption. A tap or URL never grants ownership.

The showcase tap opens the retained flip-card reveal. Direct `#r/DEMO-001` and legacy `#r/PRV-0001` links open the record directly. Production NFC should open the story promptly with any card reveal optional; no two-second NFC performance result is claimed by this demo.

The optional **Behind the item** view explains player identity and permissions, continuous signing evidence, shipment, inspection, tag installation, vault admission and separate release approval. Its intake hold demonstrates the no-PASS/no-token rule. Sample staff identities are explanatory fixtures, not real access control.

## State and failure behavior

The demo tracks intake, physical custody, payment, token, current holder, pending transfer and redemption independently. It uses versioned browser storage (`proovd-demo-v5-vaulted`) with a fresh session generation on restart. Legacy shipped-item state is not imported.

- A failed payment creates no ownership or token. Pending payment survives refresh and requires explicit simulation resume.
- A pending invitation locks the sample token; only the named recipient can accept in the sample role flow. Cancellation restores the sending holder.
- A redemption request prevents transfer immediately. Seal mismatch retains the lock and custody. Retirement precedes dispatch. Delivery never reactivates the token.
- Public navigation does not change these business fields.
- Every persisted UI write checks for a newer domain revision or restarted generation. Modal close refreshes stale state. This prevents the reproduced stale-tab ownership overwrite and reset resurrection.
- Browser storage is best-effort, user-editable and not transactional across simultaneous processes. These checks are interaction safeguards, not a substitute for server authorization, database transactions or durable provider reconciliation.
- Storage failure leaves the demo usable in memory and displays the persistence limitation.

The local activity log uses plain demo events and timestamps. It invents no transaction hash, block height, athlete quote, attestation, insurance policy or tracking number. Repeated unsupported actions are rejected instead of duplicating ownership effects.

## Design application

Reuse the published Adobe project `oqu7htv`: IvyPresto Display regular/italic and Acumin Pro regular/semibold. A FontFaceSet gate promotes the Adobe families only after the required faces load; Georgia and system sans remain the fallback. The stylesheet itself can still block initial paint; no instant-font fallback or field performance guarantee is claimed.

The linked-ring original PNG and original concept locker image are embedded unchanged; CSS crops the art to its context. All imagery is labeled illustrative and never used as proof of a real item. Ink/bone, restrained gold, readable material facts, one clear next action and a brief optional foil-card moment carry the existing design standard into the application. The card uses native dialog focus handling and a keyboard-operable flip; reduced motion removes transitions and tilt.

Authoritative visual rules remain [design/README.md](../design/README.md) and the shared CLD Design Bible. The demo adds an application example, not a separate identity or new font project.

## Verification

- `node tests/state-transitions.cjs`: dependency-free transition tests for account/payment/intake gates, owner/recipient rules, duplicate rejection, persistence validation, redemption cancellation/holds, retirement before shipment and no mutation on failure.
- `node tests/collecting.cjs`: Playwright browser regressions across 320, 390, 768 and 1440 px. Requires the existing Playwright runtime; `CHROMIUM_PATH` may select an installed browser. External requests are blocked in this reproducible fallback-font run. Includes full collecting/redemption flow and the two-tab/reset regressions.
- `design/demo-validation.json`: source-matched independent full-flow, loaded/blocked Adobe, keyboard, automated accessibility, overflow and final visual checks. Scopes and exact hashes are recorded, including the final SVG/crop-only follow-up.

These checks do not exercise a payment processor, embedded wallet, token network, physical NFC tag, real vault or carrier. Automated accessibility results are scoped, not full conformance certification.

## Routing and production boundary

The current `cloudflare/worker.mjs` fetches GitHub Pages HTML: the homepage maps to `home/index.html`; `demo.getproovd.com` and the supported main-domain demo paths map to `index.html`. It does not contain an embedded copy of the demo. Changes are prepared on the existing design branch and PR; draft commits are not a claim of live-domain publication.

The real app remains in `gameonc/proovd-engineering/10_landing_page`. Its existing pilot/lifecycle work is being reconciled into [PR48](https://github.com/gameonc/proovd-engineering/pull/48), retaining [PR47](https://github.com/gameonc/proovd-engineering/pull/47) history. Production must bind player evidence, intake PASS, vault custody, verified payment and actual token confirmation before presenting completed ownership. Contract-enforced transfer/redemption behavior, wallet recovery, authenticated tag layout, custody agreements and real end-to-end proof remain release gates.

The pilot target stays 3–5 actual jerseys and ten test participants. A simple interface is the learning surface; paid demand, accountable custody and reconciled physical fulfillment are the business proof.
