# Q-cism-4a — questions, CISM, domain `incident` (2026-12-28)

## Output
- 48 `single` questions in `content/cism/questions/incident/cism-4a-*.yaml`, English only, draft. 4.1.1: 10, 4.1.2: 10, 4.1.3: 10, 4.1.4: 9, 4.1.5: 9.
- Difficulty: 10 easy, 24 medium, 14 hard (21 / 50 / 29 %). Right answers: 12 at each position. The right option is the longest in 14 questions of 48.
- `validate.ts --prefix cism-4a-`: 48 files, 0 problem(s). `dups.py cism 0.6 40`: 600 questions in the bank, 0 close pairs. Batches 4c and 4d were still being written: run it again on the full bank.

## Replaced because another batch already tested the same decision
- Retention longer than the discovery time (3c-log-retention-thirty-days), exercise with the supplier (3c-recovery-plan-relies-on-supplier), plan stored on the network that is down (4b-plan-only-on-intranet), timed exercise instead of another discussion (4b-board-wants-proof), protected log copy (a 3a/3c question), policy that covers employees only (1b), severity raised after new facts (4c-laptop-becomes-serious), declaration without the cause (4c-declare-cause-unknown).
- As a result, 4.1.4 has no question on log retention or on protection of logs against erasure, and 4.1.5 has none whose answer is "choose a functional exercise". Other domains cover the first two.

## Neighbors to compare by hand (different decision, close subject)
- `night-operator-waited` and 4b-two-directors-waited (named authority with deputies: disconnection / plan activation).
- `customer-could-not-report` and 4c-customer-reports-attack (prepare the channel / handle the call).
- `actions-without-approval` and 4c-authorized-night-action (choose the actions / apply them).
- `malware-always-high` and 4c-purpose-of-category.
- `logs-after-cloud-move` and 3c-nobody-kept-the-logs (verify the logs / responsibility matrix).

## Sources
- Opened, read in extracts: SP 800-61 Rev. 3, 800-84, 800-86, 800-92, 800-53 Rev. 5 (IR, AU), IR 8374 Rev. 1 (searched, not cited); NCSC incident management (processes, team, technical capabilities), 10 Steps (incident management), logging introduction, exercise creation, board toolkit, SOC detection practices, cyber insurance. No refused host was tried and isaca.org was not opened. One guessed NCSC address answered 404 and is not used.
- SP 800-84, 800-86 and 800-92 date from 2006 (not marked withdrawn). The NCSC pages used on incident management were reviewed in 2019: only lasting principles are taken from them.
- No figure, legal deadline or article number is presented as a rule.

## Professional judgement, for a human reviewer
- `actions-without-approval`: the page supports early containment for high risks and authority for major impact. "A mistaken action would cost little" is our wording of that balance.
- `insurer-and-retainer`: the page says that policies include response services and conditions for a claim. Checking the existing firm with the insurer is our deduction.
- `bonus-for-few-incidents`: no source deals with bonuses. The answer follows from common declaration criteria and from open, blame-free reporting.
- `suspect-in-response-team`: SP 800-86 supports the independent third party. Rejecting internal audit rests on the stem's statement that no other department has forensic skills.
- `plan-without-means`, `critical-from-fifty-million`: our cases, built on the principles that a plan names its resources and that a severity scale is tailored to the organization.
- "Escalation" is used in the common sense. No answer depends on the difference between escalation and elevation (doubt in C-cism-4).

## Deviations
- None on counts or types.
