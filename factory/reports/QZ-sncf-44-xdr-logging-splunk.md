# QZ-sncf-44-xdr-logging-splunk — end-of-chapter quiz, SNCF, chapter `44-xdr-logging-splunk`

Date: 2026-12-22. 10 questions in `content/sncf/quizzes/44-xdr-logging-splunk.yaml`, all `status: draft`. Types: 5 single, 3 multi, 1 dragdrop, 1 ordering. Objectives: 4.4.1 (positions 1, 5, 6, 8), 4.7.1 (2, 4, 7, 10), 4.8.1 (3, 9).

| Position | Objective | Type | Difficulty | What is tested |
| --- | --- | --- | --- | --- |
| 1 | 4.4.1 | single | 1 | A saved investigation is a snapshot |
| 2 | 4.7.1 | single | 1 | Where the events of the SaaS variant are read |
| 3 | 4.8.1 | single | 1 | eStreamer recognized from its client and certificate |
| 4 | 4.7.1 | multi | 2 | Connection events still stored locally |
| 5 | 4.4.1 | single | 2 | Ordinary connections are not used by XDR |
| 6 | 4.4.1 | dragdrop | 3 | Four faults of direct sending, element to check first |
| 7 | 4.7.1 | multi | 3 | SaaS design: connector, direct sending, region |
| 8 | 4.4.1 | ordering | 3 | XDR feed prepared before the incident |
| 9 | 4.8.1 | single | 3 | Splunk wizard for another SIEM, source per event type |
| 10 | 4.7.1 | multi | 3 | Path of four events to SAL, XDR and Splunk (also 4.4.1 and 4.8.1) |

Check: `npx tsx factory/check-quiz.ts sncf 44-xdr-logging-splunk`: 0 problem(s), 0 warning(s).

## Sources (WebFetch, 2026-12-22, one www.cisco.com call per message, no refusal)

- www.cisco.com: Event Analysis Using External Tools (10.x, whole page in several parts); Connection and Security-Related Connection Events (last 700 characters not read); Security Intelligence; Object Management (from character 90,000; the Security Intelligence lists and feeds section was not found in what WebFetch returned); Encrypted Visibility Engine; XDR integration guide, direct sending; SAL On Premises 7.5.3, Deployment; SAL SaaS guide; SnortML inspector; Cisco Security Cloud app guide.
- docs.xdr.security.cisco.com: Investigate, Investigation Results, Feeds, Indicators, Incidents, Response, Glossary, Secure Firewall Integration.
- docs.manage.security.cisco.com: Modify security intelligence objects; List and feed updates.

WebFetch returns the answer of a small model with short quotes, not the raw page. Full titles of www.cisco.com pages follow those already used in the mock-exam bank.

## Doubts

1. **Q8**: that a change in a custom feed needs no deployment comes from a page about the cloud-delivered Management Center, not from the 10.x guide. That the XDR feed is consumed as a Security Intelligence feed is the deduction already noted in C-sncf-7 (the XDR page says that Secure Firewall consumes the feed at its URL).
2. **Q6**: the guide gives the facts (all devices of a pair need access, retrospective events come from the Management Center, syslog must be disabled first, promotion for Threat Intelligence Director). The symptoms are deduced from them.
3. **Q10**: statements a and f are deduced from who sends each event type. The page doesn't describe these failures.
4. **Q5**: the stem says that the company has no SAL, because the full XDR integration ingests the firewall events through SAL.
5. **Q3**: the guide says that the eStreamer client has been deprioritized and that eNcore CLI is end of life since 2024-07-01. The question is about recognizing the service used by an existing in-house application, not about recommending it. The port 8302 given in the chapter was not seen on the pages read, so it is not tested.
6. **SnortML and EVE** have no question of their own here. The bank and the quizzes 25 and 26 already cover the decisions that the chapter teaches (update package, decryption, action of rule 411:1, forms, exceptions); 4.8.1 is tested on its Splunk half.
7. **Closest mock-exam questions**: `sncf-4a-xdr-custom-si-promotion` (one pair of Q6, one option of Q10), `sncf-4b-spl-no-impact-flag` and `sncf-4b-spl-only-from-fmc` (Q9), `sncf-4a-xdr-block-address-everywhere` (Q8), `sncf-4b-sal-saas-onprem-smart-manager` (Q7). Some facts are shared; the decision and the wording differ.
8. Exhibits are tables in our own layout, not copies of screens.

## Mock-exam questions

No factual error found in the questions of 4.4.1, 4.7.1 and 4.8.1.

## Chapter to complete / correct

Chapter `44-xdr-logging-splunk` (`content/sncf/course/chapters/44-xdr-logging-splunk.en.md`).

1. **To complete**, section `xdr-events`, sentence "Retrospective malware events come from the Management Center.": with intrusion events enabled, the Management Center also sends the impact flag and the captured packets, so it needs outbound HTTPS too. The bullet names only the devices ("each one, including every member of a high availability pair or cluster, needs internet access"). Source: https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/integrations/xdr/secure-firewall-threat-defense-and-xdr-integration-guide/send_events_to_the_cloud_directly.html
2. **To complete**, section `xdr-investigation`, sentence "Block an IP address, URL or domain at the firewall: the playbook adds the observable to an **XDR intelligence feed**, and the Management Center consumes this feed by its URL as a Security Intelligence feed.": add the preparation (feed object, Block list, deployment) and say that later changes of content need no deployment (tested in Q8). Sources: https://docs.xdr.security.cisco.com/Content/Intelligence/feeds.htm and https://docs.manage.security.cisco.com/cdfmc/r_how_to_modify_security_intelligence_objects.html
3. **To complete**, section `sal`, sentence "Direct sending needs no extra server but uses resources of the firewall and internet access.": not supported with an on-premises Smart Software Manager; suited to branches; the region must be the one used for direct integration with XDR, and data can't be merged between regions (tested in Q7). Source: https://www.cisco.com/c/en/us/td/docs/security/firepower/integrations/sal-cloud/fmc-and-sal-saas-integration-guide.html
4. **To check**, section `splunk`, table row "| **eStreamer** | Management Center, which adds processing load | Client applications that request events with a certificate (port 8302); full event detail |": the port was not seen on the pages read; add that Cisco has deprioritized the eStreamer client. Source: https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/admin/100/management-center-admin-10-0/analysis-external-tools.html
5. **To complete**, section `splunk`, sentence "Sending all connection events from the Management Center can slow it down.": in the wizard, "Security" sends only the high-priority connection events and "All" sends all of them (tested in Q10); one profile can't use both sources for the same event type. Same source.
6. **To check**, section `splunk`, sentence "TLS from the devices works only through their **management interface**, not through data interfaces.": the page contradicts itself ("Only basic TLS encryption is supported over data interfaces", then encryption not supported there). Certain: authentication with certificates needs the management interface. Not tested. Same source.
7. **To check**, section `ai-threat-intelligence`, sentence "Because it costs performance, it does not inspect traffic in the balanced base policies unless you change them.": true for the Balanced policy, but the page gives a list of policies that changes with the version. Not tested. Source: https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/snort3-inspectors/snort-3-inspector-reference/m_snortml.html
