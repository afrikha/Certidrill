# QZ-dccor-19-monitoring-telemetry-nexus-dashboard — end-of-chapter quiz, DCCOR chapter 19

File: `content/dccor/quizzes/19-monitoring-telemetry-nexus-dashboard.yaml`. It has 10 questions (`dccor-qz-19-01` to `-10`), English only, all `status: draft`.

- Checker: `npx tsx factory/check-quiz.ts dccor 19-monitoring-telemetry-nexus-dashboard` gives 1 quiz file, 0 problems and 0 warnings. I ran it before and after the candidate reread.
- Objectives: 1.9.1 has five questions (Q1, Q4, Q7, Q9, Q10), 1.10.1 has three (Q2, Q5, Q8) and 1.11.1 has two (Q3, Q6).
- Difficulty by position: 1, 1, 2, 2, 2, then 3 for positions 6 to 10.
- Types: single for Q1–Q5, Q8 and Q9; dragdrop for Q6; multi "Choose two." for Q7 and Q10. There is no scoring NOTE.
- Exhibits: Q7 (NetFlow configuration, 15 lines) and Q8 (telemetry configuration extract, 13 lines). Both are configurations in running-config layout, as in the guides' examples (the NetFlow configuration example and the telemetry VRF example). Neither is a `show` output.

## Sources fetched (2026-12-15, www.cisco.com, curl and read as text)

- NX-OS 10.6(x) System Management Configuration Guide: Switched Port Analyzer, Encapsulated Remote Switched Port Analyzer, NetFlow.
- NX-OS 10.6(x) Programmability Guide: Telemetry (chapter-3), gNMI.
- Nexus Dashboard 4.3.1: Exploring Your Nexus Dashboard, Detecting Anomalies.
- Nexus Dashboard Deployment and Upgrade Guide 4.3.x: Deployment Overview and Requirements, Prerequisites and Guidelines.

## How the quiz avoids the mock exam

I read all 75 bank questions on 1.9.1, 1.10.1 and 1.11.1 (prefixes dccor-1d and dccor-1e). The quiz tests other decisions:

- Q1: a second SPAN analyzer needs its own session.
- Q4: `filter vlan` on a trunk source, compared with a VLAN source.
- Q5: HTTP and JSON destination.
- Q3: standby node, including the G5S/L4 node-mixing rule.
- Q6: anomaly rule actions and alerts suspend mode.
- Q7: exporter source interface without an IP address, plus `match ip protocol` for Layer 4 ports.
- Q8: the VRF configured last wins for the same IP address and port.
- Q9: on a 9300-FX, VLAN monitoring sees switched traffic and SVI monitoring sees routed traffic, and one monitor cannot be shared by a VLAN and an SVI.
- Q10: in a VXLAN fabric, ERSPAN goes straight to the analyzer through the underlay.

Some bank questions are related but test a different decision:

- `dccor-1d-erspan-facts` states that ERSPAN is not supported over VXLAN as a plain fact; Q10 applies it in a design.
- `dccor-1e-tel-dest-use-vrf` is about a missing `use-vrf`; Q8 is about two VRFs for the same IP address and port.

## Facts that are not in the chapter (only in the Cisco guide)

The chapter does not teach these facts. They all come from the guides fetched above and stay within 1.9.1, 1.10.1 and 1.11.1:

- Q6: anomaly rule actions and alerts suspend mode.
- Q7: an exporter drops flows when its source interface has no IP address, and `match ip protocol` is required to export Layer 4 ports.
- Q8: telemetry VRF per IP address and port.
- Q9: VLAN versus SVI NetFlow on 9300-FX, and the shared-monitor restriction.
- Q10: an ERSPAN destination cannot coexist with VXLAN on 9300-FX, and a `switchport monitor` destination cannot coexist with `nv overlay`.

FIX-dccor-course could add the Q7 and Q9 NetFlow points and the Q10 ERSPAN destination limit to chapter 19.

## Doubts and inferences

- **Q7, loopback as exporter source.** The 10.6 NetFlow page shows only `source mgmt0` and `source ethernet 2/1`. I inferred that a loopback is a valid exporter source. The guide's "NetFlow is not supported on loopback and switch management interfaces" concerns monitored interfaces, and the guide itself uses mgmt0 as an exporter source. The explanation says this.
- **Q3, secondary nodes.** The deployment guide contradicts itself on adding secondary or worker nodes after deployment (already logged). The question avoids it: option a adds the secondary node during deployment, and it is wrong because of the role of secondary nodes (scale), not because of timing. That secondary nodes are not the recovery mechanism is inferred: Cisco names standby nodes for recovery from a primary node failure and secondary nodes for scale.
- **Q9.** The VLAN/SVI split is stated in the "Cisco Nexus 9300-FX Platform Switches" section, which is why the stem names a 9300-FX.
- **NetFlow page self-contradiction.** One passage says "NetFlow for MPLS/VXLAN datapath is not supported", another says "NetFlow for VXLAN traffic is supported including OIF". No question depends on it.
- **SPAN truncation range.** The text gives 64–1518 bytes for 9300-FX, while the example's `mtu ?` help shows `<320-1518>`. Not used.

## Possible errors in the chapter or the mock exam

- **Telemetry memory limit.** Chapter 19 says switches with less than 8 GB of memory are not supported. I did not find this on the 10.6(x) Telemetry page (chapter-3); it may be on another page of the Programmability Guide. The explanation of option e of `dccor-1e-tel-guidelines-limits` relies on it. FIX-dccor should confirm the source or remove the statement.
- **NetFlow apply step.** Chapter 19 is consistent with the NetFlow guide on the exporter and record points used here. The guide's "apply to interface" step shows `ip flow monitor ipv4 input` (already logged in C-dccor-3); the quiz uses the configuration-example form `ip flow monitor <name> input`.
