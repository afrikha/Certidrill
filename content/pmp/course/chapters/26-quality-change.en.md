Quality, change and documents share one idea: everybody must work from the same agreed reference. Quality compares the result with it, change control modifies it properly, and configuration management makes sure that people use the right version. This chapter explains how to act in each case, in predictive and agile projects.

<!-- section: planning-quality | objectives: 2.6.1 -->
## Defining quality and planning it

Quality isn't luxury. A simple product that meets its requirements and suits its use is of good quality; a sophisticated one that fails isn't. So begin by turning wishes into criteria that somebody can check:

| Wish | Measurable criterion |
| --- | --- |
| "The site must be fast" | 95 % of pages open in under 2 seconds with 500 users |
| "The leaflet must be clear" | 9 out of 10 test readers find the emergency number within 30 seconds |
| "The paint must last" | No visible flaking after 1,000 hours of the agreed weather test |

Agree on the criteria with those who will use and accept the result, **before** the work starts. State the method of measurement, the threshold, who checks and when. Legal requirements and standards are added without negotiation.

Then plan both kinds of activity:

- **Prevention** keeps defects from appearing: clear requirements, training, prototypes, templates, reviews of designs, automated checks.
- **Inspection** finds the defects that already exist: tests, measurements, sampling, review of the finished product.

Inspection remains necessary, but it doesn't create quality. In general, the later a defect is found, the more it costs, because more work depends on it. Four families of cost help to justify prevention:

| Family | Examples |
| --- | --- |
| Prevention | Training, process design, better specifications |
| Appraisal | Tests, inspections, calibration |
| Internal failure | Rework and scrap before delivery |
| External failure | Repairs under guarantee, claims, lost reputation |

Three pairs of words appear in the questions:

