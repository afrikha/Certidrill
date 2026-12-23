# QZ-wlsd-24-rrm-ai-enhanced-rrm — quiz report (2026-12-23)

`content/wlsd/quizzes/24-rrm-ai-enhanced-rrm.yaml`: 10 questions, objective 2.3.1. Types: single 7, multi 1, dragdrop 1, ordering 1. Check: `npx tsx factory/check-quiz.ts wlsd 24-rrm-ai-enhanced-rrm` → 0 problem, 0 warning. The right answer is the longest option in 1 of 7 `single` questions. All percentages, hours and counts recomputed.

## Sources read

www.cisco.com pages were read with WebFetch, which returns extracts: check the wording before quoting.

- AI-Enhanced RRM deployment guide: sensitivity, UTC by default, one algorithm per controller, unselected sites without RRM service, global mode, functions kept on the controller, reconnection of the access points, insights after about a week, simulator.
- 17.18 chapters Coverage Hole Detection (3 clients, 25 %, 90 seconds, uncorrectable cases) and Radio Resource Management (first 100,000 characters: RF group leader, maximum power).
- Best practices guide (characters 100,000 to 300,000): interval of 4 to 6 hours, event-driven RRM, rule before 6 GHz.
- Design guide for large public networks (first 100,000 characters): coverage hole detection off, automatic DCA then frozen plan, anchor time.
- RRM white paper, TPC chapter (AireOS period, principle only).

## Doubts

- `05`: the shift of the busy hour follows from "By default, UTC time zone is set"; the guide doesn't show such a case. The stem gives the offset and the hours of the complaints.
- `06`: "a power fixed by hand says nothing about the need" is the reasoning of the chapter. The rule itself (level 3 to 4, level 1 to 2) is in the best practices guide, for cells of 140 to 190 m2.
- `09`: the guide recommends DCA on all bands and the global mode before the change; the first step (width and channel list) is the method of the course. The stem fixes the order between the design, DCA and the profiles.
- `10`: the measures are invented. The conclusion rests on the exhibit (power at the limit, 11 dB missing, no other access point heard), not on a Cisco table. "3 dB more power gives 3 dB more signal" is arithmetic.
- The sentence of the chapter on TPC and badly placed access points isn't used.

## Neighbors in the bank

- `07` and `wlsd-2b-rrm-laboratory-on-the-campus` share the rule "one algorithm per controller"; here it is one flaw of a plan. `09` and `wlsd-2b-rrm-ai-rollout-schedule`: order here, date of one step there. `10` and `wlsd-2b-rrm-hole-without-correction`: cause there, correction here. `06` and `wlsd-2b-rrm-six-ghz-replacement`: same rule, but the decision is the building that can't be calculated.

## Chapter to complete / correct

- `24-rrm-ai-enhanced-rrm`, section `border`, sentence "The same paper says that TPC can't correct a badly placed access point.": confirmed again, the extract doesn't contain it. The paper calls moving the access points a "better solution" and proposes the TPC minimum when they can't be moved. Proposed: "The same paper prefers moving the access points to correcting their positions with TPC settings." Source: https://www.cisco.com/c/en/us/td/docs/wireless/controller/technotes/8-3/b_RRM_White_Paper/tpc.html
- Same chapter, section `ai-choice`, sentence "its access points keep default values and take no part in any calculation": the extract read today says that the unselected sites "will be excluded from receiving RRM services". Safe wording: "receive no RRM service". Source: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/ai-enhanced-rrm-dg.html

## Access and rules

- Each www.cisco.com WebFetch made for this chapter was alone in its message. No refusal.
- No instruction addressed to an AI seen. No git command, no sub-agent. Pages kept in the private scratch folder only.
