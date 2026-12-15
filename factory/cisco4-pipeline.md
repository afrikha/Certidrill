# Cisco wave 4 — CCNP Enterprise concentration (300-410 ENARSI) and CCNP Security core (350-701 SCOR)

Started 2026-12-15 (owner: "Continue avec les certifications suivantes. Agis en autonomie et prends les décisions qui te semblent pertinentes."). Choice: ENARSI, the most taken CCNP Enterprise concentration exam, which with ENCOR (wave 3) earns CCNP Enterprise; SCOR, the core exam of CCNP Security, the most taken CCNP exam after ENCOR, which alone earns Cisco Certified Specialist – Security Core and is the CCIE Security qualifying exam. Both run in parallel.

## Decisions
- Same choices as the CCNA and ENCOR (owner, 2026-12-07): realistic mock exams (bank ≈ questionCount max × 10 × 1.05), pass threshold 80 % (Cisco publishes pass/fail only), all or nothing, types single/multi/dragdrop/ordering.
- Version: the newest version announced by Cisco, once R-cisco-7 (ENARSI) and R-cisco-8 (SCOR) have confirmed it.
- Queue `factory/cisco4queue.txt`, hold `factory/cisco4hold.txt`; same task generator (`factory/cisco_tasks.py`, `WAVE` maps both codes to this file).
- 2026-12-15 scor: documentation hosts for Cisco security products outside www.cisco.com (Secure Access, Secure Endpoint, XDR, Secure Email Threat Defense, Security Cloud Control / Multicloud Defense), Duo, Splunk, OWASP GenAI, CIS benchmarks, eBPF, Kubernetes security, OASIS CTI, CSA added to lib/vendors.ts (cisco), each checked live.
- SCOR tasks carry a defensive-content-only line (BRIEF-CISCO CCNA Cybersecurity rule).
- FIX-enarsi-course is run as three parallel agents with disjoint scopes, as in wave 3: part 1 = chapters 00, 11-16 and their quizzes; part 2 = chapters 17-19, 21-23, 31, 32 and their quizzes; part 3 = chapters 33, 34, 41-46, their quizzes and factory/profiles/enarsi.md. Each part applies the Review / FIX notes about its chapters. Reports factory/reports/FIX-enarsi-course-{1,2,3}.md.
- FIX-scor-course is run as three parallel agents with disjoint scopes: part 1 = chapters 00, 11-16, 21-23 and their quizzes; part 2 = chapters 24-26, 31-34, 41-43 and their quizzes; part 3 = chapters 51-54, 61-64, their quizzes and factory/profiles/scor.md. Each part applies the Review / FIX notes about its chapters (defensive-content rule unchanged). Reports factory/reports/FIX-scor-course-{1,2,3}.md.

