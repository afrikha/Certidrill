# Cisco wave 16 — 350-501 SPCOR and 300-510 SPRI (CCNP Service Provider)

Set up on 2026-12-23, during the correction passes of wave 15, on the owner's instruction "continue avec la vague suivante, ne t'arrête plus, ne fais plus attention aux crédits". Choice: the next two exams of the order in `factory/reports/R-cisco-19.md`, section 4. SPCOR is the core exam of CCNP Service Provider and SPRI its routing concentration: together they give the whole certification.

## Decisions
- Same choices as the previous waves (owner, 2026-12-07): realistic mock exams (bank ≈ questionCount max × 10 × 1.05), pass threshold 80 % (Cisco publishes pass/fail only), all or nothing, types single/multi/dragdrop/ordering, English only.
- Version: the one confirmed by R-cisco-32 (SPCOR) and R-cisco-33 (SPRI). Both exams are at v1.1 since 2024-09-20 and Cisco reviews the track each year: if a new version or a retirement is announced, change the choice before the architect step.
- No commercial AI model name in the content.
- An answer never rests on a deduction about a product: the deciding fact is on an official page, or in the stem.
- At most 10 agents at once, wave 15 included. A pull request is opened only when the owner asks for it.

## Runs
| Run | Result |
|---|---|
| Orchestrator | wave 16 set up |
| Orchestrator (tâches R) | tâches R-cisco-32 et R-cisco-33 écrites |
| R-cisco-33 (SPRI) | v1.1 seule version (depuis le 20/09/2024), 90 min, anglais seulement, 77 objectifs ; IOS XR 26.4.1 actuel ; phantom RP sans page Cisco ; un écart de lecture sur www.cisco.com ; à revérifier avant publication (trimestre de publication de la filière) |
| R-cisco-32 (SPCOR) | v1.1 seule version (depuis le 20/09/2024), 120 min, anglais seulement ; « BGP prefix suppression » et « Traceback » non définis par Cisco ; PBB et Telnet retirés d'IOS XR ; chemins ETSI, IEEE, O-RAN et 3GPP ajoutés ; deux écarts de lecture sur www.cisco.com |
| A-spri | 4 domaines, 77 objectifs, 36 chapitres (dont 00 ; deux chapitres scindés par l'orchestrateur), banque de 683 prévue ; RPKI : comportement par défaut différent entre IOS XR et IOS XE ; plusieurs pages IOS XR à ouvrir avant d'écrire |
| A-spcor | 5 domaines, 99 objectifs, 44 chapitres (dont 00), banque de 1 103 prévue ; LPTS actif sans configuration mais débits réglables ; une lecture www.cisco.com non isolée |
| C-spri-9 (46 à 49) | 4 chapitres ; plusieurs couleurs sur IOS XR non documentées : le nommer d'après la RFC 9256 ou IOS XE ; une lecture www.cisco.com non isolée |

## Review / FIX notes
