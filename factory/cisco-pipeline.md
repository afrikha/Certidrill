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
| Q-ccna-1a | 66 questions (1.1.1: 41, 1.2.1: 25); 0 problems |
- Q-ccna-1a: TDR / transceiver / SFP type output formats reconstructed; two Cisco tech notes disagree on which side of a duplex mismatch shows FCS errors → FIX bank: make no answer depend on it unless settled.
| Q-ccna-1c | 63 questions (1.4.1: 50, 1.5.1: 13); 0 problems |
- Q-ccna-1c: two command-reference page titles inferred, not confirmed → FIX bank: check reference titles.
| Q-ccna-1e | 33 questions (1.7.1); 0 problems |
- Q-ccna-1e: `unassigned YES DHCP` in `show ip interface brief` and State `Active` in `show ip dhcp binding` not on fetched pages.
| Q-ccna-2b | 62 questions (2.1.4, 2.2.1–2.2.4); 0 problems |
- Q-ccna-2b → FIX course: chapter 22 (section access-points, exam trap) says a FlexConnect AP on an access port puts every locally switched client in the management VLAN; only true for WLANs mapped to the native VLAN — others need a trunk. Fix the trap. Unverified: IOS XE rejecting an overlapping SVI address; `show ip route` output with routing disabled.
| Q-ccna-1d | 69 questions (1.5.2–1.5.4, 1.6.1); 0 problems |
- Q-ccna-1d → FIX course: chapter 14 says a WPA2/WPA3 transition-mode SSID "cannot be offered on 6 GHz"; the Cisco WPA3 Deployment Guide says since IOS XE 17.12.1 a transition WLAN can include 6 GHz, where only WPA3 settings apply. Fix the chapter. macOS Option-click field names partly from knowledge.
- Settled (orchestrator): client OS commands (objective 1.6) may cite learn.microsoft.com (Windows commands / Windows networking paths only), support.apple.com and man7.org — added to lib/vendors.ts (cisco). FIX passes: verify client commands there.
| Q-ccna-2c | 51 questions (2.2.5: 11, 2.3.1: 40); 0 problems |
- Q-ccna-2c: `show lldp neighbors` / `show cdp neighbors detail` output formats (Duplex, capability lines) not checked on a current IOS XE page.
| Q-ccna-2d | 57 questions (2.4.1); 0 problems |
- Q-ccna-2d: several IOS log message texts and `show` layouts from memory (see report).
Queue 2 (quizzes + FIX bank, launched per domain once its bank is complete): factory/ciscoqzqueue.txt. FIX-ccna-course last.
| Q-ccna-3c | 60 questions (3.3.1–3.3.3); 0 problems |
- Q-ccna-3c: OSPF mask mismatch on point-to-point still reaching FULL rests on RFC 2328 only (no Cisco page) → FIX: keep only if RFC fetched, or avoid making the answer depend on it.
| Q-ccna-2e | 68 questions (2.5.1–2.5.4); 0 problems; every STP cost stated in the stem, no question asks for the default cost method |
| Q-ccna-3b | 58 questions (3.2.1–3.2.4); 0 problems |
- Q-ccna-3b: unverified — IOS rejecting a mask with stray bits in `ip route`, proxy ARP for an interface-only host route, output layouts.
| Q-ccna-3d | 55 questions (3.3.4: 20, 3.4.1: 35); 0 problems |
- Q-ccna-3d → FIX course: chapter 33 says an OSPFv3 router ID is mandatory without IPv4 address; Cisco IPv6 command reference says recent IOS XE picks one automatically when no IPv4 address exists. Verify and fix (or rewrite so nothing depends on it); not tested in the bank.
| Q-ccna-4a | 53 questions (4.1.1: 33, 4.2.1: 20); 0 problems; no answer depends on RADIUS default ports |
| Q-ccna-4b | 66 questions (4.3.1: 40, 4.4.1: 26); 0 problems |
- Q-ccna-4b: `show ip nat statistics` exhibits follow the command reference sample layout (current IOS XE may differ).
| Q-ccna-4d | 40 questions (4.7.1–4.7.5); 0 problems |
- Q-ccna-4d: DHCP snooping rate limit exceeded → err-disable (question snoop-rate-starvation) not stated plainly on a fetched page → FIX bank services: verify.
| Q-ccna-5a | 58 questions (5.1.1, 5.2.1, 5.3.1); 0 problems |
- Q-ccna-5a: NX-OS `feature ospf` line (item evaluating an AI answer) from memory → FIX bank operations: verify or remove the NX-OS dependency.
| Q-ccna-5b | 58 questions (5.4.1: 18, 5.5.1: 21, 5.6.1: 19); 0 problems |
- Q-ccna-5b: syslog message texts (`%SYS-5-CONFIG_I`, `%LINK-5-CHANGED`, level-6 distractors) from memory → FIX bank operations: verify on Cisco system message guide or avoid exact texts.
| Q-ccna-4c | 72 questions (4.5.1: 26, 4.6.1: 46); 0 problems. BANK COMPLETE (20 batches). |
- Q-ccna-4c: zero-match format of `show ip access-lists` and `show crypto ipsec sa` counters from memory; Cisco default IPsec mode (tunnel) conflicts with chapter 44 → FIX course: verify chapter 44; no question depends on it.
| QZ 14–16 | 3 quizzes, check-quiz 0/0 |
- QZ 14–16: unverified macOS commands, NetworkManager key-mgmt values, exact `netsh wlan show networks mode=bssid` form.
| FIX-ccna-bank-infrastructure | 97/289 files changed (89 reference titles, 2 rewrites, 5 fact fixes, 5 references added); validate 0/0; check-quiz no similarity |
- Settled: Windows PowerShell network cmdlets (Test-NetConnection, Get-NetAdapter…) may cite learn.microsoft.com /en-us/powershell/module/nettcpip/ and /netadapter/ (added to lib/vendors.ts).
| QZ 11–13 | 3 quizzes, check-quiz 0/0; no chapter error; chapter 11 bank saturated: some quiz questions test decisions close to mock ones (human review) |
| QZ 21–22 | 2 quizzes, check-quiz 0/0 |
- QZ 21–22 → FIX course: chapter 21 duplex-mismatch row puts CRC errors on the half-duplex side (usually the full-duplex side sees FCS/CRC + runts, the half-duplex side late collisions — verify); chapter 22: 802.3af/at power-at-device figures, "classes 0–3 at 15.4 W" table, FlexConnect trap (known).
FIX-ccna-course split in two (chapters 00–24 / 31–53); course-1 starts when QZ 23–24 and FIX bank switching are done, course-2 when QZ 31–53 and FIX bank routing/services/operations are done.
| FIX-ccna-bank-switching | 6 questions fixed; validate 0/0; `spanning-tree portfast disable` unconfirmed, left as is |
2026-12-07 night: weekly limit hit (9 agents stopped: QZ 23-24, 31-32, 33-34, 41-43, 44-46, 51-53, FIX bank routing/services/operations). 2026-12-08: all 9 resumed with SendMessage. Bank/course still 0/0 after the stop.
| QZ 23–24 | 2 quizzes, check-quiz 0/0 (after resume) |
- QZ 23–24 → FIX course: unverified on fetched pages — LLDP System description TLV, receiving-port cost rule (ch24), chapter 24 `spanning-tree vlan … root primary` "4096 below current root" rule, `spanning-tree portfast disable` (ch22).
| QZ 31–32 | 2 quizzes, check-quiz 0/0 (after resume) |
- QZ 31–32 → FIX course: chapter 32 floating-static table must say the backup's administrative distance is above every route source it must stay behind, not only the installed route's.
| FIX-ccna-bank-routing | 25/231 files changed, no answer changed; validate 0/0; check-quiz no similarity from the change; VRRP `Time` unit in 3d-vrrp-brief-master not given by Cisco (not deciding) |
FIX-ccna-course-1 launched 2026-12-08 (QZ 23–24 and FIX bank switching done).
| FIX-ccna-bank-operations | 10 files changed; validate 1156 files 0/0; check-quiz no similarity with 51–53 |
- FIX bank operations: `feature ospf` (NX-OS) and `%SYS-5-CONFIG_I` form now sourced; still unconfirmed (human review): `%PORT_SECURITY-2-PSECURE_VIOLATION` text/severity, `%SYS-6-LOGGINGHOST_STARTSTOP`, `%OSPF-5-ADJCHG` texts — answers rely only on the severity digit in the stem.
| QZ 51–53 | 3 quizzes, check-quiz 0/0; no chapter error found; some command/behaviour details taken from the chapter rather than a fetched page (listed in the reports) |
| QZ 33–34 | 2 quizzes, check-quiz 0/0 |
- QZ 33–34 → FIX course: chapter 34 claims unconfirmed on Cisco pages — HSRP virtual IP must differ from the interface address; VRRP priority 255 = address owner (RFC only). OSPFv3 router-ID doubt (ch33) still open; no quiz question relies on it.
| FIX-ccna-bank-services | 178/231 files changed (175 reference titles, 2 rewrites: 4b-nat-inside-role (duplicate), 4d-snoop-rate-starvation (err-disable answer unconfirmed), 4 RFC references added); validate 0/0 |
- FIX bank services: the two rewrites were not compared with quizzes 42 and 46 (not written yet) → re-run check-quiz once they exist.
| QZ 44–46 | 3 quizzes, check-quiz 0/0 (also checked against the services rewrites) |
- QZ 44–46 → FIX course: ch44 "tunnel mode is the default" contradicted by Cisco (IKEv2 default transform set in transport mode; crypto maps transport-only from IOS XE 17.10); ch46 DHCP snooping rate limit → err-disable unconfirmed on the Cisco DHCP page (same doubt as the bank, question rewritten there).
| QZ 41–43 | 3 quizzes, check-quiz 0/0. ALL 23 QUIZZES WRITTEN. |
- QZ 41–43 → FIX course: ch42 `extendable` not found on the IOS XE NAT page; ch42 trap "global doesn't mean public" goes against Cisco's definition of inside global — verify and fix.
Note: quizzes 11–16 and 21–22 had not been committed with the earlier batch; committed with 41–43.
FIX-ccna-course-2 launched 2026-12-08 (all quizzes and all bank FIX done).
| FIX-ccna-course-1 | 7 chapters fixed (11, 12, 13, 14, 21, 22, 24); 00, 15, 16, 23 unchanged; 11, 14, 21, 22 now ≤ 2,200 words; validate/check-cert/check-quiz 0 |
- FIX course-1 → FIX-QZ-ccna: quiz 11 Q3 (CRC side in explanation), 12 Q7 (overlap refusal), 13 Q8 (duplicate link-local disables IPv6), 24 Q7 (receiving-port cost); bank 1b-accepted-interface-addresses, 1b-overlap-rejected (IOS refusing broadcast/subnet/overlapping address unconfirmed), 2b-poe-budget-deny and 2b-ap-low-power-no-cdp (`power-deny` state not on the 9300 PoE page).
- Still unconfirmed (human review): receiving-port cost rule (IEEE 802.1D only), `spanning-tree portfast disable`, exact %IP-4-DUPADDR / %CDP-4-* / BPDU-guard log texts.
| FIX-ccna-course-2 | 8 chapters fixed (32, 33, 34, 42, 44, 46, 51, 53); 46 → 2,191 words, 51 → 2,177; validate/check-cert/check-quiz 0 |
- FIX course-2 → FIX-QZ-ccna: quiz 53 Q9 exhibit `snmp-server view NOC-VIEW iso included` → OID form 1.3.6.1.2.1 as in the chapter.
- Still unconfirmed (human review): OSPF p2p/broadcast mismatch symptom "Full but routes missing" (bank 3c-p2p-one-side-only), `FULL/  -` neighbor layout, PORT_SECURITY/OSPF-ADJCHG log texts.
FIX-QZ-ccna launched 2026-12-08 (quiz and bank items flagged by the two course fixes).
| FIX-QZ-ccna | 9 files fixed (quiz 11, 12, 13, 24, 53; bank 1b-accepted-interface-addresses, 1b-overlap-rejected, 2b-poe-budget-deny, 2b-ap-low-power-no-cdp); validate/check-cert/check-quiz 0 |
- FIX-QZ: still unconfirmed — ch13 duplicate link-local disables IPv6 (no question depends on it now), ch24 receiving-port cost trap, `show power inline` layout; ch22 could list the documented `power-deny` state (later course pass).
Final checks 2026-12-08: validate 1156 files 0/0, course 24 chapters 52/52 0 problems, quizzes 23 files/230 questions 0/0, check-cert 0, simulate 10 → 100–109 q, 0 reused, weights ±1, 1041/1156 seen; vitest 422 passed / 52 skipped.
