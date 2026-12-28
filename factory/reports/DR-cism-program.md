# DR-cism-program: duplicates by meaning and references, domain `program` (2026-12-28)

198 questions read in full (stem, options, explanation, references). 12 rewritten, the limit of the task.

## 1. Real duplicates: one of the two rewritten
Ids, file names, objectives, type, difficulty, key letter and `status: draft` kept. **The 12 keys are new and need a human check.** Some ids describe the former situation.

| Rewritten | Duplicate of | Decision they shared | New point tested |
|---|---|---|---|
| `cism-3a-branch-administrator` (3.1.3) | `cism-3b-audited-override` | approval is too slow, so an independent person reviews the records afterwards | a conflict of duties that is visible only across two applications |
| `cism-3a-consultant-handover` (3.1.2) | `cism-3a-single-expert` | documents are complete, so practice on the system is missing | full cost of an internal solution against a provider |
| `cism-3a-training-budget-ranking` (3.1.3) | `cism-3b-prioritize-audience` | the training budget goes to the highest risk that nothing else covers | close a lasting gap by training internal staff |
| `cism-3b-clicks-and-reports-fall` (3.3.2) | `cism-3c-reporting-form-too-long` | staff are willing, the reporting route is too difficult | compare rates on the same basis (people who opened the message) |
| `cism-3b-common-control-weakness` (3.2.3) | `cism-3d-wrong-figure-reported` | people decided on a false basis, tell them now | supplement a shared control for one system |
| `cism-3b-observed-or-declared` (3.3.2) | `cism-3b-measure-the-taught-step` | observed behavior rather than statements | find the reasons for a behavior that is already measured |
| `cism-3b-unowned-service-account` (3.2.4) | `cism-3c-reseller-with-global-administrator` | the need is known, reduce the rights to it | an account without an owner after an unsuccessful search |
| `cism-3c-insider-program-security-alone` (3.3.3) | `cism-3a-stolen-laptop-report` | another department passes on at once what it knows | a route for concerns about a colleague that begins with help |
| `cism-3c-nobody-kept-the-logs` (3.4.4) | `cism-3a-when-requirements`, `cism-3a-check-after-change` | verify before or at the start that a known requirement is met | the customer's own backup of data in an online service |
| `cism-3c-same-questionnaire-for-all` (3.4.1) | `cism-3c-supplier-lists-differ` | begin with the few suppliers that hold customer data | the moment of the assessment in a selection |
| `cism-3c-shared-technician-account` (3.4.3) | `cism-3b-shared-admin-account` | identify each person behind a shared account | supplier access at the end of a contract, with one task left |
| `cism-3d-test-before-production` (3.5.3) | `cism-3b-emergency-patch-canary` | the trial succeeded, deploy as planned | the deadline of a corrective action |

## 2. Close pairs left (limit reached), in order of priority
1. `cism-3b-observe-before-blocking` / `cism-3b-emergency-patch-canary`: the trial has done its work, go today.
2. `cism-3c-payroll-offer-expires-friday` / `cism-3d-retire-control`: the owner has decided, carry it out. `cism-3c-untested-recovery-plan-gap` has the same reason with the opposite result.
3. `cism-3c-certificate-covers-head-office` / `cism-3d-reuse-self-assessment`: existing evidence meets each condition, use it.
4. `cism-3a-night-monitoring-sourcing` / `cism-3b-alerts-without-response`: same answer (analysts on call), but one is a choice of cost and the other a missing function.
5. `cism-3a-roadmap-first-initiative` / `cism-3a-year-end-surplus`: the need ranked first comes first.
6. `cism-3b-managers-release-staff` / `cism-3c-bonus-cut-per-incident`: correct the objective on which managers are judged.
7. `cism-3b-leaders-set-example` / `cism-3c-director-role-in-reporting`: example given by leaders, through two different actions.
8. `cism-3b-missing-detection` / `cism-3c-secret-screen-recording`: read logs that nobody reads; the second is about proportionate monitoring.

Same subject, other decision, left: `cism-3b-clicks-and-reports-fall` / `cism-3b-phish-difficulty` (0.37 in `dups.py`: basis of the rates, difficulty of the message); `cism-3b-review-frequency-by-risk` / `cism-3d-assessment-frequency`; `cism-3a-skill-gap-bridge` / `cism-3a-training-budget-ranking` (opposite facts, opposite answers); `cism-3d-effectiveness-leavers` / `cism-3d-evidence-over-time`.

