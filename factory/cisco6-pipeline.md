# Cisco wave 6 — CCNP Automation core (350-901) and CCNP Enterprise SD-WAN concentration (300-415 ENSDWI)

Started 2026-12-15, after wave 5 was merged (PR #58), under the owner's standing instruction "Continue jusqu'à atteindre 50% de consommation du crédit hebdomadaire" (last figure given: "15% consommé", before wave 5) and the delegated choice ("Agis en autonomie et prends les décisions qui te semblent pertinentes"). Choice: 350-901, the core exam of the professional automation track (DevNet Professional, renamed CCNP Automation if R-cisco-11 confirms it), the natural next step after `ccna-auto`; 300-415 ENSDWI (Catalyst SD-WAN), one of the most taken CCNP Enterprise concentrations, next to ENCOR and ENARSI. Both run in parallel.

## Decisions
- Same choices as the CCNA, ENCOR, ENARSI, SCOR, SISE and DCCOR (owner, 2026-12-07): realistic mock exams (bank ≈ questionCount max × 10 × 1.05), pass threshold 80 % (Cisco publishes pass/fail only), all or nothing, types single/multi/dragdrop/ordering.
- Version: the newest version announced by Cisco, once R-cisco-11 (350-901) and R-cisco-12 (ENSDWI) have confirmed it. The 350-901 code (`autocor` or `devcor`) follows the acronym Cisco uses today.
- Queue `factory/cisco6queue.txt`; same task generator (`factory/cisco_tasks.py`, `WAVE` maps both codes to this file).
- `ensdwi` follows the IOS XE checking rule (WAN Edge configuration in IOS XE Catalyst SD-WAN releases).

## Runs
| Run | Result |
|---|---|
| Orchestrator | wave 6 set up (350-901 + ENSDWI). R-cisco-11 and R-cisco-12 launched |

## Review / FIX notes
