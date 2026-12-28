# DR-cism-incident — duplicates by meaning and references, domain `incident` (2026-12-28)

174 questions read (stem, options, key, main explanation). 12 rewritten, which is the limit of the task. Ids, file names, objectives, types, difficulty, key letters and `status: draft` kept.

## Real duplicates: one of the two rewritten
| Rewritten | Same decision as | Now tests |
|---|---|---|
| 4a-automatic-stop-hospital (4.1.1) | 4a-production-stop-decision: act before the manager can answer | link between the response plan and the continuity plan |
| 4a-theft-rated-low (4.1.3) | 4a-weight-in-severity: the most serious effect gives the level | rate again when the facts change |
| 4a-next-procedure-to-write (4.1.4) | 4a-first-playbooks: likely, harmful and not covered | a second way to isolate when the tool is lost |
| 4a-executives-decide-suspension (4.1.5) | 4a-order-of-tabletops: tabletop for the group that has had none | the provider takes part in the exercise |
| 4b-network-cut-versus-home-work (4.2.4) | 4a-plan-without-means, 4a-insurer-and-retainer: decision taken, correct the plan | two plans that count on the same people |
| 4b-acquired-training-business (4.2.5) | 4b-bia-everything-critical, 4b-bia-before-solution: need approved, choose the means | effect of a move on the alternate site |
| 4c-claims-manager-confirms (4.3.4) | 4b-return-to-main-site: recover the data recorded during the outage | confirmation by the process owner |
| 4c-two-criteria-open (4.3.4) | 4c-watch-after-return: criteria met, so end it | same weakness on servers not attacked |
| 4c-salaries-wrong-recipient (4.3.5) | 4c-public-folder-of-patients: stop the disclosure first | insider: human resources and counsel first |
| 4d-decision-maker-on-flight (4.4.1) | 4c-stop-payments-saturday: authority passes after a delay | say first what decision has changed |
| 4d-draft-report-missing-part (4.4.1) | 4d-directors-calling-analysts: add the return date | one agreed report instead of two |
| 4d-encrypted-laptop-no-notice (4.4.2) | 4d-investigator-asks-two-weeks (counsel's condition), 4c-lost-encrypted-laptop (key in the bag) | record a decision not to notify |

The keys of these 12 questions are new: they need a human check.

## Close pairs left (limit reached, or decision different enough)
To rewrite first in a next batch:
- 4c-rebuild-or-clean / 4c-malicious-update: an independent check shows nothing hidden, so no rebuild.
- 4b-bia-everything-critical / 4b-supplier-slower-than-need: the need is fixed and refused as a risk, so change the means.
- 4b-board-wants-proof / 4b-application-moved-to-provider: carry out the real work and time it.
- 4c-logs-kept-seven-days / 4c-restart-loses-memory: copy first what will disappear.

Same subject, other decision, left:
- 4b-bia-shared-sign-in / 4b-rto-directory-dependency / 4b-dispatch-and-statistics / 4c-directory-before-orders (dependencies: rank, objective, site, order of restart).
- 4a-three-investigations / 4c-five-small-reports; 4c-observe-while-encrypting / 4c-patient-attacker (opposite answers); 4b-rebuild-before-all-clear / 4c-cause-still-debated; 4a-exercise-instead-of-plan / 4a-new-people-new-plan; 4d-figure-ready-after-deadline / 4d-linked-partner-contract.

## Decision used too often
"The condition fixed in advance is met: act, without another step". 18 before, 15 left, still too many: 4a-new-people-new-plan, 4b-repair-longer-than-rto, 4c-blocked-messages, 4c-stop-payments-saturday, 4c-observe-while-encrypting, 4c-watch-after-return, 4c-ransom-decision-facts, 4c-access-and-interview, 4c-custody-for-every-case, 4c-authorized-night-action, 4d-cause-still-unknown, 4d-friend-in-the-police, 4d-investigator-asks-two-weeks, 4d-stolen-files-not-published, 4d-linked-partner-contract. Suggested for rewriting: 4c-watch-after-return, 4c-ransom-decision-facts, 4d-stolen-files-not-published, 4d-friend-in-the-police.

Neighbor: "management has decided: write it down or carry it out" (4a-plan-without-means, 4a-insurer-and-retainer, 4b-solution-costs-more-than-loss, 4d-action-too-expensive, and now 4d-encrypted-laptop-no-notice, where the record itself is the point).

## References
- Judged from title and address for the 174 questions; sources opened for the 12 rewritten questions and for the doubtful ones.
- Replaced: 4a-bonus-for-few-incidents (NCSC board page → culture principle 2, which asks for quick and easy reporting routes with less friction); 4d-shortcut-known-by-one (SP 800-184 → SP 800-34 Rev. 1, which wants plans usable by people who don't know the system). The 12 rewritten questions have their own references.
- One title for one address (37 addresses in the domain). NCSC pages keep the collection name, as in the page title and in the other domains: "Incident management | Plan: …" (10 files), "Cyber security culture principles | Principle …" (3 files), "Ransomware-resistant backups | Principles …" (1 file). No title contained the site name after " | ". " - Microsoft Azure Well-Architected Framework" removed (8 files).
- The short address of the NCSC board page redirects to the "principle-d" address; only the latter is used now.
- Weak support, left: 4d-process-owner-suspected. The sources say that the people informed must have authority to decide; none says to go above a suspected owner. No better page found.

## Contradictions
None found between a key and the sources opened. The other sources were not read again.

## Doubts on the rewritten questions (judgement)
- 4d-decision-maker-on-flight: "the attack reached a second warehouse" is a close second; the changed recommendation comes first because the officer already has the options and five minutes.
- 4d-encrypted-laptop-no-notice: the two years are a fact of the case, not a rule taken from a law.
- 4a-next-procedure-to-write: the source supports the use of incidents in the sector; the second way to isolate is our reasoning.
- Six stems have 71 to 78 words, above the usual limit of 70: 4a-automatic-stop-hospital, 4a-executives-decide-suspension, 4a-theft-rated-low, 4a-next-procedure-to-write, 4c-two-criteria-open, 4d-decision-maker-on-flight.
- Options read without the stems by the author only: not an independent measure.

## Controls
- `validate.ts --prefix cism-`: 600 files, 0 problem. `dups.py cism 0.45 40`: 0 pair. At 0.25, two pairs contain a rewritten question (vocabulary only).
- isaca.org was not opened. No site refused access.
