# Cisco wave 11 — 300-740 SSCA (CCNP Security) and 300-440 ENCC (CCNP Enterprise)

Set up on 2026-12-22, during the correction passes of wave 10, on the owner's instruction "continue avec la vague suivante, ne t'arrête plus, ne fais plus attention aux crédits". Choice: numbers 3 and 4 of the order in `factory/reports/R-cisco-19.md`, section 4.

## Decisions
- Same choices as the previous waves (owner, 2026-12-07): realistic mock exams (bank ≈ questionCount max × 10 × 1.05), pass threshold 80 % (Cisco publishes pass/fail only), all or nothing, types single/multi/dragdrop/ordering, English only.
- Version: the one confirmed by R-cisco-22 (SSCA) and R-cisco-23 (ENCC). If one of the exams is being retired, replace it before the architect step.
- No commercial AI model name in the content.
- An answer never rests on a deduction about a product: the deciding fact is on an official page, or in the stem.
- At most 10 agents at once, wave 10 included. A pull request is opened only when the owner asks for it.

## Runs
| Run | Result |
|---|---|
| Orchestrator | wave 11 set up ; R-cisco-22 et R-cisco-23 lancés |
| R-cisco-23 (ENCC) | v1.0 confirmée (texte de juillet 2025, renommée « Secure Cloud Connectivity »), aucune nouvelle version ; hôtes ajoutés à lib/vendors.ts ; tâche A-encc écrite |
| R-cisco-22 (SSCA) | v2.0 confirmée (depuis le 27/08/2026, ex-SCAZT), aucune nouvelle version ; hôtes ajoutés à lib/vendors.ts ; tâche A-ssca écrite |
| A-encc | 5 domaines, 38 objectifs, 29 chapitres, 683 questions prévues ; tâches de rédaction générées ; chapitre 41 commun aux trois clouds |
| A-ssca | 5 domaines, 44 objectifs, 29 chapitres, 683 questions prévues ; tâches de rédaction générées |
| C-encc-2 | chapitres 14, 15, 21, 22 (au plus 2 200 mots) ; SLA Direct Connect vérifié sur la page d'AWS ; syntaxe du shaper du chapitre 22 à revoir au FIX |
| C-encc-1 | chapitres 00, 11, 12, 13 (au plus 2 200 mots) ; aucune page ne définit « SDCI regional cross-connect » : le chapitre 13 dit le sens retenu |
| C-encc-3 | chapitres 23, 24, 31, 32 (au plus 2 200 mots) ; un tableau du chapitre 23 réparé |
| C-ssca-1 | chapitres 00, 11, 12, 13 (au plus 2 200 mots) ; un lot de pages téléchargé avec un User-Agent de navigateur, sans refus d'accès à contourner ; consigne précisée pour la suite |
| C-encc-4 | chapitres 33 à 36 (au plus 2 195 mots) ; configurations vers Azure et Google Cloud assemblées à partir des paramètres du fournisseur, non essayées sur un routeur |
| C-encc-5 | chapitres 37, 41, 42, 43 (au plus 2 195 mots) ; le chapitre 41 traite les trois clouds sans dépasser la cible |
| C-encc-6, C-encc-8 | chapitres 44, 45, 46, 51 et 56 (au plus 2 195 mots), même réseau d'exemple dans 44, 45, 46 et 56 |
| C-encc-7 | chapitres 52 à 55 (au plus 2 193 mots) ; cours ENCC complet, 29 chapitres, check-cert 0 problème |
| C-ssca-3 | chapitres 24, 25, 26, 31 (au plus 2 195 mots) ; aucun ordre donné pour le renouvellement du certificat SAML, les pages Cisco se contredisent |

