# DR-cism-risk — duplicates by meaning and references, domain `risk` (2026-12-28)

120 questions read. 12 rewritten (the maximum), 5 other questions with a reference or title changed. Ids, file names, objectives, types, difficulty and `status: draft` kept. **The 12 rewritten questions have a new situation and a new key: they need a human check.**

## Duplicates found and rewritten

| Rewritten | Same decision as | New point tested |
|---|---|---|
| `cism-2a-restricted-bulletin-supplier` | `cism-2a-before-sharing-indicators` (the rules allow sharing: send it) | The marking forbids it: ask the source for permission |
| `cism-2a-competitor-attacked` | `cism-2a-first-scan-findings` (confirmed flaw, attacks under way, approved procedure: act) | Apply the method of an attack to one's own systems |
| `cism-2a-deepfake-headline-rating` | `cism-2b-director-brings-a-fact` (objection checked: the high rating stands) | Tell a threat event from a source and from a weakness |
| `cism-2a-test-on-hosted-platform` | `cism-2b-only-a-pilot` (everything is approved: start) | What an unannounced test shows about detection |
| `cism-2a-likelihood-of-targeting` | `cism-2a-daily-phishing-likelihood` (attempt settled, tests show the success) | Skills, aim and choice of targets of a threat source |
| `cism-2a-why-pay-for-low-risk` | `cism-2b-license-copies-nobody-uses` (cheapest response within the tolerance); it was also far from objective 2.2.1 | Effect of one control while another stays in place |
| `cism-2b-compare-with-criteria` | `cism-2c-choose-fewer-metrics` (change over time: compare with past values) | Compare each risk with its own criterion |
| `cism-2b-payroll-to-the-cloud` | `cism-2b-acquisition-talks` (assess in the period when one can still withdraw) | Minor changes that add up to a significant one |
| `cism-2b-supplier-access-was-low` | `cism-2a-why-record-assumptions` (revise only the ratings that rest on the false fact) | Which estimate an incident proves wrong |
| `cism-2b-accepted-on-a-false-belief` | `cism-2b-new-finance-director` (the informed owner has decided: record it) | The owner does not know the new facts: ask for a new decision |
| `cism-2b-security-is-your-job` | `cism-2b-signed-above-the-limit` (a named substitute can decide in time) | A case where the security manager is the risk owner |
| `cism-2c-verify-before-closing` | `cism-2a-planned-mfa-counted` (independent test passed: the target becomes the current level) | Work finished, target not reached: the action stays open |

## Near pairs left (limit of 12 reached; to take first in a next pass)
- `cism-2b-harm-without-a-price` and `cism-2b-range-across-tolerance`: more analysis would not change the decision (one asks how to present, the other what to do).
- `cism-2a-payroll-scope` and `cism-2b-hosting-supplier-sold`: a supplier is sold, assess the part that changed (scope, against first subject).
- `cism-2b-score-is-not-an-amount` and `cism-2c-budget-cut-midway`: spend a limited budget on what reaches the tolerance.

Same subject, another decision, left: `cism-2c-average-hides-exposure` / `cism-2b-average-hides-patient-harm` / `cism-2b-equal-averages-unequal-ruin`; `cism-2a-fraud-stopped-by-chance` / `cism-2c-control-works-risk-stays`; `cism-2a-tolerance-against-appetite` / `cism-2c-lower-appetite-cascade`; `cism-2a-who-rates-customer-data` / `cism-2b-owner-without-authority` / `cism-2b-two-heads-no-owner`.

## Decisions used too often
- **Apply a rule, or a decision already taken**: about 20 questions before, 13 now. A rule of the stem gives the answer (7): `before-sharing-indicators`, `first-scan-findings`, `average-hides-patient-harm`, `condition-no-longer-met`, `signed-above-the-limit`, `two-heads-no-owner`, `overdue-action`. The owner or the approver has decided, carry it out (6): `criteria-moved-late`, `orphan-contract-share`, `only-a-pilot`, `updates-end-in-september`, `new-finance-director`, `same-risk-two-responses`. Still a lot: `two-heads-no-owner` and `new-finance-director` are the first to change.
- **Limit the work to the part concerned**: 5 left (`payroll-scope`, `clean-test-result`, `why-record-assumptions`, `hosting-supplier-sold`, `event-that-cannot-wait`).
- **"What should be added?" to a report, register or plan**: about 10 questions, each with another missing element. The form is repeated, not the decision.

## References changed
- `cism-2a-same-patches-missing`: SP 800-53 Rev. 5 added first (CM-8(1): inventory updated when a component is installed).
- `cism-2a-fraud-stopped-by-chance`: SP 800-30 replaced by SP 800-53 Rev. 5 (AC-3(2): an approval enforced by the system; the principle, not this exact case).
- `cism-2a-leavers-accounts-open`: SP 800-115 replaced by SP 800-37 Rev. 2 (a control implemented correctly, operating as intended, with the desired outcome).
- `cism-2a-first-scan-findings`: IR 8286A replaced by SP 800-40 Rev. 4 (emergency patching of a flaw that is being exploited).
- `cism-2c-board-paper-content`: title reduced to the name of the page, without "Cyber Security Toolkit for Boards | Resources | ". The governance domain still uses the long title for this address (14 questions).
- The 12 rewritten questions: references chosen for the new point.
- Inside the domain, one title for one address. The NCSC page "10 Steps … Risk management" is written with ":" here and with "|" in governance: choose one form for the bank.

## Contradictions and doubts
- No source contradicts a key.
- `restricted-bulletin-supplier`: the earlier doubt (invented marking) is gone; the stem now uses the TLP label, and the FIRST page states both the limit and the need for permission.
- `payroll-to-the-cloud`: SP 800-30 says that several moderate risks can add up to a higher one; applying this to minor changes is our reasoning. The answer goes further than the organization's own rule, on purpose.
- `likelihood-of-targeting`: skills, aim and targeting come from SP 800-30; the order of the four groups is our judgement.
- `security-is-your-job`, `why-pay-for-low-risk`, `supplier-access-was-low`: the answer rests on the facts of the stem; the sources support the principle.
- `host-wants-to-classify`: SP 800-37 describes the information owner, not the custodian's freedom, which comes from the contract in the stem. Left as it is.

## Controls
- `validate.ts --prefix cism-`: 0 problem (600 files). `dups.py cism 0.45 40`: no pair. At 0.25, the pairs displayed for the rewritten questions share numbers or a subject, not the decision.
- Options reread without the stems by the author only; no independent blind review.
- Sources opened: SP 800-30, 800-37, 800-39, 800-40, 800-53, 800-115, 800-150, IR 8286, 8286A, 8286C (searched, not read whole), the FIRST TLP page, and the NCSC board and penetration testing pages. No site refused access. isaca.org not opened.
