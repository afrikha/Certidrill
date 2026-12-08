Most of a support technician's day is troubleshooting through tickets: a user reports a problem, the technician gathers facts, tests one cause at a time, fixes or escalates, and documents everything. The exam checks the method (which step comes next), the information to collect, what a good ticket contains, how to set priorities, and the policies that frame the work.

<!-- section: methodology | objectives: 5.1.1 -->
## A structured troubleshooting method

Cisco's general problem-solving model works for any network problem:

| Step | What you do |
| --- | --- |
| 1. Define the problem | Write a clear problem statement: the symptoms and their possible causes |
| 2. Gather facts | Ask the affected users and administrators; collect data from tools (management systems, protocol analyzers, `show` and client commands) |
| 3. Consider possibilities | Use the facts to rule out causes and narrow the list |
| 4. Create an action plan | Start with the most likely cause; change **one variable at a time** |
| 5. Implement the plan | Carry out each step carefully and check whether the symptom disappears |
| 6. Gather results | After each change, collect results with the same methods as in step 2 |
| 7. Analyze results | Is the problem solved? If yes, document and close |
| 8. Iterate | If not, go back to step 4 with the next most likely cause; document each change so that it can be backed out if the problem is not solved within the maintenance window |

Changing one variable at a time is what makes the fix reproducible: if you change three settings and the problem disappears, you do not know which change solved it, and you may have created another problem. When the common causes are exhausted, **escalate** to the next level of support or to the vendor's technical support.

