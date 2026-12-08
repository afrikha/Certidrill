A help desk turns user requests into tickets, works them in a sensible order and meets commitments measured by an SLA and KPIs. Each ticket is solved with the same method, the eight problem-solving steps of the exam topics, and leaves documentation that the next technician can use. The exam tests the vocabulary, the order of the steps and, above all, the first or next action in a short scenario.

<!-- section: help-desk-concepts | objectives: 1.1.1 -->
## Tickets, queues and time management

A **ticketing system** records every request or incident as a **ticket** with a unique number. The ticket is the single record of the case: who asked, what is wrong, what was done and when.

| Ticket field | Content |
| --- | --- |
| Ticket number | Unique identifier, given to the user for follow-up |
| Requester and contact | Name, department, phone or e-mail, best time to call |
| Device or asset | Computer name, asset tag, serial number, location |
| Category | Hardware, software, network, account, printing… used for routing and statistics |
| Priority | Set from impact and urgency (see below) |
| Status | New, assigned, in progress, waiting (on the user or a supplier), resolved, closed |
| Description and work notes | The problem, the steps taken, the results, time-stamped |
| Resolution | What fixed the problem, and the root cause if known |

**Queue management** decides which ticket is worked next:

- Work by **priority**, then by age (oldest first) within the same priority. Do not pick only the easy tickets.
- Every ticket has an **owner**; take ownership when you start it, and reassign or escalate it rather than leaving it idle.
- Keep the **status** current: a ticket waiting for the user must show it, so that the queue and the SLA clock reflect reality.
- **Escalate** (to level 2, a specialist team or a supervisor) when the fix needs rights, skills or tools you do not have, or when the SLA is at risk. Escalation is functional (to more expertise) or hierarchical (to management).

**Time management** keeps the queue moving: set a time limit for a first attempt before escalating, avoid starting a new task in the middle of a call, follow up on waiting tickets at the promised time, and tell the user how long the fix will take.

> **Exam trap.** A technician who stays on a hard ticket for hours while higher-priority tickets wait is managing time badly. When the fix is beyond your role or your time limit, escalate with complete notes instead of trying "one more thing".

<!-- section: sla-kpis | objectives: 1.1.1 -->
## SLA, priority and KPIs

A **service level agreement (SLA)** is the commitment between the IT service and its customers: hours of service, and target times per priority. Two clocks matter:

| SLA measure | Starts | Stops |
| --- | --- | --- |
| **Response time** | When the ticket is created | When a technician first acknowledges or contacts the user |
| **Resolution time** | When the ticket is created | When service is restored and the ticket is resolved |

Meeting the response time does not meet the resolution time: a quick "we are looking at it" only stops the first clock.

**Priority** combines **impact** (how many users, how much of the business is affected) and **urgency** (how fast the business needs it fixed):

| | High urgency | Low urgency |
| --- | --- | --- |
| **High impact** (a whole site, a critical service) | Priority 1, critical | Priority 2, high |
| **Low impact** (one user, a workaround exists) | Priority 3, medium | Priority 4, low |

The labels and targets vary by organization; the logic does not. One executive's printer is a low-impact incident unless the SLA says otherwise; the e-mail service down for everyone is high impact and high urgency.

**Key performance indicators (KPIs)** measure how well the help desk works:

| KPI | Measures |
| --- | --- |
| First contact resolution (FCR) | Share of tickets solved during the first contact, without escalation or call-back |
| Average response time, average resolution time | Speed, compared with the SLA targets |
| SLA compliance | Share of tickets that met their SLA times |
| Backlog | Number of open tickets, and how old they are |
| Reopened tickets | Tickets closed too early or badly fixed |
| Customer satisfaction (CSAT) | User rating after the ticket is closed |
| Average handle time, abandon rate | Time per call, and calls dropped before an answer |

> **Exam tip.** KPIs pull against each other: closing tickets fast improves resolution time but raises reopened tickets and lowers satisfaction. The right answer improves service, not just a number.

<!-- section: ticket-documentation | objectives: 1.2.1, 1.2.2 -->
## Documenting a customer interaction

The ticket must give a **clear, concise, factual and comprehensive** description of the problem, the troubleshooting steps and the results. Write it for a reader who was not there: the user, a level 2 technician, or you in six months.

| Quality | Means | Weak | Better |
| --- | --- | --- | --- |
| Clear | Plain words, one idea per line | "Fixed the thing with the network" | "Reconnected the docking station's network cable; link light on" |
| Concise | Only what helps | A transcript of the whole call | The symptom, each test and its result |
| Factual | What was seen and done, not opinions | "User broke the laptop again" | "Screen cracked; user reports the laptop fell from a desk" |
| Comprehensive | Nothing a reader would have to ask again | "Printer error" | "Error code shown on the panel, printer name, time, tests done, result" |

Useful documentation for future interactions:

- records the **exact error message** and code, the device name and the time, so that the ticket can be found by search and matched with logs;
- lists **each step and its result**, including those that did not work, so nobody repeats them;
- states the **resolution and the root cause**, not just "fixed";
- uses the **categories** of the ticketing system correctly, so that trends (ten tickets on the same printer) appear in reports;
- turns a repeated fix into a **knowledge base article** that the next technician or the user can follow.

> **Exam trap.** "Issue resolved" with no steps is not documentation. Neither is a note that blames the user, uses private abbreviations, or contains the user's password: a ticket is read by many people and never stores credentials.

