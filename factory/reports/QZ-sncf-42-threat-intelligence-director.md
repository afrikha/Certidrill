# QZ-sncf-42-threat-intelligence-director — end-of-chapter quiz, SNCF, chapter `42-threat-intelligence-director`

Date: 2026-12-22. 10 questions in `content/sncf/quizzes/42-threat-intelligence-director.yaml`, all `status: draft`, objective 4.3.1. Types: 5 single, 3 multi, 1 dragdrop, 1 ordering.

| Position | Type | Difficulty | What is tested |
| --- | --- | --- | --- |
| 1 | single | 1 | TAXII transports, STIX describes |
| 2 | single | 1 | The first observable opens a partially realized incident |
| 3 | single | 2 | STIX file over 40 MB: use a TAXII source |
| 4 | single | 2 | Same indicator in two sources: publish one copy only |
| 5 | single | 2 | TID data isn't synchronized in high availability: backups |
| 6 | dragdrop | 3 | Security Intelligence and TID actions combined, for IPv4 |
| 7 | ordering | 3 | Introduction of a TAXII feed, from the policy to Block |
| 8 | multi | 3 | Value removed from the feed but kept until the TTL ends |
| 9 | multi | 3 | File rule, cloud disposition, TID action and Do-Not-Block List |
| 10 | multi | 3 | Three faults in the policies of two devices |

Check: `npx tsx factory/check-quiz.ts sncf 42-threat-intelligence-director`: 0 problem(s), 0 warning(s).

## Sources (WebFetch, 2026-12-22, one www.cisco.com call per message, no refusal)

- Device Configuration Guide 10.x, Threat Intelligence Director (whole page, in several passes).
- Device Configuration Guide 10.x, File Policies for Network Malware Protection (first 100,000 characters).
- WebFetch returns the answer of a small model with short quotes, not the raw page.

## Doubts

1. **Q6**: the results are those of the IPv4/IPv6 table. For Security Intelligence Block with TID Monitor, the URL and domain tables seem to give a different incident result, so the stem says IPv4.
2. **Q7**: the guide doesn't recommend Monitor before Block. The order follows from the three rules in the stem. That a change of action needs no deployment is deduced: the guide describes the publication of observables, every 5 minutes by default, and asks for a deployment only for the access control policy.
3. **Q8**: the guide says that TID blocks come before access control rules only indirectly (in the Security Intelligence table, access control rules are "processed after Security Intelligence and TID"). The case itself (address removed from the file, TTL still running) is deduced from the TTL rule.
4. **Q9**: F5 combines two rules of the guide (the Do-Not-Block List takes precedence over the action; a Clean file passes). The guide shows no such example for a hash.
5. **Q10**: the guide asks for DNS policy logging so that domain observations generate events. It doesn't say that observations or incidents stop without it. The question therefore speaks only of missing Security Intelligence events.
6. The exhibits are summaries written for the quiz, not copies of screens.

## Mock-exam questions

No error found in the 13 questions of objective 4.3.1. Nearest neighbours, with a different decision: `sncf-4a-tid-si-do-not-block` (Q6), `sncf-4a-tid-taxii-block` (Q7), `sncf-4a-tid-hash-only-monitored` (Q9), `sncf-4a-tid-hash-over-https` (Q10).

## Chapter to complete / correct

Chapter `42-threat-intelligence-director`. Source for every point: `https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/device-config/100/management-center-device-config-10-0/advanced-access-tid.html`

1. **To correct.** Section `tid-requirements`, table row "No observation for domains | Security Intelligence logging turned off for the DNS policy". The guide links this logging to connection and Security Intelligence *events*, not to observations. Proposed row: "No Security Intelligence event for domains | Security Intelligence logging turned off for the DNS policy". In item 5 of the list ("Logging. For addresses, URLs and domains: connection logging and Security Intelligence logging, including DNS policy logging"), say that the logging gives the events that match the observations.
2. **To complete.** Section `priority-security-intelligence`, table row "Block | Monitor | Blocked by Security Intelligence". Add that there is no TID incident for an IPv4 or IPv6 address. Used by Q6.
3. **To complete.** Section `tid-requirements`, sentence "TID configuration and data are **not synchronized** to the standby Management Center: back them up on the active peer." Add: pause synchronization on the active peer before a restore. Not used by the quiz.
4. **To complete.** Section `incidents`, sentence "**Fully realized**: the pattern is complete." Add: after an incident is fully realized, later observations open a new incident. Q4 states this in its stem.
