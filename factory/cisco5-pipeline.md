# Cisco wave 5 — CCNP Security concentration (300-715 SISE) and CCNP Data Center core (350-601 DCCOR)

Started 2026-12-15 (owner, after wave 4 was merged: "15% consommé"; standing instruction "Continue jusqu'à atteindre 50% de consommation du crédit hebdomadaire"; choice delegated: "Agis en autonomie et prends les décisions qui te semblent pertinentes"). Choice: SISE (Identity Services Engine), the most taken CCNP Security concentration, which with SCOR (wave 4) earns CCNP Security; DCCOR, the core exam of CCNP Data Center and the CCIE Data Center qualifying exam, the first data center exam in Certidrill. Both run in parallel.

## Decisions
- Same choices as the CCNA, ENCOR, ENARSI and SCOR (owner, 2026-12-07): realistic mock exams (bank ≈ questionCount max × 10 × 1.05), pass threshold 80 % (Cisco publishes pass/fail only), all or nothing, types single/multi/dragdrop/ordering.
- Version: the newest version announced by Cisco, once R-cisco-9 (SISE) and R-cisco-10 (DCCOR) have confirmed it.
- Queue `factory/cisco5queue.txt`, hold `factory/cisco5hold.txt`; same task generator (`factory/cisco_tasks.py`, `WAVE` maps both codes to this file).
- `sise` follows the IOS XE checking rule for switch-side configuration (802.1X, MAB, CoA, TrustSec); `dccor` follows a new NX-OS rule (Nexus 9000 configuration guides and command references), added to `factory/cisco_tasks.py` (flag `NXOS`).
- SISE tasks carry the defensive-content-only line (BRIEF-CISCO CCNA Cybersecurity rule), as SCOR.