## Review / FIX notes
- ENCC, points of A-encc for all writers: "active-active needs two tunnels and BGP" is not a general rule (Azure requires BGP with several on-premises devices; on AWS, ECMP needs BGP and a transit gateway; HA VPN always uses BGP). GRE to a native cloud endpoint is confirmed for AWS Transit Gateway Connect only, carried by a VPC or Direct Connect attachment, not by the internet; GRE to Cisco Secure Access is not confirmed. FedRAMP vocabulary is changing: test the principle, not the words. Network ACLs (stateless) exist on the AWS side only. AWS MTU values and default DH groups are given in the stem.
- SSCA, points of A-ssca for all writers: standard and Verified Duo Push are not phishing-resistant, Duo Mobile Push with Bluetooth proximity verification is, so the stem says which push. The HTTP/2 fallback when QUIC is blocked is only on a Cisco blog: no question depends on it unless the stem gives it. No question on overlapping subnets behind resource connectors, on the package that contains the selective proxy, or on managed against registered device without the definition in the stem. The CISA model is read on Microsoft Learn (cisa-zero-trust-maturity-model-intro), because www.cisa.gov refuses automated access. Secure Workload: a flow counts as dropped only when an agent reports it.
- C-encc-1: no question asks what "SDCI regional cross-connect" means (no page defines it), the speed of a hosted virtual interface, whether the speed of a hosted connection can change, or how many transit gateways fit a Direct Connect gateway (sources disagree). "No transit virtual interface on a hosted VIF" is written on the Megaport page: name Megaport in the stem.
- C-encc-3: AWS publishes 1,399 bytes on its requirements page and 1,422 to 1,446 by algorithm on its best practices page, so a question states the MTU. "Inbound connectivity to the internet" (2.4) is read as sessions opened from the internet. Bank questions use the example values of chapters 31 and 32 only with other addresses and names.
- C-ssca-1: compare the Secure Access statements of SSCA chapter 00 (default rules, DLP rule types, AI Access against AI Defense, client-based against browser-based) with chapters 33, 34, 43 and 49 in the course FIX pass. "Multi-cloud defense" (1.3.b) covers the idea and the product Cisco Multicloud Defense. A question on ATT&CK never rests on the old or new tactic name alone.
- C-encc-4: no Cisco guide covers IOS XE to Azure VPN Gateway or HA VPN, so those configurations combine the provider parameters and the 17.x syntax. No question asks when a PFS mismatch shows on Azure, the exact Azure MSS, the format of the Secure Access tunnel ID, whether Secure Access needs ebgp-multihop, or ECMP with NAT mappings. "GRE is not documented" for Azure VPN Gateway, HA VPN and Secure Access, not "refused". FIX pass: confirm "set interface Tunnel1 Tunnel2" (chapter 35) on a Cisco page.
- C-encc-5, no question on: templates or policy groups for Cloud OnRamp for SaaS; the default metric of default-information originate; the maximum number of Secure Access tunnel pairs in SD-WAN Manager (4, 8 or 10 according to the page); traffic when all SSE tunnels are down without Fallback to Routing; Azure SKU scale edits; AWS GovCloud; Google Cloud tags over several regions. vQoE is a display, not a selection criterion. Give the 1 Gbps per Secure Access tunnel in the stem.
- C-encc-6 and C-encc-8, no question on: the firewall default for traffic inside one zone without a zone pair; the direction or the zone seen with export-to; the order between send-path-limit and an outbound policy; the default AWS DPD timeout (40 s or 30 s according to the page); how the tool shows several SLA class indexes; firewall counters for asymmetric sessions. North/south and east/west as the course defines them (chapter 44) are given in the stem when they decide. The thresholds, queue shares and preferences of the course example are not Cisco values.
- C-encc-7, no question on: a debug line of IKEv2 on IOS XE (none was found on a Cisco page: quote the RFC 7296 notification); a "Down" line of show endpoint-tracker; what AWS does above its route quota; which side starts BGP on Azure with APIPA beyond "the on-premises router must be able to initiate"; the number of Azure hubs per region. The meaning of UP-IDLE rests on an old command reference: FIX pass to confirm it. BFD failures toward a cloud gateway follow the OMP and TLOC rules of ENSDWI.
- C-ssca-3, no question on: the order of the renewal of the Secure Access service provider certificate (Cisco pages disagree); a grace period or an Any/All agent choice in VPN posture profiles; the C: drive check for zero trust; how a native mobile application opens the login page; Duo editions; the directory synchronization interval; what happens to open sessions after active: false.
