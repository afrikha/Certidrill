# RW-cism-3a — rewrite of the 54 questions of the batch (2026-12-28)

## What changed
- All 54 questions rewritten: stem with one or two deciding facts, four options, explanations. Same ids, file names, objectives, `status: draft`.
- Each wrong option is a normal professional action; its explanation says when it is right and which fact of the stem rules it out.
- In 27 questions the usual "wise" option is wrong, because the step is already done, the owner has decided, or the facts call for something else: authority-letter, building-systems, change-volume, deletion-before-claim, dependency-delay, developer-self-release, dlp-false-alarms, everything-confidential, hybrid-structure, iterative-security, local-contacts, new-use-of-customer-data, night-monitoring-sourcing, one-time-funding, pre-employment-checks, public-but-critical, ready-made-component, roadmap-first-initiative, sanction-decision, security-line-in-projects, service-assessment-first, skill-gap-bridge, speed-against-verification, test-data-copy, unclear-responsibility, week-before-launch, when-requirements.
- In these questions, and in failed-disk-warranty, charter-authority and deliverable-wording, the KEY is no longer the one checked in the first review (for example: hybrid -> central team; peer approval -> approval outside the team). They need a new human check.

## Controls
- `validate.ts`: 0 problem. Key positions a 14, b 14, c 13, d 13. Key strictly longest in 13 of 54, strictly shortest in 12.
- Difficulty 7 / 28 / 19 (easy / medium / hard): fewer easy questions than the profile (20 %). Before: 12 / 26 / 16.
- `dups.py 0.25`: 7 pairs contain a question of the batch; all share a subject, none the same decision.
- Options read without the stems by the author only. This is not an independent measure. Six to ten keys may still be guessed more often than by chance, because they are textbook answers: adviser-conflict, branch-administrator, change-security-impact, charter-content, contractor-accounts, plan-approval-purpose, role-description-basis, single-expert, stays-inside, tender-requirements.

## Second answer still close
- adviser-conflict: the ban in the firm's contract decides. Without it, sharing the papers could be defended.
- pre-employment-checks: "rights with closer monitoring" is excluded by the rule without exception and by the induction.
- night-monitoring-sourcing: depends on the figures (two urgent alerts a month, agreement of the analysts).
- failed-disk-warranty: a cautious hospital could still destroy the disk; the question asks for the least costly solution that respects the policy.
- week-before-launch: extending the assessment is excluded by "covered the main risks".
- roadmap-first-initiative: the inventory is excluded by the nine months before the projects that need it.

## Doubts for the human reviewer (judgement, no page states the answer)
- acceptance-evidence: tacit acceptance is a clause of this contract, not a general rule.
- security-line-in-projects: NIST supports planned resources; the common reserve is our reasoning.
- charter-authority: the limit on a separate company comes from the purchase agreement in the stem, not from a law.
- sanction-decision: SP 800-53 (information spillage) supports the removal of the files; the role of human resources is judgement.
- developer-self-release and unclear-responsibility: the source supports the principle (separation, understood roles), not the exact measure.
- SP 800-35, 800-100 and 800-122 are old; lasting principles only.

## Sources
- Opened again and searched, not read whole: SP 800-35, 800-53 Rev. 5, 800-88 Rev. 2, 800-100, 800-122, 800-128, 800-161 Rev. 1, 800-218, 800-34 Rev. 1, SP 1308, 800-12 Rev. 1. The points kept from the first version (FIPS 199, CSF 2.0, SP 800-37, 800-39, 800-60, 800-181, NCSC) were not opened again.
- References changed for public-but-critical, local-contacts and speed-against-verification. isaca.org not opened.
