# QZ-sncf-27-correlation — end-of-chapter quiz, SNCF, chapter `27-correlation`

Date: 2026-12-22. 10 questions in `content/sncf/quizzes/27-correlation.yaml`, objective 2.3.3, all `status: draft`. Types: 4 single, 4 multi, 1 dragdrop, 1 ordering.

| Position | Type | Difficulty | What is tested |
| --- | --- | --- | --- |
| 1 | single | 1 | Response group: several responses, stopped with one action |
| 2 | single | 1 | Remediation status event: result of a launch |
| 3 | single | 2 | Host profile qualification that never matches hosts excluded from discovery |
| 4 | multi | 2 | Global host profile vs profile of one operating system |
| 5 | single | 2 | Velocity data vs standard deviation vs raw value |
| 6 | ordering | 3 | Rollout of an allow list from a survey, up to the hosts that already break it |
| 7 | multi | 3 | Connection tracker, snooze period and addressing applied to five hosts |
| 8 | dragdrop | 3 | Compliance value and event after four changes |
| 9 | multi | 3 | Remediations usable with a discovery event (source host, mask, ISE-PIC) |
| 10 | multi | 3 | Baseline polluted by a backup: profile vs rule inactive period, both limits, new learning period |

Check: `npx tsx factory/check-quiz.ts sncf 27-correlation`: 0 problem(s), 0 warning(s).

## Sources (WebFetch, 2026-12-22, one www.cisco.com call per message, no refusal)

10.x administration guide: `correlation-policies` (twice), `correlation-traffic-profiling` (twice), `correlation-compliance-lists`, `correlation-remediations`. 10.x device guide: `discovery-policies`. WebFetch returns the answer of a small model with short quotes, not the raw page.

## Doubts

1. **Q3**: no page says word for word that a host profile qualification fails for a host excluded from discovery. The discovery page says that an excluded host isn't in the network map and that its connections are still recorded; the rest is deduced, as in the chapter.
2. **Q7**: the page doesn't say whether the first connection is counted by the tracker. The numbers are far from the limit, so the answer doesn't depend on it. The snooze period applies to "that rule", so to all hosts (also used by `sncf-4b-rtc-snoozed-second-host`; here it is one of three reasons).
3. **Q8**: "no event" for a return to compliance is deduced: the page says that events are generated when a host goes out of compliance.
4. **Q10**: the page says that upper and lower bounds must both be specified to detect a deviation in both directions. The OR between them is deduced (AND can never be true). The figures are invented but consistent: 161 samples at 400 MB on average (standard deviation 50) and 7 at 6,000 MB give a mean of 633 and a standard deviation of 1,120.
5. **Q10**: not found: whether rules based on a profile stay silent during the inactive periods of this profile. The rule of the exhibit has its own inactive period, so nothing depends on it.
6. **Q6** shares one fact with `sncf-2b-corr-allow-list-first-evaluation` (no event at the first evaluation), but the decision is the order of a rollout.
7. The exhibits are summaries written for the quiz, not screens.

## Mock-exam questions

No factual error found in the 9 questions of objective 2.3.3.

## Chapter to complete / correct

Chapter `27-correlation` (`content/sncf/course/chapters/27-correlation.en.md`).

POL = https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/admin/100/management-center-admin-10-0/correlation-policies.html
LST = https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/admin/100/management-center-admin-10-0/correlation-compliance-lists.html
REM = https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/admin/100/management-center-admin-10-0/correlation-remediations.html

1. **To correct**, section `correlation-rules`, table row "| **Host profile qualification** | The host involved must have certain properties in its profile (operating system, criticality, an application) | Malware events |", and section `key-points`, "Host profile qualification is not available for malware events; connection trackers are not available for malware, traffic profile and VPN troubleshooting events.": a host profile qualification is also unavailable for traffic profile changes and for the detection of a new IP host. Source: POL (already reported by FIX-sncf-bank-configuration).
2. **To correct**, section `correlation-rules`, table row "| **User qualification** | The user involved must have certain properties (name, department) | Traffic profile changes |": it is also unavailable for user activity. The page lists connection, intrusion, discovery and host input events as the events that accept it. Source: POL.
3. **To complete**, section `correlation-rules`, table row "| Host input event | A host attribute or vulnerability was changed by hand or by import |": a rule can't trigger when the definition of a user-defined host attribute is added, changed or deleted, nor when a vulnerability impact qualification is set. Source: POL.
4. **To complete**, section `traffic-profiles`, sentence "**Standard deviations** from the mean: for example, three standard deviations above, which adapts to the normal variation of the site.": to detect drops as well as rises, the rule needs an upper and a lower limit (tested in Q10). Source: POL.
5. **To complete**, section `responses`, sentence "Do not use a remediation based on the **destination** with discovery or host input events: these events concern the source host.": name the four null route types (Block Destination, Block Destination Network, Block Source, Block Source Network). The network types take a mask and block the whole range (tested in Q9). The module needs Telnet and level 15 access on the router. Source: REM.
6. **To complete**, section `responses`, table row "| Set attribute value | Writes a host attribute, for example to tag a suspect host |": the remediation chooses the source or destination host of the event, and there is one remediation per value. Source: REM.
7. **To complete**, section `allow-lists`, table row "| **Not Evaluated** | Is not a target, is still being evaluated, or is not known well enough |": a host whose operating system isn't identified yet stays compliant with all lists until it is identified. Source: LST.
8. **To complete**, section `allow-lists`, sentence "The same is true when you save changes to a list in use.": also when a shared host profile used by the list is changed. ARP, IP, TCP and UDP are always permitted. Source: LST.