Courses and help desks also name a few ways to search for the cause (common practice, not part of Cisco's model above):

| Approach | How | When |
| --- | --- | --- |
| **Bottom-up** | Start at the physical layer (cable, link light), then IP settings, then the application | Hardware or cabling suspected, or no idea yet |
| **Top-down** | Start at the application, go down the layers | The network works for others and one application fails |
| **Divide and conquer** | Start in the middle (for example `ping` the gateway), then go up or down depending on the result | Experienced technician, clear symptom |
| **Follow the path** | Test each device between source and destination | Remote destination unreachable (`tracert`/`traceroute`) |

> **Exam trap.** "Replace the cable, reboot the switch and change the IP address, then test" is the wrong answer even if it works: one change at a time, test after each one, and document what changed.

<!-- section: information-gathering | objectives: 5.1.1 -->
## Gathering information

Before testing anything, get the facts from the user and from the systems:

| Question | Why it matters |
| --- | --- |
| What exactly happens? Any error message? | The exact text often names the cause; ask for a screenshot |
| When did it start? Did it ever work? | Separates a new installation from a failure |
| What changed recently? | Updates, moves, new devices, password changes cause most problems |
| Who is affected: one user, a floor, everyone? | Scope: one user points to the endpoint; many users point to a shared device or service |
| Where: which device, location, network (wired, Wi-Fi, VPN)? | Narrows the path to test |
| Can you reproduce it? | A problem you can trigger can be tested and verified |

Use **open questions** ("What do you see when you connect?") to collect details, then **closed questions** ("Is the cable plugged into the wall jack?") to confirm a point. Listen without blaming the user, repeat the problem back to confirm you understood it, and never assume: check the user's statements with tools (`ipconfig`, `ping`, the switch port LED).

> **Exam tip.** "Identify the problem" always comes first: when a question asks for the first action on a new ticket, the answer is to gather information (question the user, reproduce, check what changed), not to replace hardware or reboot.

<!-- section: tickets-documentation | objectives: 5.1.1 -->
## Tickets and documentation

A **ticket** records a request or an incident from creation to closure. Accurate and complete documentation lets anyone pick up the ticket, avoids repeating tests, and builds a history for similar problems.

```text
Ticket:      INC-20481
Opened:      2026-12-08 09:12   Status: In progress   Priority: P2
Requester:   J. Martin, Accounting, ext. 2241
Asset:       Laptop LT-0472, wired, desk 3B-14 (wall jack 3B-14-2)
Summary:     No network access since moving desks this morning
Details:     Link LED off on laptop. Same laptop works at desk 3B-10.
Actions:     09:20 Tested with known-good patch cord: no link.
             09:31 Wall jack 3B-14-2 not in port map: escalated to network team.
Next step:   Network team to patch 3B-14-2 to SW1 (VLAN 10).
```

| A good ticket has | A poor ticket has |
| --- | --- |
| Contact details and location of the user | "User called" |
| Device, asset tag, connection type | "Laptop" |
| Precise symptom, error text, start time, scope | "Internet broken" |
| Each test performed, with time and result | "Checked everything" |
| Cause, solution, and user confirmation before closing | Closed with no resolution |

Write facts, not opinions, and update the ticket as you work, not from memory at the end. Never write passwords or other secrets in a ticket.

Beyond tickets, keep the **network documentation** current: physical and logical maps, addressing plan, port maps and labels, configurations, a **baseline** of normal behavior (to compare against when something seems slow), a **change log**, and a knowledge base of solved problems with their fixes.

> **Exam trap.** A ticket is not closed when the technician thinks the problem is fixed: verify the full function with the user, record the cause and the solution, then close it.

<!-- section: prioritization | objectives: 5.1.1 -->
## Prioritization

Help desks usually set a ticket's priority from its **impact** on the business (how many users, how critical the service) and its **urgency** (how fast it hurts the business), as their own rules define them. Tickets are handled by priority, not by arrival order or by who calls loudest. A whole branch offline (high impact, high urgency) comes before a request for information or a cosmetic issue (low impact, low urgency); how the mixed cases rank is set by the help desk's priority rules.

Cisco technical support (TAC) uses four severity levels for vendor cases:

| Severity | Impact on the business |
| --- | --- |
| **S1** | Critical: the product or service is down |
| **S2** | Substantial: the product or service is degraded |
| **S3** | Minimal: partially degraded, most operations continue |
| **S4** | None: request for information about features, implementation or configuration |

When you open a case with a vendor, have ready the service contract number, the device serial number, the model, its location, the severity, the problem history, a topology description and relevant command output (for example `show tech-support`).

**Escalate** when the problem is beyond your skills, needs permissions you do not have, or exceeds the time allowed by the service level agreement (SLA). Escalating is part of the process, not a failure: hand over a complete ticket so the next level does not start again.

<!-- section: policies-procedures | objectives: 5.1.1 -->
## Policies and procedures

| Policy or procedure | What it means for the technician |
| --- | --- |
| **Change management** | No change to production devices without approval; work in the agreed **maintenance window**; have a back-out plan |
| **Escalation path** | Who to call at each level and after how long |
| **Service level agreement** (SLA) | Maximum response and resolution times by priority |
| **Security policy** | Verify the identity of the requester before a password reset or access change; use your own account; no shared or written-down passwords |
| **Acceptable use and privacy** | Access user data only as the ticket requires; ask before taking remote control of a user's computer |
| **Documentation standards** | Required ticket fields, naming and labeling conventions |

Keep the user informed: give an expected time, explain in plain words what you are doing, and tell them when the ticket is closed.

> **Exam tip.** When a fix needs a change on a production switch or router and the request comes outside the process ("just do it now, the manager agrees"), the correct action is to follow change management: document the request and get approval, unless the procedure defines an emergency change.

<!-- section: key-points -->
## Key points

- Method: define the problem, gather facts, consider possibilities, plan, implement, gather and analyze results, iterate; one variable at a time; escalate when common causes are exhausted.
- Common approaches (not part of Cisco's model): bottom-up, top-down, divide and conquer, follow the path.
- First action on a new ticket: gather information (symptom, error text, start time, what changed, scope, reproduce).
- A ticket is accurate and complete: user, device, location, symptom, each test with result, cause, solution, user confirmation; no passwords.
- Keep maps, addressing plan, port maps, configurations, baseline, change log and a knowledge base.
- Priority follows business impact and urgency, as the help desk's rules define them. Cisco TAC severities: S1 down, S2 degraded, S3 minimal impact, S4 information.
- Follow change management, the SLA, the escalation path and the security policy (verify identity, least access to user data).
