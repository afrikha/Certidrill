# QZ-ccna-46-layer2-security — report

Quiz: `content/ccna/quizzes/46-layer2-security.yaml`, 10 questions on 4.7.1 (4), 4.7.2 (2), 4.7.3 (1), 4.7.4 (1), 4.7.5 (2); formats: 7 single, 1 dragdrop, 1 ordering, 1 multi. Check: `npx tsx factory/check-quiz.ts ccna 46-layer2-security` → 0 problem(s), 0 warning(s).

## Pages fetched (2026-12-08)

- IP Addressing Services Configuration Guide, Cisco IOS XE Dublin 17.12.x (Catalyst 9300 Switches) - Configuring DHCP: MAC address verification enabled by default (source MAC vs client hardware address, mismatch dropped on untrusted ports); binding contents and `show ip dhcp snooping binding`; option 82 insertion enabled by default; an aggregation switch drops option-82 packets on untrusted interfaces, `ip dhcp snooping information option allow-untrusted` accepts them from an edge switch (whose port toward the aggregation switch must be trusted); untrusted client messages are forwarded only to trusted interfaces.
- Security Configuration Guide, Cisco IOS XE Dublin 17.12.x (Catalyst 9300 Switches) - Configuring Dynamic ARP Inspection: `show ip arp inspection interfaces` (trust state and rate limit), `statistics`, `vlan`; trusted ports bypass checks; 15 pps default, err-disable when exceeded; ARP ACLs take precedence over bindings.
- Security Configuration Guide, Cisco IOS XE Dublin 17.12.x (Catalyst 9300 Switches) - Port-Based Traffic Control: levels 0.00–100.00 percent, falling ≤ rising, bps/pps with k/m/g suffixes, default action filters without trap, `shutdown`, `trap`, disabled by default.
- Security Configuration Guide, Cisco IOS XE Dublin 17.12.x (Catalyst 9300 Switches) - Configuring IPv6 First Hop Security: `device-role` default host; `match {ipv6 access-list | ra prefix-list}`; `trusted-port` disables further verification; M/O flag, hop-limit and router-preference filters; attach syntax.
- Security Configuration Guide, Cisco IOS XE Dublin 17.12.x (Catalyst 9300 Switches) - Port Security: default maximum 1 and mode shutdown; protect does not notify or count; restrict sends trap and syslog and counts; static addresses in the running configuration, dynamic ones removed at restart; a secure port cannot be a dynamic access port.

## Doubts and unverified points

- Q4: the FHS page confirms `match ra prefix-list` exists but only says it "matches a specified prefix list"; that it forwards only RAs advertising the listed prefixes comes from the chapter, not from a fetched page.
- Q7: no fetched page says which message creates the binding; the quiz relies on the binding holding the lease, which exists once the DHCPACK is sent (the distractor is "binding at the DHCPOFFER").
- Q8: the field names of `show port-security interface` (Configured / Sticky / Total MAC Addresses, Security Violation Count) follow the chapter's sample; the Port Security page does not show the output.
- Q10: the storm-control arithmetic ignores Ethernet preamble and inter-frame gap (6.4 Mbps of frames against a 10 Mbps threshold; the margin covers the overhead).
- No question relies on the DHCP snooping rate limit (known doubt, see below).

## Chapter issues (not edited)

- "When an untrusted port receives more DHCP packets per second than `ip dhcp snooping limit rate`, the switch error-disables the port" (and the matching key point and the err-disable paragraph of "Choosing the right feature"): the fetched DHCP page (17.12) lists the rate limit default ("None configured") but does not state that exceeding it err-disables the port. Not confirmed; to settle in the correction pass. Mock question `ccna-4d-snoop-rate-starvation` should be checked with it.
- Port Security page: "A secure port cannot be a dynamic access port" (VMPS dynamic-access ports). The chapter speaks of "ports in dynamic DTP mode"; that statement was not checked on the page fetched in this pass.
- Everything else used by the quiz matches the pages (snooping defaults, option 82, allow-untrusted, DAI show commands and defaults, storm control levels and actions, RA guard roles and filters, port security defaults and modes).

## Mock-exam overlap

All 40 mock-exam questions of 4.7.1–4.7.5 were read. The quiz tests other decisions: the snooping binding show command, the default port security reaction, storm-control percentages from Mbps, an RA guard prefix-list policy on the router port, the DAI per-interface show command, an incident-to-feature matching, the DHCP and DAI event order through a snooping switch, a `protect`-mode output (silent drops, static versus dynamic addresses), option 82 between two snooping switches (`allow-untrusted`), and starvation with one source MAC stopped by MAC address verification rather than port security or storm control.
