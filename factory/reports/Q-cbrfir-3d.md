# Q-cbrfir-3d — 54 questions, objectives 3.9.1 (18), 3.10.1 (18), 3.11.1 (18)

Types: 39 single, 9 multi, 4 dragdrop, 2 ordering. Difficulty: 14 easy, 27 medium, 13 hard. 22 questions have an exhibit (41 %, slightly above the "about a third" of the task: feeds, timelines and product records need the artefact).
`CERT=cbrfir npx tsx factory/validate.ts --prefix cbrfir-3d-`: 54 files, 0 problem(s). `content:validate` with the same prefix: 0 problem(s), 0 warning(s).

## Sources read

- NIST SP 800-150 (text of the PDF, sections 2 to 4.5), SP 800-30 Rev. 1 (tables D-3 to D-5), STIX 2.1 (Indicator, Campaign, Intrusion Set, Threat Actor, vocabularies 10.2, 10.3, 10.23 to 10.25).
- FIRST: TLP, source evaluation, communicating uncertainties. MITRE ATT&CK: Groups, FAQ, T1003.001, T1059.001, T1486, T1490, T1568.002, T1650 (names only in the questions, no ID).
- Cisco Talos: Olympic Destroyer, ToyMaker, compartmentalized threats, redefining initial access brokers.
- Cisco: "What Are Indicators of Compromise", Management Center 10.x guides (Security Intelligence, Threat Intelligence Director, file and malware events), Secure Endpoint User Guide (PDF text), Secure Network Analytics data sheet and "Security Events and Alarm Categories 7.5.3" (text of the PDF returned by WebFetch), Umbrella tech note on Newly Seen Domains, Umbrella Investigate API pages (developer.cisco.com).
- `www.cisco.com`: one WebFetch per message, no curl, no refusal. Several of these pages were read as WebFetch summaries, not as full text.

## Doubts

- **Umbrella log**: the log format page on `securitydocs.cisco.com` returned only its menu, so no question imitates an Umbrella log line. The Investigate facts rest on the "Legacy Umbrella API" pages; no accepted console page for Umbrella Investigate was found. No question depends on the end of sale.
- **IOA**: the only official definition used is Cisco's (attack in progress). `feed-classify-ioc-ioa` states the two definitions in the stem.
- **`feed-circular-reporting`**: the FIRST page read does not discuss circular reporting; SP 800-150 supports the point through "multiple independent sources".
- **`actor-shared-origin-evidence`, `actor-working-hours`, `actor-insider-evidence`, `actor-profile-steps`**: the weight of the evidence and the order of the steps are syntheses, not quotations. The stems give the facts that decide.
- **`cap-sna-many-hosts-c2`**: Cisco's page says that many hosts or historical communication make a false classification possible; it does not say that this is the most likely case. The question asks what to consider first.
- **`cap-tid-partial-incident`**: the exhibit is a condensed list, not a screen of the Management Center.
- **Possible neighbours**: `feed-no-active-collection` and `feed-tlp-strict` are close to 3.7.1 (batch 3c) and 5.5.1 (batch 5b); `actor-intrusion-set-object` is close to 5.5.1. Batch 3b appeared while this one was being written: one question was replaced because `cbrfir-3b-mit-retrospective-file` tests the same decision. `cap-sna-many-hosts-c2` is close to `cbrfir-3b-mit-beaconing-common-peer` (many internal peers), but concerns another event and the quality of the threat feed. No file of batch 3c existed at the last check.

## Chapter to complete / correct

Nothing in chapters 36 and 37 contradicts the questions. One nuance and several optional additions:

- `37-cisco-security-solutions`, section `vantage-point`, row Secure Network Analytics, "Payload, file names, processes": true for flow records exported by the network, but the data sheet says that the Flow Collector also receives NVM endpoint records. Suggested wording: "Payload; with network flow records alone, also file names and processes" (https://www.cisco.com/c/en/us/products/collateral/security/stealthwatch/datasheet-c78-739398.html). No question depends on it.
- `37`, section `firewall-intelligence`, points tested and not taught:
  - after "It is the first phase of access control, before the costly inspection": the prefilter policy comes earlier, so fastpathed traffic bypasses Security Intelligence; a Do Not Block entry has priority over Block and is an exemption, not trust (https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/device-config/100/management-center-device-config-10-0/access-security-intelligence.html);
  - after "you can set Block on a simple indicator or on a single observable": Block is not available for a TAXII source; SHA-256 observables need the Malware Defense license and a file policy with Malware Cloud Lookup or Block Malware; the 10.x page lists STIX 1.0 to 1.2 only (https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/device-config/100/management-center-device-config-10-0/advanced-access-tid.html);
  - in the sentence on complex indicators: an incident is partially or fully realized, depending on how much of the pattern was seen (same page);
  - after "The file is already delivered: search the hosts" (not tested here): the retrospective event contains no IP address, so use the network file trajectory (https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/admin/100/management-center-admin-10-0/events-file-malware.html).
- `37`, section `endpoint-intelligence`: Simple Custom Detection lists and their cache (clean 7 days, unknown and malicious 1 hour); a full scan adds the entire registry and all files; device flow correlation uses the Cisco Intelligence Feed, custom IP lists or both (Secure Endpoint User Guide, https://docs.amp.cisco.com/en/SecureEndpoint/Secure%20Endpoint%20User%20Guide.pdf).
- `37`, section `network-analytics-intelligence`: Beaconing Host is one-way traffic, Suspect Quiet Long Flow is two-way with little data (Security Events and Alarm Categories 7.5.3).
- `37`, section `umbrella-intelligence`: Newly Seen Domains means first requested within 24 hours, not malicious (https://www.cisco.com/c/en/us/support/docs/security/umbrella/224735-enable-newly-seen-domains-security.html).
- `36-threat-intelligence-actor-profile`, section `actor-profile`: STIX separates campaign, intrusion set and threat actor; an intrusion set can be used when the actor is unknown (https://docs.oasis-open.org/cti/stix/v2.1/os/stix-v2.1-os.html). Section `attribution-limits`: financially motivated and state-sponsored initial access groups (https://blog.talosintelligence.com/redefining-initial-access-brokers/).
