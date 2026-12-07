# Cisco pipeline (CCNA 200-301 v2.0)

Orchestrator log: tasks launched, results, and the discrepancies each agent reports (input of the FIX passes).

## Decisions (owner, 2026-12-07)

- Exam version v2.0 (first test date 2027-02-03); official exam topics PDF read on 2026-12-07.
- Bank option A: exam of 100–110 questions, bank ≈ 1,155 questions (ceil(110 × 10 × 1.05)).
- Pass threshold 80 % (Cisco publishes pass/fail only). English only (exam in English and Japanese).
- No credit limit set by the owner.

## Runs

| Task | Result |
|---|---|

## review / FIX notes
| A-ccna | 5 domains, 52 objectives, 24 chapters (00 + 23); referential OK; maxPerObjective 4; readiness +10 vs gcp-ace |
- A-ccna: AI Canvas / Cisco AI Assistant are beta/alpha in the sources found → never a correct answer that depends on GA; objective 5.1 taught as generic agentic-AI concepts. Host cloud.cisco.com added to lib/vendors.ts.
- A-ccna: v2.0 dropped WLC GUI, NTP, QoS, TFTP/FTP, REST/JSON, SDN architecture, BPDU filter, VRFs… (list in factory/reports/A-ccna.md): never teach them as exam content.
- Bank split: by topic with TOPIC_WEIGHT in factory/cisco_tasks.py (not per objective as make_tasks.py does): 1,156 questions, 20 batches.
Running (wave 1, 10): C-ccna-1..6, Q-ccna-1a, 1b, 2a, 3a. Queue: factory/ciscoqueue.txt (16).
| C-ccna-5 | 42-nat-pat, 43-dns, 44-ipsec-vpn, 45-acls; 0 problems |
- C-ccna-5 (FIX course): unverified — NAT `clear ip nat translation *`/`show ip nat translations` layout; ACL placement rule and "one ACL per interface per direction", numbered ACL editing, `show ip access-lists` format; DNS RFC section numbers; IPsec IKEv1 message counts, AH/NAT, tunnel mode default, `show crypto ikev2 sa`. course.yaml references still [] (orchestrator: fill at the end).
| C-ccna-3 | 22-edge-ports, 23-discovery-troubleshooting, 24-rapid-pvst, 31-routing-table; 0 problems |
- C-ccna-3: STP path cost default on Catalyst 9000 (short vs long method) unsettled → no question may depend on the default method; `spanning-tree portfast edge` form avoided; unverified CDP timers/log texts, `show` layouts, PoE values; local-mode AP on access port / FlexConnect on trunk from design knowledge.
| C-ccna-1 | 00-getting-started, 11-interfaces-virtualization, 12-ipv4-addressing, 13-ipv6-addressing; 0 problems |
- C-ccna-1: unverified — %IP-4-DUPADDR text, IPv6 RA flag commands and `show` messages, `ipv6 address fe80::1 link-local` syntax (see report).
| C-ccna-6 | 46-layer2-security (2,714 words: over 2,200), 51-ai-operations (2,395: over), 52-management-automation, 53-snmp-syslog; 0 problems |
- C-ccna-6: 46 and 51 over 2,200 words (FIX course: trim if possible); unverified — port-security show output sample, some syslog message names, storm-control trap action filtering.
| C-ccna-2 | 14-wireless-principles, 15-client-connectivity, 16-dhcpv4, 21-trunks-etherchannel; 0 problems |
| C-ccna-4 | 32-static-routing, 33-ospf, 34-fhrp, 41-management-access; 0 problems |
- C-ccna-2: Windows/macOS/Linux client commands (ch. 15) not checkable on allowed hosts; 5 GHz channel table follows current US rules, not the older Cisco guide.
- C-ccna-4: RADIUS default ports — Cisco guide gives both 1645/1646 and 1812/1813 (settle once: IOS XE `radius server` defaults auth-port 1812 acct-port 1813?); some show layouts from memory.
| Q-ccna-2a | 51 questions (36 single, 9 multi, 4 dragdrop, 2 ordering); 0 problems |
- Q-ccna-2a: CDP native-VLAN mismatch message text and several show layouts from memory.
| Q-ccna-3a | 58 questions (3.1.1; 42 single, 10 multi, 4 dragdrop, 2 ordering), 35 with exhibits (normal for routing tables); 0 problems |
| Q-ccna-1b | 58 questions (1.3.1); 0 problems |
- Q-ccna-1b: IOS error texts for overlapping subnets / bad masks and order of secondary addresses in running-config not on fetched pages.
