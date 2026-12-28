A report is useful if somebody decides better after reading it. A project ends well if somebody else can use the result without you. This chapter covers both: choosing measures that tell the truth, preparing operations to take over, and closing in good order, even when the project is stopped before its end.

<!-- section: useful-measures | objectives: 2.8.1 -->
## Choosing measures that tell the truth

Start from the decision, not from the data available. For each measure, ask: who will use it, to decide what, and from which value will they act? If nobody can answer, drop it.

| Question asked | Measure that answers | Weak measure |
| --- | --- | --- |
| Will we finish on time? | Forecast end date, float left on the critical path, remaining work against velocity | "80 % complete", as felt by the team |
| Will we stay within budget? | Forecast cost at completion, cost performance index | Money spent, without the work done |
| Is the product good? | Defects found by users, acceptance tests passed | Number of tests written |
| Does the work flow? | Cycle time, work in progress, age of open items | Hours worked, everybody's occupation |
| Will it be useful? | Use, satisfaction, first benefits measured | Number of features delivered |

Money spent proves nothing alone. A project that has spent 50 % of its budget may be ahead or in serious trouble: compare it with the value of the work done.

**Lagging and leading.** The cost overrun of last month is a lagging measure: it reports what has happened. A growing number of unresolved decisions, or a shrinking float, is a leading one: it warns while there is still time. A good report has both.

**Percent complete.** "90 % done" can last for months. Count finished results instead: accepted deliverables, stories that meet the Definition of Done, or a fixed rule such as 0 % until acceptance.

**Side effects.** A measure used as a target changes behavior. Reward the number of tickets closed, and people close small ones. Compare velocity between teams, and estimates swell. Use team measures to improve the work, not to rank people.

> **Exam trap.** A schedule performance index above 1 doesn't prove that the end date is safe. The team may be ahead on work with float while a critical activity is late. When the stem gives both facts, look at the critical path.

<!-- section: reports-decision | objectives: 2.8.1 -->
## Reports that prompt a decision

Match the form to the reader.

| Reader | Needs | Suitable form |
| --- | --- | --- |
| Team | Today's work, blockages | Visible board, burn chart, short daily exchange |
| Sponsor | Status against limits, forecast, decisions expected | One page, exceptions first |
| Steering group | Trend, main risks, options | Short report plus a meeting for the decisions |
| Users and customers | What they will receive and when; the product itself | Demonstration, release notes |

A sponsor's page answers five questions: where are we against the baseline, where will we finish, what has changed, what threatens us, and **what do we need from you, by which date?**

