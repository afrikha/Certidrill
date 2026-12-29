# RW-cism-4a — rewrite of the 48 questions of the batch (2026-12-28)

## What changed
- All 48 questions rewritten: stem with the deciding facts, four options, explanations. Ids, file names, objectives and `status: draft` kept.
- In almost every question the SITUATION and the KEY are new: the step that used to be the answer is often already done in the stem. The first check of the keys no longer covers them; they need a new human check.
- The usual "wise" sentence is a wrong option in 21 questions: actions-without-approval, alerts-closed-unread, automatic-stop-hospital, bonus-for-few-incidents, borrowed-hospital-plan, choosing-incident-lead, everything-is-declared, exhausted-lead, insurer-and-retainer, legal-review-of-plan, logs-after-cloud-move, mandate-before-capability, new-people-new-plan, night-operator-waited, order-of-tabletops, plan-between-reviews, plan-without-means, production-stop-decision, same-findings-again, small-firm-team-model, suspect-in-response-team.

## Controls
- `validate.ts` and `content:validate`: 0 problem. Key positions 12 / 12 / 12 / 12. Key strictly longest in 11 of 48, shortest in 7.
- Difficulty 6 / 30 / 12 (before: 10 / 24 / 14): fewer easy questions than the profile (20 %).
- `dups.py 0.25`: 13 pairs contain a question of the batch; read one by one, none has the same decision. Two drafts were replaced because they repeated 2a-divisions-common-scales and 3a-night-monitoring-sourcing.
- Neighbors by subject: instructions-in-policy and 1b-procedure-contradicts-standard (the manager of the function approves a procedure); who-calls-the-police and 4d-friend-in-the-police (suppliers / police).
- Options read without the stems by the author only: this is not an independent measure. Keys that may still be guessed: observers-disagree, same-findings-again, everything-is-declared, which-process-is-server.
- One option set (`malware-always-high`) keeps its order with `shuffle: false`.

## Second answer still close
- alerts-closed-unread: ranking the alerts is excluded only because it is already done and the intrusion began on a minor system.
- automatic-stop-hospital: the internet cut is excluded by the copy to a device on the internal network.
- night-operator-waited: a deputy would also have shortened the wait; the operator's existing authority decides.
- plan-between-reviews: a cautious manager could still publish a new version; the directory and the cost of a version decide.
- critical-from-fifty-million: the length of the stop is a usual criterion; the variable stocks exclude it.

## Doubts for the human reviewer (judgement, no page states the answer)
- production-stop-decision: NCSC supports autonomous action in chosen high-risk situations; giving it to the shift supervisor is our reasoning.
- surprise-simulation: NCSC asks that an exercise is not mistaken for a real event; the agreement with the police is our application.
- bonus-for-few-incidents: no source deals with the length of a form.
- instructions-in-policy: NIST says that procedures follow from the policy, not who approves them.
- who-calls-the-police: SP 800-86 asks the policy to say who contacts whom; the choice of the response lead is our reasoning.
- suspect-in-response-team: the clearance rule is a fact of the case, not a statement about a law.

## Sources
- Opened again and searched, not read whole: SP 800-61 Rev. 3, 800-84, 800-86; NCSC pages on processes, team, technical capabilities, exercise creation, logging. The other references of the first version were kept; their addresses answer (200), their content was not read again. The two SP 800-53 points used (IR-2 training on taking a role, IR-4(5) automatic disabling) were checked in the text.
- isaca.org was not opened.

## Deviation
- One read-only `git status` was run by mistake, its output discarded. No other git command.