<!-- section: problem-solving-steps | objectives: 1.3.1, 1.3.2, 1.3.3, 1.3.4, 1.3.5, 1.3.6, 1.3.7, 1.3.8 -->
## The problem-solving process

The exam topics give eight steps, in this order. Ordering questions use exactly this list.

| Step | Key actions |
| --- | --- |
| 1. Define the problem | State the symptom in one sentence the user agrees with |
| 2. Gather detailed information | Questions, error messages, scope, recent changes, logs, reproduce the problem |
| 3. Identify a probable cause of the failure | Form a hypothesis, start with the simple and likely causes |
| 4. Devise a plan to resolve the problem | Choose the fix, check its impact, approval and a way back |
| 5. Make necessary changes to implement the plan | Apply the fix, within your rights, one change at a time |
| 6. Observe the results of the changes | Test the full function with the user |
| 7. If the problem is not resolved, repeat the process | Back out the change if needed, new hypothesis, or escalate |
| 8. Document the changes made to resolve the problem | Changes, result, root cause; update the ticket and the knowledge base |

> **Exam tip.** "What should the technician do first?" is almost always step 1 or 2: understand and gather information. Replacing hardware, reinstalling or rebooting before asking questions skips the method.

<!-- section: define-and-gather | objectives: 1.3.1, 1.3.2 -->
## Defining the problem and gathering information

**Define the problem** precisely: "Outlook cannot send e-mail since this morning; receiving works" is a problem; "e-mail is broken" is not. Restate it to the user and get agreement.

**Gather detailed information** before touching anything:

- **Open questions** let the user describe the problem ("What were you doing when it happened?"); **closed questions** confirm a detail ("Is the cable plugged in?").
- **Error messages**: exact text or a screenshot.
- **Scope**: one user, one device, one application, or everyone on a floor? Several users with the same symptom point to a shared cause (server, network, service).
- **Recent changes**: updates, new software, a move to another desk, a new password. "What changed?" is the most productive question.
- **Reproduce** the problem, and read the logs (Event Viewer on Windows, Console on macOS).
- **Check the ticket history** and the knowledge base: the problem may be known.

> **Exam trap.** Taking the user's diagnosis as fact ("the network is down") is a beginner's mistake. Verify: if other sites load, the network is not down.

<!-- section: cause-and-plan | objectives: 1.3.3, 1.3.4 -->
## Finding a probable cause and planning the fix

**Identify a probable cause.** Use the information to form a hypothesis, and test the simple, likely causes first: power and cables, a setting, a full disk, a locked account, before a failed motherboard. Two common approaches:

- **Follow the path**: from the user's device outward (cable or Wi-Fi, address, gateway, DNS, server) or from the application downward.
- **Divide and conquer**: test in the middle (for example, `ping` the gateway) to rule out half of the path at once.

If the test does not confirm the hypothesis, form a new one; if you run out of ideas or rights, escalate.

**Devise a plan.** Before changing anything, decide:

| Question | Why |
| --- | --- |
| What exactly will change? | One clear action per attempt |
| What could it break, and for whom? | A fix on a shared printer or server affects everyone |
| Is a backup needed? | Before reinstalling, reimaging or editing settings with user data at stake |
| Is approval or a change window needed? | Many changes follow the organization's change policy |
| How do we undo it? | A rollback plan if the change makes things worse |
| Is it within my role? | If not, escalate with the plan |

<!-- section: implement-verify-repeat | objectives: 1.3.5, 1.3.6, 1.3.7 -->
## Implementing, observing and repeating

**Make the necessary changes** as planned, one at a time, so that you know which change worked. Tell the user what you are doing, especially in a remote session.

**Observe the results.** Test the full function, not only the symptom: the user sends an e-mail and receives a reply, prints the real document, opens the shared folder. Ask the user to confirm. Where possible, take a preventive step (for example, schedule the update that caused the bug to be fixed on other computers, or explain the cause to the user).

**If the problem is not resolved, repeat the process**: undo a change that did not help (unless it is a harmless improvement), go back to gathering information with what you learned, and form a new hypothesis. Escalate when the plan is beyond your rights or the SLA is at risk.

> **Exam trap.** Changing three settings at once and seeing the problem disappear tells you nothing about the cause, and may leave two needless changes behind. One change, then observe.

<!-- section: document-changes | objectives: 1.3.8, 1.2.2 -->
## Documenting the changes

The last step is not optional. Record in the ticket:

- every **change** made (setting, driver version, part replaced, account unlocked) and when;
- the **result** observed and the user's confirmation;
- the **root cause**, if known, and any follow-up (a part on order, a problem ticket for a recurring fault);
- a new or updated **knowledge base article** when the fix will be useful again.

Then resolve the ticket. The user's confirmation, or the SLA's rule for waiting tickets, decides when it is closed.

> **Exam tip.** In an ordering question, "document" comes last, after "observe the results", and "define the problem" comes before "gather information". The middle order is cause, plan, change.

<!-- section: key-points -->
## Key points

- A ticket records requester, device, category, priority, status, work notes and resolution; queues are worked by priority, then by age.
- SLA response time ends at first contact; resolution time ends when service is restored.
- Priority = impact × urgency. KPIs: first contact resolution, response and resolution times, SLA compliance, backlog, reopened tickets, satisfaction.
- Notes are clear, concise, factual and comprehensive: exact errors, each step and result, resolution and root cause, never passwords.
- The eight steps: define, gather, probable cause, plan, implement, observe, repeat if needed, document.
- Ask first, change one thing at a time, verify with the user, escalate what is beyond your role.