| Pair | Difference |
| --- | --- |
| Assurance / control | Assurance looks at the **process**: is it suitable and followed? Control looks at the **product**: does this item conform? |
| Verification / validation | Verification: does it meet the **specified requirements**? Validation: does it meet the **real need** in use? ([NASA handbook](https://ntrs.nasa.gov/citations/20170001761)) |
| Quality control / acceptance | The team checks that the result is correct; then the customer formally accepts it |

A product can pass every test and still disappoint its users. In that case the requirements were wrong, and more testing won't help.

In a Scrum team, the **Definition of Done** states the quality measures required of every Increment. An item that doesn't meet it [isn't part of the Increment](https://scrumguides.org/scrum-guide.html) and returns to the Product Backlog. It applies to all items, whereas acceptance criteria are specific to one item. Quality doesn't decrease during the Sprint to save the date.

> **Exam trap.** Under time pressure, "reduce testing" is never the best answer, and "add an inspection at the end" is rarely the best one. When the stem asks how to **keep** a defect from coming back, choose prevention.

<!-- section: root-cause | objectives: 2.6.2 -->
## Finding the root cause and checking the correction

Correcting a defect repairs one item. Removing its root cause protects all the next ones. Keep three actions apart:

| Action | Purpose | Example |
| --- | --- | --- |
| Correction (repair) | Fix the defective item | Reprint the 40 wrong labels |
| Corrective action | Keep the problem from coming **back** | Change the template that produced them |
| Preventive action | Keep a **possible** problem from appearing | Check the other templates |

If the defect does harm now, contain it first: stop the deliveries, isolate the batch, warn the users. Then look for the cause:

| Tool | Use |
| --- | --- |
| Five whys | Go back from the symptom to the cause by repeating "why?" |
| Cause-and-effect diagram | Explore the families of causes with the team: method, people, equipment, materials, environment |
| [Pareto analysis](https://www.praxisframework.org/en/library/pareto-principle) | Find the few causes that produce most of the defects |
| Control chart | Tell normal variation from a signal that something has changed |
| Scatter diagram | See whether two measures vary together |
| Flowchart | Find the step where errors enter |

```text
Rejected application files, last month (80)

Cause                   Files    Share     Cumulative
Wrong address            34      42.5 %     42.5 %
Missing signature        22      27.5 %     70.0 %
Late scan                12      15.0 %     85.0 %
Unreadable copy           8      10.0 %     95.0 %
Other                     4       5.0 %    100.0 %
```

Two causes out of five produce 70 % of the rejections: start with them. Frequency isn't everything, though: one rare defect that endangers people goes to the top of the list.

A five-whys sequence should reach something that you can change. "The operator made a mistake" is rarely the end. Why was the mistake possible? Because the form accepts an empty field. Why? Because nobody specified the check. The action is then to modify the form, which works better than asking people to be careful.

On a control chart, a point outside the limits, or an unusual pattern inside them, calls for an investigation. Variation within the limits, without a pattern, is normal for that process. Reacting to each point makes things worse; reducing this variation means improving the process itself. Control limits come from the behavior of the process, while specification limits come from the customer. A process can be stable **and** produce items that don't conform.

Finally, **verify**. Try the correction on a small scale, measure again with the same method, compare with the starting point, then make the change general. This is the [plan, do, check, act](https://www.praxisframework.org/en/library/shewhart-cycle) cycle. If the defects continue, the cause was wrong or incomplete, and you return to the analysis.

> **Exam trap.** The stem says that a correction "was put in place last week". The next step isn't to close the subject but to check that the defects have really decreased.

<!-- section: change-requests | objectives: 2.6.3 -->
## Handling a change request

Changes aren't a sign of failure. The danger comes from changes that nobody assessed or approved. A typical [change control procedure](https://www.praxisframework.org/en/knowledge/change-control) looks like this:

1. **Understand and record** the request in the change log: who asks, what, why.
2. **Assess the whole impact**: scope, schedule, cost, quality, risks, resources, contracts, benefits, and other changes in progress. Involve those who will do the work.
3. **Prepare options** and a recommendation, including "do nothing".
4. **Obtain the decision** from the person or body with the authority: approve, reject, defer, or ask for more information.
5. **Update** the baselines, plans and documents if the change is approved.
6. **Inform** the people concerned, including the requester when the answer is no.
7. **Implement**, then verify the result.

| Where the stem stops | Next step |
| --- | --- |
| A stakeholder has just asked for something | Record it and assess the impact |
| The impact has been assessed | Submit it to the authority that decides |
| The change has been approved | Update the plans and baselines, inform people, then carry it out |
| The change has been rejected | Record the decision and explain it to the requester |
| A member has already made an unapproved change | Establish the facts and the effect, put it through the procedure, then find out why it happened |

Who decides depends on the thresholds defined in the plan. You may have authority over small changes, while a change board or the sponsor decides on those that affect a baseline. With a contract, only the authorized persons can change it: a friendly agreement between two engineers binds nobody and may create a dispute.

**An emergency** has its own route. When waiting would cause harm, make the necessary change with the authority planned for emergencies, then record and assess it afterwards. "Urgent for the customer" isn't automatically an emergency.

**In agile work**, a new idea goes to the product owner, who weighs its value and places it in the backlog. No change board is needed for that. Work in progress isn't disturbed if this would endanger the iteration's goal. Formal control still applies to what was fixed: the overall budget, a contractual date, a regulatory requirement. In a hybrid project, ask which part the request touches, and apply that part's rules.

If changes arrive constantly, look higher up. Requirements may have been collected badly, or an important stakeholder may have been forgotten.

> **Exam trap.** Even a change that costs nothing and pleases everybody must be recorded and assessed. It can affect tests, training, documents or another team. The same goes for a request from the sponsor: their rank speeds up the decision, not the skipping of the assessment.

<!-- section: documents-versions | objectives: 2.6.4 -->
## Keeping documents and versions under control

Many defects have a banal origin: someone worked from an old version. [Configuration management](https://www.praxisframework.org/en/knowledge/configuration-management) prevents this for products and documents:

| Activity | Question | In practice |
| --- | --- | --- |
| Identify | Which items do we control? | Unique name or number, version, owner |
| Control | Who may change them, and how? | Approval, link with the change log |
| Record the status | Which version is current, and where is it used? | Register, history, planned changes |
| Verify | Does reality match the register? | Audit before delivery or at the end of a phase |

It works together with change control but answers another question. Change control decides **whether** to change; configuration management knows **what** the current version is and what depends on it. An impact assessment needs this information: which other items use the part that you want to modify?

For documents, some simple rules are enough:

- **One place, one current version.** Share a link rather than attachments that multiply.
- **Access by need.** Those who need a document can find it; confidential or personal data is limited to authorized people. Withdraw access when someone leaves.
- **Visible status**: draft, approved, superseded.
- **Superseded versions are archived**, not destroyed. They may be needed for an audit or a dispute. [Retention periods](https://www.praxisframework.org/en/knowledge/information-management) come from the organization's policy and the law.
- **Living logs** for risks, issues, changes and decisions, updated when something happens and not on the eve of a review.

Adapt the volume to the need. A team of five may need a board, a decision log and a shared folder, while a medical device requires complete traceability from the requirement to the test. Agile teams document too: they produce what is useful to users, to maintenance and to legal obligations. Their source code, test scripts and backlog also need version control.

When someone reports that two teams are using different versions of a plan, act in this order: identify the approved version, tell both teams, assess the work done on the wrong one, then correct the distribution method so that it doesn't happen again.

> **Exam tip.** If the question is "how could this have been avoided?" and the stem shows an outdated drawing, an unknown version or a document that nobody can find, the answer is about configuration or information management, not about more meetings or more inspection.

<!-- section: key-points -->
## Key points

- Turn quality wishes into criteria that can be measured, agreed before the work. Prevention comes before inspection.
- Assurance looks at the process, control at the product. Verification checks the requirements, validation the real need.
- Contain, find the root cause, correct it, then measure again. Repairing an item doesn't remove the cause.
- Change request: record, assess the whole impact, decide at the right level, update, inform, implement, verify. In agile work, the product owner orders new requests.
- One current version, identified and accessible to those who need it; old versions are archived, and access follows need.
