Failures of new systems are often prepared long before the first test: a need that nobody checked, an estimate that nobody challenged, a requirement that nobody wrote down. An auditor who arrives early can point to these weaknesses while they are still cheap to correct. This chapter covers the road from the first idea to the choice of a product or a development method. One limit applies throughout: the auditor assesses and recommends, but doesn't decide, design or approve.

<!-- section: business-case | objectives: 3.1.1 -->
## Business case and feasibility

The feasibility study asks whether a need can be met, and in what ways. The business case asks whether it is worth doing, and with which option. [NIST SP 500-153](https://csrc.nist.gov/pubs/sp/500/153/final), a 1988 guide that remains one of the few public texts on auditing system development, observes that the number of documents matters little. The information in them matters: need, options, risks, costs and benefits, and the decision taken.

| Element | Question | Common defect |
| --- | --- | --- |
| Need | Which business problem, how large, and who confirms it? | The document starts with the name of a product |
| Options | Were several real ones studied, including doing nothing, changing the process, or buying? | One serious option between two absurd ones |
| Costs | Do they cover the full life: purchase, integration, data migration, training, operation, support, retirement? | Only the purchase and the project appear |
| Benefits | Are they measurable, with a starting value, a date and an owner? | "Better efficiency" |
| Risks | Are they analyzed for each option, and included in the figures? | A generic list with no consequence |
| Feasibility | Technically, financially, legally, and with the people and time available? | The staff are already assigned elsewhere |
| Sponsor | Which business executive wants the result, provides the resources and answers for the benefits? | The project manager or the supplier acts as sponsor |

The horizon can change the winner. Suppose that package A costs 200,000 at the start and 90,000 per year. Package B costs 350,000, then 40,000 per year. After three years, both have cost 470,000. After five years, A has cost 650,000 and B 550,000. A comparison limited to the purchase price or to two years would favor A. So check that the period is justified by the expected life of the system, and that both options are calculated over the same one.

The business case doesn't end with the approval. It is reviewed at each important decision, because costs, needs and the market change. When the reason for the project disappears, stopping is good management.

> **Exam trap.** The sponsor belongs to the business, not to IT. When a project has no sponsor, that is a greater concern than a late schedule: nobody can settle priorities, provide users or answer for the benefits.

<!-- section: project-governance | objectives: 3.1.2 -->
## Project governance and early warning signs

| Role | Answers for |
| --- | --- |
| Sponsor | Business case, funding, major decisions, benefits |
| Project steering committee | Direction, stage approvals, important changes, conflicts between departments |
| Project manager | Plan, daily coordination, budget and schedule control, reporting |
| User representatives | Requirements, acceptance tests, readiness of their department |
| Development or integration team | Design, construction, technical tests |
| Security and control specialists | Advice on protection and control requirements |
| Internal audit | Independent opinion, no decision in the project |

**Stage approvals** are points where the committee decides to continue, correct or stop. An approval is useful only if criteria were set in advance, the evidence was examined, and "no" is a possible answer. If the next stage started before the signature, the approval is a formality.

**Baseline and changes.** Scope, schedule and budget are approved together. Each later request is recorded, assessed for its effect on the three (and on security), then approved at the right level. Changes aren't a problem in themselves. Unrecorded changes are: the scope grows, while everybody still compares progress with the old plan.

**Issues and risks** are different. A risk may happen; an issue has happened. Both need an owner and a date, and an issue that stays open past its date must go up a level.

What are the early signs of trouble?

| Sign | What may be behind it |
| --- | --- |
| "90% complete" for several weeks | Progress is estimated by feeling, not by accepted deliverables |
| Spending faster than results | Underestimated work |
| The test period shrinks while the date stays the same | Delay is being hidden and quality sacrificed |
| Users stop attending | Loss of support, future rejection |
| Reports are always green; the team says otherwise | Bad news doesn't travel upward |
| Key people leave | Loss of knowledge, and sometimes of confidence |

Always compare cost with **work accepted**. Suppose that a one-year project has used 60% of its budget at mid-year, and 35% of the planned deliverables have been accepted. Against the calendar, the overrun looks small. Against the work done, it is much worse: at the same rate, the project would cost about 1.7 times its budget (60 divided by 35). The auditor doesn't recalculate the plan. The finding is that management's reports don't show this comparison and that no decision was taken.

**The auditor's timing.** SP 500-153 recommends that the audit report on the initial phase reaches management before the decision to proceed. A finding made after the launch costs more. If controls that management wanted are being removed to keep a date, report this quickly to the level that can decide. An auditor who gives advice on controls during a project stays independent as long as management makes the choices. An auditor who designs the control or approves the stage can't audit it objectively afterwards.

> **Exam trap.** A project is late and the manager proposes to shorten user acceptance testing. The auditor's best action is to report the risk to the steering committee, which decides. Stopping the project, or helping with the tests, is not the auditor's role.

<!-- section: requirements | objectives: 3.1.3 -->
## Requirements that can be checked

A requirement states what the system must do, or a quality that it must have. It is good when a tester can say yes or no.

| Weak | Verifiable |
| --- | --- |
| The system must be fast | An order is confirmed in less than two seconds with 500 simultaneous users |
| Access must be secure | Payments above 10,000 need approval by a second person with a different account |
| Actions are logged | Each change of bank details records the user, time, old value and new value, and administrators can't alter the record |

Check these points:

- **Completeness.** Functions, data, interfaces, volumes, performance, recovery, retention, legal duties, reports, and the exceptional cases as well as the normal one.
- **Security, control and audit trail from the start.** SP 500-153 lists incomplete control requirements among the common deficiencies of this phase. [NIST SP 800-53 Rev. 5](https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final) (SA-3) asks for security and privacy to be part of the whole life cycle. What was not requested will be neither built nor tested.
- **Approval by users.** The owners of the process sign, after they have understood. IT can't approve needs on their behalf.
- **Traceability.** Each requirement leads forward to a design element, a component and a test, and back to a need.

Traceability works in both directions, and each direction finds a different defect:

```text
Need <-> Requirement <-> Design <-> Code or setting <-> Test <-> Accepted result
```

| Direction | Defect found |
| --- | --- |
| From requirement to test | Something was requested and never built or tested |
| From function back to requirement | Something was built that nobody asked for: cost, scope growth, or a hidden function |

A sample of requirements followed to their test result is strong evidence; a statement that everything was covered is weak.

> **Exam trap.** The new system meets every written requirement, and users reject it. The most likely cause is insufficient participation of users when requirements were defined, not poor programming.

<!-- section: acquisition | objectives: 3.1.4 -->
## Buying a package or a service

The order of steps protects fairness: requirements, selection criteria and their weights, request for proposals, evaluation, verification, choice, contract. If the criteria were written after the offers were opened, the result can be directed.

| Step | Control | What to test |
| --- | --- | --- |
| Request | The same documents and the same answers to questions for all | Correspondence with bidders |
| Criteria | Approved before the offers are received; mandatory points separated from preferences | Dates of approval and of opening |
| Evaluation | Several evaluators, individual notes, declared conflicts of interest | Notes compared with the final ranking; late corrections |
| Verification | Demonstration with our own scenarios, reference customers, independent test results | Who chose the references? |
| Viability | Financial health, number of customers, product roadmap, dependence on one person | A supplier that may not exist in three years |
| Decision | The recommendation follows the scores, or the difference is explained | Unexplained change of winner |

The lowest price isn't automatically the best offer. The comparison covers whole-life cost, satisfaction of requirements and risk. [NIST SP 800-161 Rev. 1](https://csrc.nist.gov/pubs/sp/800/161/r1/upd1/final) recommends that the evaluation of offers includes supply chain criteria and involves purchasing, the process owner, system owners and technical experts.

**Customization.** When a package doesn't fit the process, there are three possibilities: adapt the process, use the settings provided, or change the code. Settings normally survive an update. Changed code must be corrected and tested again at each new version, may fall outside the supplier's support, and can make the organization stay on an old release. Ask who approved each modification and whether its cost over the full life was counted.

**Access to source code.** If the supplier disappears, who can maintain the software? With an escrow agreement, a neutral third party keeps the source code and hands it to the customer when defined events occur, such as bankruptcy or the end of support. To be useful, the deposit must be updated at each version, complete (code, build instructions, documentation), and tested by rebuilding the product. The organization also needs people able to use it. For a cloud service, source code alone doesn't restore the service: the data in a usable format, the configuration and an exit plan count for more.

**Acceptance.** The contract links payment to acceptance criteria that can be measured, and it settles data ownership, support, licenses and exit.

> **Exam trap.** The concern "the supplier may cease trading" calls for escrow when the customer runs the software itself. The concern "can this supplier survive?" is handled earlier, by checking viability during selection. Read whether the stem is before or after the contract.

<!-- section: approaches | objectives: 3.1.5 -->
## Sequential, iterative, agile and DevOps

No approach is better in general, and none removes the need for control. The [Secure Software Development Framework](https://csrc.nist.gov/pubs/sp/800/218/final) (NIST SP 800-218) is written to be added to any life cycle, from waterfall to agile and DevOps. What changes for the auditor is where the evidence is and when it appears.

| Approach | Principle | Fits | Main risk | Where control evidence lies |
| --- | --- | --- | --- | --- |
| Sequential (waterfall) | One phase after another, each approved | Stable, well-known needs; strict obligations | Errors in needs are discovered late | Signed phase documents, stage approvals, final acceptance |
| Iterative, prototyping | Successive versions, corrected with users | Needs that users can't describe in advance | A prototype without controls goes into production | Versions and comments, decision that ends the iterations, review of controls |
| Agile | Short cycles; a prioritized backlog; working software at each cycle | Changing needs, available users | Control and documentation needs left "for later" | Backlog history, acceptance criteria, definition of done, reviews with users |
| DevOps | Development and operation work together; build, test and release are automated | Frequent small releases | An error or a powerful account in the pipeline affects everything | Pipeline settings and logs, code review records, automatic test results, access rights |

**In an agile project**, don't ask for the documents of a waterfall. Ask how a need was approved, how control requirements enter the backlog, who accepted each item, and what "done" includes. If security tests are part of the definition of done, each item brings its own evidence. The absence of a large specification isn't a finding. The absence of acceptance criteria is.

**In DevOps**, duties are separated by the tool more than by the organization chart. The developer proposes, another person reviews, and the pipeline tests and deploys. [NIST SP 800-204D](https://csrc.nist.gov/pubs/sp/800/204/d/final) says that developers with the right to approve merges can't approve their own. Test these points:

1. Is the rule enforced by the settings, or only by habit?
2. Who can change the pipeline, and who reviews that change?
3. Can anyone deploy around it, and would this be seen?
4. Are the logs protected from the people they concern?

Since one setting governs all releases, a test of the setting, combined with a sample of releases during the period, gives more than many separate signatures. But check that the setting was the same during the **whole** period.

> **Exam trap.** "Agile and DevOps don't allow separation of duties" is false. An independent review enforced by the tool, with a log that can't be altered, meets the objective, even when a developer's action starts the deployment.

<!-- section: key-points -->
## Key points

- The business case compares real options over the full life, with measurable benefits and a sponsor from the business. It is reviewed at each stage.
- Stage approvals need criteria and the possibility of a refusal. Changes to scope are assessed and approved.
- Compare spending with accepted work, not with the calendar.
- Requirements are complete, verifiable, approved by users and traceable in both directions. Control and audit trail needs are included from the start.
- Criteria come before offers. Check viability before the contract, and prepare access to source code or data in the contract.
- The control objective stays the same in every method. In agile, look at the backlog and the definition of done; in DevOps, at the pipeline, its rights and its logs.
- The auditor reports early and to the level that decides, without designing or approving.