## 3. Decisions used too often (to vary in a later batch)
- **"The analysis, the decision or the rule exists: apply it"**: still the reason in about 25 questions. 3.1: `building-systems`, `pre-employment-checks`, `ready-made-component`, `new-use-of-customer-data`. 3.2: `observe-before-blocking`, `emergency-patch-canary`, `mitigation-to-fix`, `unsupported-asset-review`, `copied-access-profile`, `unused-rights-removal`, `proportionate-sites`. 3.3: `awareness-plan-first`, `reported-mistake-sanction`. 3.4: `ninety-yes-answers`, `certificate-covers-head-office`, `payroll-offer-expires-friday`, `untested-recovery-plan-gap`, `late-patches-no-consequence`, `agreed-audit-refused-twice`, `supplier-offers-deletion-today`, `supplier-announces-intrusion`, `provider-can-move-data`. 3.5: `reuse-self-assessment`, `test-scope-limit`, `retire-control`, `missed-objective`. It is a side effect of rule 19 ("the assessment is done"). Objectives 3.4.1 and 3.4.3 are the most affected.
- **"Separate the two cases, act on one now"** (8): `dependency-delay`, `deletion-before-claim`, `tailoring-without-reasons`, `patch-fails-trial`, `observe-before-blocking`, `new-health-data-old-contract`, `ai-function-in-next-update`, `partly-complete`.
- **"The approved ranking decides"** (5): `roadmap-first-initiative`, `year-end-surplus`, `awareness-plan-first`, `first-supplier-to-assess`, `adequate-security-clause`.
- Objective 3.1.5 speaks of requirements brought in **early**, but no question has this as its answer: the requirements are always there already.

## 4. References
Each reference judged from its title and address; the doubtful ones searched in the source.
- Replaced, because the page did not support the point well:
  - `cism-3c-reseller-with-global-administrator`: "II. Establish control" -> NCSC shared responsibility model (it treats a partner used only for purchasing).
  - `cism-3c-late-patches-no-consequence`: "Stage 2b" -> NCSC "II. Establish control" (suppliers that continually fail to meet expectations).
  - `cism-3c-untested-recovery-plan-gap`: "Stage 2b" -> SP 800-34 Rev. 1 (tests validate recovery).
  - `cism-3d-retire-control`: CSF 2.0 -> SP 800-37 Rev. 2 (remove security capabilities that do not address risk).
- Removed: SP 800-115 in `cism-3d-evidence-over-time` (it supports a new test, not evidence over six months).
- New references in the 12 rewritten questions, all from sources opened today.
- One title for one address: SP 800-37 Rev. 2 (full title, 6 files); NCSC "Risk management for cyber security" (title used in `governance`, 2 files). Site name removed from the OWASP title (2 files).
- The other " | " in NCSC titles are the names of the collection and of the page, not of the site: kept, as in the page titles.
- Outside this domain, for the other tasks: two titles remain for `10-steps/risk-management` (governance, risk) and for `board-level-cyber-discussions-communicating-clearly` (governance, risk).

## 5. Contradictions and doubts
- No source contradicts a key.
- `cism-3c-reseller-with-global-administrator`: the NCSC page speaks of access to billing and usage data only. The key adds the reading of service status, which the stem justifies by the support cases.
- `cism-3c-insider-program-security-alone`: SP 800-53 supports a channel for concerns; that the route begins with help is our reasoning.
- `cism-3b-unowned-service-account`: SP 800-53 supports disabling such accounts; the accepted interruption of one day decides.
- `cism-3b-common-control-weakness`: "a law requires three years" is a fact of the stem, not a real law.
- `cism-3b-clicks-and-reports-fall` and `cism-3a-consultant-handover`: invented figures, checked by calculation.

## 6. Controls and access
- `validate.ts --prefix cism-`: 600 files, 0 problem. `dups.py cism 0.45 40`: no pair. At 0.22, the pairs with a rewritten question share a subject, not a decision.
- The new questions were also compared by keyword with the stems of the three other domains; two first ideas were dropped because `risk` already has them.
- Options of the 12 questions read without the stems by the author only: this is not an independent measure.
- Sources: NIST documents downloaded as PDF from nvlpubs.nist.gov and searched, not read whole; the csrc.nist.gov pages cited were not opened again. The NCSC and OWASP pages cited in the domain were opened. No refusal. isaca.org not opened.
