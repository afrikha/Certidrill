# Q-ensdwi-1c — questions ENSDWI, domain `architecture`, objectives 1.3.1–1.3.4

46 files `content/ensdwi/questions/architecture/ensdwi-1c-*.yaml`, all `draft`, English only. Validator: `46 files, 0 problem(s)`.

- Per objective: 1.3.1 SaaS = 12, 1.3.2 IaaS = 12, 1.3.3 Colocation = 11, 1.3.4 Multicloud = 11.
- Types: single 33, multi 8 (7 "Choose two." with 5 options, 1 "Choose three." with 6 options), dragdrop 3, ordering 2.
- Difficulty: 11 easy, 23 medium, 12 hard.
- Single answers spread: a 8, b 10, c 8, d 7. Correct option is the longest in 7 of 33 single questions, by small margins.
- Exhibits: 12 of 46 (26 %): 4 command outputs or CLI excerpts, 8 plain inventory or plan tables.

## Sources fetched (2026-12-15)

- Cisco Catalyst SD-WAN Cloud OnRamp Configuration Guide, Releases 26.x and Later: Cloud OnRamp for SaaS (20.15.1 and later), Cloud OnRamp for SaaS (20.3.1 to 20.14.x), Application Lists, Cloud OnRamp for Multicloud - Cloud and Interconnect, AWS Integration, Microsoft Azure Virtual WAN Integration, Google Cloud Integration, Cloud Interconnect with Megaport, Cloud Interconnect with Equinix, Cloud OnRamp for Multicloud: Cisco Catalyst SD-WAN Cloud Interconnect, Troubleshooting, Read Me First.
- Cisco SD-WAN Cloud OnRamp for Colocation Solution Guide, Release 20.10.1: Information About, Prerequisites and Requirements, Get Started, Configure Devices, High Availability, Monitor, Multitenancy, Troubleshoot, SWIM.
- Legacy 17.x "Cloud onRamp for IaaS" chapter: read for context only, not cited.

## Exhibits

- Command outputs follow layouts seen on fetched pages: `show sdwan cloudexpress applications` and `show sdwan cloudexpress local-exits` (SaaS 20.3.1–20.14.x page), `show sdwan run probe-path` (same page), `show sdwan app-fwd cflowd flows` (SaaS 20.15.1+ page). The Azure `address-family ipv4 vrf 100 / advertise network 0.0.0.0/0` excerpt is copied from the Azure page.
- Values were adapted: the cflowd exhibit uses dest-ip 198.51.100.53, ip-proto 17, dscp 0, icmp-opcode 0 (Cisco's sample shows 8.8.8.8 with ip-proto 1); the applications exhibit only uses the `gateway` exit type, because no sample with a `local` row was seen.
- The 8 other exhibits are site, tag, cluster or plan tables written for the scenario (not device output, not GUI screens).
- Fewer than a third of the batch had command outputs because the topic is mostly GUI-driven; the inventory tables bring the exhibit share to 26 %.

## Deviations and doubts

- **Colocation (11 questions) rests on the 20.10.1 Colocation Solution Guide**, the latest Cisco publishes; no 26.x Colocation guide exists. This conflicts with the pipeline rule "aucune réponse ne dépend d'un détail absent des guides actuels": every Colocation answer depends on that 20.10.1 guide. To decide: keep, rewrite more generically, or drop 1.3.3 to fewer questions.
- The Colocation reference titles contain "Cisco vManage" (page title of the "Configure ... Devices Using Cisco vManage" chapter); the question text itself says SD-WAN Manager.
- The Colocation guide is inconsistent on CSP devices per cluster (two to eight in the cluster section, four in another passage) and on service-chain bandwidth maxima; no question depends on these figures.
- **IaaS (1.3.2)** is taught from the 26.x AWS, Azure and Google Cloud chapters of Cloud OnRamp for Multicloud. The Azure chapter's table "Cloud OnRamp for IaaS Versus Cloud OnRamp for Multicloud" (transit VNet with two CSR1000V vs virtual hub with two Catalyst 8000V NVAs) is the only current text that names IaaS; one question uses it.
- Version-specific facts used: user-defined application lists and "Cloud OnRamp for SaaS capable" lists (SD-WAN Manager 20.18.1), DNS resolver prioritization (Release 26.1.1), unified multicloud dashboard (20.16.1), tracker association on gateway sites (20.13.1). Stems name the release where the answer depends on it.
- Secure Access / Umbrella: one question (DNS resolver) names the "Umbrella Connector DNS Resolver" as the 26.x guide does; no answer depends on the product name.
- The dragdrop distractor "Border router" (Multi-Region Fabric role) and the GCP distractor wording are not cited from the Cloud OnRamp pages.
- No `ensdwi-1a-` or `ensdwi-1b-` file existed when this batch was finished, so overlap could not be checked against them.
