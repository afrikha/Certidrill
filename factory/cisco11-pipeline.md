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
| C-ssca-2 | chapitres 14, 21, 22, 23 (au plus 2 200 mots) ; comportement de la révocation dans Secure Access non documenté, laissé hors des questions |
| C-ssca-4 | chapitres 32 à 35 (au plus 2 197 mots) ; guide utilisateur AI Defense illisible, le chapitre 33 s'appuie sur la fiche technique et l'architecture AI PODs |
| C-ssca-5 | chapitres 36, 41, 42, 43 (au plus 2 196 mots) ; étapes d'application de Secure Workload tirées d'extraits de recherche, à confirmer en FIX |
| C-ssca-6 | chapitres 44 à 47 (au plus 2 199 mots) ; sous-réseaux identiques derrière des connecteurs confirmés par Cisco si la ressource est définie et appelée par son FQDN |
| Q-encc-1b | 48 questions, 0 problème |
| Q-encc-5a | 40 questions, 0 problème |
| Q-encc-1a | 54 questions, 0 problème |
| Q-encc-2a | 56 questions, 0 problème |
| Q-encc-3a | 62 questions, 0 problème |
| Q-encc-3b | 52 questions, 0 problème |
| C-ssca-7, C-ssca-8 | chapitres 48, 49, 51, 52, 53 (au plus 2 194 mots) ; cours SSCA complet, 29 chapitres, check-cert 0 problème |
| Q-encc-4a | 41 questions, 0 problème |
| Q-encc-4c | 23 questions, 0 problème |
| Q-ssca-1a | 33 questions, 0 problème |
| Q-encc-2b | 46 questions, 0 problème |
| Q-encc-4b | 61 questions, 0 problème |
| Q-encc-5c | 48 questions, 0 problème |
| Q-ssca-2b | 40 questions, 0 problème |
| Q-ssca-1b | 35 questions, 0 problème |
| Q-encc-3c | 57 questions, 0 problème |
| Q-encc-4d | 46 questions, 0 problème |
| Q-ssca-2a | 59 questions, 0 problème |
| Q-ssca-2c | 38 questions, 0 problème |
| Q-encc-5b | 49 questions, 0 problème |
| Q-ssca-3a | 46 questions, 0 problème |
| Q-ssca-3b | 55 questions, 0 problème |
| Q-ssca-3d | 49 questions, 0 problème |
| Q-ssca-3c | 55 questions, 0 problème |
| Q-ssca-4d | 37 questions, 0 problème |
| Q-ssca-4b | 41 questions, 0 problème |
| Q-ssca-4e | 41 questions, 0 problème |
| Q-ssca-4c | 39 questions, 0 problème |
| Q-ssca-4a | 47 questions, 0 problème |
| Q-ssca-5a | 36 questions, 0 problème |
| QZ-encc-11 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-encc-21 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-encc-22 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-encc-41 | 10 (dragdrop 1, multi 1, single 8), 0 problème |
| QZ-encc-51 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-ssca-11 | 10 (dragdrop 1, multi 3, single 6), 0 problème |
| Q-ssca-5b | 32 questions, 0 problème |
| QZ-encc-12 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-encc-13 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-encc-23 | 10 (dragdrop 1, multi 2, single 7), 0 problème |
| QZ-encc-35 | 10 (dragdrop 1, multi 2, single 7), 0 problème |
| QZ-ssca-12 | 10 (dragdrop 1, multi 3, single 6), 0 problème |
| QZ-ssca-21 | 10 (dragdrop 2, multi 2, ordering 1, single 5), 0 problème |
| QZ-ssca-31 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-encc-14 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-encc-24 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-encc-36 | 10 (dragdrop 1, multi 3, ordering 1, single 5), 0 problème |
| QZ-encc-42 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-encc-43 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-encc-52 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-ssca-13 | 10 (dragdrop 1, multi 2, single 7), 0 problème |
| QZ-ssca-14 | 10 (dragdrop 1, multi 3, single 6), 0 problème |
| QZ-ssca-22 | 10 (dragdrop 2, multi 2, ordering 1, single 5), 0 problème |
| QZ-ssca-23 | 10 (dragdrop 2, multi 2, ordering 1, single 5), 0 problème |
| QZ-ssca-32 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-ssca-41 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-encc-15 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-encc-37 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-encc-44 | 10 (dragdrop 1, multi 2, single 7), 0 problème |
| QZ-encc-53 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-ssca-24 | 10 (dragdrop 2, multi 2, ordering 1, single 5), 0 problème |
| QZ-ssca-33 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-ssca-42 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-encc-31 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-encc-32 | 10 (multi 4, ordering 1, single 5), 0 problème |
| QZ-encc-33 | 10 (dragdrop 1, multi 3, ordering 1, single 5), 0 problème |
| QZ-encc-34 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-encc-45 | 10 (dragdrop 1, multi 3, ordering 1, single 5), 0 problème |
| FIX-encc-bank-design | 102 questions relues, 10 corrigées, 0 problème ; aucun point décisif en suspens |
| QZ-encc-46 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-encc-54 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-ssca-25 | 10 (dragdrop 2, multi 2, ordering 1, single 5), 0 problème |
| QZ-ssca-26 | 10 (dragdrop 2, multi 2, ordering 1, single 5), 0 problème |
| QZ-ssca-34 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-ssca-43 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-ssca-46 | 10 (dragdrop 1, multi 3, ordering 1, single 5), 0 problème |
| QZ-encc-55 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-ssca-44 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-ssca-47 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| FIX-encc-bank-architecture | 102 questions relues, 12 modifiées dont une réponse fausse (encc-1a-gcp-scale-gateway), 0 problème |
| QZ-ssca-45 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-ssca-48 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-ssca-51 | 10 (dragdrop 1, multi 2, single 7), 0 problème |
| QZ-ssca-52 | 10 (dragdrop 1, multi 2, single 7), 0 problème |
| QZ-ssca-53 | 10 (dragdrop 1, multi 2, single 7), 0 problème |
| QZ-ssca-35 | 10 (dragdrop 1, multi 2, single 7), 0 problème |
| QZ-ssca-36 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-encc-56 | 10 (dragdrop 1, multi 1, single 8), 0 problème |
| QZ-ssca-49 | 10 (dragdrop 1, multi 3, ordering 1, single 5), 0 problème |
| FIX-encc-bank-operation | 137 questions relues, 11 corrigées, 0 problème |
| FIX-encc-bank-ipsec | 171 questions relues, 30 fichiers modifiés (2 quasi-doublons réécrits), 0 problème |
| FIX-encc-bank-sdwan | 171 questions relues, 12 corrigées et 72 titres de référence complétés, 0 problème ; banque ENCC terminée |
| FIX-ssca-bank-identity | 137 questions relues, 7 corrigées, 0 problème |
| FIX-ssca-bank-concepts | 68 questions relues, 10 titres de référence complétés, 0 problème |
| FIX-ssca-bank-operations | 68 questions relues, 2 corrigées dont 1 quasi-doublon réécrit, 0 problème |
| FIX-ssca-bank-policies (3c, 3d) | 104 questions relues, 7 corrigées et 49 titres de référence complétés, 0 problème |
| FIX-ssca-bank-access (4d, 4e) | 78 questions relues, 10 corrigées, aucune réponse fausse, 0 problème |
| FIX-ssca-bank-policies (3a, 3b) | 101 questions relues, 22 fichiers modifiés dont 6 questions réécrites, 0 problème |
| FIX-encc-course (00–24) | 9 chapitres et 1 question de quiz corrigés, 0 problème |
| FIX-encc-course-2 (31–37) | 7 chapitres et 1 question de quiz corrigés, 0 problème |
| FIX-ssca-course (00–26) | 10 chapitres corrigés, 0 problème |
| FIX-ssca-bank-access-1 (4a, 4b, 4c) | 127 questions relues, aucune mauvaise réponse ; 7 corrigées, titres de références complétés dans 81 autres ; 0 problème |
| FIX-encc-course-4 (51–56) | 6 chapitres et 3 quiz corrigés ; 0 problème |
| FIX-encc-course-3 (41–46) | 6 chapitres et 1 quiz corrigés ; 0 problème |
| FIX-ssca-course-4 (47–49, 51–53) | 6 chapitres et 3 quiz corrigés (chapitres de 2 368 à 2 743 mots, resserrage demandé pour 49, 51, 53) ; 0 problème |
| FIX-ssca-course-4, resserrage | chapitres 49, 51 et 53 ramenés à 2 447 mots au plus ; 0 problème |
| FIX-ssca-course-3 (41–46) | 6 chapitres et 1 quiz corrigés ; 0 problème |
| FIX-ssca-course-2 (31–36) | 6 chapitres et 2 quiz corrigés ; 0 problème |
| Clôture vague 11 | contrôles, examens simulés, tests et deux chargements réussis ; docs/SPECS-CISCO-11.md |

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
- C-ssca-2, no question on: the default length of the Verified Duo Push code (3 or 6 according to the page); Duo Desktop authentication as phishing-resistant or not; how Secure Access behaves when the revocation server cannot be reached, or the order of OCSP and CRL; the renewal of a SAML enrollment in ZTA; the exact keyword of the Tetragon monitoring mode; default values of the vSphere virtual switch security policy; how often CII recalculates the trust level. A question on the user trust profile shows the profile: the settings of the table in chapter 21 are an example.
- C-ssca-4, no question on: DLP with an "Any" private destination; the ranking of the Cisco IPS signature lists; names of individual AI Defense guardrails or rules (its user guide could not be read: only the three families, the four components and gateway or API are sourced); a monitor-only mode of AI semantic inspection; the Meraki default action of site-to-site outbound rules; Secure Workload when the agent loses its connection or when a workload leaves a CVE filter; the enforcement mechanism for Linux Kubernetes pods. AI supply chain and MCP functions exist in both products: the stem says whether a user downloads or a developer integrates. FIX pass: try the AI Defense user guide again for chapter 33.
- C-ssca-5, no question on: a flow dropped by the network but allowed by the analyzed policies; the exact stages of the Secure Workload enforcement wizard and the v*/p* names (search extracts only: a question may use "return to an earlier version"); which rule wins when several Real Time DLP rules match one transfer; notification pages with a certificate signed by the corporate CA (Cisco pages disagree); SSO needing decryption outside SAML on networks; the list of platforms with the Delete action. Encrypted DNS category: its role is given in the stem. FIX pass: say the same thing in chapters 35 and 36 about the catch-all that applies to a workload (most specific scope with policies / lowest-priority enforced workspace), and read the enforcement section on an opened page.
- C-ssca-6, no question on: an Allow rule with an app risk profile; header insertion as the tenant control mechanism outside Microsoft 365; PFS or the dpd line toward Secure Access; private access through Catalyst SD-WAN automatic tunnels; hub mesh and default routes of spokes in early access (Meraki); whether a VPN user has to reconnect after a compliant posture result, or the CoA type; RADIUS attributes other than the downloadable ACL and the redirection; SGTs as destinations. Overlapping subnets behind connectors: only when the resource is defined and accessed by FQDN, and the stem says so.
- Q-encc-1b, for the FIX pass: reread the page behind encc-1b-csp-m365-ips-decrypt (note of October 2024), encc-1b-sdci-second-pair, encc-1b-csp-tenant-control and encc-1b-csp-reserved-ip-scope. The report lists 10 chapter corrections (13, 14, 15), and settles the point on tenant restrictions of chapter 15: tenant controls need decryption in Secure Access.
- Q-encc-1a, 2a, 3a and 5a reviewed by samples (50 questions read, no answer to correct). For the FIX pass: (1) chapter 22 cites a page that excludes IPsec for qos pre-classify: find another source or limit the sentence to GRE; (2) chapter 33, row "Router with a VTI, Enabled, Mismatch" to rewrite as "Not suitable: Azure proposes prefix pairs when it initiates"; (3) chapter 52, the PFS mismatch on Azure at the start or at the rekey, and the third column of the Google status table; (4) look for a 17.x page for transport connection-mode passive (encc-3a-az-apipa-passive), esp-sha256-hmac (encc-3a-az-match-policy) and responder-only with IKEv2 (encc-5a-azure-nat-responder-only); (5) bank pass: compare the close pairs listed in the reports of 1a, 2a and 3a, and 3b/3c with 3a; (6) chapters 11, 12, 21, 22, 34 and 53: additions listed in the reports.
- Q-encc-3b reviewed by samples (12 read, no answer to correct). For the FIX pass: chapter 31, "One VPC network per interface" is outdated for Google Cloud (several interfaces in one VPC network are accepted if it also contains nic0); chapter 35, add the client-reachable prefixes (Secure Access returns only RFC 1918 destinations by default).
- C-ssca-7 and C-ssca-8, no question on: the HTTP/2 fallback of ZTA when QUIC is blocked, unless the stem gives the behavior; whether the ThousandEyes module is installed by default; fine distinctions between ZTA flow event names; Security Insights as if it were always present; the experience score thresholds without the value in the exhibit; the list of webhook authentication methods; the exact API scopes for XDR; an event schema. Diagnosis tables of 48, 51, 52 and 53 are method, not product statements: the exhibit must hold the evidence.
- Q-encc-4a reviewed by samples (10 read, no answer to correct). For the FIX pass: chapter 41, check "a cloud gateway and an interconnect gateway must use the same configuration method" against the AWS page (SDCI cloud gateways and configuration groups from 20.15.1), and add the facts of the table in Q-encc-4a.md that an exam item can need (existing transit gateway settings, PAYG limits, detach before delete, Auto VNets only in a rebalance, no static default route toward a secured hub).
- Q-encc-4c reviewed by samples (6 read, no answer to correct). For the FIX pass: chapter 44, the six additions listed in Q-encc-4c.md (renaming a rule resets sessions, reclassification within ten packets, no zone with interfaces of different VPNs, DNS rule for an FQDN, deployment refused when a zone names a VPN that the router lacks, zone pair for shared routes per tech note 217758). encc-4c-partner-two-parts: reread the tech note for the direction. Compare 4c with 4b, 4d and the 5.4 questions of 5c.
- Q-ssca-1a reviewed by samples (8 read, no answer to correct). For the FIX pass: chapter 13, limit the sentence on permissions boundaries to identity-based policies, and add the cross-account rule, deny assignments that users cannot create, tags against service accounts on Google Cloud, external ID and Workload Identity Federation; chapter 11, add the first candidate and the reporting-only mode of NIST SP 800-207 (7.3.3 to 7.3.6).
- Q-encc-2b reviewed by samples (10 read, no answer to correct). For the FIX pass: chapters 23 and 24, the ten corrections or additions of Q-encc-2b.md, first the evaluation order of Google Cloud firewall policies (regional system policies) and the place of the blackhole route (table associated with the spokes). encc-2b-aws-same-prefix-dx-and-vpn: the route preference is documented, the repair is deduced from it; put it in the priority list for the human review.
- Q-encc-4b reviewed by samples (11 read, no answer to correct). For the FIX pass: chapters 42 and 43, the additions listed in Q-encc-4b.md; reread the jitter defaults of the SIG tracker profile (20, 30 or 80 ms) before keeping the sentence of chapter 42. Two points are in no batch: DNS and HTTPS on the self zone for a Secure Access integration, and the tunnel group left in Secure Access; the quiz of chapter 42 can take them.
- Q-encc-5c reviewed by samples (11 read, no answer to correct). For the FIX pass: chapters 53, 56 and 45, the facts of the table in Q-encc-5c.md (tracker modes and dampening, tunnel vrf multiplexing, DNS_ERR, existing flows after a change of action, limits of the self zone, management interface in VPN 0, protocol 89 in a data policy). prefix-list-exact and vpn-membership-reject: reread the command reference. Compare 5c with 4d and 5b.
- Q-ssca-2b reviewed by samples (10 read, no answer to correct). For the FIX pass: chapters 24 and 25, the additions listed in Q-ssca-2b.md, first: the grace period starts when the version became out of date, Linux needs LUKS on / and /home, the option for Cisco Secure Endpoint does not check that the connector runs, one integration per domain. Compare os-policy-precedence with 2a, and the audience, certificate and unsolicited response questions with 2c. windows-11-version-unseen: Windows versions to check again before publication.
- Q-ssca-1b reviewed by samples (9 read, no answer to correct; one explanation softened: vMotion data can travel in plain text). For the FIX pass: chapter 13, the sentence on Google Cloud VPC Flow Logs is outdated (separate records for dropped traffic); chapters 13 and 14, the additions listed in Q-ssca-1b.md.
- Q-encc-3c reviewed by samples (11 read, no answer to correct). For the FIX pass: chapters 36 and 37, the additions listed in Q-encc-3c.md, first: a static route with only a next-hop address can stay in the table through another route; no ECMP on a transit gateway with different customer ASNs; type 1 before type 2. encc-3c-bgp-multipath-two-asns: look for multipath-relax in a 17.x routing guide.
- Q-encc-4d reviewed by samples (10 read, no answer to correct). For the FIX pass: encc-4d-cp-second-topology-activation, put the general sentence in the stem ("according to the topology guide") or test one VPN only: the page does not treat two VPNs. Chapters 45 and 46, the additions listed in Q-encc-4d.md, first: ECMP limit of the branch routers, disjoint underlay, rewrite policy in the CLI add-on.
- Q-ssca-2a reviewed by samples (11 read, no answer to correct). For the FIX pass: chapter 23, the reason bypass_user means that a bypass code was used (read the Admin API page) and Bypass status does not skip Duo Passwordless; chapter 22, full order of a permanent removal, enrollment mode with access before login, UPN before RFC 822 name; chapter 21, scope of the dormant account check and providers of each remediation. Compare 2a with 2c. ssca-2a-zta-upn-precedence rests on one page: priority list for the human review.
- Q-ssca-2c reviewed by samples (9 read, no answer to correct). For the FIX pass: chapter 26, remove the number of groups from Entra ID (Cisco 1,000, Microsoft 200) from the table, the text and the key points, and add the points listed in Q-ssca-2c.md (connector turned off first and group names without the domain prefix, identity provider traffic outside the secure web gateway, order sign then encrypt, quarantine of an Entra ID job, effect of a deleted directory). No question on the number of groups. Synced users: 2c okta-suspended-user and 2a synced-user-disable give opposite answers on purpose (Okta against Active Directory).
- Q-encc-5b reviewed by samples (12 read, no answer to correct; the stem of probe-follows-backup-path now asks for the traffic to stay on Tunnel2, because two wrong options also stopped the oscillation). For the FIX pass: chapters 54 and 55, the additions listed in Q-encc-5b.md. Close pair to compare: 5b prefix-list-exact-match, 5c prefix-list-exact and 3c bgp-prefix-list-lengths. The ENCC bank is complete: 683 questions.
- Q-ssca-3a reviewed by samples (10 read, no answer to correct). For the FIX pass: ssca-3a-spa-dlp-transfers, read again on the page that DLP for private resources skips CSV and TXT files; chapter 32, turning decryption off globally makes the features less effective for encrypted traffic but does not end them, and the additions of Q-ssca-3a.md; chapter 33, use the Inspection API pages of developer.cisco.com (rules in a request: result in the response only, no event); chapter 31, TCP listener, disable a key before deleting it. No question on the precedence between enabled_rules and the policy (two Cisco pages disagree).
- Q-ssca-3b reviewed by samples (11 read, no answer to correct). For the FIX pass, FIRST: chapter 34, section secure-access-conditions, the sentence on decryption and rule order is the opposite of the Cisco page: the rule that depends on the URL stands on top, and a broader rule below it with decryption enabled triggers decryption, then the evaluation restarts from the top (chapter 42 is right). The quiz of chapter 34 must follow the Cisco page. Then the additions for chapters 32, 33 and 34 listed in Q-ssca-3b.md. Compare ssca-3b-url-path-decryption with the 4.2.1 batch.
- Q-ssca-3d reviewed by samples (12 read, no answer to correct). For the FIX pass: ssca-3d-concrete-policies-skipped, the remedy was seen only in a search extract: find it on an opened page or give the cause (limit of policies reached) in the stem; chapter 35, the exploit count is the number of times the CVE was seen exploited during the previous year, not a number of known exploits; chapters 35 and 36, the additions listed in Q-ssca-3d.md. The quiz of chapter 35 must not repeat quarantine-steps. The enforcement sections of the 4.0 guide cannot be read with the tool: agentless-cloud-enforcement and enforcement-readiness rest on release 3.9, priority list for the human review.
- Q-ssca-3c reviewed by samples (10 read, no answer to correct). For the FIX pass: ssca-3c-ms-aws-policy-set and ms-aws-vpc-open cite the 3.8 connectors page: reread on a 4.0 page or put them in the priority list; chapters 34 and 35, the additions listed in Q-ssca-3c.md, first: a hybrid spoke reaches its MX hub without the cloud firewall, the limits of the site-to-site firewall on the MX, IPv6 rules without geolocation on Catalyst SD-WAN, Merge and Override with the Management Center. The policies domain is complete: 205 questions.
- Q-ssca-4d reviewed by samples (10 read, no answer to correct). For the FIX pass: chapters 47 and 48, the additions listed in Q-ssca-4d.md, first: Depletion and Timed reactivation, one identity provider in several VPN profiles needs identical settings, Local LAN Access with 0.0.0.0/32, the peak of tests can stay the same with a longer interval. ssca-4d-ise-user-not-found rests on tech notes of 2024: priority list for the human review. Compare 4d with 4a and 4b.
- Q-ssca-4b reviewed by samples (9 read, no answer to correct). For the FIX pass: ssca-4b-dlp-onedrive-revoke-limit follows the table by platform (public link and organization-wide link only), while the general sentence of the same page says that all users lose access: priority list for the human review; chapter 43, limit the exam trap on Revoke Access to Google Drive and Dropbox, and complete the row; chapters 43 and 44, the additions of Q-ssca-4b.md. No question on the points where the Cisco pages contradict each other (proximity distance, length of a custom pattern, Outlook direction, Delete action, restored file, quarantine folder).
- Q-ssca-4e reviewed by samples (9 read, no answer to correct). For the FIX pass: chapter 49, the additions listed in Q-ssca-4e.md, first: enforcement modes (most specific match, multi-app match on request), decryption disables the validation of the application certificate, connector groups do not resolve names with an underscore. 4e cb-mode-multi-app and 3b most-specific-resource give opposite results on purpose. cb-quic-firewall-rule names two Cisco domains: check them again before publication.
- Q-ssca-4c reviewed by samples (10 read, no answer to correct). For the FIX pass: chapter 45, limit "no ECMP with NAT" to private access, in the table and in the key points; chapters 45 and 46, the additions listed in Q-ssca-4c.md. ssca-4c-printer-subnet-source: page 120226 says that a rule can apply to an internal network, page 120333 does not list it: look for a third page, otherwise priority list.
- Q-ssca-4a reviewed by samples (11 read, no answer to correct). For the FIX pass: chapter 42, Disable Decryption for Specific Sources and the system-provided Do Not Decrypt list concern the IPS, custom lists the web gateway only; a site that requires a client certificate must bypass the gateway; names of the two bypass entries; chapters 41 and 42, the other additions of Q-ssca-4a.md. Page titles of this batch come from the menu: check them. Close pairs to compare: list in Q-ssca-4a.md. The access domain is complete: 205 questions.
- Q-ssca-5a reviewed by samples (9 read, no answer to correct). For the FIX pass: reread on the 4.0 and 5.1 pages parent-scope-score (plain average of the descendant scopes), anomaly-rule-tuning, nvm-privacy-policy and nvm-open-transfer, which rest on extracts: otherwise priority list; chapter 14, HTTP and DNS details in Hubble need a policy with Layer 7 rules, which also restricts the traffic; chapters 13 and 51, the additions of Q-ssca-5a.md. Compare 5a with 5b (scores and dashboards).
- Q-ssca-5b reviewed by samples (9 read, no answer to correct). The SSCA bank is complete: 683 questions. For the FIX pass: chapter 52, "exported logs stay in UTC" is true for the log files in S3 only, a CSV export uses the time zone of the account (section and key points); chapters 52 and 53, the additions of Q-ssca-5b.md, first the pause of the export after 24 hours. ssca-5b-alert-action-wrong-org and ssca-5b-app-role-incidents rest on one page of the Splunk app: priority list for the human review.
- FIX-encc-bank-design reviewed (diff read). For FIX-encc-course: chapter 23, the documented method to send the regulated prefixes into the tunnel on AWS is a static route to the VPN attachment, which comes before the propagated Direct Connect route. encc-2b-aws-same-prefix-dx-and-vpn has a new correct option: one look in the human review.
- FIX-encc-bank-architecture reviewed (diff read). For FIX-encc-course: chapters 11, 13, 15 and 41, the four corrections at the end of the report. Priority list: encc-1a-azure-several-service-vpns (white paper against guide) and encc-1a-gcp-scale-gateway (rewritten).
- SSCA quizzes 31–36, 41–48, 51–53 reviewed by samples (no answer corrected). For FIX-ssca-course: each QZ-ssca report has its own section "Chapter to complete / correct". Statements to correct first (not only complete): ch. 32 (global decryption off), 35 (exploit count of a CVE), 42 (50 MB), 43 (Revoke Access, percentages "or more"), 45 (NAT and ECMP), 48 (user authentication interval: globally and per test), 52 (private application file block shown on two lines).
- FIX-encc-bank-operation and FIX-encc-bank-ipsec reviewed (diffs read). For FIX-encc-course: chapters 53 and 54 (operation report), 36 and 37 (ipsec report). Priority list: encc-5b-ospf-forwarding-address (new scenario), encc-5c-prefix-list-exact, encc-5c-vpn-membership-reject, encc-3b-sig-same-hub-second-tunnel, encc-3a-az-apipa-passive, -design and az-bgp-source, encc-3b-c8k-encapsulation-differs, encc-3b-c8k-proposal-commands, encc-3b-c8k-dpd-idle.
- FIX-encc-bank-sdwan reviewed (diff read). For FIX-encc-course: chapters 41, 44 and 45 (end of the report); reference titles of the Cloud OnRamp guide: "Releases 26.x and Later". Priority list: encc-4d-cp-vpc-to-vpc-scope and encc-4d-cp-second-topology-activation (new options), encc-4a-gcp-one-vpn-many-tags, encc-4b-sig-source-only-after-failure.
- FIX-ssca-bank-identity reviewed (diff read). ssca-2a-zta-upn-precedence is settled by a new question (which user the certificate identifies), still in the priority list with ssca-2a-zta-cert-wrong-store. No new chapter correction.
- Reference title of the Cloud OnRamp guide: the pages show "Releases 26.x and Later". Corrected in the ENCC bank; the ENCC quizzes follow with the course pass. The older ENSDWI (36 files) and ENSLD (5 files) questions have the same small difference: out of scope of this wave, for SPECS-11.
- FIX-ssca-bank-concepts, -operations and -policies-2 reviewed (diffs read). For FIX-ssca-course: chapter 14 (ring buffer), chapter 36 (check-in every 30 minutes, inactive after more than two missed ones, 2.5 MB limit behind Skipped). ssca-3d-agentless-cloud-enforcement and ssca-3d-enforcement-readiness are settled and leave the priority list. Priority list: ssca-5a-hubble-one-node (new), ssca-5b-alert-action-wrong-org, ssca-5b-app-role-incidents, ssca-3c-meraki-hybrid-spoke-path (page marked as a draft), ssca-3c-cat-geolocation-ipv6, ssca-3c-ms-aws-vpc-open (rewritten).
- FIX-ssca-bank-access-2 reviewed (diff read). For FIX-ssca-course: chapters 47 and 49, end of the report. Priority list: the five ISE posture questions that rest only on the tech notes of April 2024 (ssca-4d-posture-check-cancelled, -redirect-acl-name, -mac-users-no-agent, -limited-acl-missing-line, -posture-session-sequence), ssca-4d-ise-user-not-found, ssca-4e-cb-dns-steering-setup, ssca-4e-cb-srv-resolution-path, ssca-4e-cb-quic-firewall-rule.
- FIX-ssca-bank-policies-1 reviewed (diff read). For FIX-ssca-course: chapters 32, 33 and 34, end of the report. Priority list: ssca-3a-spa-global-decryption-off, ssca-3b-source-code-rule, ssca-3b-branch-posture, ssca-3b-copilot-direction, ssca-3b-mcp-inspected-flow.
- FIX-encc-course parts 1 and 2 reviewed (word diffs read). Priority list, course: chapter 11 (number of service VPNs on an Azure hub), 15 (two decryption engines of Secure Access), 23 (static route to the VPN attachment), 33 (traffic selectors), 35 (mandatory inspection: new design with host routes), 36 (backdoor, local-as, multipath-relax). About fifteen ENCC chapters exceed the 2,200-word target (up to 2,472), because of points that the questions test.
- FIX-ssca-course part 1 reviewed (word diff read). Priority list, course: chapter 23 (log extract, bypass_user), 21 (remediation actions by source), 26 (limits for Entra ID), 13 (permissions boundaries).
- Human review first, SSCA bank 4a–4c: ssca-4b-dlp-onedrive-revoke-limit, ssca-4b-dlp-email-notification-identity, ssca-4a-suffix-import, ssca-4a-ips-decrypts-exempt-site. ENCC course: chapter 52 (Google status table, PFS), chapter 55 (audit), quiz 53-04.
- Human review first, course: ENCC 41 (configuration method), 46 (reaction time of application-aware routing); SSCA 47 (ISE posture, tech notes of April 2024), 49 (domains, ports, cached verdicts; HTTP/2 without QUIC isn't documented), 53 (roles, scopes and alert action of the Splunk app).
- ENCC finished: checks 0 problem, simulation of 10 exams without a reused question; 13 chapters above 2,200 words (2,472 at most). Guide title settled on the page: 'Cisco Catalyst SD-WAN Cloud OnRamp Configuration Guide, Release 26.x and Later' (137 titles in 107 files).
- Human review first, SSCA course: chapter 42 (Do Not Decrypt lists), 43 (Revoke Access on OneDrive), 45 (default AS numbers, ECMP with NAT), 46 (internal networks as a source).
