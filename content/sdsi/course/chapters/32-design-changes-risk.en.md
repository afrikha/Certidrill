Topic 3.2 asks you to modify a design to mitigate risk. The risk is known, but nothing has happened yet: an audit, a test or a new project has shown that a design exposes the business more than it accepts. The question gives an existing architecture, a risk and some constraints, then asks for the change. This chapter explains what a change can act on, when to change nothing, and how to compare two changes. Chapter 33 covers the other case, a design that has already failed.

<!-- section: risk-to-change | objectives: 3.2.1 -->
## From a risk to a possible change

NIST SP 800-30 describes a risk with a few factors: a **threat source** starts a **threat event**, which uses a **vulnerability** and causes an **impact**, with a certain **likelihood**. It adds the **predisposing condition**, a property of the environment that makes harm more or less likely. A server with no external connection, for example, is less exposed to a network attack.

Write the risk in one sentence before you look for a control:

*An intruder who has a supplier's password (threat) uses the shared VPN access (vulnerability) to reach the production servers on a flat network (predisposing condition) and stops the orders for several days (impact).*

Each part of the sentence is a place where the design can change:

| Factor | Design changes that act on it | Example |
| --- | --- | --- |
| Exposure | Remove the service, the path or the data | No remote desktop reachable from the internet |
| Vulnerability | Fix, replace, or put a control in front | Virtual patch by an IPS until the replacement |
| Likelihood of success | Stronger authentication, least privilege | Phishing-resistant MFA for suppliers |
| Spread | Segmentation, separate administrator accounts | One segment per application |
| Impact | Redundancy, tested backups, less stored data | A second site; card numbers replaced by tokens |
| Time to discover | Detection on the path that remains | Alert on denied flows between segments |

> **Exam trap.** A vulnerability alone isn't a risk level. A critical flaw on an isolated test machine can matter less than a medium flaw on a server that every supplier reaches.

<!-- section: risk-responses | objectives: 3.2.1 -->
## Four responses, and only one is a new control

NIST SP 800-39 gives the possible responses. They can be combined, also over time.

| Response | Fits when | In the design | Trap |
| --- | --- | --- | --- |
| **Accept** | The risk is within the tolerance of the organization | No change; the decision, its owner and its review date are written | Silence isn't acceptance |
| **Avoid** | The risk exceeds the tolerance and no practical safeguard exists | Remove the activity, or the connection | Often breaks a business requirement |
| **Mitigate** | The part that can't be accepted, avoided, shared or transferred | Controls that lower likelihood or impact | Some risk always remains |
| **Share or transfer** | Another organization can carry the responsibility or has the expertise | Insurance; a specialized service | Likelihood and harm don't decrease |

NIST is explicit on the last line: a transfer reduces neither the likelihood of the event nor its consequences. An insurer pays an amount; it doesn't bring back the orders. If the stem requires that the service **stays available** or that data **isn't disclosed**, insurance alone fails.

The one who accepts a risk must have the authority to do it. The network engineer describes it; the business owner accepts it.

> **Exam trap.** "Move the application to a cloud provider" isn't a transfer of the whole risk. The provider takes some tasks. The customer still decides who has access and which data goes there.

<!-- section: which-risk-first | objectives: 3.2.1 -->
## Which risk to treat first

A budget pays for two changes, and the review found four risks. SP 800-30 proposes a scale that combines likelihood and impact. This extract applies it:

```text
Risk                                           Likelihood  Impact     Risk level
A  Supplier VPN reaches every server           High        Very High  Very High
B  Unpatched planning server, internal only    Moderate    High       Moderate
C  One data center, in a flood area            Low         Very High  Moderate
D  Brochure website could be defaced           High        Low        Low
```

A comes first. D is as likely as A, but its impact is low: it can wait. B and C have the same level, for opposite reasons, and their changes differ. B asks for less exposure, C for a second location.

Two cautions:

- The level is an estimate. Say what it depends on: "Moderate, because only internal users reach the server". If a project publishes that server, the estimate is void.
- One change can lower several risks. If B's server is also reachable through the supplier VPN, segmentation reduces A and B together, and becomes the best use of the money.

<!-- section: change-patterns | objectives: 3.2.1 -->
## Common changes, with their limits

| Change | Risk it lowers | What it doesn't protect | New risk or failure |
| --- | --- | --- | --- |
| Remove an internet-facing service, or turn off its unused functions | Any attack through it | Internal attackers | Users find a workaround |
| Put a VPN or an access broker in front | Direct attack on the service | Stolen account, if one password is enough | The broker becomes critical: keep sealed local accounts for the day it is down, with an alert at each use |
| Segment by application | Spread from one system to another | Attack through the allowed flow | Forgotten flow blocked; the enforcement point can be a single point of failure |
| Reduce privileges, separate administrator accounts, give rights on request for a limited time | Misuse of a stolen account | Flaw in the application | Emergency access is needed |
| Add IPS or WAF in front of a weak application | Known attacks on that flow | Unknown attacks, unreadable encrypted traffic | False positives; a temporary fix that becomes permanent |
| Second site or path | Failure, disaster | An attack or an error that is copied to both | Hidden shared element (same duct, identity service or keys at the first site); too little capacity after a loss; a test that never happens |
| Separate, protected backups | Destruction of data | Theft of data | Useless if the restore isn't tested |
| Encrypt stored data | Stolen disk or copy | An attacker who uses the application's own account | Lost keys, such as a key kept only inside the encrypted backup |
| Two different products in series | One flaw that opens both layers | Attack through a flow that both allow | More complexity, more errors |
| Install updates on a small group first | A faulty or malicious update everywhere at once | The first group | The other systems wait for the correction |
| Lock accounts after failed logins | Password guessing | A password already known | An outsider who knows the names locks everybody out |
| More detection | Late discovery | Doesn't stop anything alone | Alerts without a reader |

