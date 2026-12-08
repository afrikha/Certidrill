# Cisco wave 3 — CCNP Enterprise core (350-401 ENCOR)

Started 2026-12-08 (owner: "Continue avec la certification suivante qui te paraît le plus pertinente"). Choice: ENCOR, the core exam of CCNP Enterprise, the natural next step after the CCNA and the most taken CCNP exam; it alone earns Cisco Certified Specialist – Enterprise Core and is the CCIE Enterprise qualifying exam.

## Decisions
- Same choices as the CCNA (owner, 2026-12-07): realistic mock exams (bank ≈ questionCount max × 10 × 1.05), pass threshold 80 % (Cisco publishes pass/fail only), all or nothing, types single/multi/dragdrop/ordering.
- Version: as for the CCNA (owner chose the announced v2.0), the newest version announced by Cisco, once R-cisco-6 has confirmed it.
- 2026-12-08 encor: Puppet, Chef and Salt documentation hosts (help.puppet.com, docs.chef.io, docs.saltproject.io) added to the cisco entry of lib/vendors.ts for objective 6.7.1 (agent vs agentless tools), each checked live; queue factory/cisco3queue.txt.

## Runs
| Run | Result |
|---|---|
| R-cisco-6 (research) | done 2026-12-08: ENCOR v1.2 (first test 2026-03-19), 6 domains 15/10/30/10/20/15 %, 120 min, English and Japanese; question count and pass score not published |
| A-encor (architect) | done 2026-12-08: 6 domains, 47 objectives, 30 chapters, plan 1103 questions; 2.1+2.3 in chapter 21, 3.2.d PBR + 3.3.b NAT in chapter 36; Puppet, Chef and Salt documentation hosts not in lib/vendors.ts (added, see Decisions) |
| C-encor-1..8, Q-encor-1a, Q-encor-1b | launched 2026-12-08 |
| C-encor-1 (course) | done 2026-12-08: chapters 00, 11, 12, 13 (English), 0 problems; SD-WAN defaults from a design guide based on SD-WAN Manager 20.6, not rechecked on current releases |
| C-encor-6 (course) | done 2026-12-08: chapters 44, 45, 51, 52 (English), 0 problems; Catalyst 9300 17.15 guide conflicting on RADIUS default ports (1645 vs 1812): chapter gives the IANA ports and sets them explicitly |
| C-encor-7 (course) | done 2026-12-08: chapters 53, 54, 61, 62 (English), 0 problems; SXP TCP port and MACsec frame format not verified, left out |
| C-encor-5 (course) | done 2026-12-08: chapters 39, 41, 42, 43 (English), 0 problems; IP SLA responder syntax: the 9300 syntax line has ipaddress/port keywords but its example omits them, chapter follows the syntax line |
| C-encor-3 (course) | done 2026-12-08: chapters 31, 32, 33, 34 (English), 0 problems; default E2 metric type for routes redistributed into OSPF confirmed only by an old command-reference copy |
| C-encor-8 (course) | done 2026-12-08: chapters 63, 64 (English), 0 problems; multivendor SDK and some Catalyst Center paging values not re-verified |
| C-encor-2 (course) | done 2026-12-08: chapters 14, 21, 22, 23 (English), 0 problems; transform-set prompt written cfg-crypto-trans (SD-WAN command reference) while the IOS XE 17.x guides print cfg-crypto-tran: to settle in FIX-course; some show-output exhibits shortened or on an old tech-note layout |
| C-encor-4 (course) | done 2026-12-08: chapters 35, 36, 37, 38 (English), course complete 30 chapters, 47/47 objectives, 0 problems; NAT outside-to-inside order cites tech note 6209-5, not re-fetched |
| Q-encor-3f, Q-encor-4a, Q-encor-4b | launched 2026-12-08 (course writers done, back to 10 agents) |
| Q-encor-1b (bank) | done 2026-12-08: 61 draft questions (1.2.2: 21, 1.3.1: 20, 1.3.2: 20), 45 single instead of 44 (no ordering item for 1.3.2), 0 problems; application-aware routing 'last hour' window (10-minute poll x 6) checked only through a search summary |
| Q-encor-1c (bank) | done 2026-12-08: 41 draft questions on 1.4.1 (30 single, 7 multi, 3 dragdrop, 1 ordering; 10/21/10), 0 problems; router QoS behaviour taken from the IOS XE 17.x guide written around the ASR 1000, ISR 4000 and Catalyst 8000 may differ |
| Q-encor-1a (bank) | done 2026-12-08: 63 draft questions (21 each on 1.1.1, 1.1.2, 1.2.1; 46 single, 11 multi, 4 dragdrop, 2 ordering; 16/31/16; 20 exhibits), 0 problems; HSRP-is-Cisco wording in fhrp-multivendor not quoted from a fetched page; sdwan-multi-edge-connections close to encor-1b-sdwan-ha-two (for FIX) |
| Q-encor-3b (bank) | done 2026-12-08: 37 draft questions on 3.1.2 (27 single, 6 multi, 3 dragdrop, 1 ordering; 9/19/9), 0 problems; the 17.15 guide says LACP members with no partner are suspended (s) while chapter 31 says stand-alone (I): chapter to recheck in FIX-course |
| Q-encor-3a (bank) | done 2026-12-08: 37 draft questions on 3.1.1, 0 problems; the 17.15 Catalyst 9300 guide contradicts itself on Layer 3 subinterfaces (encor-3a-subif-native-keyword follows the subinterface chapter) |
| Q-encor-4a (bank) | done 2026-12-08: 56 draft questions (4.1.1: 19, 4.2.1: 19, 4.3.1: 18; 41 single, 9 multi, 4 dragdrop, 2 ordering; 14/28/14), 0 problems; chapter 41 says syslog timestamps are on by default, the 17.15 Catalyst 9300 guide says off (no question depends on it): FIX-course |
| Q-encor-2b (bank) | done 2026-12-08: 55 draft questions (2.2.2: 19, 2.3.1: 18, 2.3.2: 18; 40 single, 9 multi, 4 dragdrop, 2 ordering; 13/28/14; 17 exhibits), 0 problems; LISP commands (two database-mapping lines for one prefix) from an older IOS tech note; 50-byte VXLAN overhead computed from RFC header sizes |
| Q-encor-2a (bank) | done 2026-12-08: 55 draft questions (40 single, 9 multi, 4 dragdrop, 2 ordering), 0 problems; multiprotocol VRF facts (address removal, vrf upgrade-cli, show vrf) from the old IOS XE 3S guide, the 16 and 17 versions return 404 |
| Q-encor-3e (bank) | done 2026-12-08: 55 draft questions (3.2.4: 28, 3.3.1: 27; 40 single, 9 multi, 4 dragdrop, 2 ordering; 14/27/14; 22 exhibits), 0 problems; PTP BMCA 'lower priority1 wins' from a Nexus white paper (the Catalyst 9300 guide does not state it); Cisco documentation inconsistencies kept out of the questions, listed in the report |
| Q-encor-3d (bank) | done 2026-12-08: 56 draft questions (3.2.2: 28, 3.2.3: 28; 41 single, 9 multi, 4 dragdrop, 2 ordering; 19 exhibits), 0 problems; chapter 34 writes ospfv3 1 ipv6 area 1, the IOS XE 17.x OSPFv3 Address Families guide shows ospfv3 1 area 1 ipv4 (question uses the guide form): FIX-course |
| Q-encor-5a (bank) | done 2026-12-08: 56 draft questions (5.1.1: 28, 5.1.2: 28), 0 problems; the Catalyst 9300 17.15 ACL guide says named ACLs cannot be applied to VTY lines, chapter 51 applies one with access-class (questions use numbered ACLs only): FIX-course |
| Q-encor-5c (bank) | done 2026-12-08: 55 draft questions on 5.3.1 (40 single, 9 multi, 4 dragdrop, 2 ordering; 14/27/14; 18 exhibits), 0 problems; the RESTCONF guide says access must go through AAA, the Model Based AAA page also describes setups without aaa new-model |
| Q-encor-3c (bank) | done 2026-12-08: 65 draft questions (3.1.3: 37, 3.2.1: 28; 47 single, 11 multi, 5 dragdrop, 2 ordering), 0 problems; interface command spanning-tree guard loop missing from the 17.12 configuration guide, confirmed only by a tech note and a 17.6 command-reference search snippet |
| Q-encor-6a (bank) | done 2026-12-08: 48 draft questions (6.1.1: 24, 6.2.1: 24; 35 single, 8 multi, 3 dragdrop, 2 ordering; 12/24/12), 0 problems; 4 YANG-JSON (RFC 7951) items may overlap Q-encor-6b (written before 6b existed): check in FIX-bank |
| Q-encor-4b (bank) | done 2026-12-08: 54 draft questions (18 each on 4.4.1, 4.5.1, 4.6.1; 39 single, 9 multi, 4 dragdrop, 2 ordering; 14/27/13; 17 exhibits), 0 problems; IP SLA return code name Timeout and the score of the inter-device link availability KPI not on any fetched page: FIX-bank |
| Q-encor-5b (bank) | done 2026-12-08: 54 draft questions (5.2.1: 27, 5.2.2: 27; 39 single, 9 multi, 4 dragdrop, 2 ordering), 0 problems; router CoPP facts from the IOS XE 16 ASR 1000 guide (XE 17 page returned 404) |
| Q-encor-3f (bank) | done 2026-12-08: 81 draft questions (27 NAT/PAT, 27 FHRP, 27 multicast; 59 single, 13 multi, 6 dragdrop, 3 ordering), 0 problems; ip pim ssm default = 232/8 not written as such on a fetched Cisco page; 19 exhibits instead of about 27 |
| Q-encor-5d (bank) | done 2026-12-08: 56 draft questions (14 each on 5.4.1-5.4.4; 41 single, 9 multi, 4 dragdrop, 2 ordering; 14/28/14; 18 exhibits), 0 problems; Umbrella DNS wording and ISE-FMC pxGrid quarantine rest only on search excerpts: FIX-bank |
| Q-encor-6b (bank) | done 2026-12-08: 48 draft questions (6.3.1: 24, 6.4.1: 24; 35 single, 8 multi, 3 dragdrop, 2 ordering; 12/24/12; 16 exhibits), 0 problems; a failed SD-WAN Manager j_security_check login is documented only by its HTML body, not its status code |
| Q-encor-6c (bank) | done 2026-12-08: 69 draft questions (23 each on 6.5.1, 6.6.1, 6.7.1; 50 single, 12 multi, 5 dragdrop, 2 ordering; 17/35/17; 23 exhibits), 0 problems; docs.chef.io says Chef Infra Server reached end of life on 2026-11-30 and documents an agentless mode and YAML recipes: chapter 64 to recheck in FIX-course |
| QZ-encor (29 quizzes), FIX-encor-bank-* (6 domains) | queued 2026-12-08; FIX-encor-course held in factory/cisco3hold.txt until they finish |
| QZ-encor-12 | 10 questions (1.2.1: 7, 1.2.2: 3), check-quiz 0/0; Cisco gives conflicting SD-WAN rekey and lifetime values (see report) |
| QZ-encor-13 | 10 questions (1.3.1: 6, 1.3.2: 4; 7 single, 2 multi, 1 dragdrop: the agent reported 6 single), check-quiz 0/0; inferences and chapter remarks in report |
| QZ-encor-11 | 10 questions (1.1.1: 5, 1.1.2: 5), check-quiz 0/0; doubts in report |
| FIX-encor-bank-automation | 13 questions changed, reference titles fixed in 14 files; no question relies on the retired Chef Infra Server or an outdated agent/agentless claim; 6a/6b YANG-JSON overlaps removed; bank 0/0 |
| FIX-encor-bank-security | 30 of 221 questions changed, 0/0; Umbrella DNS renamed Cisco Secure Access DNS Defense (Cisco end-of-sale notice, end of sale 2027-01-31); ANC quarantine rebuilt on an ISE / Secure Network Analytics tech note; RESTCONF question no longer depends on AAA; 13 CoPP questions cite the IOS XE 17.x guide; one near-duplicate VTY question rewritten; for FIX-course: chapter 54 still names Cisco Umbrella for the DNS layer, chapter 51 named ACL on VTY; 5c token items close to 6a/6b |
| QZ-encor-14 | 10 questions on 1.4.1 (5 single, 3 multi, 1 ordering, 1 dragdrop), check-quiz 0/0; chapter fixes listed in report (FIX-course) |
| FIX-encor-bank-assurance | 12 of 110 files changed, 0/0; IP SLA return code Timeout and the inter-device link availability KPI removed (on no Cisco page) |
| FIX-encor-bank-virtualization | 38 files changed (21 C8000V reference titles completed, 1 question on type 2 hypervisors rewritten, 17 substantive fixes: IOS XE 3S references removed, LISP key 0, 50-byte VXLAN overhead sourced, VTI option c, show vrf and GRE exhibits), 0/0 |
| FIX-encor-bank-infrastructure | 120 of 331 questions changed, 0/0; the 7 logged points settled from fetched Cisco pages: LACP port with no partner suspended by default (standalone disabled, 17.15 guide); OSPFv3 interface form ospfv3 <pid> area <id> {ipv4|ipv6}; spanning-tree guard loop on the 17.12 command reference; NAT order from tech note 6209-5; ip pim ssm default = 232/8 on the 17.18 command reference; for FIX-course: chapters 31 and 34 to align |
| FIX-encor-bank-architecture | 103 of 165 files changed (101 reference titles completed), 0/0; application-aware routing 'last hour' confirmed on the fetched page; encor-1b-sdwan-ha-two rewritten (near-duplicate of encor-1a-sdwan-multi-edge-connections); HSRP-is-Cisco wording cites Cisco pages; 4 explanations and 1 correct option rewritten; agent ran one read-only git diff --stat despite the no-git rule |
| QZ-encor-21 | 10 questions (the 5 chapter objectives), check-quiz 0/0; doubts in report |
| QZ-encor-23 | 10 questions on 2.2.2 (7 single, 1 multi, 1 dragdrop, 1 ordering), check-quiz 0/0; doubts and chapter remarks in report |
| QZ-encor-22 | 10 questions on 2.2.1 (7 single, 1 multi, 1 ordering, 1 dragdrop), check-quiz 0/0; two chapter remarks in report |
| QZ-encor-31 | 10 questions (3.1.1: 4, 3.1.2: 6; 7 single, 2 multi, 1 dragdrop), check-quiz 0/0; no question relies on the LACP I-versus-s doubt |
| QZ-encor-33 | 10 questions on 3.2.1 (6 single, 2 multi, 1 dragdrop, 1 ordering), check-quiz 0/0; one point backed only by a Cisco example (see report) |
| QZ-encor-32 | 10 questions on 3.1.3 (6 single, 2 multi, 1 ordering, 1 dragdrop), check-quiz 0/0; Q7 (RSTP proposal/agreement ordering) close to encor-3c-rstp-sync, Q5 and Q10 rest partly on an inference: FIX-course |
| QZ-encor-34 | 10 questions on 3.2.2 (5 single, 3 multi, 1 dragdrop, 1 ordering), check-quiz 0/0; avoids the two logged chapter 34 doubts (OSPFv3 interface form, default E2 type) |
| QZ-encor-35 | 10 questions on 3.2.3 (7 single, 1 multi, 1 ordering, 1 dragdrop), check-quiz 0/0; 3 inferences not stated on a fetched page (Q3, Q7, compare-routerid spelling); chapter 35 NOTIFICATION log lines not on a fetched Cisco page: FIX-course |
| QZ-encor-37 | 10 questions on 3.3.1 (6 single, 2 multi, 1 dragdrop, 1 ordering), check-quiz 0/0; no fetched Cisco page says a lower PTP clock class wins (IEEE 1588 BMCA): FIX-course to confirm |
| QZ-encor-36 | 10 questions (3.2.4: 5, 3.3.2: 5; 6 single, 3 multi, 1 dragdrop), check-quiz 0/0; a planned question on how two route-map match commands combine dropped (Cisco docs unclear) |
| QZ-encor-38 | 10 questions on 3.3.3, check-quiz 0/0; unverified points and chapter fixes in report (FIX-course) |
| QZ-encor-41 | 10 questions on 4.1.1 (6 single, 2 multi, 1 dragdrop, 1 ordering), check-quiz 0/0; the 9300 17.15 logging guide lists timestamps as disabled by default, chapter 41 wrong there (no question uses it): FIX-course |
| QZ-encor-43 | 10 questions on 4.4.1 (6 single, 2 multi, 1 dragdrop, 1 ordering), check-quiz 0/0; responder syntax doubt still open, no question uses it |
| QZ-encor-39 | 10 questions on 3.3.4 (6 single, 2 multi, 1 ordering, 1 dragdrop), check-quiz 0/0; chapter 39: ip pim dr-priority found on no fetched Cisco page, Cisco IGMP querier-timeout figures contradictory: FIX-course |
| QZ-encor-42 | 10 questions (4.2.1: 4, 4.3.1: 6; 6 single, 2 multi, 1 dragdrop, 1 ordering), check-quiz 0/0; doubts and chapter remarks in report |
| QZ-encor-61 | 10 questions on 6.1.1 (7 single, 1 multi, 1 dragdrop, 1 ordering), check-quiz 0/0; doubts in report |
| QZ-encor-44 | 10 questions on 4.5.1 (5 single, 2 multi, 2 dragdrop, 1 ordering: the agent reported 6 single), check-quiz 0/0; one step order inferred (see report) |
| QZ-encor-45 | 10 questions on 4.6.1 (6 single, 2 multi, 1 dragdrop, 1 ordering), check-quiz 0/0; Q7-Q9 rest on inferences; 2 fixes for chapter 45 in report (FIX-course) |
| QZ-encor-53 | 10 questions on 5.3.1 (6 single, 2 multi, 1 dragdrop, 1 ordering), check-quiz 0/0; Q4 (no ip http server) and Q6 inferred, sources in report; ch53 RFC 7617 wording noted for FIX-course |
| QZ-encor-52 | 10 questions on 5.2.1-5.2.2 (6 single, 2 multi, 1 ordering, 1 dragdrop), check-quiz 0/0; Q7 (active FTP vs established) inferred from RFC 959; Cisco ACL overview wildcard example error noted, not used (0.0.252.255 absent from encor content) |
| QZ-encor-62 | 10 questions on 6.2.1-6.3.1 (6 single, 2 multi, 1 dragdrop, 1 ordering), check-quiz 0/0; Q4 exhibit follows the RFC 8040 layout (not claimed as IOS XE output); Q7 and Q9 go beyond chapter 62, additions noted for FIX-course |
| QZ-encor-51 | 10 questions on 5.1.1-5.1.2 (6 single, 2 multi, 1 dragdrop, 1 ordering), check-quiz 0/0; avoids the logged VTY named-ACL and RADIUS-port doubts; Q8 sequence inferred from three pages; Q4 login delay noted for ch51 (FIX-course) |