## Runs
| Run | Result |
|---|---|
| Orchestrator | wave 5 set up (SISE + DCCOR); cisco_tasks.py: WAVE map and NXOS flag; point carried over from PR #57 fixed (`scor-5c-ev-ioc-timing`, explanation of option d). R-cisco-9 and R-cisco-10 launched |
| R-cisco-9 (research) | done 2026-12-15: SISE v1.2 (minor update, first test 2026-08-27, v1.1 retired 2026-08-26), no newer version announced; 7 domains 10/25/15/15/15/10/10 %, 27 topics and 12 lettered sub-topics, 90 min, English (Japanese on some pages, no French), US$300; question count and pass score not published; write for ISE 3.5; no new documentation host needed (DevNet ISE API pages redirected on 2026-12-15). A-sise launched (questionCount 55-65 hypothesis as ENARSI, bank 683) |
| R-cisco-10 (research) | done 2026-12-15: DCCOR v1.2 (live since 2025-05-21, v1.1 retired), no newer version announced; 5 domains 25/25/20/15/15 %, 120 min, English (Japanese on the exam page only, no French), US$400; question count and pass score not published; Nexus Dashboard is one product (4.x), DCNM 11 end of support 2026-04-30, UCS B-Series and 5108 chassis end of sale 2025-12-31 (topic 2.2 still names the blade chassis), HyperFlex and FCoE out of v1.2; no new documentation host required; developer.cisco.com doc pages redirected on 2026-12-15. A-dccor launched (questionCount 95-105 hypothesis as ENCOR and SCOR, bank 1103) |
| A-sise | done: 7 domains, 36 objectives (27 topics, 12 sub-topics), 23 chapters (00 + 22), maxPerObjective 5, 2.4 split in two chapters; check-cert referential OK, 59 expected missing chapters; catalogOrder + test: sise after scor (6 tests pass) |
| A-dccor | done: 5 domains, 62 objectives, 30 chapters (00 + 29), ACI VMM paired with the NIST cloud models chapter (validator forbids mixing domains); check-cert referential OK, 92 expected missing chapters; catalogOrder + test: dccor after sise |
| Q-sise-1a | done: 34 questions (1.1.1 17, 1.2.1 17), single 25 / multi 6 / dragdrop 2 / ordering 1, validate 0 problems, all draft |
| C-sise-1 | done: 00-getting-started (1523 words), 11-personas (2289), 12-deployment-sizing-ztp (2312), 21-ad-ldap (2372); check-cert 0 problems in these chapters |
| Q-sise-1b | done: 34 questions (1.3.1 18, 1.4.1 16), single 25 / multi 6 / dragdrop 2 / ordering 1, validate 0 problems, all draft |
| C-sise-6 | done: 62-posture-conditions-policy, 63-posture-work-center, 71-aaa-tacacs-device-admin (about 2130-2200 words each); check-cert 0 problems in these chapters |
| Q-sise-2a | done: 50 questions (2.1.1 25, 2.2.1-2.2.5 5 each), single 37 / multi 8 / dragdrop 3 / ordering 2, difficulty 12/26/12, validate 0 problems, all draft |
| C-sise-4 | done: 33-sponsor-guest-portals, 41-profiler-services, 42-profiler-probes, 43-coa-endpoint-identity (2017-2184 words each); check-cert 0 problems in these chapters |
| C-sise-3 | done: 26-trustsec, 27-policy-sets-authorization, 31-web-authentication, 32-guest-access (26, 27, 32 at 2260-2410 words, over the 2200 target); check-cert 0 problems in these chapters; 12 doubts in the report (first-match authorization taught from the profile traps) |
| C-sise-5 | done: 51-byod-functionality, 52-byod-onboarding, 53-byod-certificates-lifecycle, 61-posture-concepts; check-cert 0 problems in these chapters; ISE 3.5 guide self-contradictions logged in notes |
| C-sise-2 | done: 22-pki-mfa-local-stores, 23-wireless-dot1x, 24-wired-ibns2-host-modes, 25-deployment-modes-mab (about 1600-2200 words each); check-cert sise: 0 course problems, all 23 chapters written |
| Q-sise-3a | done: 68 questions (3.1.1 34, 3.2.1 34), single 49 / multi 12 / dragdrop 5 / ordering 2, difficulty 17/34/17, 21 exhibits, validate 0 problems, all draft |
| Q-sise-6a | done: 23 questions (6.1.1), single 16 / multi 4 / dragdrop + ordering 3 (single 16 instead of 17 to keep 23), validate 0 problems, all draft |
| Q-sise-3b | done: 34 questions (3.3.1), single 25 / multi 6 / dragdrop 2 / ordering 1, validate 0 problems, all draft |
| Q-sise-4a | done: 52 questions (4.1.1 26, 4.2.1 26), single 37 / multi 9 / dragdrop 4 / ordering 2, validate 0 problems, all draft |
| Q-sise-4b | done: 50 questions (4.3.1 25, 4.4.1 25), single 37 / multi 8 / dragdrop 3 / ordering 2, validate 0 problems, all draft |
| Q-sise-5a | done: 52 questions (5.1.1-5.1.3 9 each, 5.2.1 25), single 37 / multi 9 / dragdrop 4 / ordering 2, validate 0 problems, all draft; 5 questions duplicating 5b decisions replaced |
| Q-sise-5b | done: 50 questions (5.3.1 25, 5.4.1 25), single 37 / multi 8 / dragdrop 3 / ordering 2, validate 0 problems, all draft; 6 questions duplicating 5a replaced |
| Q-sise-7b | done: 34 questions (7.2.1), single 25 / multi 6 / dragdrop 2 / ordering 1, validate 0 problems, all draft |
| Q-sise-6b | done: 45 questions (6.2.1 23, 6.3.1 22), single 32 / multi 8 / dragdrop 3 / ordering 2, difficulty 11/23/11, validate 0 problems, all draft; client provisioning and reassessment setting values not readable in full, not used |
| Q-sise-2b | done: 49 questions (2.3.1 25, 2.4.1-2.4.4 6 each), single 36 / multi 8 / dragdrop 3 / ordering 2, validate 0 problems, all draft |
| Q-sise-2c | done: 72 questions (2.5.1, 2.6.1, 2.7.1 24 each), single 52 / multi 12 / dragdrop 5 / ordering 3, difficulty 18/36/18, 24 exhibits, validate 0 problems, all draft |
| Q-sise-7a | done: 34 questions (7.1.1), single 25 / multi 6 / dragdrop 2 / ordering 1, 7 exhibits, validate 0 problems, all draft; 3 drafts overlapping 7b replaced; some answers rest on RFC 8907 alone |
| C-dccor-2 | done: 14-vxlan-evpn, 15-packet-flow, 16-aci-fabric-access-policies, 17-aci-vmm-cloud-models (2199/2098/1998/1789 words); check-cert 0 problems in these chapters |
| C-dccor-1 | done: 00-getting-started (1520 words), 11-ospf-mp-bgp (1902), 12-pim-fhrp (1847), 13-vpc-rstp-lacp (2174); check-cert 0 problems in these chapters |
| C-dccor-8 | done: 53-first-hop-security-keychain-macsec (2435 words with code, 2118 without), 54-mds-port-security-fabric-binding (2189); check-cert 0 problems in these chapters; no IPv6 FHS show output (10.6 page mixes prompts and IOS-style outputs) |
| C-dccor-3 | done: 18-software-updates-config-management,19-monitoring-telemetry-nexus-dashboard,21-ucs-rack-servers,22-ucs-manager-setup-infrastructure; check-cert 0 problems in these chapters |
| C-dccor-4 | done: 23-ucs-network-management (2189 words), 24-ucs-storage-management (2040), 25-ucs-server-management (1828), 26-ucs-x-intersight-managed-mode (1819); check-cert 0 problems in these chapters |
| QZ-sise-11-personas | done: 10 questions (1.1.1), single 8 / multi 1 / dragdrop 1, check-quiz 0 problems 0 warnings, all draft |
| C-dccor-6 | done: 34-mds-updates-monitoring (2194 words), 41-eem-scheduler-shells (2207), 42-nx-api-on-box-python (1955), 43-ansible-python-terraform (1757); check-cert 0 problems in these chapters; 13 doubts in the report |
| QZ-sise-12-deployment-sizing-ztp | done: 10 questions (1.2.1 x4, 1.3.1 x4, 1.4.1 x2), single 7 / multi 1 / ordering 1 / dragdrop 1, check-quiz 0 problems 0 warnings, all draft |
| C-dccor-5 | done: 27-ucs-firmware-backup-monitoring, 31-fc-fabric-vsan-port-channels, 32-fc-zoning-device-alias-npv, 33-nfs-iscsi; check-cert 0 problems in these chapters |
| QZ-sise-21-ad-ldap | done: 10 questions (2.1.1/2.2.1/2.2.2), single 6 / multi 2 / dragdrop 1 / ordering 1, check-quiz 0 problems 0 warnings, all draft |
| C-dccor-7 | done: 44-poap-nexus-dashboard-intersight-powershell (2203 words), 45-ai-networking (2033), 51-aaa-rbac (2124), 52-aci-contracts-microsegmentation (1845); check-cert dccor: 0 course problems, all 30 chapters written, 62/62 objectives covered |
| QZ-sise-22-pki-mfa-local-stores | done: 10 questions (2.2.3, 2.2.4, 2.2.5), four formats, check-quiz 0 problems 0 warnings, all draft |
| QZ-sise-24-wired-ibns2-host-modes | done: 10 questions (2.4.4), single 7 / multi 1 / dragdrop 1 / ordering 1, check-quiz 0 problems 0 warnings, all draft |
| QZ-sise-25-deployment-modes-mab | done: 10 questions (2.4.1, 2.4.2, 2.4.3, 2.5.1), single 7 / multi 1 / dragdrop 1 / ordering 1, check-quiz 0 problems 0 warnings, all draft |
| QZ-sise-23-wireless-dot1x | done: 10 questions (2.3.1), single 6 / multi 2 / dragdrop 1 / ordering 1, check-quiz 0 problems 0 warnings, all draft |
| Q-dccor-1b | done: 52 questions (1.3.1 25, 1.4.1-1.4.3 9 each), single 37 / multi 9 / dragdrop 4 / ordering 2, difficulty 13/26/13, 12 exhibits, validate 0 problems, all draft |
| QZ-sise-26-trustsec | done: 10 questions (2.6.1), check-quiz 0 problems 0 warnings, all draft |
| Q-dccor-1a | done: 49 questions (1.1.1-1.1.4 6 each, 1.2.1 25), single 36 / multi 8 / dragdrop 3 / ordering 2, difficulty 12/25/12, 15 exhibits, validate 0 problems, all draft |
| QZ-sise-31-web-authentication | done: 10 questions (3.1.1), single 6 / multi 2 / dragdrop 1 / ordering 1, check-quiz 0 problems 0 warnings, all draft |
| QZ-sise-41-profiler-services | done: 10 questions (4.1.1), single 7 / multi 1 / dragdrop 1 / ordering 1, check-quiz 0 problems 0 warnings, all draft |
| QZ-sise-27-policy-sets-authorization | done: 10 questions (2.7.1), single 6 / multi 1 / dragdrop 2 / ordering 1, check-quiz 0 problems 0 warnings, all draft |
| QZ-sise-32-guest-access | done: 10 questions (3.2.1), single 7 / multi 2 / dragdrop 1, check-quiz 0 problems 0 warnings, all draft |
| QZ-sise-33-sponsor-guest-portals | done: 10 questions (3.3.1), single 7 / multi 1 / dragdrop 1 / ordering 1, check-quiz 0 problems 0 warnings, all draft |
| QZ-sise-61-posture-concepts | done: 10 questions (6.1.1), single 6 / multi 2 / dragdrop 1 / ordering 1, check-quiz 0 problems 0 warnings, all draft |
| QZ-sise-52-byod-onboarding | done: 10 questions (5.2.1), single 6 / multi 2 / dragdrop 1 / ordering 1, check-quiz 0 problems 0 warnings, all draft |
| QZ-sise-42-profiler-probes | done: 10 questions (4.2.1), single 7 / multi 1 / dragdrop 1 / ordering 1, check-quiz 0 problems 0 warnings, all draft |
| QZ-sise-63-posture-work-center | done: 10 questions (6.3.1), single 6 / multi 2 / dragdrop 1 / ordering 1, check-quiz 0 problems 0 warnings, all draft |
| QZ-sise-51-byod-functionality | done: 10 questions (5.1.1 x4, 5.1.2 x3, 5.1.3 x3), single 6 / multi 2 / dragdrop 1 / ordering 1, check-quiz 0 problems 0 warnings, all draft |
| QZ-sise-43-coa-endpoint-identity | done: 10 questions (4.3.1 x7, 4.4.1 x3), single 6 / multi 3 / dragdrop 1, check-quiz 0 problems 0 warnings, all draft |
| QZ-sise-53-byod-certificates-lifecycle | done: 10 questions (5.3.1 x6, 5.4.1 x4), single 4 / multi 3 / dragdrop 2 / ordering 1, check-quiz 0 problems 0 warnings, all draft |
| QZ-sise-62-posture-conditions-policy | done: 10 questions (6.2.1), single 8 / multi 1 / dragdrop 1 (counted; agent said single 7), check-quiz 0 problems 0 warnings, all draft |
| QZ-sise-71-aaa-tacacs-device-admin | done: 10 questions (7.1.1 x3, 7.2.1 x7), single 6 / multi 1 / dragdrop 2 / ordering 1, check-quiz 0 problems 0 warnings, all draft; all 22 SISE quizzes written |
| Q-dccor-1c | done: 59 questions (1.5.1 25, 1.6.1 25, 1.7.1 9), validate 0 problems, all draft; 11 exhibits (NIST cloud model questions in prose, cite the nvlpubs PDF) |
| Q-dccor-1e | done: 50 questions (1.10.1 25, 1.11.1 25), single 37 / multi 8 / dragdrop 3 / ordering 2, difficulty 12/25/13, 14 exhibits, validate 0 problems, all draft |
| Q-dccor-2d | done: 46 questions (2.4.1), single 33 / multi 8 / dragdrop 3 / ordering 2, validate 0 problems, all draft; IMM firmware facts from a CVD and a white paper (Intersight Help Center unreadable) |
| Q-dccor-2b | done: 36 questions (2.2.2-2.2.5 9 each), single 26 / multi 6 / dragdrop 3 / ordering 1, difficulty 9/18/9, 10 exhibits, validate 0 problems, all draft |
| FIX-sise-bank-architecture | done: 15 of 68 questions changed (1 rewritten on a new decision, 14 edited); MnT promotion, Extra Small VM and ZTP keys no longer decide any answer; validate 0 problems, all draft |
| Q-dccor-1d | done: 66 questions (1.7.2 8, 1.7.3 8, 1.8.1 25, 1.9.1 25), single 48 / multi 11 / dragdrop 5 / ordering 2, difficulty 16/33/17, 17 exhibits, validate 0 problems, all draft |
| Q-dccor-2c | done: 46 questions, single 33 / multi 8 / dragdrop 3 / ordering 2, difficulty 10/24/12, 11 exhibits (GUI topic), validate 0 problems, all draft |
| FIX-sise-bank-policy | done: 16 of 171 questions changed, validate 0 problems, all draft |
| Q-dccor-3a | done: 54 questions (3.1.1-3.1.9 6 each), single 39 / multi 9 / dragdrop 4 / ordering 2, difficulty 13/28/13, 18 exhibits, validate 0 problems, all draft; one assembled exhibit flagged for FIX |
| FIX-sise-bank-profiler | done: 4 of 102 questions changed, validate 0 problems, all draft |
| Q-dccor-2e | done: 92 questions (2.5.1 46, 2.6.1 46), single 67 / multi 16 / dragdrop 6 / ordering 3, difficulty 23/46/23, 27 exhibits, validate 0 problems, all draft |
| Q-dccor-2a | done: 56 questions (2.1.1 46, 2.2.1 10), single 41 / multi 9 / dragdrop 4 / ordering 2, validate 0 problems, all draft; 3 drafts duplicating 2c-2e replaced; CIMC default NIC mode after reset and IP-blocking window contradictory, not used |
| FIX-sise-bank-guest | done: 24 of 102 questions changed (HTTPS redirect removed from 2 switch CWA questions, 2 double-answer questions fixed, Hotspot duplicate reworked, sise-3b GUI field names matched to ISE 3.5, Guest Flow spelling unified), validate 0 problems, all draft |
| FIX-sise-bank-byod | done: 15 of 102 questions changed (CoA port question no longer relies on an unstated 9800 default, template-name answer no longer depends on the contested default name, one near-duplicate rewritten), validate 0 problems, all draft |
| FIX-sise-bank-devadmin | done: 16 of 68 questions changed (TLS port question rests on ISE 6049 vs IOS XE 17.18 client 2083, three RFC-only answers now cite Cisco pages, a duplicated distractor and an unconfirmed local-fallback option replaced), validate 0 problems, all draft |
| FIX-sise-bank-compliance | done: 20 of 68 questions changed (3 rewritten on a new decision), validate 0 problems, all draft; SISE bank correction complete |
| FIX-sise-course-1 | done: chapters 11, 12, 21-25 and quizzes 21, 23, 24, 25 corrected (00 and quizzes 11, 12, 22 unchanged); checks 0 problems, all quiz questions draft; quiz 23 Q5 rewritten (human review) |
| FIX-sise-course-3 | ch 52, 53, 61, 62, 63, 71 + quiz 51 Q10, 62 Q6/Q8/Q10, 71 Q7/Q9; 0 problème |
| FIX-sise-course-2 | ch 26, 27, 31, 32, 33, 41, 42, 43 + quiz 26, 27; 0 problème; 2 points à relire |
| Final sise | validate 681 / 0 problème ; cours 23 ch, 36/36 ; quiz 22 / 0 ; simulate 10 examens sans manque (591/681 vues) ; minutes à jour |
| Q-dccor-3d | 55 (single 40, multi 9, dragdrop 4, ordering 2), 0 problème ; 1 exhibit assemblé à reprendre |
| Q-dccor-3b | 56 (single 41, multi 9, dragdrop 4, ordering 2), 0 problème |
| Q-dccor-3c | 56 (single 41, multi 9, dragdrop 4, ordering 2), 0 problème |
| Q-dccor-4c | 55 (single 40, multi 9, dragdrop 4, ordering 2), 0 problème |
| Q-dccor-4b | 55 (4.2.1–4.2.6 : 8 chacun, 4.2.7 : 7), 0 problème |
| Q-dccor-4a | 55 (single 40, multi 9, dragdrop 4, ordering 2), 0 problème |
| Q-dccor-5b | 55 (single 40, multi 9, dragdrop 4, ordering 2), 0 problème ; 1 valeur d'exhibit à reprendre |
| Q-dccor-5c | 55 (5.3.1 : 19, 5.3.2 : 18, 5.3.3 : 18), 0 problème ; 5 questions à reprendre (fabric binding) |
| QZ-dccor-12 | 10 (single 6, multi 2, dragdrop 1, ordering 1), 0 problème |
| QZ-dccor-13 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-dccor-17 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-dccor-14 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| Q-dccor-5a | 55 (5.1.1–5.1.5 : 11 chacun), 0 problème |
| QZ-dccor-11 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-dccor-16 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-dccor-18 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-dccor-15 | 10 (dragdrop 1, multi 3, ordering 1, single 5), 0 problème |
| QZ-dccor-19 | 10 (dragdrop 1, multi 2, single 7), 0 problème |
| QZ-dccor-25 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-dccor-23 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-dccor-24 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-dccor-22 | 10 (dragdrop 1, multi 3, ordering 1, single 5), 0 problème |
| QZ-dccor-21 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-dccor-26 | 10 (dragdrop 1, multi 4, ordering 1, single 4), 0 problème |
| QZ-dccor-31 | 10 (dragdrop 1, multi 2, single 7), 0 problème |
| QZ-dccor-27 | 10 (dragdrop 1, multi 2, single 7), 0 problème |
| QZ-dccor-32 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-dccor-34 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-dccor-33 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-dccor-43 | 10 (dragdrop 2, multi 3, single 5), 0 problème |
| QZ-dccor-42 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-dccor-41 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-dccor-44 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-dccor-53 | 10 (dragdrop 1, multi 1, single 8), 0 problème |
| QZ-dccor-45 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-dccor-52 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-dccor-51 | 10 (dragdrop 1, multi 3, single 6), 0 problème |
| QZ-dccor-54 | 10 (dragdrop 1, multi 2, single 7), 0 problème |
| FIX-dccor-bank-automation | 51/165 modifiés (42 titres de référence, 9 corrections, 1 doublon réécrit), 0 problème |
| FIX-dccor-bank-network | 58 modifiés (44 titres, 14 corrections dont 4 doublons 1d/1e réécrits) ; télémétrie 8 Go confirmée (guide de programmabilité 10.6) ; 0 problème |
| FIX-dccor-course-1 | ch 11, 13–19 + quiz 14 Q10, 17 Q7/Q8, 19 Q7 ; aucune question de banque ; 0 problème |
| FIX-dccor-bank-compute | 153 modifiés (144 titres, 9 corrections : boot LVM, template, Advantage, doublons, ERSPAN, RMA…), 0 problème |
| FIX-dccor-bank-security | 165 modifiés (titres complets ; 11 corrections de fond), 0 problème |
| FIX-dccor-course-3 | ch 41–45, 51–54 + quiz 43, 44, 45, 54 ; aucune question de banque ; 0 problème |
| FIX-dccor-bank-storage | 21/221 modifiés (2 NFS réécrites sur RFC 7862/7530, 3 exhibits assemblés passés en prose, formes EPLD retirées, order-si-wizard en 4 étapes), 0 problème |
| FIX-dccor-course-2 | ch 21–27, 31–34 ; aucun quiz ni question de banque modifié ; 0 problème |
| Final dccor | validate 1103 / 0 ; cours 30 ch, 62/62 ; quiz 29 / 290 / 0 ; simulate 10 examens sans manque (991/1103 vues) ; minutes à jour |

