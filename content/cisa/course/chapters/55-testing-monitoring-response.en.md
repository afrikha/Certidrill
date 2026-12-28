This chapter covers the attacks that exploit weak controls, the tests that reveal the weaknesses, the logs that show an intrusion, the response that limits it and the evidence that survives it. The auditor does not run the response or repair systems, but judges whether the process works and reports the cause rather than the symptom.

<!-- section: attack-methods | objectives: 5.5.1 -->
## Attacks and the weakness behind them

For each attack, ask which control should have stopped it.

| Attack | How it works | Weakness exploited | Control that answers it |
| --- | --- | --- | --- |
| Phishing, targeted phishing | A message leads a person to a false page, a file or a payment | Easy delivery, passwords that can be replayed, unverified requests | Mail filtering and sender authentication, phishing-resistant sign-in, easy reporting |
| Payment fraud by impersonation | A false manager or supplier changes bank details | Change accepted on one message | Confirmation through a known second channel, two approvers |
| Password spraying | A few common passwords against many accounts | Weak passwords, lockout counted per account | Multiple factors, blocked common passwords, detection across accounts |
| Credential stuffing | Pairs stolen elsewhere are tried here | Reused passwords | Multiple factors, reset of exposed accounts |
| Interception between two parties | The attacker relays or alters the traffic | Unencrypted or unauthenticated protocol, ignored certificate errors | Encrypted and authenticated sessions |
| Denial of service | Traffic exhausts the connection or service | Limited capacity | Filtering by the provider, resilience plan |
| Ransomware | Data is encrypted, often stolen first | Unpatched entry point, flat network, reachable backups | Patching, segmentation, protected and tested backups |
| Supply chain compromise | Malicious code arrives through a trusted component or supplier | No check of origin or integrity | Inventory of components, verified sources, limited supplier access |