## Review / FIX notes
- encor, for FIX-course (chapters), from the writers' reports; settle each on the IOS XE 17.x documentation:
  - ch12: SD-WAN default values taken from a design guide based on SD-WAN Manager 20.6, recheck on current releases.
  - ch23: transform-set configuration prompt written `cfg-crypto-trans`; the IOS XE 17.x guides print `cfg-crypto-tran`. Some show-output exhibits shortened or on an old tech-note layout.
  - ch31: LACP member with no partner shown as stand-alone (I); the 17.15 Catalyst 9300 guide says suspended (s).
  - ch34: OSPFv3 interface command `ospfv3 1 ipv6 area 1` vs `ospfv3 1 area 1 ipv4` in the 17.x OSPFv3 Address Families guide (question encor-3d uses the guide form); default E2 type for redistributed routes confirmed only by an old command reference.
  - ch36: NAT outside-to-inside order of operations cites tech note 6209-5, not re-fetched.
  - ch41: says syslog timestamps are on by default; the 17.15 Catalyst 9300 guide says off.
  - ch43: IP SLA responder syntax (`ipaddress`/`port` keywords in the syntax line, absent from the example).
  - ch51: applies a named ACL to VTY lines with `access-class`; the 17.15 Catalyst 9300 ACL guide says named ACLs cannot be applied to VTY lines. RADIUS default ports (1645 vs 1812): chapter gives the IANA ports and sets them explicitly.
  - ch51 (from QZ-51): quiz Q4 tests `login delay`, which the chapter does not name; add it next to `login block-for`. Optional: 9300 17.15 privilege page says type 0/7 admin passwords must be migrated to type 6.
  - ch52 (optional additions, from QZ-52): state that an inbound interface ACL also filters traffic addressed to the device, and that `drop` is the default CoPP exceed action (both on fetched Cisco pages).
  - ch62 (from QZ-62; quiz Q7 and Q9 test these, so add them): `json.dumps()` writes `NaN`/`Infinity` with the default `allow_nan=True`; RFC 7951 §6.8 identityref values are qualified with the identity's module name. Optional: list of valid JSON escape sequences.
  - ch53: says RFC 7617 Basic sends the password "on every request"; the RFC only lets the client resend credentials preemptively (MAY). Reword as client practice, not a protocol rule.
  - ch54: still names "Cisco Umbrella" for the DNS layer (table row, exam tip, key points); Umbrella DNS is now Cisco Secure Access DNS Defense (end of sale 2027-01-31, see factory/reports/FIX-encor-bank-security.md).
  - ch63: multivendor SDK and some Catalyst Center paging values not re-verified.
  - ch64: docs.chef.io says Chef Infra Server reached end of life on 2026-11-30 and documents an agentless mode and YAML recipes: update the agent vs agentless comparison.
- encor, after the FIX-bank passes (orchestrator): the RESTCONF token items of encor-5c are close to some encor-6a/6b items (FIX-encor-bank-automation already finished): compare and rewrite one of each pair if the decision is the same. Settled (orchestrator, 2026-12-08): compared encor-5c-cc-token-{request,header,expired} and encor-5c-sdwan-{post-headers,xsrf,idle} with encor-6a-py-token-{function,key-case} and encor-6b-sdwan-{session-login,login-check}: each tests a different decision (first request vs header vs expiry; XSRF token vs idle timeout vs login check vs Python code review), no rewrite needed.
- encor, for FIX-bank: facts used without a fetched page (Q-encor-4b: IP SLA return code name "Timeout", score of the inter-device link availability KPI; Q-encor-5d: Umbrella DNS wording, ISE-FMC pxGrid quarantine; Q-encor-1b: application-aware routing "last hour" window); near-duplicates across batches (encor-1a sdwan-multi-edge-connections vs encor-1b-sdwan-ha-two; encor-6a YANG-JSON items vs encor-6b).