## Review / FIX notes
- DCCOR hosts: none added. The optional registry.terraform.io renders its docs with JavaScript (not readable by WebFetch) and the Cisco Terraform providers are readable under github.com/ciscodevnet/ (accepted path); www.powershellgallery.com and 1.ieee802.org are also optional, not added. developer.cisco.com doc pages redirect to the DevNet home page (2026-12-15): cite the cisco.com NX-OS Programmability Guide 10.6(x) and the APIC REST API Configuration Guide instead.
- SISE MnT failover: Q-sise-1a found that two ISE 3.5 guides disagree on whether the secondary MnT node is promoted automatically; no correct answer may depend on it.
- Orchestrator slip: the Q-sise-1a commit (git add of the whole architecture folder) also took 20 sise-1b-* files that Q-sise-1b was still writing; their final versions come with the Q-sise-1b commit. Later commits add batch files by prefix.
- For FIX-sise-course: chapter 11 (line ~120 and ~128) states that the secondary MnT is not promoted automatically, following the ISE 3.5 Administrator Guide while the Installation Guide says the opposite; reword to state the documented manual role change without asserting either side, or cite both guides.
- SISE Extra Small VM and ZTP: Cisco pages disagree on which personas an Extra Small VM may run (install guide: PSN only; performance guide: ISE Lite standalone), and the ZTP configuration keys are not documented for 3.5; no correct answer may depend on either.
- SISE posture cache: Cisco gives two maximums for Cache Last Known Posture Compliant Status (200 days in tech note 222876, 30 days in the ISE 3.5 guide); no correct answer may depend on the maximum.
- SISE identity source sequences: the ISE guide words the stop rule two ways (first match where the user is found vs. 'until the authentication succeeds'); the RADIUS token 'reject as User Not Found' GUI label was not seen (sise-2a-mfa-token-reject-sequence describes the setting). FIX-sise-bank-policy checks both.
- SISE RADIUS probe default: the ISE 3.5 guide says the RADIUS probe runs by default (chapter 42 follows it); a Cisco Live session (not an accepted source) says it is off since 3.3. No correct answer may depend on the RADIUS probe default; FIX-sise-bank-profiler and FIX-sise-course check it.
- For FIX-sise-course: switch redirect ACL and HTTPS. Chapter 52 follows the Catalyst 9300 IOS XE 17.15 guide (HTTPS interception for the CWA redirect is not supported; redirect ACL permits TCP 80), while chapter 62 has 'permit tcp any any eq 443' in its posture redirect ACL. Reconcile on the 17.15 guide and the ISE 3.5 posture guide. The ISE 3.5 guide also contradicts itself on the default certificate template name, the blocked-list authorization profile name, the issued-certificates menu path and the root CA regeneration buttons (details in factory/reports/C-sise-5.md): no correct answer may depend on them.
- SISE deployment modes: the current Cisco wired-access deployment guide lives on community.cisco.com (not reachable); chapter 25 bases monitor, low-impact and closed modes on Cisco's 802.1X and MAB deployment guides (2011), the SD-Access design guide and the IOS XE switch guide low-impact example. FIX-sise-course checks the chapter against current cisco.com pages.
- For FIX-sise-bank-guest: sise-3a-hotspot-access-code-reappear and sise-3a-aup-periodic-hotspot may overlap sise-3b Hotspot questions; keep one decision per topic. HTTPS interception for the CWA redirect: the IOS XE 17.x Catalyst 9300 guide says not supported, tech note 113362 configures it; no correct answer may depend on it.
- For FIX-sise-bank-compliance: sise-6a and sise-6b were written in parallel and may test the same points (periodic reassessment, grace period, requirement types, Temporal Agent compliance module); keep one decision per point.
- For FIX-sise-bank-guest: sise-3b GUI exhibits are simplified renderings of ISE pages (check that field names match the ISE 3.5 guide); sise-3b-hotspot-guest-flow-reauth is close to sise-3a-hotspot-guestflow-terminate (different constraint and answer).
- SISE profiler feed: the ISE 3.5 guide contradicts itself on whether feed updates overwrite Administrator Modified profiling policies; no correct answer may depend on it.
- SISE Live Sessions CoA: the ISE 3.5 guide says reauthentication with last/rerun is not supported on Cisco IOS, while the Catalyst 9300 17.15 guide documents both; no correct answer may depend on it.
- For FIX-sise-bank-byod: a sise-5a answer rests on the ISE port reference entry 'CoA send UDP 1700'; the Catalyst 9800 CoA listening port was not confirmed on a 9800 page. Check the question against the ISE 3.5 port reference and the 9800 guide.
- SISE OCSP responder certificate: Cisco pages disagree on which certificate signs it; no correct answer may depend on it. WebFetch does not render the ISE 3.5 certificate authority section; the writer checked it on the full page downloaded from www.cisco.com.
- For FIX-sise-bank-devadmin: a sise-7b question about TACACS+ over TLS relies on ISE listening on 6049 by default while the IOS XE 17.18 client defaults to 2083; check both values on the ISE 3.5 guide and the IOS XE guide, and keep the answer on the documented mismatch only.
- For FIX-sise-bank-policy: no accepted cisco.com page defines monitor, low-impact and closed modes together; the sise-2b questions on them rest on the IOS XE 17.15 and SD-Access guides (same source issue as chapter 25).
- SISE MAB failure VLAN and Service-Type: the IOS XE 17.18 guide uses older wording (guest VLAN rather than restricted VLAN after a MAB failure), and some Cisco guides number Service-Type Framed as 1 where RFC 2865 gives 2 (Login is 1); no correct answer may depend on either.
- DCCOR VXLAN feature: the NX-OS 10.6(x) VXLAN guide shows both 'feature vn-segment' and 'feature vn-segment-vlan-based'; chapter 14 uses the latter. No correct answer may hinge on choosing one of the two; FIX-dccor checks the guide's configuration example.
- DCCOR Anycast-RP: the NX-OS 10.6 PIM guide's Anycast-RP example contradicts itself; chapter 12 follows the VXLAN guide's spine Anycast-RP pattern. No correct answer may depend on the contradictory PIM-guide example.
- DCCOR Cisco self-contradictions (C-dccor-3): UCS 6536 unified ports (33-36 vs 'first 16'), the EPLD impact command, and whether enhanced ISSU is the default; no correct answer may depend on them (details in factory/reports/C-dccor-3.md).
- DCCOR Intersight Managed Mode: the cisco.com IMM configuration guide now points to the Intersight Help Center (JavaScript, not readable); chapter 26's IMM menu paths and policies come from the X-Series Quick Start Guide and Intersight solution overviews. No correct answer may depend on an exact Intersight menu path; FIX-dccor-course checks chapter 26.
- DCCOR NX-API default: the NX-OS 10.6 NX-API guide contradicts itself on whether NX-API is enabled by default; no correct answer may depend on it. APIC aaaLogin facts in chapter 42 come from developer.cisco.com (readable by WebFetch on that day; no cisco.com page has them).
- For FIX-sise-course: chapter 12 says decreasing RAM or CPU forces a reimage (not found on the ISE 3.5 Installation Guide pages; the hardware page links reimaging only to snapshots), and its hypervisor table omits Red Hat OpenShift 4.19 and later (supported from 3.4 patch 4, listed on the 3.5 hardware page).
- DCCOR MDS defaults: the MDS configuration guide contradicts itself on the port-channel default mode (chapter 31 teaches Active from 8.4(1)) and the NPIV default (chapter 32 teaches enabled from 8.4(2)); no correct answer may depend on either default.
- Quiz sise 21 Q9 (ordering of the AD authentication steps): the guide states three steps directly; placing the account lookup before the badPwdCount check is inferred. Check on review.
- DCCOR AI networking: Cisco pages disagree on the number of no-drop classes on NX-OS 10.6 (three vs two), WRED on a no-drop queue (QoS guide warning vs a CVD that uses it with ECN), and the RoCEv2 DSCP value (24 vs 26); no accepted source confirmed RoCEv2 UDP 4791 (left out). No correct answer may depend on these.
- For FIX-sise-course: chapter 22's authentication protocol support table omits ODBC identity stores (QZ-sise-22 report).
- Quiz sise 24 Q9-Q10: the IBNS 2.0 result types aaa-timeout, agent-not-found and authoritative are inferred from Cisco policy examples (no definition page found); the stems define what each class matches, so the answers do not rest on the inference. Check on review.
- Quiz sise 23: Q3 assumes the 9800 default Called-Station-ID ends with the SSID (tech note 213919; the 17.15 guide shows the format is configurable but gives no default); Q10 infers that a returned VLAN name must exist on the controller. For FIX-sise-course: chapter 23 links 'supplicant stopped responding' to certificate trust, while the ISE 3.5 Troubleshoot chapter lists only generic causes.
- DCCOR Cisco self-contradictions (Q-dccor-1b): the VXLAN guide says automatic route targets are iBGP-only yet its eBGP example uses them; the APIC fabric initialization page gives two node-numbering recommendations and two accounts of automatic switch role conversion. No correct answer may depend on them.
- For FIX-sise-course: chapter 26's 'cts authorization list' syntax does not match the IOS XE 17.18 guide (QZ-sise-26 report). WebFetch truncates the ISE 3.5 Segmentation page; read it in full before checking TrustSec facts.
- For FIX-dccor-bank-network: dccor-1a-bgp-vrf-ipv6-router-id assumes that a global BGP router-id does not cover an IPv6-only VRF (implied by the NX-OS guide, not stated); check it or rework the stem.
- For FIX-sise-bank-profiler: sise-4a-cf-sibling-debug shows a profiler debug layout and adds parent and child certainty factors in a way not seen on a fetched Cisco page; rewrite the exhibit as prose or check it against the ISE 3.5 guide.
- For FIX-sise-course: chapter 27 uses named ACLs with Filter-ID while the IOS XE 17.15 switch guide describes Filter-ID with numbered ACLs (QZ-sise-27 report); check the chapter wording.
- For FIX-sise-bank-policy: sise-2c-pol-filter-id-suffix uses a named ACL (GUEST-WIRED.in) with Filter-ID, while the IOS XE 17.15 guide says Filter-ID supports only numbered IP ACLs (1-199, 1300-2699); check on current IOS XE and rework if needed.
- SISE PRA wording: the base ISE 3.5 guide says a failed periodic reassessment 'resets' the posture lease; the 'invalidates' wording is patch 5 only. For FIX-sise-bank-compliance (sise-6b-pra-continue) and FIX-sise-course (chapter 63): use the base 3.5 wording.
- For FIX-sise-course: chapter 43's profiler CoA list should quote the Endpoint Delete exception action (CoA when the endpoint is deleted or reassigned to Unknown from the edit page) and add the guide's use case on the static flag of a dynamic endpoint whose group changes (QZ-sise-43 report).
- For FIX-sise-course: chapter 53 says MDM actions are issued from Context Visibility > Endpoints; the ISE 3.5 Basic Setup chapter says the MDM Actions option is no longer supported in the enhanced endpoint listing, while the Secure Access chapter documents it under Work Centers > Network Access > Identities > Endpoints. Reword the chapter.
- Quiz sise 62: Q6 (client provisioning rules evaluated top to bottom) and Q8 (a posture rule of type Agent does not match a stealth-mode agent) rest on indirect ISE 3.5 wording; the full client provisioning section could not be read. Check on review.
- Quiz sise 71: Q7 (enable above the shell profile Maximum Privilege is refused) and Q9 (EXEC authorization before EXEC accounting START) are inferred from the ISE guide definition, the 9300 guide and RFC 8907, not stated on one Cisco page. Check on review.
- For FIX-dccor-bank-network: dccor-1e Nexus Dashboard assurance and Analysis Hub questions may overlap dccor-1d (1.9.1), written in parallel; Cisco guides contradict themselves on YANG depth and on adding secondary Nexus Dashboard nodes (no answer may depend on them).
- For FIX-dccor-bank-compute: a dccor-2b boot question's answer (remove the local disk from the boot order to fix a boot LVM problem) is inferred; no Cisco page gives that fix. Confirm or rework so the answer rests on a documented boot-order rule.
- DCCOR IMM source: the current IMM configuration guide points to the Intersight Help Center (unreadable); the August 2025 IMM guide chapters (m_*.html) still on cisco.com are an acceptable source (Q-dccor-2c).
- For FIX-dccor-bank-storage: the exhibit of dccor-3a-vsan-trunk-mode-auto (show interface of a non-trunking E port) was assembled from the F-port and TE-port layouts; no E-port example was seen on a Cisco page. Rewrite the exhibit as prose or replace it with a layout seen on a fetched MDS page.
- For FIX-dccor-bank-compute: UCS Manager 6.0 guides contradict each other on the number of active traffic monitoring sessions, the Fibre Channel SPAN destination and the Proactive RMA license (no answer may depend on them); one dccor-2e ERSPAN answer reads 'Only one Origin Interface is allowed' as one per fabric interconnect: confirm or rework.
- FIX-sise-course-1 suggested restoring two true node-group facts (L2 adjacency highly recommended, no hard PSN limit) removed from sise-1a-node-group-statements by FIX-sise-bank-architecture. Orchestrator check: the reworked question has two documented correct answers (URL-redirect session recovery, TCP 7800) and three wrong options, so it stays as is. Quiz 23 Q5 (Allow PEAPv0 Only for Legacy Clients) is a rewrite to review by a human.
- FIX-sise-course-2 : à relire par un humain — ch26 montre les deux syntaxes Cisco de `cts authorization list` ; ch27 enseigne le premier match des règles d'autorisation alors qu'aucune page ISE 3.5 ne l'énonce explicitement (comportement documenté pour les versions antérieures).
- Q-dccor-3d : l'exhibit de dccor-3d-span-session-no-destination assemble deux parties d'un même affichage show (contraire à la règle) → FIX-dccor-bank-storage le réécrit en prose ou d'après une seule mise en page vue ; vérifier aussi l'ordre des étapes de dccor-3d-order-si-wizard. Pages MDS SPAN et Nexus Dashboard SAN contradictoires (vitesses et VSAN du port SD, couleurs des niveaux de congestion, chemin de menu Insights) : aucune réponse ne doit en dépendre.
- Q-dccor-3b : le guide CLI UCS 6.0 donne à la fois `set ipaddress` et `set ip-address` (ligne retirée de l'exhibit) ; 7 questions NFS s'appuient sur les pages man Linux NFS, à confirmer par FIX-dccor-bank-storage au regard du périmètre 3.2.1.
- Q-dccor-3c : Cisco donne deux commandes d'installation EPLD (`install all epld` et `install module 1 epld`) et deux commandes de rechargement BIOS 32G ; aucune réponse n'en dépend.
- Q-dccor-4c : décision orchestrateur — le port UDP 4791 de RoCEv2 est confirmé par le livre blanc Cisco « Addressing the Challenges of AI/ML Infrastructure » (cisco.com) et par l'attribution IANA ; une page cisco.com de ce type compte comme source. dccor-4c-ecmp-low-entropy reste tel quel.
- Q-dccor-4b : le guide POAP dit à la fois que HTTPS n'est pas pris en charge et documente HTTPS pour le POAP sécurisé ; aucune réponse n'en dépend.
- Q-dccor-4a : chevauchements possibles avec le lot 4b (NX-API, mode certificat client « two-step » déjà testé par dccor-4b-py-nxapi-two-step-password) → FIX-dccor-bank-automation vérifie les doublons 4a/4b.
- Q-dccor-5b : l'exhibit de dccor-5b-ucsm-login-profile-per-user affiche la valeur « All Users » dans une sortie `show detail`, tirée du nom de l'option GUI et jamais vue dans l'exemple CLI Cisco (qui montre « Per User ») → FIX-dccor-bank-security réécrit l'exhibit d'après la sortie vue ou le passe en prose. Questions Intersight du lot 5b fondées sur le guide Virtual Appliance (Help Center SaaS illisible).
- Q-dccor-5c : la référence de commandes MDS se contredit sur l'obligation d'un domain ID pour le fabric binding dans les VSAN Fibre Channel ; 5 questions suivent le guide (facultatif) → FIX-dccor-bank-security les réécrit pour qu'aucune réponse n'en dépende (voir factory/reports/Q-dccor-5c.md).
- QZ-dccor-17 : Q7 et Q8 recoupent en partie les questions de la banque sur la résolution/le déploiement immédiat (immediacy) → FIX-dccor-course partie 1 vérifie qu'elles testent une autre décision.
- QZ-dccor-14 : Q10 recoupe en partie une réponse de la banque → FIX-dccor-course partie 1 vérifie qu'elle teste une autre décision.
- Q-dccor-5a : passages Cisco contradictoires (orthographe du dead-time TACACS+, MACsec sur port-channel, portée des contrats inter-VRF) ; aucune réponse n'en dépend.
- QZ-dccor-18 : le rapport propose des corrections du chapitre 18 → FIX-dccor-course partie 1 les applique si la doc les confirme.
- QZ-dccor-15 : le rapport signale 5 points déduits du quiz et 4 problèmes du chapitre 15 ou de la banque → FIX-dccor-bank-network et FIX-dccor-course partie 1 lisent factory/reports/QZ-dccor-15-packet-flow.md.
- QZ-dccor-19 : le chapitre 19 affirme que la télémétrie exige 8 Go de mémoire (non vérifié), et dccor-1e-tel-guidelines-limits en dépend → FIX-dccor-bank-network et FIX-dccor-course partie 1 le confirment sur le guide de programmabilité NX-OS 10.6 ou le retirent.
- QZ-dccor-25 : Q10 s'appuie sur une note Cisco (changement du pool UUID d'un template) que le chapitre 25 n'enseigne pas, plus 6 autres doutes → FIX-dccor-course partie 2 ajoute ce point au chapitre ou ajuste Q10.
- QZ-dccor-23 : trois contradictions GUI/CLI Cisco (aucune ne décide une réponse) ; le piège du chapitre 23 sur le repli QoS est à reformuler → FIX-dccor-course partie 2.
- QZ-dccor-21 : le chapitre 21 ne dit pas que les C220/C240 M7 ne prennent pas en charge le dual-wire, ni que X-Direct ne prend pas en charge les serveurs rack en IMM → FIX-dccor-course partie 2 l'ajoute si les guides le confirment.
- QZ-dccor-44 : la sortie JSON de Q9 est déduite du README (pas vue sur une page) et Q10 s'appuie sur les niveaux de licence PVA → FIX-dccor-course partie 3 confirme ou réécrit sans dépendance. Orchestrateur : FIX-dccor-course partie 1 lancée avant FIX-dccor-bank-security (les quiz 11–19 sont tous écrits ; ceux de 51–54 sont encore en cours).
