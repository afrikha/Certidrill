# QZ-sncf-21-system-settings-objects — end-of-chapter quiz, SNCF, chapter `21-system-settings-objects`

Date: 2026-12-22. 10 questions in `content/sncf/quizzes/21-system-settings-objects.yaml`, all `status: draft`. Types: 6 single, 2 multi, 1 dragdrop, 1 ordering. Objectives: 2.1.1 = 6, 2.4.1 = 4.

| Position | Objective | Type | Difficulty | What is tested |
| --- | --- | --- | --- | --- |
| 1 | 2.1.1 | single | 1 | Access list that excludes the administrator's own address |
| 2 | 2.4.1 | single | 1 | Deleting a group keeps its members |
| 3 | 2.1.1 | single | 2 | SNMP polling of the manager needs an access list entry |
| 4 | 2.4.1 | single | 2 | One object used by three rules, only one rule must change |
| 5 | 2.1.1 | single | 2 | First deployment after object-group optimization |
| 6 | 2.4.1 | multi | 3 | Default value, overrides and last deployment, per device |
| 7 | 2.1.1 | ordering | 3 | Ticket workflow with the Access Admin and Security Approver roles |
| 8 | 2.1.1 | dragdrop | 3 | What remains after a saved change: nothing, deployment or reimage |
| 9 | 2.4.1 | single | 3 | Interface without a zone, with an interface group as distractor |
| 10 | 2.1.1 | multi | 3 | Audit of eight settings of the manager against six requirements |

Check: `npx tsx factory/check-quiz.ts sncf 21-system-settings-objects`: 0 problem(s), 0 warning(s).

## Sources (WebFetch, 2026-12-22, one cisco.com call per message, no refusal)

- 10.x administration guide: `system-config`, `system-users` (first 100,000 characters), `system-compliance`.
- 10.x device guide: `objects-object-mgmt` (first 195,000 characters), `interfaces-settings-ifcs-overview`, `get-started-change-management`.
- WebFetch returns the answer of a small model with short quotes, not the raw page.

## Doubts

1. **Q8** (item "Nothing" for the access list) and **Q1**: the guide says that the connection is lost "when you save the configuration". That a removed entry acts at once for every other address is the same behavior, but it is not stated separately.
2. **Q9**: the guide says that policies for "any" zone also apply to interfaces without a zone. That a rule with a named zone does not match such an interface comes from the chapter and from the definition of a zone condition; no sentence of the pages read says it literally.
3. **Q6**: the timeline is ours. It combines three documented facts (an override replaces the default value, a changed object needs a deployment, a device can be left out of a deployment).
4. **Q7**: the guide leaves the approval of one's own ticket to the company. The question gives the two roles to two people, so it does not depend on this point.
5. **Q10**: the sentences on a maximum of zero connection events were returned cut. The list of events that are kept (Security Intelligence, intrusion, file, malware) follows the chapter and `sncf-2a-sys-connection-events-zero`.
6. **Q7, Q8 and Q10** reuse some facts that mock-exam questions test one at a time (roles, compliance mode, connection events at zero, comments). The situations and the decisions differ.
7. The exhibits are tables written for the quiz, not screens or CLI output.

## Mock-exam questions

No error found in the 34 questions of objectives 2.1.1 and 2.4.1.

## Chapter to complete / correct

Chapter `21-system-settings-objects` (`content/sncf/course/chapters/21-system-settings-objects.en.md`). Sources:

- CONFIG = https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/admin/100/management-center-admin-10-0/system-config.html
- USERS = https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/admin/100/management-center-admin-10-0/system-users.html
- COMPLIANCE = https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/admin/100/management-center-admin-10-0/system-compliance.html
- OBJECTS = https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/device-config/100/management-center-device-config-10-0/objects-object-mgmt.html
- INTERFACES = https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/device-config/100/management-center-device-config-10-0/interfaces-settings-ifcs-overview.html
- CHANGE = https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/device-config/100/management-center-device-config-10-0/get-started-change-management.html

1. **To complete**, section `access-sessions`, sentence "Know the difference between **Network Admin** (network policies, objects, deployment), **Access Admin** (access control policies), …": add that an Access Admin cannot deploy (used by Q7). Source: USERS.
2. **To complete**, section `events-audit-change`, row "**Change management**": give the workflow (create and open a ticket, change, submit, approve, deploy), and the roles: Administrator and Network Admin modify and review tickets, Access Admin only modifies, Security Approver only reviews (used by Q7). Source: CHANGE.
3. **To complete**, same section, sentence "You cannot turn off change management while tickets are still open: approve or discard them first.": the blocking states are In Progress, On Hold, Rejected and Pending Approval. Source: CONFIG.
4. **To complete**, section `access-sessions`, sentence "SNMP (161) is closed until you add it.": SNMP must first be enabled in the system configuration, then allowed in the access list (used by Q3). Source: CONFIG.
5. **To complete**, same section, sentence "The manager and its devices must use the same mode: otherwise, the manager receives no events from them.": enable the mode on the manager first, then on the devices with a deployment, which reboots them. Source: COMPLIANCE.
6. **To check**, section `interface-objects`, table row "Only some policies, such as NAT, prefilter and QoS": INTERFACES gives this list, but a sentence of OBJECTS, returned cut, seems to name access control policies among those that support both zones and groups. No question depends on it.
7. **To check**, section `interface-objects`, sentences "All interfaces in one object must have the **same type**: routed, switched (bridge group members), inline or passive." and "The dedicated Management interface belongs to neither.": INTERFACES also lists the types ASA (zones only), Management (groups only) and Loopback (groups only). No question depends on it.
8. **To complete**, section `object-basics`, row "**Geolocation**", "updates of the geolocation database add new countries to a continent": after such an update, a deployment is needed for the new data to take effect. Source: OBJECTS. No question depends on it.
