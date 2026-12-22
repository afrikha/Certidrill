# C-dcai-5 — course chapters 33, 34, 35, 36 (300-640 DCAI v1.0), English only

Date: 2026-12-22. Files: `content/dcai/course/chapters/` `33-qos-end-to-end.en.md` (3.1.3), `34-load-distribution.en.md` (3.1.4), `35-ucs-domain-profile-qos-ntp.en.md` (3.2.1, 3.2.5, 3.2.6), `36-power-storage-policies.en.md` (3.2.2, 3.2.3). About 2,240 to 2,340 words each by `wc -w`, code and tables included.

Checks: `check-cert.ts dcai` on the four chapters and `content:validate --course --chapters`: 0 problems. Figures (bandwidth shares, hash probability, class weights, watchdog products, PSU power, RAID capacity, MiB) recomputed by script.

## Sources read

- www.cisco.com through WebFetch only, so mostly as extracts and short quotes, not full page text: NX-OS 10.6(x) QoS guide (MQC, classification, marking, queuing, network QoS, PFC, policy-driven DLB, statistics); unicast guide (RIB/FIB, DLB); networking CVD 2023; RoCE over VXLAN paper; AI/ML challenges and AI clusters white papers; AI POD training design (first 200,000 characters) and Everpure guide (first 200,000 characters); Intersight VIC RoCE guide; UCS Manager 4.3 QoS chapter; X9508 installation guide, power tech note and firmware release notes; X210c M8 servicing guide.
- Intersight Help Center (Chromium, Markdown or HTML loaded by the page): server, domain and chassis policies, fabric interconnects (domain profiles), power groups.
- One guessed cisco.com URL answered 404 (the correct one was then taken from the guide's table of contents). No site refused access.

## Cisco pages that disagree

1. **DLB mode change on Silicon One**: one sentence of the DLB chapter allows it without a reload according to a first extract, the others require a reload. Chapter 34 says reload.
2. **`match-all` in `type qos`**: the classification chapter says it is not supported and gives the same result as `match-any`; Cisco examples still use `match-all`. The chapters use `match-any`.
3. **X9508 default redundancy**: N+1 at first discovery (Help Center), Grid (tech note). No default is taught: no question on it.
4. **Power policy on FI-attached C-Series**: the support table says only Power Restore (plus the package limit on M8), the Power Priority field says "FI-attached B/C/X". Avoid a question on Power Priority with a C-Series server.
5. **Power Profiling**: M6 and M7 only in the Help Center text. M8 nodes are not listed.
6. **Number of no-drop classes**: three in the PFC chapter, two per policy map in the network-QoS chapter. No figure in the chapters.
7. **Everpure guide, RoCEv2 queue**: its table reads 90 for both q3 and the default queue, its procedure sets the default to 10. Chapter 33 quotes only the 90 % of the RoCEv2 queue.

## My deductions, not stated on a page

- `set qos-group` and `set dlb mode` in the same class (34): deduced from "one ingress QoS policy per port"; not seen in an example.
- `show hardware profile dlb` exhibit (34): fields and layout from the page; the mismatch between configured and applied mode is adapted.
- Order of attachment of the policies (33): good practice, not a documented order.
- The `cos 5` Nexus configuration for UCS uplinks (35): built from the NX-OS syntax and the UCS rule "same CoS on UCS and N9K"; no Cisco example was read.
- Class weights in percent (35): the Help Center says "proportional bandwidth" and calculates the value; the formula weight / sum is a deduction. The interruption warning comes from the UCS Manager guide, not from Intersight.
- Remote link failure with 1/7 of the traffic (34), and the symptom tables: deduced from documented behavior.
- NTP: advice on three or four servers and UTC is general practice. The help states only 1 to 4 servers.
- Boot Order policy needed after the M.2 volume (36): general UCS behavior, not quoted.

No configuration was tested on a device.