[MITRE ATT&CK](https://attack.mitre.org/techniques/T1110/) describes these techniques with their mitigations.

**Social engineering.** Training helps, but no one recognizes every message. [NCSC guidance](https://www.ncsc.gov.uk/guidance/phishing) recommends several layers: stop messages from arriving, help people to report them, limit the effect of a click, respond quickly. A low click rate in a simulation is therefore weak evidence. The reporting rate, the reporting delay and what happens after a click say more. Blaming the people who clicked reduces reporting.

**Web flaws.** The current edition of the [OWASP Top 10](https://top10.owasp.org/2025/) is that of 2025. Four flaws to recognize:

| Flaw | Sign in the stem | Main correction |
| --- | --- | --- |
| SQL injection | Text typed in a form changes the database query | Parameterized queries, then input validation and limited database rights |
| Cross-site scripting | A script entered by one user runs in another user's browser | Output encoding for its context, sanitizing of HTML |
| Cross-site request forgery | A signed-in user's browser sends a request that the user did not intend | A token that the attacker cannot guess, tied to the session |
| Broken access control | Changing a number in the address shows another customer's file | Authorization check on the server for every request |

> **Exam trap.** A web application firewall can reduce exposure while the code is corrected. It does not remove the flaw. If the stem asks for the most effective correction, choose the fix in the code. If it asks what to do until the fix is ready, the filter becomes a good answer.

<!-- section: scans-penetration-tests | objectives: 5.5.2 -->
## Scan or penetration test

| | Vulnerability scan | Penetration test |
| --- | --- | --- |
| Question | Which known weaknesses may be present? | What could an attacker achieve by using them? |
| Method | Largely automated, broad | Skilled people who exploit and combine weaknesses |
| Frequency | Regular, and when serious weaknesses are published | Periodic, and after a major change |
| Limits | False positives, known weaknesses only, weak view of combinations | A single date, limited scope and time |
| Danger to operations | Usually low, not zero | Higher: real attacks on real systems |

A scan reports **possible** weaknesses. A penetration test confirms some of them and shows their consequence. Neither proves that a system is secure.

With sign-in rights, a scan sees missing patches and settings that an external view cannot show. Compare its scope with the asset inventory: a perfect report on 60% of the servers leaves the other servers unexamined.

**Rules of engagement.** [SP 800-115](https://csrc.nist.gov/pubs/sp/800/115/final) recommends that they be settled before any intrusive test. Look for:

- written authorization from someone who has the right to give it, and from the hosting provider if its systems are concerned;
- systems included and **excluded**, dates and hours, source addresses;
- techniques allowed and forbidden, such as denial of service or social engineering;
- contacts at any hour, criteria for stopping, and what to do if a real intruder is found;
- protection, return and destruction of the data collected;
- legal review, confidentiality and liability.

Full information given to the testers improves coverage in the available time. No information imitates an outsider but may miss weaknesses. Not telling the monitoring team tests detection, provided that a few responsible people know.

> **Exam trap.** The testers are ready and the business owner agrees, but nothing is signed. The first step is formal authorization with an agreed scope. The choice of tools comes later.

<!-- section: ranking-correction | objectives: 5.5.2 -->
## Ranking and correcting the findings

A severity score is a starting point. The base score of [CVSS](https://www.first.org/cvss/v4.0/user-guide) measures severity, not the risk to your organization. Risk also needs:

- **threat**: is the weakness being exploited now, or likely to be? [EPSS](https://www.first.org/epss/) estimates the probability of exploitation in the next 30 days;
- **exposure**: can it be reached from the internet, or only from an isolated segment?
- **value**: what does the system support, and which data does it hold?
- **existing controls**: does something already limit the effect?

A "medium" weakness under active attack on an internet-facing payment server can therefore come before a "critical" one on an isolated test machine.

Then follow each finding to its end: validated, owner named, deadline set by risk, corrected, **verified by a new test**. When no patch exists or the system cannot accept it, isolation or another measure can reduce the risk, with an acceptance signed by the right manager and an end date. [SP 800-40 Rev. 4](https://csrc.nist.gov/pubs/sp/800/40/r4/final) treats verification and continued monitoring as part of the response.

If the same weakness returns every quarter, look for the cause: an old server image, an incomplete inventory or developers without guidance.

> **Exam tip.** A closed ticket is only a statement. A rescan or a retest is better evidence that the weakness is gone.

<!-- section: logging-monitoring | objectives: 5.5.3 -->
## Logs that can be trusted and are read

| Question | What to expect | Typical finding |
| --- | --- | --- |
| Which events? | Choice based on risk: failed **and** successful sign-ins, use of privileges, changes of rights and settings, access to sensitive data | Default settings, successful sign-ins ignored |
| Same time? | Clocks synchronized with a common source, time zone recorded | Events that cannot be put in order across systems |
| Complete? | Critical systems send their logs, and an alert signals an interruption | A server silent for months, and nobody noticed |
| Protected? | Sent quickly to a separate system, restricted access, integrity checks or write-once storage | The administrator can erase the record of their own actions |
| Reviewed? | Defined frequency, independent reviewer, correlation between sources | Logs kept, never read |
| Alerts handled? | Thresholds adjusted, response times, escalation | Thousands of alerts, most closed without examination |
| How long? | Period based on law, investigations and the usual delay of discovery | Logs deleted after 14 days while intrusions are found after months |

**Administrators** are the difficult case. They have the rights to stop logging or change a local file, so a policy that forbids it is not enough. [SP 800-53 Rev. 5](https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final) proposes a repository on a physically different system and gives the management of logging to a limited group. The review should also be done by someone other than the person whose actions are recorded.

**More is not better.** Logging everything hides the important events and may record personal data or passwords. The choice of events should have a documented reason and be reviewed when risks change.

To test operation, do not stop at the configuration. Ask for a harmless event to be generated, then follow it: recorded, transmitted, alerted, examined, closed. Then sample past alerts and look for the decision and its delay.

> **Exam trap.** Between "logs are kept for only six months" and "database administrators can modify the logs", the second is normally the greater concern. A short record can still be believed. A record that the person under review can alter cannot.

<!-- section: incident-response | objectives: 5.5.4 -->
## Assessing incident response

[SP 800-61 Rev. 3](https://csrc.nist.gov/pubs/sp/800/61/r3/final) places incident response within everyday risk management, in line with the six functions of the NIST Cybersecurity Framework 2.0. The older revision, with its separate life cycle, is withdrawn, but its stages remain a useful order for an audit:

| Stage | Evidence of a working control |
| --- | --- |
| Preparation | Approved plan, named roles with deputies, authority to disconnect a system, contacts available offline, exercises with corrections followed up |
| Triage | Written criteria for declaring an incident, priority by impact rather than by order of arrival |
| Containment | Decisions recorded with time and author, effects on service and evidence considered |
| Eradication | Entry point found and closed, all affected systems identified, stolen credentials changed |
| Recovery | Clean source verified, order set by the business, owner's acceptance, closer monitoring |
| Notification | Duties by country, sector and contract known **in advance**, decision by the authorized person with legal advice |
| Lessons learned | Meeting soon after closure, root cause, actions with owner and date, plan updated |

**Outsourcing.** A provider may detect and act, but the organization stays accountable. The contract should state how quickly the provider must report, what it may do alone and who has access to the logs.

**Notification.** Deadlines may be short and depend on the law, so the audit looks for a procedure that identifies them, and tests whether past incidents were assessed and reported on time. The auditor does not decide to notify an authority.

**Figures.** A fall in the number of incidents may mean better protection or poorer detection. Compare it with other sources, such as help desk tickets and monitoring alerts, before drawing a conclusion.

If the auditor discovers what looks like an intrusion in progress, the first action is to inform the people named in the response procedure, without investigating alone or warning a possible suspect.

> **Exam tip.** When asked for the **best** evidence that a plan works, prefer the results of an exercise or of a real incident, with corrections completed, to an approved document or a training certificate.

<!-- section: digital-evidence | objectives: 5.5.5 -->
## Preserving digital evidence

Decide early whether the case may lead to a court or to a disciplinary measure. While that is unknown, preserve.

**Order of collection.** Go from what disappears first to what lasts. [RFC 3227](https://www.rfc-editor.org/rfc/rfc3227.txt) gives this logic:

1. Memory, running processes and network connections.
2. Temporary files.
3. Disk.
4. Remote logs and monitoring data.
5. Physical configuration, archives and backups.

Adapt the order: a remote log that will be overwritten tonight becomes urgent. Restarting or switching off destroys the first level, and a normal shutdown can also change files. Disconnecting from the network limits the damage, but ends live connections and may trigger destructive code. Record the choice and its reason.

**Copies and integrity.** [SP 800-86](https://csrc.nist.gov/pubs/sp/800/86/final) describes the usual sequence. Connect the original through a write blocker. Calculate its hash. Make a **bit-by-bit image**, which includes deleted files and free space that an ordinary copy leaves out. Compare the hash of the image with that of the original, then calculate the original's hash again. Store the original securely and analyze only the copy. Use a current hash algorithm: the examples in this 2006 guide are out of date.

**Chain of custody.** The record states who collected each item, where and when, who held it, how it was stored, why it was handed over and what was done to it. One gap allows the other side to claim that the item was changed. Matching hashes show that the data is identical to what was measured. They do not show who had it before.

**When to call a specialist.** Call one when prosecution, dismissal or a major claim is possible, when the technique exceeds the team's skills, or when the internal team may be involved. The auditor informs management and legal counsel, protects what is accessible and does not explore the suspect computer. Privacy law also limits what may be collected.

> **Exam trap.** "Copy the relevant files to a safe folder" seems prudent, but an ordinary copy changes dates, omits deleted data and has no custody record. Leave the device untouched, secure access to it and call a trained person.

<!-- section: decide-response | objectives: 5.5.2, 5.5.3, 5.5.4, 5.5.5 -->
## Choosing between two good answers

| Situation | Best answer | Why the tempting answer loses |
| --- | --- | --- |
| The scan shows a critical weakness that the administrator calls a false positive | Obtain evidence, by examining the system or by a second test | Accepting the statement or reporting at once both skip the facts |
| The same attack succeeds twice in a year | Examine the follow-up of the first incident's corrective actions | A new tool does not explain why the lesson was not applied |
| Suspected fraud, computer still switched on | Secure the place and have a specialist capture the memory first | Switching it off protects the disk but loses the memory |

<!-- section: key-points -->
## Key points

- Start from the weakness that the attack exploited, not from the name of the attack.
- A scan finds possible known weaknesses. A penetration test shows what an attacker could do with them, on one date and within one scope.
- No intrusive test without written authorization, scope, exclusions, contacts and stop criteria.
- Severity is not risk. Add threat, exposure, value and existing controls, then verify the correction.
- Logs need relevant events, common time, protection from administrators, independent review, handled alerts and sufficient retention.
- Judge incident response by exercises, records and completed corrections.
- Volatile data first, a verified image, work on the copy, an unbroken chain of custody and a specialist when the case may go to court.
