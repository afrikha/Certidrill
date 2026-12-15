# QZ-sise-42-profiler-probes — end-of-chapter quiz, SISE chapter 42-profiler-probes

File: `content/sise/quizzes/42-profiler-probes.yaml`, 10 questions `sise-qz-42-01` to `sise-qz-42-10`, English only, all `status: draft`, all on 4.2.1.

- Difficulty: 1, 1, 2, 2, 2, then 3 for positions 6 to 10.
- Types: single ×7 (Q1–Q5, Q8, Q9), ordering ×1 (Q6), dragdrop ×1 (Q7), multi ×1 (Q10, "Choose three."). Positions 6–10 use three formats other than single.
- Check: `npx tsx factory/check-quiz.ts sise 42-profiler-probes` → 1 quiz file, 0 problem(s), 0 warning(s), run again after the candidate reread (Q7 hint sentence removed, Q8 option lengths evened).

## Sources fetched (2026-12-15, www.cisco.com)

- ISE 3.5 Administrator Guide, Asset Visibility chapter: the HTML page truncates before the probe sections, so the chapter PDF (same path, `.pdf`) was fetched with WebFetch and read with pdftotext. Used: profiling service only on PSNs, IP/MAC binding, HTTP User-Agent, DHCP SELECTING/INIT-REBOOT, DNS lookup attributes (SourceIP, Framed-IP-Address, cdpCacheAddress, dhcp-requested-address), SNMP Query defaults and trap-triggered polls, no SNMP traps from WLCs/APs, AD probe (host name, Days Before Rescan, attributes), static IP devices (RADIUS, or SNMP Query and SNMP Trap), SNMP scans, Endpoint Attribute Filter, Probe Data Publisher, Cisco IND / pxGrid guidelines and custom attributes, identical PSN settings.
- ISE 3.5 Administrator Guide, Deployment of Cisco ISE: Profiling Configuration fields (SNMP Trap Link Trap Query / MAC Trap Query, port 162; AD Days before rescan).
- Catalyst 9300 IOS XE 17.15 Security Configuration Guide, Device Sensor: default TLVs without filters, filter-list / filter-spec syntax, `exclude all`, notify default, IBNS 1.0 prerequisite of `device-sensor accounting`.
- Tech note 200292, Configure Device Sensor for ISE Profiling: configuration layout and `cdpCacheDeviceId` from `tlv name device-name`.

## How the quiz avoids the mock exam

All 26 `sise-4a-*` questions on 4.2.1 were read. Decisions tested here and not in the bank: User-Agent header (Q1); AD-Host-Exists as the corporate-asset attribute (Q2); AD re-query timing (Q3, the bank only uses Days Before Rescan as a wrong option); DHCP relayed to the PAN instead of a PSN (Q4; `sise-4a-dhcp-helper-exhibit` has only the DHCP server as helper); no SNMP traps from wireless controllers (Q5); the DHCP → AD attribute chain (Q6); attribute-to-probe matching (Q7; `sise-4a-probe-requirement-match` maps requirements, not attributes); device sensor default TLVs without filter lists (Q8; `sise-4a-sensor-vsa-exhibit` is the missing VSA); IND fields that need an endpoint custom attribute (Q9); a no-scan, within-minutes design for static-IP printers with traps sent to the PSN and Link/MAC Trap Query (Q10; `sise-4a-static-ip-probes` only asks which probes Cisco names).

## Doubts and choices

- **RADIUS probe default** (logged as contradictory): no answer depends on it. Q10 states the ports run no 802.1X/MAB, so the RADIUS probe is out for other reasons.
- **Q2, AD-Join-Point**: the guide lists the attribute without defining it; the explanation only says Cisco names AD-Host-Exists as the existence attribute and that AD-Join-Point relates to a join point (inferred from the name).
- **Q3**: "additional profiling activity" is not defined by the guide; the distractors avoid events (RADIUS interim updates, SNMP polls) that could count as such activity.
- **Q8**: the 17.15 page does not say what happens to TLVs outside an include list; the answer only rests on the documented default set (CDP 28/29, LLDP 127, DHCP 53) and on the filter-spec syntax. Only `tlv name device-name` is used (seen in both pages); `platform-type`, used by `sise-4a-sensor-vsa-exhibit`, was not seen on a fetched page — worth checking on review.
- **Q9**: that IND data matching no ISE attribute is not saved, and the custom-attribute fix, come from the guide's IND section; chapter 42 only mentions custom attributes of the asset topic. The option avoids stating whether registration with IND is automatic or manual (the guide says ISE sends the attribute to IND over pxGrid).
- **Q10**: the guide's NMAP section says static-IP printers "cannot be discovered by other probes", while its static-IP section names the RADIUS or SNMP Query and SNMP Trap probes. The stem forbids scanning, and the answer follows the static-IP section (also what chapter 42 teaches).
- **Q4 / Q10**: the guide says the profiling service does not run on nodes with only the Administration and Monitoring personas; both stems state that ISE1 (and ISE2) keep only those personas.

## For FIX-sise-course (chapter 42)

- The chapter's device sensor table says `no device-sensor accounting` disables the sensor on a port; the 17.15 Device Sensor page documents only the global command (no per-interface form). No quiz question uses it.
- The 3.5 guide's DNS section lists NetFlow among the probes that feed endpoint attributes but leaves it out of the probes required for the FQDN lookup; the chapter follows the second list (correct for the lookup).
