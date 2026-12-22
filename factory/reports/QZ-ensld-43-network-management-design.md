# QZ-ensld-43-network-management-design — report

File: `content/ensld/quizzes/43-network-management-design.yaml`. 10 questions, English only.
Objectives: 4.3.1 (01, 04, 10), 4.3.2 (02, 05, 08, 09), 4.3.3 (03, 06, 07).
Types: 7 single, 1 dragdrop (07), 1 ordering (08), 1 multi (10). Difficulty: 1, 1, 2, 2, 2, then 3 for 06 to 10.
`npx tsx factory/check-quiz.ts ensld 43-network-management-design`: 0 problem(s), 0 warning(s).

## Overlap with the mock exam

The 27 bank questions on 4.3.1 to 4.3.3 (`ensld-4b-oob-*`, `-seg-*`, `-prio-*`) were read first. The nearest pairs:

- 01 and `oob-vrf-assessment`: the bank assesses a VRF against two requirements; the quiz recognizes the out-of-band path among four.
- 05 and `seg-mpp-ipv6-gap`: same feature. The bank tests the IPv6 gap; the quiz tests which interfaces to designate when the managed address is a loopback.
- 06 and `prio-snmp-marking`: the bank marks what the device sends. In the quiz this is already done, and the congestion is in the other direction.
- 07 and `prio-link-and-cpu`, `prio-image-distribution`, `prio-copp-class-split`: the measures are the same family. The quiz asks for a diagnosis of four sites from counters, with a limit on the CS2 guarantee.
- 10 and `oob-login-during-outage`, `oob-shared-exit`: the bank faults are TACACS+ in production and a shared exit at the site. In the quiz both are already solved; the faults are the second factor and the VPN head-end in the data center.

## Sources (fetched 2026-12-22)

Out-of-band best practices white paper; IOS XE hardening guide; IOS XE 17.x guides (Management Plane Protection, control plane policing, Configuration Rollback Confirmed Change); Security Command Reference (`ip ssh dscp`); RFC 3414, 4594, 5425, 5426, 6192, 8907.
One WebFetch call to www.cisco.com per message. No refusal. The answers of WebFetch are extracts, not full pages.

## Doubts

- 03: only packets to the control plane are policed (Cisco guide, RFC 6192). Exception packets, such as those with an expired TTL, also reach it; the stem says "ordinary flows" to exclude them.
- 05: the guide says that loopbacks aren't supported as management interfaces, and that management packets are accepted only on designated interfaces. It doesn't describe the case of a packet addressed to a loopback: the answer is deduced from these two statements.
- 06: RFC 4594 asks the router closest to the sender to classify when the sender doesn't mark. The application to the hub router is a deduction.
- 08, 09, 10: engineering reasoning from the rules in the stems. For 10, the paper says that supporting services should be dedicated or reachable within the management network. No Cisco page read shows these exact designs.
- All figures are invented and stated in the exhibits. Nothing was tested on a device.

No bank question on 4.3.1 to 4.3.3 was found wrong.

## Chapter to complete / correct

Chapter `43-network-management-design`. No sentence was found wrong. Additions suggested:

1. Section `prioritizing-management`, sentence: "Either set the value on the device, or classify at the first WAN edge by management server address:". The word "or" hides the direction. The device settings mark only what the device sends. The packets from the jump host and the pollers toward the site need marking by these servers or at the data center edge, so most designs need both. Question 06 uses it. Sources: https://www.rfc-editor.org/rfc/rfc4594.txt and https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/security/d1/sec-d1-cr-book/sec-cr-i3.html
2. Section `prioritizing-management`, sentence: "CoPP limits what reaches the CPU per class, so routing and SSH stay alive." Add that it concerns packets addressed to the device, not management traffic in transit to another device, and that on an IOS XE router it doesn't apply to the dedicated management interface. Question 03 uses the first point. Source: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/qos/b-quality-of-service/m_qos-plcshp-ctrl-pln-plc-0.html
3. Section `segmented-management`, table row: "Accepts management protocols only on chosen router interfaces | IPv4 only; no loopback; not for hardware-switched platforms". Add that a router managed at a loopback must designate every physical interface through which management packets can arrive, backup uplink included. The dedicated management interface isn't supported either. Question 05 uses it. Source: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/qos/b-quality-of-service/m_qos-plcshp-mgt-plane-prt.html
4. Section `oob-design`, sentence: "If TACACS+, DNS and jump hosts are reachable only through production, engineers can connect and cannot log in." Add the service that checks the second factor, and the data center end of the VPNs of the sites. Question 10 uses them. Source: https://www.cisco.com/c/en/us/solutions/collateral/service-provider/out-of-band-best-practices-wp.html
5. Section `inband-design`, sentence: "For remote changes with no OOB, plan an automatic rollback." Add a link to the confirmed change feature (it needs a configuration archive). Question 04 uses it. Source: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/syst-mgmt/b-system-management/m_cm-config-rollback-confirmed-change.html
