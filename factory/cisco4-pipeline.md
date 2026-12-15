# Cisco wave 4 — CCNP Enterprise concentration (300-410 ENARSI) and CCNP Security core (350-701 SCOR)

Started 2026-12-15 (owner: "Continue avec les certifications suivantes. Agis en autonomie et prends les décisions qui te semblent pertinentes."). Choice: ENARSI, the most taken CCNP Enterprise concentration exam, which with ENCOR (wave 3) earns CCNP Enterprise; SCOR, the core exam of CCNP Security, the most taken CCNP exam after ENCOR, which alone earns Cisco Certified Specialist – Security Core and is the CCIE Security qualifying exam. Both run in parallel.

## Decisions
- Same choices as the CCNA and ENCOR (owner, 2026-12-07): realistic mock exams (bank ≈ questionCount max × 10 × 1.05), pass threshold 80 % (Cisco publishes pass/fail only), all or nothing, types single/multi/dragdrop/ordering.
- Version: the newest version announced by Cisco, once R-cisco-7 (ENARSI) and R-cisco-8 (SCOR) have confirmed it.
- Queue `factory/cisco4queue.txt`, hold `factory/cisco4hold.txt`; same task generator (`factory/cisco_tasks.py`, `WAVE` maps both codes to this file).

## Runs
| Run | Result |
|---|---|
| R-cisco-7, R-cisco-8 (research) | launched 2026-12-15 |
| Orchestrator | wave 4 set up (ENARSI + SCOR); cisco_tasks.py: TODAY 2026-12-15, enarsi uses the IOS XE network rules, WAVE map for pipeline files. Owner decision delegated (2026-12-15): ENCOR chapter 44 now says the AI Assistant processes and stores customer content mainly in the United States (source: Cisco Catalyst Center AI Assistant article, as read by QZ-encor-44) |
| R-cisco-7 (research) | done 2026-12-15: ENARSI v1.1 (2025 text revision: telemetry and IPFIX added, NetFlow v5 removed, Catalyst Center name), no new version announced; 4 domains 35/20/20/25 %, 90 min, English and Japanese, US$300; question count and pass score not published; 'infrastructure automation' in the description but in no domain. A-enarsi launched (questionCount 55-65 hypothesis, bank 683) |
| R-cisco-8 (research) | done 2026-12-15: SCOR v2.0 (first major revision, first test 2026-08-27, v1.1 retired 2026-08-26), no newer version announced; 6 domains 20/25/15/10/15/15 %, 47 topics without sub-items, 120 min, English and Japanese, US$400; question count and pass score not published; content security (ESA/WSA/Umbrella) gone, Secure Access, cloud, AI/LLM and Splunk added. A-scor launched (questionCount 95-105 hypothesis as ENCOR, bank 1103) |

## Review / FIX notes
