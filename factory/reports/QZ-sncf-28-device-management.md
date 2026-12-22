# QZ-sncf-28-device-management — end-of-chapter quiz, SNCF, chapter `28-device-management`

Date: 2026-12-22. 10 questions in `content/sncf/quizzes/28-device-management.yaml`, objective 2.5.1, all `status: draft`. Types: 5 single, 3 multi, 1 dragdrop, 1 ordering.

| Position | Type | Difficulty | What is tested |
| --- | --- | --- | --- |
| 1 | single | 1 | Trustpoint name = name of the enrollment object |
| 2 | single | 1 | A new registration removes the configuration, even with the same Management Center |
| 3 | single | 2 | Alert of one metric turned off, graph kept |
| 4 | single | 2 | SCEP: the device needs its own route to the CA |
| 5 | multi | 2 | Changes that take effect without a deployment |
| 6 | dragdrop | 3 | Enrollment type for four requirements |
| 7 | ordering | 3 | Moving a device to another Management Center: export, unregister, register, import, deploy |
| 8 | multi | 3 | Connection events missing in the SIEM: policy logging and rule logging |
| 9 | single | 3 | CC mode and performance profile on a high availability pair |
| 10 | multi | 3 | Which of six pending deployments drop traffic (Snort restart, interface type) |

Check: `npx tsx factory/check-quiz.ts sncf 28-device-management`: 0 problem(s), 0 warning(s).

## Sources (WebFetch, 2026-12-22, no refusal, one www.cisco.com call per message)

Some of these messages also contained local commands. WebFetch returns the answer of a small model with short quotes, not the raw page.

DC = https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/device-config/100/management-center-device-config-10-0/
AD = https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/admin/100/management-center-admin-10-0/

- DC: `interfaces-settings-platform.html`, `get-started-deployment.html` (first 100,000 of 107,123 characters), `objects-certs.html`, `objects-object-mgmt.html` (from character 100,000), `get-started-device-registration.html`, `interfaces-settings-device.html` (up to character 190,000).
- AD: `health-health.html`, `analysis-external-tools.html` (first 100,000 characters), `report-alert-responses.html`, `correlation-policies.html`.

## Doubts

1. **Q9**: Cisco states that the compliance mode and the performance profile can't be changed on units in a pair, and that the mode is set before the pair is created. The full sequence (break, assign, deploy, reboot, create again) is deduced from these two rules; no page read gives it as a list. That a suspended pair is still a pair for this restriction is also a deduction.
2. **Q7**: the order comes from two pages (registration; export and import). The registration page lists import, template or manual configuration as options after the registration. The question covers device settings only: shared policies such as NAT or platform settings must also exist on FMC2 and be assigned. The two distractors are justified by reasoning, not by a quote.
3. **Q4**: the page requires a route from the device to the CA; the symptom and the routing table are ours.
4. **Q5**: the correlation page says "immediately" but doesn't mention deployment. The exclusion of email from the connection log exception is on the alert response page (email isn't supported for connection logs).
5. **Q3**: that a disabled module also stops its graph is deduced from "disabling a module stops its testing".
6. **Q8 and Q10**: the exhibits are summaries written for the quiz, not screens or CLI output. The absence of a Snort restart for an SNMP host (Q10) is deduced from its absence in the list of changes that restart Snort.
7. **Reference titles**: "Device Registration" and "External Alerting with Alert Responses" use the usual full title pattern of these guides; WebFetch gave only the short form.
8. No question depends on a point listed as unsettled in `factory/cisco8-pipeline.md` (registration key length, MTU of an inline set, default of Snort Fail Open).

## Mock-exam questions

No factual error found in the 11 questions of objective 2.5.1. Partial overlaps, with a different decision: PKCS12 is one result of four in Q6 (`sncf-2c-dev-pkcs12`); Snort restarts are combined with interface types in Q10 (`sncf-2d-snort-restart-changes`, `sncf-3a-change-that-restarts-snort`).

## Chapter to complete / correct

Chapter `28-device-management` (`content/sncf/course/chapters/28-device-management.en.md`). DC and AD as above.

1. **To complete** (used by Q7), section `registration`, sentence "The configuration is removed when you register the device again, even with the same Management Center, so export it first.": the export holds the device settings only (interfaces, inline sets, routing, DHCP, VTEP, associated objects). It can be imported only for the same device, with the same software version, and must then be deployed. An export of a standalone device can't be imported to a high availability pair, or the reverse. Source: DC `interfaces-settings-device.html`.
2. **To complete** (used by Q8), section `platform-settings`, sentence "**Security events** (connection, Security Intelligence, intrusion, file and malware) are sent to syslog through the logging settings of the access control policy.": the access control policy can use the syslog servers of the platform settings policy, and each rule must also send its events to the syslog server. Most syslog settings of the platform settings policy don't apply to these events. Sources: AD `analysis-external-tools.html`, DC `interfaces-settings-platform.html`.
3. **To correct**, section `platform-settings`, table row "| ICMP access | Who may ping the firewall's interfaces; as soon as one rule exists, everything else is denied |": the implicit deny concerns the interface that has a rule, not the others. Source: DC `interfaces-settings-platform.html`.
4. **To complete** (used by Q9), section `platform-settings`, sentence "Set it before you build a high availability pair.": the compliance mode can't be changed on a unit in a pair. It also requires routed mode and no evaluation license. Source: DC `interfaces-settings-platform.html`.
5. **To complete**, section `deployment`, sentence "The **Inspect Interruption** column announces it before you deploy.": the column considers all the out-of-date policies, not only those chosen in a selective deployment. Source: DC `get-started-deployment.html`.
6. **To complete**, section `deployment`, table row "| Routed or transparent | Existing TCP flows pass with the preserve-connection feature; new flows are dropped |": the page says TCP and UDP flows, and some existing flows, such as decrypted TLS, are still dropped. Source: DC `get-started-deployment.html`.
7. **To complete**, section `deployment`, sentence "Some deployments **restart Snort**: …": other changes of the list are missing, for example some file policy and identity policy changes; creating or breaking a high availability pair restarts Snort at once. Source: DC `get-started-deployment.html`.
8. **To complete**, section `deployment`, sentence "A few actions are immediate and need none: …": updates of Security Intelligence feeds, of URL filtering data and of the geolocation database need no deployment either. Source: DC `get-started-deployment.html`.