**Colors need rules.** A [red, amber, green report](https://www.praxisframework.org/en/library/rag-reports) only works if thresholds and actions are fixed in advance:

| Color | Example for a milestone | Action |
| --- | --- | --- |
| Green | Forecast within 2 weeks of the baseline | None |
| Amber | Between 2 and 4 weeks | Tell the sponsor, with the correction under way |
| Red | More than 4 weeks | Tell the sponsor at once, with options and a recommendation |

These thresholds are an example: each project sets its own. A **forecast** beyond the limit counts as much as a limit already passed. Without rules, green means "I hope so".

**Bad news travels early.** Say it as soon as the facts are checked, with the effect and the options. Don't wait for the monthly report if the limit is about to be exceeded, and don't wait to have the perfect solution. If you discover that a report already sent was wrong, correct it and tell those who received it.

In agile work, transparency comes mostly from the work itself: a visible backlog, a burn chart and a usable product shown at each review. If a sponsor who is used to Gantt charts complains of seeing nothing, find out which decisions they must make, invite them to the reviews, and give them a short forecast built from real data. Don't build a second reporting system.

> **Exam trap.** "Send more detailed reports" is rarely the answer to a stakeholder who doesn't respond. Ask what they need to decide, then change the content, the form or the channel. Twenty pages can hide a problem as well as silence.

<!-- section: handover-readiness | objectives: 2.8.2 -->
## Preparing the handover to operations

A technically finished product isn't yet a usable service. Someone has to run it, support it, pay for it and correct it. Involve operations **from planning**: their needs (documentation, monitoring, spare parts, access rights) are requirements. Discovered in the last week, they become delays.

The [transition plan and checklist of the PM² method](https://pm2.europa.eu/pm2-artefacts_en) of the European Commission cover the same subjects as this list:

| Subject | Question before go-live |
| --- | --- |
| Goal and prerequisites | What must be true before we start, and what will tell us that it worked? |
| Responsibility | Who owns the product, the data and the budget from which date? |
| Training | Are users **and** support staff trained, close enough to the start to remember? |
| Documentation | Are procedures, configuration, known defects and contracts available and current? |
| Support | Who answers, during which hours, with what help from the project team, until when? |
| Security and privacy | Are access rights, backups and data duties transferred? |
| Fallback | How do we go back if it fails, and who decides? |
| Announcement | Do the people concerned know what changes for them, and when? |

**Decide on readiness with criteria.** Hold a go/no-go review with the future owner. If operations say they aren't ready, don't force the date and don't cancel everything: find out what is missing, assess the consequence, then propose a short postponement, a pilot, a phased start or temporary support from the team. The person with the authority decides.

**Ways to switch**

| Way | Advantage | Price |
| --- | --- | --- |
| All at once | Short, one system only | A failure touches everybody |
| Phased, by site or group | Lessons serve the next group | Two situations to manage at once |
| Parallel run | Results compared, easy return | Double work, higher cost |
| Pilot | Low risk, real feedback | The full benefit comes later |

A parallel run suits an activity in which an error is serious, such as payroll. A phased start suits a chain with fifty shops.

**Early support.** Plan a period in which the project team stays available, with an end date and exit criteria: for example, two weeks without a major incident. Without an end, the project becomes the support service.

With frequent releases, handover happens in small portions. Put it in the Definition of Done: documentation updated, support informed, monitoring in place.

> **Exam trap.** "The product passed every test, so hand it over" forgets the people. If the stem says that support staff haven't been trained, the product isn't ready for use, whatever its technical quality.

<!-- section: closing-steps | objectives: 2.8.3 -->
## Closing a project or a phase

[Closing](https://www.praxisframework.org/en/method/closure-process) ends a temporary organization in a controlled way. Plan it like other work, because attention and people leave early.

| Step | What it produces | Why at this moment |
| --- | --- | --- |
| 1. Check that the work is complete | List of deliverables against the scope and approved changes | You can't ask for acceptance of unfinished work |
| 2. Obtain formal acceptance | Written agreement of the customer or sponsor | Without it, the project remains open |
| 3. Hand over | Product, documents, responsibilities, open points with an owner | The team is still there to explain |
| 4. Close contracts | Deliverables accepted, claims settled, final payments, warranties passed on | Obligations can survive the project |
| 5. Close the accounts | Final costs, unused funds released | After the last invoices |
| 6. Finish the lessons | Lessons that others can use | Before people leave |
| 7. Archive | Records findable, kept for the time required | Audits, warranty, later projects |
| 8. Release people and equipment | Planned departures, recognition, feedback to line managers | Last, once their contribution is complete |

The exact order varies, and several steps overlap. Three rules hold: acceptance before closing, lessons before departure, no contract forgotten.

A **phase** closes in the same way on a smaller scale: deliverables accepted, lessons used in the next phase, and a decision to continue. Lessons are collected throughout; the final session only completes them.

**Common situations**

- *The customer uses the product but doesn't sign.* Ask what is missing, compare with the acceptance criteria, settle the gap. Use isn't always acceptance: check what the contract says.
- *The customer asks for an addition at the end.* Treat it as a change request. It isn't a reason to refuse acceptance of the agreed scope.
- *A small defect remains.* With the customer's agreement, accept with a written reservation: owner, date, follow-up. Don't hide it.
- *Benefits will come next year.* The project can close. Name the person who will measure them, usually on the business side.

> **Exam trap.** If the deliverables are accepted and the team is about to leave, "release the team" isn't the next step when lessons, contracts or handover are still open. Look for the step that will be impossible once people have left.

<!-- section: early-stop | objectives: 2.8.3 -->
## When the project is stopped early

A stopped project is still closed. The need has disappeared, the budget has been withdrawn or the business case no longer holds: the result is different, the discipline is the same.

1. **Confirm the decision** and its date in writing, with the sponsor. The authority to stop is theirs, or that of the governance body.
2. **Inform the team and the stakeholders** quickly and honestly, with the reasons that can be shared.
3. **Stop in a safe state**: no open site, no half-migrated data, no access left active.
4. **Record what was done**: deliverables finished or in progress, costs, reasons for stopping.
5. **Save what can be used** and hand it over: a study, a component, equipment.
6. **Settle the contracts**: with procurement, give the notice provided for and pay what is due. Suppliers don't stop because your project does.
7. **Collect the lessons**, archive, then release people with a next assignment if possible.

In Scrum, one Sprint can be cancelled if its goal becomes obsolete, and [only the Product Owner](https://scrumguides.org/scrum-guide.html) has the authority to do so. That isn't the end of the project: stopping the funding belongs to the sponsor or the governance body.

> **Exam trap.** When the sponsor announces that the project is cancelled, "release the resources immediately" and "keep working until the end of the phase" are both wrong. The next step is the closing process: record the state of the work, handle deliverables and contracts, keep the lessons.

<!-- section: key-points -->
## Key points

- Choose a measure for the decision it serves. Count finished work, look at the forecast, and combine leading and lagging measures.
- A report states the status, the forecast, the threats and the decision expected. Colors need thresholds; bad news needs speed.
- Prepare handover from planning: owner, training, documentation, support, security and a way back.
- Decide go or no-go on agreed criteria, with those who will run the product.
- Close with acceptance, handover, contracts, accounts, lessons, archives, then release of the team.
- A project stopped early is closed as well: safe state, contracts settled, useful results and lessons saved.