## Runs
| Run | Result |
|---|---|
| R-cisco-7, R-cisco-8 (research) | launched 2026-12-15 |
| Orchestrator | wave 4 set up (ENARSI + SCOR); cisco_tasks.py: TODAY 2026-12-15, enarsi uses the IOS XE network rules, WAVE map for pipeline files. Owner decision delegated (2026-12-15): ENCOR chapter 44 now says the AI Assistant processes and stores customer content mainly in the United States (source: Cisco Catalyst Center AI Assistant article, as read by QZ-encor-44) |
| R-cisco-7 (research) | done 2026-12-15: ENARSI v1.1 (2025 text revision: telemetry and IPFIX added, NetFlow v5 removed, Catalyst Center name), no new version announced; 4 domains 35/20/20/25 %, 90 min, English and Japanese, US$300; question count and pass score not published; 'infrastructure automation' in the description but in no domain. A-enarsi launched (questionCount 55-65 hypothesis, bank 683) |
| R-cisco-8 (research) | done 2026-12-15: SCOR v2.0 (first major revision, first test 2026-08-27, v1.1 retired 2026-08-26), no newer version announced; 6 domains 20/25/15/10/15/15 %, 47 topics without sub-items, 120 min, English and Japanese, US$400; question count and pass score not published; content security (ESA/WSA/Umbrella) gone, Secure Access, cloud, AI/LLM and Splunk added. A-scor launched (questionCount 95-105 hypothesis as ENCOR, bank 1103) |
| A-enarsi (architect) | done 2026-12-15: 4 domains, 45 objectives, 23 chapters (00 + 22), plan 683 questions; maxPerObjective 4 (security domain has 6 objectives for 20 %); 1.5 summarization in chapter 12, 1.6-1.8 in chapter 13; no host missing. Orchestrator: enarsi added to the Cisco catalogOrder (lib/vendors.ts, test); C-enarsi-1..6, Q-enarsi-1a, 1b launched; 11 Q tasks queued |
| A-scor (architect) | done 2026-12-15: 6 domains, 47 objectives (one per topic), 28 chapters (00 + 27), plan 1103 questions; 15 documentation hosts proposed. Orchestrator: each example URL answered 200 (curl, 2026-12-15); added to the cisco entry of lib/vendors.ts with path limits on shared hosts (duo.com /docs/, kubernetes.io security pages, oasis-open.github.io /cti-documentation/, www.cisecurity.org benchmarks, cloudsecurityalliance.org /research/), tests added; scor added to catalogOrder; C-scor-1..7 and Q-scor-* generated with a defensive-content-only line; Q-enarsi-1c and C-scor-1 launched |
| C-enarsi-3 (course) | done 2026-12-15: chapters 18, 19, 21, 22 (English), 0 problems; NHRP holdtime default contradictory on Cisco pages (7200, 600 or 2400 s): chapter gives no default, only the recommended 300-600 s |
| C-enarsi-6 (course) | done 2026-12-15: chapters 44, 45, 46 (English), 0 problems; UDP jitter default interval 10 vs 20 ms on Cisco pages, chapter gives none |
| C-enarsi-4 (course) | done 2026-12-15: chapters 23, 31, 32, 33 (English), 0 problems; IPv6 ACL implicit ND permits platform-dependent, RADIUS default ports 1645 vs 1812: both stated |
| C-enarsi-1 (course) | done 2026-12-15: chapters 00, 11, 12, 13 (English), 0 problems; EIGRP auto-summary default contradictory in Cisco documents, chapter states the conflict |
| C-enarsi-2 (course) | done 2026-12-15: chapters 14-17 (English), 0 problems; EIGRP active timer: command reference says 'disabled by default', RFC 7868, a tech note and show eigrp protocols say 3 minutes; chapter teaches 3 minutes. (chapters 41-43 still being written by C-enarsi-5) |
| C-enarsi-5 (course) | done 2026-12-15: chapters 34, 41, 42, 43 (English), 0 problems; ENARSI course complete (23 chapters, 0 problems); DHCP ping timeout and ip ssh time-out spelling contradictory, two DHCP statements unconfirmed (FIX notes) |
| C-scor-1 (course) | done 2026-12-15: chapters 00-getting-started 11-threats-social-engineering 12-vulnerabilities-owasp-ai 13-cryptography (English), 0 problems; Secure Access QUIC/MASQUE use rests on one data-sheet sentence (no ports or fallback found); RFC 9846 (TLS 1.3), 9989 (DMARC) and 10024 (hybrid ML-KEM), published in 2026, cited as current |
| Q-enarsi-1b (questions) | done 2026-12-15: 66 questions on 1.4.1, 1.5.1, 1.6.1 (48 single, 11 multi, 5 dragdrop, 2 ordering), validate 0; EIGRP auto-summary default: IOS XE 17 guide and summary-address reference still say on, disabled since 15.0(1)M / IOS XE 2.5; no question depends on it |
| C-scor-2 (course) | done 2026-12-15: chapters 14, 15, 16, 21 (English), 0 problems; zero-trust product-to-area mapping not on a Cisco page, labelled as examples |
| C-scor-6 (course) | done 2026-12-15: chapters 51-54 (English), 0 problems; Secure Email Threat Defense guide contradicts itself on EML downloads in Read mode, left out |
| Q-enarsi-1a (questions) | done 2026-12-15: 66 questions on 1.1.1, 1.2.1, 1.3.1 (48 single, 11 multi, 5 dragdrop, 2 ordering), validate 0; distance bgp / distance ospf inter-area syntax not confirmed (FIX notes); 4 questions rewritten to avoid enarsi-1b decisions |
| Q-enarsi-1c (questions) | 60 questions, validate 0 |
| C-scor-5 (course) | ch34, 41, 42, 43; check-cert 0 |
| C-scor-4 (course) | ch26, 31, 32, 33; check-cert 0 |
| C-scor-3 (course) | ch22, 23, 24, 25; check-cert 0 |
| Q-enarsi-1d (questions) | 47 questions, validate 0 |
| C-scor-7 (course) | ch61-64; check-cert 0; SCOR course complete (28 chapters, 47/47 objectives) |
| Q-enarsi-2a (questions) | 46 questions, validate 0 |
| Q-enarsi-2c (questions) | 45 questions, validate 0 |
| Q-enarsi-3c (questions) | 34 questions, validate 0 |
| Q-enarsi-3a (questions) | 46 questions, validate 0 |
| Q-enarsi-4b (questions) | 50 questions (logging, DHCP; commit message cfbfd949 wrongly says SNMP), validate 0 |
| Q-enarsi-2b (questions) | 46 questions, validate 0 |
| Q-scor-1a (questions) | 45 questions (threats, vulnerabilities; commit message 36cb526e wrongly says cryptography), validate 0 |
| Q-enarsi-4a (questions) | 49 questions, validate 0 |
| Q-enarsi-3b (questions) | 57 questions, validate 0 |
| Q-enarsi-4c (questions) | 72 questions, validate 0; ENARSI bank written |
| QZ-enarsi (22 quizzes), FIX-enarsi-bank-* (4 domains) | queued 2026-12-15 (bank complete: 684 questions); FIX-enarsi-course held in factory/cisco4hold.txt until they finish || Q-scor-1b (questions) | 66 questions, validate 0 |
| Q-scor-1d (questions) | 44 questions, validate 0 |
| Q-scor-1c (questions) | 66 questions, validate 0; concepts domain complete |
| Q-scor-2a (questions) | 56 questions, validate 0 |
| Q-scor-2b (questions) | 56 questions, validate 0 |
| Q-scor-3b (questions) | 48 questions, validate 0 |
| Q-scor-3a (questions) | 48 questions, validate 0 |
| Q-scor-2d (questions) | 54 questions, validate 0 |
| Q-scor-2c (questions) | 56 questions, validate 0 |
| Q-scor-2e (questions) | 54 questions, validate 0; network domain complete (276) |
| Q-scor-4b (questions) | 44 questions, validate 0 |
| Q-scor-4a (questions) | 66 questions, validate 0; sse domain complete (110) |
| Q-scor-5a (questions) | 48 questions, validate 0 |
| Q-scor-3c (questions) | 69 questions, validate 0; cloud domain complete (165) |
| QZ-enarsi-11 (quiz) | 10 questions (1.1.1, 1.4.1), check-quiz 0/0; doubts in report |
| Q-scor-5c (questions) | 69 questions, validate 0 |
| Q-scor-6c (questions) | 40 questions, validate 0 |
| Q-scor-5b (questions) | 48 questions (5.3.1 posture, 5.4.1 endpoint protection and detection; commit message 733d4c10 wrongly says MDM), validate 0; endpoint domain complete (165) |
| Q-scor-6a (questions) | 63 questions, validate 0 |
| Q-scor-6b (questions) | 62 questions, validate 0; SCOR bank complete: 1102 questions (the Q tasks sum to 1102 against bankTotal 1103, as for ENCOR) |
| QZ-scor (27 quizzes), FIX-scor-bank-* (6 domains) | queued 2026-12-15 (bank complete: 1102 questions); FIX-scor-course held in factory/cisco4hold.txt until they finish || QZ-enarsi-13 (quiz) | 10 questions (1.6.1, 1.7.1, 1.8.1; 5 single, 3 multi, 1 dragdrop, 1 ordering), check-quiz 0/0; doubts in report |
| QZ-enarsi-12 (quiz) | 10 questions, check-quiz 0/0; doubts in report |
| QZ-enarsi-14 (quiz) | 10 questions (1.9.1 x4, 1.9.2 x3, 1.9.4 x3), check-quiz 0/0; doubts in report |
| QZ-enarsi-16 (quiz) | 10 questions (1.10.1 x3, 1.10.2 x7; 6 single, 2 multi, 1 dragdrop, 1 ordering: the agent reported 7 single), check-quiz 0/0 |
| QZ-enarsi-15 (quiz) | 10 questions (1.9.3, 1.9.5, 1.9.6), check-quiz 0/0; chapter 15 tip flagged |
| QZ-enarsi-18 (quiz) | 10 questions (1.11.1, 1.11.2, 1.11.4), check-quiz 0/0; chapter remarks in report |
| QZ-enarsi-19 (quiz) | 10 questions (1.11.3, 1.11.5), check-quiz 0/0; ge = le doubt logged |
| QZ-enarsi-17 (quiz) | 10 questions (1.10.3, 1.10.4; 6 single, 2 multi, 1 dragdrop, 1 ordering), check-quiz 0/0 |
| QZ-enarsi-21 (quiz) | 10 questions (2.1.1, 2.2.1), check-quiz 0/0; Q10 (No Label entry after a loopback mask mismatch) rests on tech note 23565 (2008), FIX-course to recheck |
| QZ-enarsi-32 (quiz) | 10 questions (3.2.1 x4, 3.2.2 x3, 3.2.3 x3; 5 single, 3 multi, 1 dragdrop, 1 ordering), check-quiz 0/0 |
| QZ-enarsi-33 (quiz) | 10 questions on 3.3.1 (7 single, 1 multi, 1 dragdrop, 1 ordering), check-quiz 0/0; burst default flagged |
| QZ-enarsi-31 (quiz) | 10 questions on 3.1.1 (5 single, 2 multi, 2 dragdrop, 1 ordering: the agent reported 6 single), check-quiz 0/0 |
| QZ-enarsi-34 (quiz) | 10 questions on 3.4.1 (7 single, 2 multi, 1 dragdrop), check-quiz 0/0; avoids the guard-level claim |
| QZ-enarsi-22 (quiz) | 10 questions (2.3.1, 2.3.2; 6 single, 3 multi, 1 ordering), check-quiz 0/0 |
| QZ-enarsi-23 (quiz) | 10 questions (2.3.3-2.3.5; 6 single, 2 multi, 1 dragdrop, 1 ordering), check-quiz 0/0 |
| QZ-enarsi-41 (quiz) | 10 questions (4.1.1 x2, 4.1.2 x5, 4.1.3 x3), check-quiz 0/0; chapter remarks logged |
| QZ-enarsi-43 (quiz) | 10 questions on 4.4.1 (7 single, 1 multi, 1 dragdrop, 1 ordering: the agent reported 6 single), check-quiz 0/0 |
| QZ-enarsi-42 (quiz) | 10 questions (4.2.1 x5, 4.3.1 x5; 7 single, 2 multi, 1 dragdrop), check-quiz 0/0 |
| QZ-enarsi-44 (quiz) | 10 questions on 4.5.1 (4 single, 3 multi, 2 dragdrop, 1 ordering), check-quiz 0/0 |
| QZ-enarsi-46 (quiz) | 10 questions on 4.7.1 (7 single, 2 multi, 1 dragdrop), check-quiz 0/0; chapter remarks in report |
| FIX-enarsi-bank-vpn | 11 of 137 vpn questions fixed, validate 0/0; chapter points for FIX-course in its report |
| QZ-enarsi-45 (quiz) | 10 questions on 4.6.1 (5 single, 3 multi, 1 dragdrop, 1 ordering), check-quiz 0/0; all 22 ENARSI quizzes done |
| QZ-scor-12 (quiz) | 10 questions (1.2.1 x7, 1.3.1 x3; 6 single, 2 multi, 1 dragdrop, 1 ordering), check-quiz 0/0 |
| FIX-enarsi-bank-services | 50 of 171 services files changed (13 content fixes incl. ipv6 nd prefix no-autoconfig form, 37 reference titles completed), validate 0/0 |
| QZ-scor-13 (quiz) | 10 questions on 1.5.1 (6 single, 2 multi, 1 dragdrop, 1 ordering), check-quiz 0/0 |
| QZ-scor-11 (quiz) | 10 questions (1.1.1 x5, 1.4.1 x5; 5 single, 2 multi, 2 dragdrop, 1 ordering: the agent reported 6 single), check-quiz 0/0 |
| FIX-enarsi-bank-layer3 | 17 of 239 layer3 questions fixed (ge 24 le 24 prefix lists, distance bgp checked on the command reference, ...), validate 0/0; IPv6-only bgp router-id left as an inference |
| FIX-enarsi-bank-security | 26 of 137 security files changed (12 content fixes; copp-http-https-ports near-duplicate rewritten as an HSRPv1/VRRP hello question; reference titles), validate 0/0 |
| Orchestrator | ENARSI quizzes (22) and FIX-enarsi-bank-* (4) done; FIX-enarsi-course released from hold as three parts (Decisions); part 1 launched, parts 2 and 3 at the head of the queue || QZ-scor-16 (quiz) | 10 questions on 1.10.1 (6 single, 2 multi, 1 dragdrop, 1 ordering: the agent reported 5 single), check-quiz 0/0; chapter points logged |
| QZ-scor-15 (quiz) | 10 questions (1.7.1 x5, 1.8.1 x3, 1.9.1 x2; 6 single, 1 multi, 2 dragdrop, 1 ordering), check-quiz 0/0; chapter gaps logged |
| QZ-scor-14 (quiz) | 10 questions on 1.6.1 (7 single, 1 multi, 1 dragdrop, 1 ordering), check-quiz 0/0; chapter points logged |
| QZ-scor-21 (quiz) | 10 questions (2.1.1 ×8, 2.4.1 ×2 ; 7 single, 2 multi, 1 dragdrop), check-quiz 0/0 |
| QZ-scor-22 (quiz) | 10 questions (2.3.1 ; 5 single, 3 multi, 1 ordering, 1 dragdrop), check-quiz 0/0 |
| QZ-scor-25 (quiz) | 10 questions (2.8.1 ; 6 single, 1 multi, 1 ordering, 2 dragdrop), check-quiz 0/0 |
| QZ-scor-26 (quiz) | 10 questions (2.9.1 ×6, 2.10.1 ×4 ; 6 single, 2 multi, 1 ordering, 1 dragdrop), check-quiz 0/0 |
| QZ-scor-23 (quiz) | 10 questions (2.2.1 ×4, 2.7.1 ×6 ; 7 single, 1 multi, 1 ordering, 1 dragdrop), check-quiz 0/0 |
| FIX-enarsi-course-1 | ch11-16 corrigés (6 chapitres), quiz 15 Q3 resourcé (réponse inchangée), ch00 et autres quiz sans changement ; validate 0/0, check-cert 0, check-quiz 22 fichiers 0/0 |
| QZ-scor-24 (quiz) | 10 questions (2.5.1 ×5, 2.6.1 ×5 ; 5 single, 3 multi, 1 ordering, 1 dragdrop), check-quiz 0/0 |
| FIX-enarsi-course-3 | ch33, 34, 41-44, 46 corrigés ; ch45, quiz 33-46 et profil sans changement ; 1 explication de la banque corrigée (enarsi-4c-sla-multi-verify-commands) ; validate 0/0, check-cert 0, check-quiz 22 fichiers 0/0 |
| FIX-enarsi-course-2 | ch17, 18, 19, 21, 22, 23, 31 corrigés ; ch32 et les 8 quiz sans changement ; aucune question de la banque modifiée ; validate 0/0, check-cert 0, check-quiz 22 fichiers 0/0 |
| QZ-scor-32 (quiz) | 10 questions (3.4.1 ×6, 3.6.1 ×4 ; 5 single, 3 multi, 1 ordering, 1 dragdrop), check-quiz 0/0 |
| QZ-scor-31 (quiz) | 10 questions (3.1.1 ×2, 3.2.1 ×3, 3.3.1 ×5 ; 8 single, 1 multi, 1 dragdrop), check-quiz 0/0 |
| QZ-scor-33 (quiz) | 10 questions (3.5.1 ; 5 single, 3 multi, 1 ordering, 1 dragdrop), check-quiz 0/0 |
| QZ-scor-34 (quiz) | 10 questions (3.7.1 ; 5 single, 3 multi, 1 ordering, 1 dragdrop), check-quiz 0/0 |
| QZ-scor-41 (quiz) | 10 questions (4.1.1 ×2, 4.3.1 ×8 ; 6 single, 2 multi, 1 ordering, 1 dragdrop), check-quiz 0/0 |
| QZ-scor-43 (quiz) | 10 questions (4.4.1 ; 6 single, 2 multi, 1 ordering, 1 dragdrop), check-quiz 0/0 |
| QZ-scor-42 (quiz) | 10 questions (4.2.1 ×6, 4.5.1 ×4 ; 6 single, 2 multi, 2 dragdrop), check-quiz 0/0 |
| QZ-scor-51 (quiz) | 10 questions (5.1.1 ×5, 5.2.1 ×5 ; 6 single, 2 multi, 1 ordering, 1 dragdrop), check-quiz 0/0 |
| QZ-scor-53 (quiz) | 10 questions (5.5.1 ×6, 5.6.1 ×4 ; 6 single, 2 multi, 1 ordering, 1 dragdrop), check-quiz 0/0 |
| QZ-scor-54 (quiz) | 10 questions (5.7.1 ; 7 single, 1 multi, 1 ordering, 1 dragdrop ; le rapport de l'agent compte 6 single) |
| QZ-scor-52 (quiz) | 10 questions (5.3.1 ×5, 5.4.1 ×5 ; 6 single, 2 multi, 1 ordering, 1 dragdrop), check-quiz 0/0 |
| QZ-scor-61 (quiz) | 10 questions (6 single, 2 multi, 1 ordering, 1 dragdrop ; le rapport de l'agent compte 5 single), check-quiz 0/0 |
| QZ-scor-63 (quiz) | 10 questions (6.5.1 ; 6 single, 2 multi, 2 dragdrop), check-quiz 0/0, contenu défensif vérifié |
| FIX-scor-bank-sse | 110 questions relues, 8 modifiées (dont scor-4a-sia-iot-decryption-sources : nouvelle réponse avec profil sans déchiffrement, pages 121155 et 120333) ; validate 0/0 sur scor-4 ; 98 titres de référence vérifiés |
| QZ-scor-62 (quiz) | 10 questions (6.3.1 ×5, 6.4.1 ×5 ; 6 single, 2 multi, 1 ordering, 1 dragdrop), check-quiz 0/0 |
| FIX-scor-bank-concepts | 221 questions relues, 18 modifiées (9 titres OWASP, VTI multi-SA et fin de vie des crypto maps, baiting, PIN SAFE, 1 quasi-doublon réécrit) ; validate 0/0 sur scor-1 |
| QZ-scor-64 (quiz) | 10 questions (6.6.1 ×5, 6.8.1 ×5 ; 5 single, 2 multi, 1 ordering, 2 dragdrop), check-quiz 0/0 ; les 27 quiz SCOR passent check-quiz 0/0 |
| FIX-scor-bank-endpoint | 165 questions relues, 34 fichiers modifiés (5 questions réécrites, 11 corrigées sur le fond, 18 titres de références) ; validate 0/0 sur scor-5 |
| FIX-scor-bank-network | 276 questions relues, 16 modifiées (1 quasi-doublon réécrit en placement de root guard, Replace Cert, chemins FMC 7.6, SNMP AES, CIS) ; validate 0/0 sur scor-2 |
| FIX-scor-bank-access | 165 questions relues, 47 fichiers modifiés (7 corrections de fond : Session:PostureStatus, défaut MDM, quasi-doublon scor-6b-coa-mdm-polling réécrit, SISF ; 40 titres de références) ; validate 0/0 sur scor-6 |
| FIX-scor-bank-cloud | 165 questions relues, 65 modifiées (3 réécrites : Event Hub, 2 quasi-doublons ; 12 explications corrigées ; 50 titres ou URL de références) ; validate 0/0 sur scor-3 |
| FIX-scor-course-3 | ch51-54 et 61-64 corrigés, quiz 52 Q6, 54 Q9 et 61 Q7 corrigés, piège Trust Monitor du profil mis à jour ; aucune question de la banque modifiée ; check-cert 0, check-quiz 27 fichiers 0/0 |
| FIX-scor-course-2 | ch24-26, 31-34, 41-43 corrigés ; quiz 33 Q5 (énoncé précisé, réponse inchangée) et quiz 43 (limite de 10 Ko retirée) ; aucune question de la banque modifiée ; validate 0/0, check-cert 0, check-quiz 27 fichiers 0/0 |
| FIX-scor-course-1 | ch00, 11-16, 21-23 corrigés, quiz 11 corrigé ; aucune question de la banque modifiée ; validate 0/0, check-cert 0, check-quiz 27 fichiers 0/0 |

## Review / FIX notes
- enarsi ch22 (FIX-course): NHRP holdtime default contradictory on Cisco pages (7200, 600 or 2400 s); chapter states no default. Settle on the IOS XE 17.x command reference or keep it out of questions.
- enarsi ch44 (FIX-course): IP SLA UDP jitter default inter-packet interval given as 10 ms and 20 ms in two Cisco guides; chapter states no default (same conflict seen in ENCOR ch43).
- enarsi ch32 (FIX-course): IPv6 ACL implicit ND permits documented in the IOS command reference but absent on ASR 1000 per the XE 17 guide; ch31: RADIUS default ports 1645/1646 (9300 guide) vs 1812/1813 (RFC). Chapters state both; questions must not depend on a platform default.
- enarsi ch12 (FIX-course): EIGRP auto-summary default stated as a conflict between Cisco documents. Settle on the current IOS XE 17.x EIGRP command reference / configuration guide (auto-summary disabled by default in current releases is the usual exam point; verify before writing it).
- enarsi ch41/ch43 (FIX-course): DHCP ping timeout 2 s vs 500 ms and 'ip ssh timeout' vs 'time-out' spelling contradictory on Cisco pages; unconfirmed: DHCP-snooping switch inserting option 82 with giaddr 0, the 169.254 fallback. Confirm or rewrite so nothing depends on them.
- scor ch15 (FIX-course): no Cisco page maps Duo, Secure Access, ISE and Secure Workload to the zero-trust workforce/workplace/workloads areas; the chapter table is labelled as examples. Confirm on a Cisco zero-trust page or keep questions off it.
- enarsi bank (FIX-bank layer3): Q-enarsi-1a could not confirm the exact syntax of 'distance bgp' and 'distance ospf inter-area' (command reference pages cut off); verify every question that shows them.
- Q-enarsi-1c: some IOS XE 26 reference titles inferred from the guide's naming pattern (URLs fetched); VRF CLI facts from the 15.2MT page; EIGRP hold-time behaviour on timer mismatch from RFC 7868. FIX-bank layer3: check these references.
- scor ch41-43 (C-scor-5): Cisco pages contradict on the count of built-in DLP classifications (4 vs 5), the IPS signature-list order, the Investigate dga_score range (-100..0 vs example 38.3) and risk-score band boundaries (40, 90). No question may depend on these values.
- scor ch22-25 (C-scor-3): CIS benchmark PDFs unread (registration); DHCP snooping defaults and rate-limit action unconfirmed; IOS XE TLS syslog commands from a tech note; RADIUS default ports and SGT ranges contradictory across Cisco pages. ch26 (C-scor-4): FTD menu paths for FMC 7.6; CASB inline/API split built from Secure Access facts.
- enarsi ch18 (FIX-course): the asdot example '1.169031 = 1 x 65536 + 169031' is invalid (low part must be 0-65535; the Cisco 4-byte ASN page has the same error). 234567 asplain = 3.37959 asdot; questions use 65550 = 1.14. Fix the example and the regex sample.
- scor ch61-64 (C-scor-7): Duo Trust Monitor removed from the Admin Panel in July 2026 (API ends 2027-01-31), taught as retired and replaced by Cisco Identity Intelligence: no question may present it as current. RADIUS switch default ports 1645/1646 vs 1812/1813 contradictory; ISE default Dot1X rule identity source unclear; multi-auth host mode described two ways (chapter uses one auth on voice VLAN, several on data VLAN). Chapter 61 is about 2,560 words (over the 2,200 target).
- Q-enarsi-2a: LDP session-protection default duration contradictory on Cisco pages (86400 s vs infinite); no question depends on it. FIX-course: check how ch21 states it.
- enarsi ch23 (FIX-course, from Q-enarsi-2c): the command reference says ip nhrp shortcut is enabled by default since IOS XE 16.6.2; ch23's phase 3 failure cause 'ip nhrp shortcut missing on the spoke' must become 'no ip nhrp shortcut configured' or note the default. Also contradictory defaults: NHRP max-send, map multicast dynamic, network-id, IPsec transform mode; no answer depends on them.
- enarsi ch34 (FIX-course, from Q-enarsi-3c): Cisco documents the 'guard' security level rejecting RA and DHCPv6 server messages only for the legacy IPv6 snooping policy, not for SISF device-tracking policies as ch34 says; reword.
- Q-enarsi-3a: 'aaa authorization config-commands' default contradictory across Cisco pages (plus RADIUS 1645/1812 already logged); no answer relies on either. FIX-course: check how ch31 states it.
- Q-enarsi-4b: logging defaults (buffer size, monitor level) contradictory across Cisco pages; no question depends on them.
- Q-enarsi-2b: default VPN label allocation mode differs between Cisco platforms; no answer relies on it. FIX-course: check ch22/ch21 wording.
- Q-scor-1a: the two owasp.org/API-Security/ references redirect to api-security.owasp.org (not in lib/vendors.ts); the owasp.org URLs pass the validator and resolve. Left as is.
- Q-enarsi-4a: Cisco pages disagree on whether SCP needs AAA and on the keyword order of 'snmp-server host ... vrf'; no correct answer depends on either. FIX-course: check ch41/ch42 wording.
- Q-enarsi-3b: the Catalyst 9300 page spells the CPU policer command three ways; the CoPP page contradicts itself on the 'drop' action (left out of the questions). FIX-course: check ch33 wording.
- enarsi ch44 (FIX-course, from Q-enarsi-4c): ch44 says IP SLA cannot measure jitter toward a non-Cisco device and that UDP jitter gives MOS; Cisco pages say ICMP jitter works toward non-Cisco devices and MOS/ICPIF need the codec option of udp-jitter. Reword.
- scor ch13 (FIX-course, from Q-scor-1b): the trap 'phase 1 completes but no traffic passes = UDP 4500 blocked' contradicts RFC 3947 / RFC 7296: once NAT is detected IKE moves to UDP 4500 itself, so blocking 4500 makes phase 1 / IKE_AUTH fail. Reword.
- Q-scor-1d: FMC 7.6 REST guide contradicts itself on the rate limit (300 GET/min vs 120/min), no question depends on it; SAFE PIN count 6 vs 7 across guides, SAFE component table uses retired names. FIX-course ch15: SAFE attack surface, business flow categories, capability groups, per-PIN top threats and architecture layers are tested by about ten 1.9.1 questions but missing from the chapter: add them, see factory/reports/Q-scor-1d.md.
- Q-scor-1c: Cisco's zero trust white paper (workforce/workplace/workloads) and its Zero Trust Architecture Guide (different pillars) disagree; only the white-paper definitions are tested, no question maps a product to an area.
- Q-scor-2a: the 7.6 FTD guides contradict each other on bridge groups with clustering; no question relies on it.
- Q-scor-2b: Cisco's product page now says 'Cisco Cloud Control' while docs and the exam say 'Security Cloud Control' (FIX-course: mention the new name once in ch21/ch26 if confirmed); cdFMC version and maintenance-window facts come from a release-dependent page.
- Q-scor-3b: Secure Access help pages (Cloud Malware, SaaS API rules) answered 503 during the run; the CASB questions rest on the Secure Access data sheet. FIX-bank cloud: recheck them against the help pages.
- Q-scor-3a: the AWS and Microsoft shared-responsibility pages are not accepted hosts (lib/vendors.ts), so 3.1.1 rests on Cisco, NIST, CSA and AWS IAM/S3 pages.
- Q-scor-2d: IOS XE TLS syslog commands rest on SD-WAN tech note 222665 (as in ch23); the related question is in prose, no command exhibit.
- Orchestrator: the weekly usage limit stopped 10 SCOR question agents (2c, 2e, 3c, 4a, 4b, 5a, 5b, 5c, 6a, 6b) mid-task; resumed with SendMessage after the reset, same agents.
- scor ch24 (FIX-course, from Q-scor-2c): ch24 says 'test aaa group' does not work for TACACS+; Cisco tech note 222880 shows it does. Reword. No accepted CIS page states the Automated/Manual status or recommendation sections: no question depends on them.
- scor ch26 (FIX-course, from Q-scor-2e): ch26 says a dynamic VTI's tunnel source should come from a loopback; tech note 216276 says the opposite. Check and reword; no question uses it.
- Q-scor-4b: Cisco gives two DLP proximity distances (10 vs 20 terms) and two Discovery scan depths (5 MB vs 50 MB); no answer uses those numbers.
- Q-scor-4a: Secure Access tunnel DPD timeout given as a 156 s maximum on one page and a 150 s example on another; the failover question uses only the 156 s maximum and the 90 s BGP hold timer.
- Q-scor-5a: www.cisecurity.org /controls/ pages are not accepted by lib/vendors.ts (only /benchmark/ and /cis-benchmarks), so a planned CIS Controls question became a NIST CSF one.
- Q-scor-3c: OWASP CI/CD references use owasp.org URLs that redirect to owasp.github.io (not in lib/vendors.ts); the owasp.org URLs pass the validator. Left as is.
- enarsi ch11 (FIX-course, from QZ-enarsi-11): ch11 says IOS XE redistributes subnets into OSPF whether or not 'subnets' is typed; no fetched Cisco page confirms it (8606 says major networks only without it): verify or soften. EIGRP summary-route AD: command reference gives 5 and 90 in the same entry.
- Q-scor-5c: Secure Endpoint 'Files' conviction-mode default value unconfirmed; no question uses it.
- Q-scor-6c: the Splunk ES 8 detections page contradicts itself on whether one detection can output both findings and intermediate findings; no answer depends on it. Trust Monitor appears only as retired.
- FIX-bank endpoint (from Q-scor-5b): scor-5b-grace-period does not state that the last compliant status is cached (unexpired cache), which the ISE grace period requires; add it to the stem.
- Q-scor-6a: Cisco docs contradict themselves on the 802.1X retransmission timer, the ISE Non_Compliant_Devices definition and MDM polling units; no answer relies on them.
- Q-scor-6b: the ISE 3.4 guide contradicts itself on SNMP CoA vs RFC 5176 for guest/posture flows; the non-Cisco-switch question covers only profiler CoA.
- QZ-enarsi-13: the Catalyst 9300 and router PBR guides contradict each other on route-map match/deny logic; no answer depends on it. FIX-course: check ch13 wording.
- enarsi ch12 (FIX-course, from QZ-enarsi-12): floating summary 'ip summary-address eigrp 100 0.0.0.0 0.0.0.0 250' is shown in the IOS XE 17 EIGRP guide but the command reference says the AD argument was removed in IOS XE 3.2S (summary-metric in named mode): state both. The 17.17 BGP guide's prefix-list rule 'len < ge < le < 32' is read as a typo for <=.
- enarsi ch14 (FIX-course, from QZ-enarsi-14): 'EIGRP never peers over secondary addresses' is too strong; tech note 118974: hellos are sourced from the primary address, but packets sourced from any primary or secondary subnet are accepted. Reword. Quiz Q10 (leak map passing a learned default route) follows the chapter; no fetched Cisco example shows it: FIX-course to confirm.
- enarsi ch15 (FIX-course, from QZ-enarsi-15): the 1.9.3 exam tip 'raise the delay on the primary path' to create a feasible successor is doubtful (the FD keeps its historical minimum unless the route goes active); reword, e.g. 'lower the neighbor's reported distance'. Default EIGRP maximum-paths 4 sourced from show outputs and tech note 16406 only.
- enarsi ch16 (from QZ-enarsi-16): OSPFv3 router ID on an IPv6-only router is contradictory (auto-selected per the IPv6 command reference vs process stays down until router-id is set); the chapter does not address it, no answer depends on it.
- enarsi ch18 (FIX-course, from QZ-enarsi-18): trap 'after no bgp default ipv4-unicast, a neighbor you forget to activate reaches Established' unconfirmed (a neighbor active in no family may not open a session): reword; table row 'IPv6-address neighbor not activated under IPv4 unicast' unconfirmed; private ASN range 64512-65534 per RFC 6996 (command reference says 65535): chapter right.
- QZ-enarsi-19: the chapter's 'ge 24 le 24' and bank question enarsi-1a-rm-prefix-list-ge-le rely on ge equal to le, which Cisco's written formula (strict signs) does not confirm. FIX-bank layer3 / FIX-course: find a Cisco example with ge = le, or reword to avoid relying on it.
- enarsi ch17 (FIX-course, from QZ-enarsi-17): add that an NSSA cannot be a virtual-link transit area either (RFC 3101), not only a stub area.
- enarsi ch33 (FIX-course, from QZ-enarsi-33): ch33 gives a 1,500-byte default police burst; Cisco's policing page gives a default of 250 ms of the CIR. Check and reword (or give no default).
- enarsi ch31 (FIX-course, from QZ-enarsi-31): ch31 says a locally authenticated user 'fails RADIUS EXEC authorization once the servers answer again'; Cisco's mixed-source example (login: group radius local, exec: group radius local) does not state that condition. Reword to what the page says. ch34: QZ-enarsi-34 confirms the trap and symptom table on the 'guard' level still need rewording (note above).
- enarsi ch41 (FIX-course, from QZ-enarsi-41): 'ip ssh source-interface also sets the source of SCP/SFTP client copies' (reference covers the SSH client only): verify or soften; FTP URL parsing broken by '@', ':' and '/' (Cisco page names only '@'): keep '@' unless confirmed; Catalyst 9300 VTY range 0-98 vs 0-16 on two 17.15 pages.
- Orchestrator: the QZ-scor and FIX-scor task files generated by cisco_tasks.py lack the 'Defensive content only' line of the C/Q-scor tasks; the orchestrator adds it to every SCOR agent prompt instead (task files left as generated).
- enarsi ch43 (FIX-course, from QZ-enarsi-43): 'ipv6 nd prefix <prefix>/64 no-autoconfig' without lifetimes is shown on no fetched Cisco page (reference: no-autoconfig after valid- and preferred-lifetime; tech note 213272: 'ipv6 nd prefix default 1800 1800 no-autoconfig'). Use a documented form. Bank questions enarsi-4b-dhcpv6-* passed to FIX-enarsi-bank-services.
- enarsi ch42 (FIX-course, from QZ-enarsi-42): 'SNMPv3 users are not shown in show running-config' is imprecise (authNoPriv/authPriv users are hidden, noAuthNoPriv users are shown); two facts tested by the quiz are not in the chapter (see report): add them. The 9300 17.15 SNMP page contradicts itself on MD5/DES/3DES with the compliance shield.
- scor ch13 (FIX-course, from QZ-scor-13): the IOS XE ML-KEM CLI details (keywords pqc/optional, release 26.1, 8000 Series) are not confirmed by the fetched PQC FAQ (hybrid ML-KEM and an optional mode only): verify or remove the release and keywords.
- scor ch11 (from QZ-scor-11): 'Quishing' in the table and the pretexting/tailgating definitions are not on a fetched Cisco page; check the NIST IR 8547 dates. No quiz answer depends on them.
- scor ch16 (FIX-course, from QZ-scor-16): 'bulk up to 1,000 objects of any type' is wrong (the FMC guide gives the 1,000-object bulk insert for access rules); ISE ERS port 443 vs 9060 to check; Secure Endpoint v1 rate-limit and response-format statements unconfirmed.
- scor ch15 (FIX-course, from QZ-scor-15): Q10 relies on two TID facts the chapter does not state (incident opened at the first observable; complex-indicator observables matched across transactions over time): add them; optionally the TID/SI action priority.
- scor ch14 (FIX-course, from QZ-scor-14): out of date: crypto map end of life was announced in IOS XE 17.6, and the multi-SA static VTI exists since 16.12 (see report).
- QZ-scor-21 (pour FIX-scor-course ch21) : la fin de Snort 2 est confirmée (7.6.0 est la dernière version majeure qui le prend en charge ; Snort 2 est déprécié en 7.7+ et bloque la mise à niveau de Threat Defense) et peut être ajoutée au chapitre. Sur la page 7.6, les membres EtherChannel semblent exclus des bridge groups. QoS non prise en charge en mode transparent. Les valeurs HTTPS par défaut de FDM avant configuration se contredisent pour FTD Virtual, 4100/9300 et ISA 3000.
- QZ-scor-22 (pour FIX-scor-course ch22) : la commande `no switchport trunk native vlan tag` (exemption de `vlan dot1q tag native`) n'est confirmée ni par la page 802.1Q tunneling ni par la page VLAN trunks. La page port security se contredit sur syslog/SNMP pour `shutdown`. Storm control : le multicast bloque aussi les mises à jour de routage (OSPF) et le niveau 0.0 bloque tout le trafic (absent du chapitre). Loop guard et root guard ne peuvent pas être activés ensemble (la portée, par port ou par commutateur, n'est pas précisée).
- QZ-scor-25 (pour FIX-scor-course ch25) : la page Traffic Decryption Overview 10.x liste deux types de déchiffrement entrant, **Replace Cert (par défaut)** et Known Key ; Replace Cert est aussi une action de règle. Le chapitre ne cite que Known Key et doit ajouter Replace Cert. Le quiz teste des faits que le chapitre ne fait que nommer (Spero, analyse locale, analyse dynamique ; voir le rapport QZ-scor-25, section « Facts tested ») : les ajouter au chapitre. L'héritage de politique (règles imbriquées entre les sections Mandatory et Default du parent) est un ajout possible.
- QZ-scor-26 (pour FIX-scor-course ch26) : à ajouter, car utile à l'examen : sysopt permit-vpn (contournement de la politique d'accès pour le trafic déchiffré) ne fonctionne pas pour les VPN route-based ; il faut toujours des règles d'accès (guide S2S 7.6). Pour la VTI dynamique, le guide recommande d'emprunter l'adresse IP à un loopback, mais l'interface prêtée ne doit servir de source de tunnel à aucune VTI : distinguer les deux. FTD n'hérite pas des attributs de DfltGrpPolicy. Ajouts facultatifs : sens des règles d'accès pour le VPN d'accès distant (zone outside, pool VPN en source, inside en destination) ; les tunnels route-based apparaissent Active même sans trafic.
- QZ-scor-23 (pour FIX-scor-course ch23) : `logging source-interface` n'est documenté sur aucune page Cisco actuelle consultée : le sourcer ou le retirer. Le chapitre dit que l'authentification NTP « ne chiffre pas », alors que le guide Cisco parle de « encrypted NTP authentication » (déjà noté). Ajouter une phrase : TLS syslog (RFC 5425) protège saut par saut. Les informs SNMPv3 exigent l'engine ID distant et un utilisateur distant (non enseigné). Les utilisateurs SNMP en AES 256 « do not persist or function » d'après le guide. Le mot-clé gNMI s'écrit grpc-tls ou grpc_tls selon la ligne de la page 17.18. Le rapport de l'agent compte 6 single ; le fichier en a 7 (10 questions au total).
- FIX-enarsi-course-1, points non confirmés laissés tels quels (voir le rapport) : défaut `include-connected` en IPv6 (seulement des posts communautaires), syntaxe exacte de `summary-metric`, leak map d'une route par défaut apprise, route de retour dans la table globale pour le VRF leaking. Le défaut de `timers active-time` (« disabled » selon la référence de commandes, 3 min selon RFC 7868 et la sortie show) est présenté comme contradictoire. L'IPv6 activé automatiquement sur toutes les interfaces en mode nommé a été retiré comme règle.
- QZ-scor-24 (pour FIX-scor-course ch24) : l'utilitaire `test aaa` est déprécié (tech note 220919 ; avertissement PARSER-5-HIDDEN sur Catalyst 9300 17.x) et fonctionne aussi pour TACACS+ (déjà noté) : le dire. Manque un prérequis : d'après le guide 802.1X 17.15, le suivi des équipements SISF doit être activé pour que 802.1X fonctionne ; il est désactivé par défaut. MPP et CPPr ne filtrent pas IPv6 et Cisco recommande CoPP en environnement mixte : une phrase à ajouter. La page Platform Settings de FMC 7.6 se contredit : TLS syslog uniquement à sens unique, mais certificat FTD à envoyer au serveur ; port 1470 TCP à configurer, alors que 1025-65535 est donné comme plage valide. Ni l'ordre d'interrogation des serveurs d'un groupe ni le lien entre critical auth et deadtime ne sont documentés.
- FIX-enarsi-course-3, points non confirmés laissés tels quels (voir le rapport) :
- ch41 : attribution des lignes VTY. Aucune page Cisco ne le dit ; les questions Q7 et Q10 du quiz 41 et le point clé du chapitre s'appuient dessus. Elles sont à revoir à la relecture humaine.
- ch41 : ACL nommées sur les lignes. Les pages Cisco se contredisent.
- ch42 : valeurs par défaut de journalisation. Elles ne sont données que pour le Catalyst 9300.
- ch43 : délai du ping DHCP. Il n'est toujours pas documenté.
- ch34 : FHS sur EtherChannel. Le guide 9300 et le guide routeur divergent.
- ch44 : mot-clé de la CLI pour le jitter ICMP. Il n'a pas été trouvé.
- ch46 : le score d'onboarding de l'exemple est déduit des totaux de la page.
Les chapitres 34, 43, 44 et 46 font environ 2 260 à 2 450 mots.
- FIX-enarsi-course-2, points non confirmés laissés tels quels (voir le rapport) :
- délai de rétention NHRP : 7200 ou 600 selon les pages Cisco ; aucune valeur n'est donnée ;
- `aaa authorization config-commands` : l'entrée de la référence de commandes est tronquée ;
- durée de la protection de session LDP : indéfinie ou 86400 s ; les deux sont citées ;
- mode d'allocation des labels VPN : aucune valeur par défaut n'est énoncée ;
- dans le chapitre 32 : « un second `ip access-group` remplace le premier » et « `established` = ACK ou RST » restent sans citation Cisco.
Les chapitres 21 (2 293 mots) et 23 (2 740 mots, dont beaucoup de blocs de code) dépassent la cible de 2 200 mots.
- QZ-scor-32 (pour FIX-scor-course ch32) :
- Le livre blanc Multicloud Defense décrit un troisième modèle, « combined », absent du chapitre : l'ajouter.
- Préciser que l'IPS et le DLP exigent le mode proxy, et que le mode forwarding sert surtout à l'est-ouest et au filtrage de sortie.
- La phrase CWPP/CNAPP du chapitre est sourcée sur Microsoft Learn, un chemin non accepté par lib/vendors.ts : la resourcer ou la retirer.
- Le datasheet Secure Workload ajoute une étape de décommissionnement des politiques.
- Pour la relecture humaine : les questions Q2, Q7 et Q10 sont proches des questions d'examen blanc scor-3b-mcd-egress-forwarding et scor-3b-mcd-proxy-required.
- QZ-scor-31 (pour FIX-scor-course ch31) :
- Les pages d'aide Secure Access (Cloud Malware, App Discovery) répondent encore 503.
- La notion de « risk score per app » d'App Discovery n'est pas formulée ainsi dans le data sheet, qui parle de « risk information such as web reputation score ».
- Les cellules « Shared » de Microsoft (contrôles réseau en PaaS, postes clients en SaaS) ne sont confirmées par aucune page acceptée.
- La question Q10 suppose le déchiffrement activé pour le DLP en temps réel. C'est le prérequis indiqué par le chapitre 43, pas par le data sheet.
- QZ-scor-33 (pour FIX-scor-course ch33) :
- URI HEC sur Splunk Cloud. La forme `http-inputs-<host>.splunkcloud.com` du chapitre ne vaut que pour les stacks payants sur AWS. Ailleurs, d'après la page HEC : `http-inputs.<host>.splunkcloud.com` (avec un point) sur Google Cloud ou Azure, `.splunkcloudgc.com` pour FedRAMP, et le port 8088 pour les essais gratuits. Le préciser.
- Les conseils « un token par source » et « restreindre les index » ne sont pas sur les pages HEC : les sourcer ou les adoucir.
- Chemin de création d'un token sur Splunk Enterprise : Settings > Add Data > monitor > HTTP Event Collector ; les réglages globaux sont sous Settings > Data Inputs.
- `_internal` pour le journal d'un add-on n'est confirmé que pour l'add-on AWS.
- Le guide de l'app Cisco Security Cloud parle encore de CDO (devenu Security Cloud Control).
- QZ-scor-34 (pour FIX-scor-course ch34) :
- Le tableau du chapitre range « OS packages » à la fois sous l'analyse de dépendances et sous l'analyse d'images : lever l'ambiguïté.
- Le chemin du modèle GitLab `Jobs/Dependency-Scanning.gitlab-ci.yml` n'apparaît pas sur la page consultée.
- Le mécanisme `_wo_version` des arguments write-only de Terraform peut être ajouté.
- PodSecurityPolicy : la FAQ PSS dit seulement « deprecated » ; la suppression en 1.25 ne vient que du chapitre, à sourcer.
- La procédure de déploiement de PSA est sur une page kubernetes.io hors des chemins acceptés.
- QZ-scor-41 (pour FIX-scor-course ch41) :
- Chemin de menu : le chapitre indique Admin > Subscription, la page 120500 indique Admin > Licensing. Vérifier.
- DTLS : DTLS et TLS doivent partir de la même IP d'origine, sinon la connexion repasse en TLS avec un débit bien plus faible (120766). L'ajouter.
- Conditions de l'ECMP (154996) à ajouter :
  - l'ECMP ne fonctionne qu'à l'intérieur d'un même groupe de tunnels ;
  - les groupes configurés en NAT ne le prennent pas en charge pour l'accès privé ;
  - chaque tunnel doit avoir une IP ou un port UDP source unique ;
  - en mode sans état, un flux peut revenir par un autre tunnel.