**Compensating control.** When the normal control is impossible, choose another one that gives equivalent or comparable protection. A machine that can't be patched and accepts no agent gets isolation, a filtered flow and monitoring. The compensation must answer the **same** risk: a longer password policy doesn't compensate for a missing patch.

**Look at the direction of the connection.** If an internal system collects the files from a server exposed to the internet, the firewall can refuse every connection from this server toward the inside. If the server sends them, an intruder on it can use the same path.

**Prefer the change that removes the cause.** Deleting an unused remote access beats inspecting it. But read the constraint first: avoiding the risk fails if the stem says that the service must continue.

> **Exam trap.** Replication isn't a backup. If ransomware encrypts the first copy, a synchronous replica receives the encrypted files too, and also an administrator's wrong deletion. Point-in-time copies allow a return to an earlier state; their interval sets the largest loss.

<!-- section: change-side-effects | objectives: 3.2.1 -->
## Examine the change as you examine the design

A change that lowers one risk can raise another. Before you approve it, check five points:

1. **Requirements.** Are the original business requirements still met: users, delay, availability, privacy?
2. **Bypass.** Does another path avoid the new control, such as an old VPN profile or a direct address?
3. **Failure.** If the control stops, does the flow open or close? Who accepts that?
4. **Operation.** Who updates it, reads its alerts and removes the exceptions? A team of three can't tune five new tools.
5. **Transition.** Observe first, then block. Keep a way back.

Then estimate the risk again. What is left is the **residual risk**, and it has an owner. The assessment isn't permanent: NIST SP 800-37 lists events that can require a new decision, among them a new threat or vulnerability, a significant change to the system or its environment, and a change in the supply chain. Chapter 35 places this in the risk management framework.

<!-- section: worked-example | objectives: 3.2.1 -->
## Worked example: a server that can't be patched

A food manufacturer plans its production with an old server. Its operating system no longer receives updates. The replacement arrives in 14 months. The server is on the common server network. All VPN users reach it, and its supplier connects by remote desktop published on the internet.

```text
R1  The planning application keeps working until its replacement
R2  Nothing is installed or changed on the server: the supplier
    would end its support
R3  An infected user computer can reach the web page of the application
    and nothing else on this server
R4  If the server is compromised, it can't reach the other servers,
    except the order database on its one port
R5  The supplier signs in with MFA, reaches this server only, and
    its sessions are recorded
```

| Option | R1 | R2 | R3 | R4 | R5 |
| --- | --- | --- | --- | --- | --- |
| A. IPS on the internet edge, with signatures for the known flaws | Met | Met | **Fails**: internal traffic doesn't cross it | **Fails** | **Fails** |
| B. EDR agent on the server | At risk | **Fails** | **Fails**: detects, doesn't limit ports | **Fails** | **Fails** |
| C. Switch the server off until the replacement | **Fails** | Met | Met | Met | Met |
| D. Insurance, and a signed acceptance of the risk | Met | Met | **Fails** | **Fails** | **Fails** |
| E. Own segment behind a stateful firewall with IPS, two allowed flows; supplier through an access gateway with MFA and recording; internet publication removed | Met | Met | Met | Met | Met |

**E** is the answer. It doesn't repair the server. It lowers the likelihood that someone reaches the flaw, and limits the impact if someone does.

**What remains open.** The web port is allowed, so an attack through that page is still possible. The IPS helps only if it knows the attack and can read the traffic. The server can still harm the order database through the allowed port, so the database account must have few rights. The firewall in the path becomes critical for R1: plan a pair, or accept the outage.

**The risk decision.** The production director accepts the residual risk until the replacement, with a date. If the replacement is late, or if a public attack appears against the application, the decision is reviewed. Without that date, a compensating control becomes the final design.

**Change one requirement.** If R2 disappeared, hardening and an agent would add a different barrier on the server. R3 to R5 would still need the network and the gateway.

<!-- section: decision-table | objectives: 3.2.1 -->
## Situation to change

| Situation | Change to prefer | Tempting but insufficient |
| --- | --- | --- |
| Administration page open to the internet, used by five employees | Remove the publication; access through an authenticated broker | A longer password |
| One compromised web server can reach payroll | Segmentation between applications | A stronger firewall at the internet edge |
| Suppliers share one account | Named accounts, MFA, one target each | Changing the shared password every month |
| A single link to the only data center | Second path from a separate route | A faster link |
| Backup managed with the same administrator account as production | Separate administration and protected copies | More frequent backups |
| A supplier operates the only copy of the data and could stop its activity | Regular export in a readable format, tested in another tool | A longer contract |
| Very low impact, costly control | Written acceptance by the owner, review date | Buying the control anyway |
| No safeguard makes a planned connection acceptable | Avoid: no connection, controlled manual transfer | Connecting with an alert |

<!-- section: key-points -->
## Key points

- Write the risk as threat, vulnerability, condition and impact. Each part shows a possible change.
- Accept, avoid, mitigate, share or transfer. A transfer lowers neither the likelihood nor the harm.
- Combine likelihood and impact to choose the first change, and look for the one that lowers several risks.
- A compensating control answers the same risk as the one it replaces, and has an end date.
- Every change needs a check for bypass, failure mode, operation and transition.
- Residual risk always exists: the business owner accepts it, and an event or a date reopens the decision.
- The right answer keeps the business requirement. Switching off the service rarely does.
