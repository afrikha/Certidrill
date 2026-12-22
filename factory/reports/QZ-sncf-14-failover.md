# QZ-sncf-14-failover — end-of-chapter quiz, SNCF, chapter `14-failover`

Date: 2026-12-22. 10 questions in `content/sncf/quizzes/14-failover.yaml`, objective 1.3.2, all `status: draft`. Types: 5 single, 3 multi, 1 dragdrop, 1 ordering.

| Position | Type | Difficulty | What is tested |
| --- | --- | --- | --- |
| 1 | single | 1 | What the failover link carries, compared with the state link |
| 2 | single | 1 | IP and MAC addresses of the new active unit |
| 3 | single | 2 | Break, compared with unregister and switch |
| 4 | single | 2 | EtherChannel as failover link: one member in service |
| 5 | multi | 2 | Licenses before failover encryption (DES), IPsec option |
| 6 | ordering | 3 | Planned move of the primary unit and return to the original roles |
| 7 | multi | 3 | Interface failure threshold of 2, unmonitored interface, comparison with the standby |
| 8 | dragdrop | 3 | Result of six tests (Snort 50%, disk 94%, hellos, interface tests, startup) |
| 9 | single | 3 | Design of the failover and state links with three requirements |
| 10 | multi | 3 | Timeline of six events, state of the pair at the end |

Check: `npx tsx factory/check-quiz.ts sncf 14-failover`: 0 problem(s), 0 warning(s).

## Sources (WebFetch, 2026-12-22, one call per message, no refusal)

- 10.x device guide, `ha-scale-high-availability` (read to the end, in several calls).
- Tech notes 221065 (failover status messages) and 212699 (configure high availability).
- Threat Defense command reference, `s_4` (show failover), first 100,000 characters only.
- WebFetch returns the answer of a small model with short quotes, not the raw page.

## Doubts

1. **Q4**: the guide states the "only one interface is used" rule for an EtherChannel used as the failover link. The question applies it to a combined failover and state link, which is the same interface.
2. **Q7, event 5**: DMZ is down on both units. The guide says that an interface that fails on both units goes to "Unknown" and does not count. The key is the same with both ways of counting (3 against 1, or 2 against 0).
3. **Q8, first test**: exactly 50% of the Snort instances down is not a trigger, because the guide says "more than" half. No page gives the exact 50% case as an example.
4. **Q6**: the order of the steps is my reasoning from documented behavior (switch of the active peer, return as standby, bulk synchronization before Standby Ready). No Cisco page gives this procedure as a list.
5. **Q6, Q8 and Q10** combine facts that some mock-exam questions test one at a time (return as standby, failover link lost, both units active at startup). The situations and the decisions differ.
6. The tables of Q2, Q7 and Q10 are summaries written for the quiz, not CLI output.

## Mock-exam questions

No error found in the 26 questions of objective 1.3.2.

## Chapter to complete / correct

Chapter `14-failover` (`content/sncf/course/chapters/14-failover.en.md`). Guide = https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/device-config/100/management-center-device-config-10-0/ha-scale-high-availability.html

1. **To correct**, section `role-changes`: "A suspended standby that reloads can start as active with the same IP addresses as its peer, which duplicates addresses on the network." The guide says that suspension is temporary and that a reloaded unit "resumes the high-availability configuration automatically". Tech note 212699 limits the risk to a reload from the Lina CLI where the engineer answers Y to "Save?": the disabled failover state is then saved. Source: https://www.cisco.com/c/en/us/support/docs/security/firepower-management-center/212699-configure-ftd-high-availability-on-firep.html. No question depends on this point.
2. **To check**, section `verify`: "`show failover config-sync errors all`, correct the change, then resume". According to the WebFetch summary, the guide first runs the failover reset command on the active unit, and corrects the change only if that fails. Source: guide. No question depends on it.
3. **To complete**, section `role-changes`, row "`configure high-availability suspend`": run on the active unit, it suspends both units; run on the standby unit, it suspends that unit only, and the active unit does not fail over to it. Source: guide.
4. **To complete**, section `requirements`, sentence "Failover encryption configured while the manager is in evaluation mode uses DES.": after registration, the devices change to AES after a reboot, and the peers can then fail to communicate. Source: guide.
5. **To complete**, section `health-monitoring`, sentence "If both units lose the same VLAN, no failover happens.": an interface that fails on both units goes to the "Unknown" state and does not count toward the failover limit. Source: guide.
6. **To complete**, section `links`, sentence "only one member is active at a time, to avoid out-of-order packets": if that member fails, the next one is used. Source: guide.
