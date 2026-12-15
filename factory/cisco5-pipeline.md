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

## Review / FIX notes
- DCCOR hosts: none added. The optional registry.terraform.io renders its docs with JavaScript (not readable by WebFetch) and the Cisco Terraform providers are readable under github.com/ciscodevnet/ (accepted path); www.powershellgallery.com and 1.ieee802.org are also optional, not added. developer.cisco.com doc pages redirect to the DevNet home page (2026-12-15): cite the cisco.com NX-OS Programmability Guide 10.6(x) and the APIC REST API Configuration Guide instead.
- SISE MnT failover: Q-sise-1a found that two ISE 3.5 guides disagree on whether the secondary MnT node is promoted automatically; no correct answer may depend on it.
- Orchestrator slip: the Q-sise-1a commit (git add of the whole architecture folder) also took 20 sise-1b-* files that Q-sise-1b was still writing; their final versions come with the Q-sise-1b commit. Later commits add batch files by prefix.
- For FIX-sise-course: chapter 11 (line ~120 and ~128) states that the secondary MnT is not promoted automatically, following the ISE 3.5 Administrator Guide while the Installation Guide says the opposite; reword to state the documented manual role change without asserting either side, or cite both guides.
- SISE Extra Small VM and ZTP: Cisco pages disagree on which personas an Extra Small VM may run (install guide: PSN only; performance guide: ISE Lite standalone), and the ZTP configuration keys are not documented for 3.5; no correct answer may depend on either.
- SISE posture cache: Cisco gives two maximums for Cache Last Known Posture Compliant Status (200 days in tech note 222876, 30 days in the ISE 3.5 guide); no correct answer may depend on the maximum.
- SISE identity source sequences: the ISE guide words the stop rule two ways (first match where the user is found vs. 'until the authentication succeeds'); the RADIUS token 'reject as User Not Found' GUI label was not seen (sise-2a-mfa-token-reject-sequence describes the setting). FIX-sise-bank-policy checks both.
- SISE RADIUS probe default: the ISE 3.5 guide says the RADIUS probe runs by default (chapter 42 follows it); a Cisco Live session (not an accepted source) says it is off since 3.3. No correct answer may depend on the RADIUS probe default; FIX-sise-bank-profiler and FIX-sise-course check it.