- Posture : les délais de 5 et 15 min ne s'appliquent pas à la ZTA mobile (118919).
- Les profils IPS et de sécurité au niveau de la règle sont incompatibles avec les règles d'accès privé dont la source est un appareil enrôlé ZTA (120556).
- « L'action ne peut plus être changée après enregistrement » n'est pas confirmé par la page Rule Action 120547.
- Paramètres IPsec (120435), ajouts facultatifs :
  - la PFS peut empêcher le renouvellement des clés ;
  - la fragmentation IP n'est pas prise en charge ;
  - la fragmentation IKE est activée.
- QZ-scor-43 (pour FIX-scor-course ch43) :
- Le DLP pour les ressources privées n'analyse pas les fichiers CSV et TXT (page Add a Real Time Rule) : l'ajouter.
- EDM : le modèle ne contient que des valeurs d'exemple (limite 10 Ko, pas de données réelles) ; un identifiant ne rejoint une classification qu'une fois à l'état Data Indexed.
- Le payload Secure ICAP et l'option de blocage de tous les fichiers protégés par mot de passe sont en controlled availability.
- La page AI Governance contient un reste éditorial (« not sure what this is? »).
- QZ-scor-42 (pour FIX-scor-course ch42) :
- Déchiffrement global : le piège du chapitre est faux. D'après la page 119690, le réglage n'agit que sur l'IPS du pare-feu, pas sur le SWG, et le désactiver ne désactive pas les fonctions concernées : il les rend moins efficaces.
- Certificats des pages de notification : contradiction entre les pages 119816/119856 (le certificat signé par la CA d'entreprise ne sert pas aux notifications) et 119805/120240 (l'un ou l'autre convient). La présenter comme contradiction documentée.
- « Échantillons de domaines sûrs utilisés par les malwares » : la phrase n'est sourcée nulle part ; la sourcer ou la retirer.
- Ajouts possibles sur les listes Do Not Decrypt (120111, 120240).
- « Maximum Security » n'est pas un nom de profil IPS Cisco.

Pour FIX-scor-bank-sse : la page 119694 dit que Disable Decryption for Specific Sources ne concerne que l'IPS et n'affecte pas le SWG. La question `scor-4a-sia-iot-decryption-sources` s'appuie sur la lecture large ; la page 121155 recommande plutôt un profil de sécurité sans déchiffrement pour les règles dont la source est un IoT ou une imprimante. La revoir.
- Test du seed (orchestrateur) : il échoue tant que tous les quiz SCOR n'existent pas, car le seed valide tout le contenu (« every chapter with objectives has a quiz »). Il sera lancé pour les deux certifications à la fin des quiz SCOR. Le premier essai a été jugé réussi à tort, à cause d'un filtre grep trop étroit.
- QZ-scor-51 (pour FIX-scor-course ch51) :
- L'URL d'enrôlement manuel est fausse : c'est enroll.meraki.com avec l'ID du réseau, pas m.meraki.com.
- Les libellés « fully, partially automated, manual » ne figurent sur aucune page Meraki.
- Full Wipe depuis ISE dépend du fournisseur MDM : soit retrait des applications d'entreprise, soit remise à zéro.
- L'isolation de l'endpoint fait partie d'Essentials, d'après la page produit seulement.
- La ligne « passcode, encryption, OS version » des politiques de conformité est à sourcer.
- Ajouts utiles :
  - SCD et Blocked Applications n'agissent qu'après le TTL du cache (7 j pour un fichier propre, 1 h pour un fichier inconnu ou malveillant) ;
  - TETRA ne doit pas cohabiter avec un autre antivirus ;
  - Orbital ne peut pas être activé pendant une isolation ;
  - File Analysis prend 30 à 60 min.
- QZ-scor-53 (pour FIX-scor-course ch53), ajouts possibles :
- Isolation : Allow DNS ajoute automatiquement le DNS du poste. Si Allow DNS ou Allow DHCP est désactivé, ces serveurs doivent être ajoutés à la main. Un proxy figurant dans la liste d'autorisation annule largement l'isolation.
- Un groupe enfant retiré revient à la politique par défaut de l'organisation.
- Une exclusion de menace supprime aussi les vrais positifs de ce nom, sans événement.
- QZ-scor-54 (pour FIX-scor-course ch54 et FIX-scor-bank-endpoint) : le guide Secure Email Threat Defense se contredit sur trois points.
- Listes d'autorisation Exchange : la page Base Policy dit qu'aucune action n'est appliquée ; la page Allow Lists dit qu'elles ne sont pas respectées pour les verdicts Malicious et Phishing. La question `scor-5c-etd-ms-allow-list-verdicts` repose sur la seconde page : à reprendre pour qu'aucune réponse n'en dépende, ou en citant les deux pages.
- La case « Apply policy to Microsoft Safe Sender messages » est décrite de façon opposée sur deux pages.
- En Gateway Mode, Deliver to Quarantine est la valeur par défaut, mais n'est pas listée parmi les options.
L'ordre de mise en place du Gateway Mode diffère aussi selon les pages.
Ajouts possibles au chapitre :
- le changement du serveur de messagerie principal ne vaut que pour les nouveaux messages ;
- les exceptions copient les actions de la politique de base ;
- X-CSE-Verdict n'est pas disponible en mode Supplemental.
- QZ-scor-52 (pour FIX-scor-course ch52) :
- Retrait du plug-in agentless : la description du flux ISE et l'option « Remove Agentless Plugin after each run » (désactivée par défaut, recommandée) se contredisent. Nuancer.
- ISE 3.5 ajoute un quatrième type d'exigence, « Visibility ».
- L'agent temporel ne prend pas en charge le chiffrement de disque, PM Up To Date / Enabled ni certains services macOS.
- L'agentless exige l'IP de l'endpoint dans l'accounting RADIUS.
- Types d'application de la PRA : Continue, Logoff, Remediate.
- La page de déploiement Secure Client indique que FTD ne configure que le module VPN ; la page Threat Defense de la banque déploie pourtant le module ISE Posture depuis FTD. FIX-scor-bank-endpoint doit vérifier les questions concernées.
- QZ-scor-61 (pour FIX-scor-course ch61) :
- BYOD Lost ou Stolen : seul Stolen révoque le certificat ; un appareil Lost garde l'accès sauf si une règle bloque le groupe Blocked List. Le chapitre laisse croire que l'accès s'arrête automatiquement.
- CoA du profiler : un endpoint sans fil reçoit une déconnexion, pas un rebond de port ; les endpoints filaires EAP authentifiés sont exemptés ; le type de CoA propre à une politique de profilage prime sur le type global.
- Éditions Duo : Trusted Endpoints est disponible dès Essentials, qui n'a pas de contrôle de santé.
- Valeurs par défaut Duo : remembered devices basés sur le risque ; code Verified Push à 3 chiffres activé pour Essentials.
- Préséance Duo par réglage : une politique supérieure ne remplace que les réglages qu'elle configure.
- Pour la relecture humaine : les questions Q6, Q7 et Q10 sont proches des questions scor-6c-duo-policy-precedence et scor-6a-*.
- QZ-scor-63 (pour FIX-scor-course ch63) :
- Préciser que le résolveur interne transmet quand même les requêtes tunnelées au serveur autoritaire de l'attaquant (Talos 2016). Limiter le port 53 aux résolveurs est donc nécessaire, mais pas suffisant sans sécurité DNS en amont.
- Ajouts possibles : le déchiffrement TLS de Secure Firewall ne couvre que les protocoles TLS, donc SSH, SCP et SFTP restent opaques ; la technique T1114.003 (règles de transfert d'e-mails).
Note de l'orchestrateur : l'agent a lu la page Secure Access des catégories de menace avec curl (HTTP 200), car WebFetch répondait 503.
- QZ-scor-62 (pour FIX-scor-course ch62), ajouts utiles à l'examen :
- `force-unauthorized` ;
- les sous-commandes `port` et `ignore server-key` de dynamic-author ;
- Open1x prime sur `authentication port-control` ;
- Send Message-Authenticator activé par défaut côté ISE ;
- remplacement possible du port CoA par équipement ;
- Termination-Action : RADIUS-Request garde la connectivité pendant la réauthentification, DEFAULT met fin à la session. La tâche commune Reauthentication d'ISE dit pourtant l'inverse pour RADIUS-Request (0).
Le type de CoA d'une quarantaine ANC et le port CoA par défaut du switch ne sont pas documentés.
- FIX-scor-bank-concepts : le nombre de PIN SAFE est contradictoire (6 dans le guide de présentation, 7 ailleurs) ; la question qui les nomme ne donne plus de liste fermée. Pour FIX-scor-course ch15 : ne pas fixer un nombre de PIN ; la phrase « Cisco n'a pas de guide d'architecture zero trust » est peut-être dépassée. Titres CISA (403) et DevNet non vérifiés.
- QZ-scor-64 (pour FIX-scor-course ch64) :
- Le chapitre appelle « risk modifiers » le multiplicateur ×1,5 pour un administrateur privilégié. Le guide RBA le classe sous les **risk factors** : garder « risk modifiers » pour les réglages de risque propres à chaque détection.
- Triage agent : il n'écrase jamais la disposition fixée par un analyste et ne traite que les détections basées sur des événements activées pour le triage IA (à ajouter). Ses prérequis varient selon la version (8.5, 8.6, 8.9).
- Ajouts possibles : fusion des incidents XDR (Closed: Merged) ; Run Workflows exige un workflow validé et une cible dans le groupe Automation.
- La page du menu pivot XDR écrit « Secure Client », probablement pour Secure Endpoint.
Pour la relecture humaine : chevauchements par combinaison avec les questions d'examen blanc scor-6b-vis-* et scor-6c-spl-*.
- FIX-scor-bank-endpoint :
- L'intervalle de polling MDM vaut 240 min (plage 15-1440) de façon cohérente dans le chapitre Secure Access d'ISE 3.3. Le champ de 3600 s appartient aux réglages SNMP : la « contradiction d'unités » relevée par Q-scor-6a n'en est pas une. Les questions restent quand même indépendantes de cette valeur.
- `scor-5c-etd-ms-allow-list-verdicts` garde son identifiant mais teste désormais les règles de contournement (bypass rules).
Pour la relecture humaine, deux paires de quasi-doublons gardées parce que leurs objectifs diffèrent :
- exploit-prevention-event (5.1.1 et 5.6.1) ;
- low-prevalence (5.1.1 et 5.6.1).
- FIX-scor-bank-network : ces points restent ouverts ; aucune réponse n'en dépend.
- Ports RADIUS par défaut : la page RADIUS 9300 17.15 se contredit (1645/1646 d'un côté, 1812/1813 de l'autre).
- L'état par défaut de sysopt permit-vpn n'a pas été trouvé.
- `test aaa` : le message PARSER-5-HIDDEN de la note 220919 affiche `test platform-aaa group`.
- Codes d'échec ISE tirés du guide ISE 1.0.
- Le repli DTLS est déduit.
Pour la relecture humaine : la décision `switchport mode access` est partagée entre deux questions.
- FIX-scor-bank-access :
- Les sections profiler de la page Asset Visibility d'ISE 3.4 restent illisibles (WebFetch tronque la page, curl reçoit 403). Les faits sur le profiler sont laissés tels que les auteurs des lots Q-scor-6a et 6b les ont écrits.
- Non confirmés : l'avertissement de Cisco sur Process Host Lookup, la définition de MAC_in_SAN, les pages Talos (403).
- Le fichier contient 47 fichiers modifiés ; le rapport de l'agent en annonce 48.
- La question scor-6c-duo-cii-trust-monitor traite du remplacement de Trust Monitor par Cisco Identity Intelligence. Trust Monitor n'y est jamais une bonne réponse.
- FIX-scor-bank-cloud :
- La page Event Hub de l'add-on Microsoft Cloud Services se contredit. Une note de limitation s'oppose au passage à l'échelle horizontal possible depuis la version 5.0.0. La question `scor-3c-eventhub-two-forwarders` a été réécrite sur la base du texte 5.x (Blob Checkpoint Store).
- Pour FIX-scor-course ch33 : vérifier la phrase « all inputs on one heavy forwarder » et le quiz 33.
- Les URL OWASP CICD-SEC redirigent vers owasp.github.io, hôte non accepté (gardées telles quelles, comme décidé plus tôt).
- Les tenant restrictions de Secure Access ne reposent que sur le data sheet.
- Orchestrateur : tous les quiz SCOR (27) et toutes les corrections de banque SCOR (6) sont terminés. J'ai retiré FIX-scor-course de cisco4hold.txt et lancé ses trois parties en parallèle.
- FIX-scor-course-3 : les huit chapitres 51 à 64 dépassent la cible de 2 200 mots (2 317 à 2 719, balisage compris) après les ajouts demandés. Non confirmés, laissés tels quels :
- le mode de conviction Files par défaut ;
- la copie des actions de la politique de base par les exceptions ETD ;
- les prérequis de Run Workflows ;
- le type de CoA d'une quarantaine ANC et le port CoA par défaut du switch (l'exemple fixe désormais `port 1700`).
- FIX-scor-course-2, points non confirmés laissés tels quels (voir le rapport) :
- PDF des benchmarks CIS : non lus.
- Ports RADIUS : la page Cisco se contredit.
- Source du tunnel de la VTI dynamique : facultative ou obligatoire selon la section ; le chapitre ne tranche plus.
- Contrôles partagés AWS : pris sur une page non acceptée.
- Page Event Hub : les deux textes contradictoires sont cités.
- Limite de 10 Ko du modèle EDM : introuvable, retirée du chapitre et du quiz 43.
- Bornes des scores de risque Investigate : partagées entre deux tranches.
Chapitres au-dessus de 2 200 mots : 26, 31, 33, 34, 41 (≈ 2 760), 42 (≈ 2 810) et 43.
- FIX-scor-course-1 :
- Les définitions de pretexting, tailgating et quishing ne figurent sur aucun hôte accepté ; elles ont été retirées du chapitre 11. J'ai vérifié qu'aucune question de la banque ni aucun quiz n'utilise ces termes.
- ML-KEM : seule la ligne d'exemple `pqc mlkem1024 optional` est citée.
- Le nombre de PIN SAFE reste ouvert.
- Chapitres au-dessus de 2 200 mots : 11, 14 et 15 (environ 2 310 à 2 420).
- Contrôles finaux (orchestrateur, 15/12/2026), tous sans problème :
- ENARSI : 684 questions, 23 chapitres, 22 quiz, 45 objectifs sur 45, 591 questions distinctes vues en 10 examens simulés.
- SCOR : 1 102 questions, 28 chapitres, 27 quiz, 47 objectifs sur 47, 991 questions distinctes vues.
- content:check sans erreur ; vitest : 538 réussis, 52 ignorés.
- Test du seed sur une base jetable : les deux certifications se chargent inactives ; le second passage ne change rien ; la base a ensuite été supprimée.
- Point reporté de la PR #57 (revue automatique, remarque mineure) : dans l'explication de l'option d de `scor-5c-ev-ioc-timing`, la phrase « compromises are by definition activity that was not quarantined » est retirée. L'explication s'en tient au guide Secure Endpoint : les facteurs qui déclenchent une compromission ne se limitent pas aux fichiers mis en quarantaine. Réponse inchangée.
