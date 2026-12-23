# Cisco wave 13 — 300-615 DCIT and 300-610 DCID (CCNP Data Center)

Set up on 2026-12-23, during the correction passes of wave 12, on the owner's instruction "continue avec la vague suivante, ne t'arrête plus, ne fais plus attention aux crédits". Choice: numbers 7 and 8 of the order in `factory/reports/R-cisco-19.md`, section 4. With them, all the exams of CCNP Data Center are in the catalogue.

## Decisions
- Same choices as the previous waves (owner, 2026-12-07): realistic mock exams (bank ≈ questionCount max × 10 × 1.05), pass threshold 80 % (Cisco publishes pass/fail only), all or nothing, types single/multi/dragdrop/ordering, English only.
- Version: the one confirmed by R-cisco-26 (DCIT) and R-cisco-27 (DCID). If one of the exams is being retired or replaced soon, change the choice before the architect step.
- No commercial AI model name in the content.
- An answer never rests on a deduction about a product: the deciding fact is on an official page, or in the stem.
- At most 10 agents at once, wave 12 included. A pull request is opened only when the owner asks for it.

## Runs
| Run | Result |
|---|---|
| Orchestrator | wave 13 set up |
| R-cisco-27 (DCID) | version v1.2 confirmée, aucune nouvelle version annoncée (révision possible au 3e trimestre 2027) ; anglais seulement ; 21 sujets, 46 sous-sujets ; hôtes ajoutés à lib/vendors.ts ; une lecture de www.cisco.com faite à côté d'une commande locale, et une page GitHub refusée à curl (403) ouverte avec un autre navigateur, sans effet sur les faits |
| R-cisco-26 (DCIT) | version v1.2 confirmée, aucune nouvelle version annoncée (révision possible au 3e trimestre 2027) ; anglais seulement ; 19 sujets, 44 sous-sujets ; aucun hôte à ajouter ; une lecture de www.cisco.com faite à côté d'une recherche, sans effet sur les faits |
| A-dcit, A-dcid | DCIT : 5 domaines, 55 objectifs, 31 chapitres ; DCID : 4 domaines, 55 objectifs, 32 chapitres (le chapitre Fibre Channel, trop dense, est coupé en deux) ; 27 lots de questions ; une lecture de www.cisco.com faite à côté d'une commande locale (DCID), sans effet |
| C-dcid-1 | chapitres 00, 11, 12, 13 (au plus 2 175 mots) ; Cisco ne définit pas la durabilité opérationnelle (1.1.e) : cadrage à relire ; deux lectures de www.cisco.com dans un même message, sans effet |
| C-dcid-5 | chapitres 23 à 26 (au plus 2 159 mots) ; débit du VIC 15230 : fiche Cisco contradictoire ; limite d'X-Series Direct dépassée au chapitre 26 de DCCOR (signalé, non modifié) |
| C-dcid-3 | chapitres 18, 19, 110, 111 (au plus 2 154 mots) ; pages Cisco en désaccord sur le PBR d'ACI quand tous les nœuds sont arrêtés et sur le nombre de border gateways ; deux lectures de www.cisco.com à côté d'une commande locale, sans effet |
| C-dcid-4 | chapitres 112, 113, 21, 22 (au plus 2 160 mots) ; mode Ethernet d'un port de stockage FCoE et redémarrage au changement de mode Fibre Channel : non tranchés ; une lecture de www.cisco.com à côté d'une commande locale, sans effet |
| C-dcid-2 | chapitres 14 à 17 (au plus 2 159 mots) ; redémarrage OSPF après la perte d'un superviseur et comportement de BFD : non tranchés ; quatre lectures de www.cisco.com à côté d'une recherche ou d'une commande locale, sans effet |
| C-dcit-2 | chapitres 14 à 17 (au plus 2 147 mots) ; ACI : VLAN déployé ou non avec la faute F0467, notes Cisco en désaccord : la sortie de show vlan doit figurer dans la question |
| C-dcit-3 | chapitres 18, 19, 110, 21 (au plus 2 173 mots) ; effet de l'absence de querier IGMP dans ACI : aucune page trouvée ; une lecture de www.cisco.com à côté d'une recherche, sans effet |
| C-dcit-1 | chapitres 00, 11, 12, 13 (au plus 2 170 mots) ; quelques preuves BGP et OSPF sont une lecture, pas une phrase de la documentation : à revoir à la correction ; une lecture de www.cisco.com à côté d'une autre page, sans effet |
| C-dcit-5 | chapitres 26, 31, 32, 33 (au plus 2 182 mots) ; états NPV du chapitre 33 lus seulement dans un ancien guide SAN-OS 3.x : à revoir à la correction |
| C-dcit-4 | chapitres 22 à 25 (au plus 2 172 mots) ; pages Cisco en désaccord sur des paires de matériel (FI 6652 et IFM 9108-100G, anciens IOM) et sur le VLAN 1 : aucune question ne doit en dépendre ; deux lectures de www.cisco.com non isolées, sans effet |
| C-dcit-8 | chapitres 54 à 56 (au plus 2 159 mots) ; messages de journal de DAI contradictoires dans le guide NX-OS, état d'une interface MDS après un refus non documenté : aucune question ne doit en dépendre ; deux lectures de www.cisco.com dans un même message, sans effet |
| C-dcit-6 | chapitres 34, 41, 42, 43 (au plus 2 172 mots) ; affichage d'une commande bloquée par EEM : lecture de l'agent, à revoir à la correction |
| C-dcid-6 | chapitres 31 à 34 (au plus 2 174 mots) ; aucune page n'interdit un port channel à la place du multipathing iSCSI : la question doit donner l'exigence qui tranche |
| C-dcid-8 | chapitres 44 à 47 (au plus 2 078 mots) ; ce qu'un domaine UCS peut encore faire sans UCS Central : aucune page ne le décrit ; deux lectures de www.cisco.com à côté d'une recherche, sans effet |
| Q-dcid-1a | 50 questions, 0 problème ; les faits qu'aucune page ne tranche sont donnés dans l'énoncé ; compléments proposés aux chapitres 11, 12, 13 ; une lecture de www.cisco.com à côté d'une autre page, sans effet |
| Q-dcid-1b | 46 questions, 0 problème ; recoupements avec les lots 1c, 1d et 1e à vérifier à la correction |
| C-dcid-7 | chapitres 35, 41, 42, 43 (au plus 2 128 mots) ; SCSI et NVMe sur un même fabric Fibre Channel : confirmé par un document Cisco ; cours DCID entièrement écrit (32 chapitres) |
| Q-dcid-1d | 55 questions, 0 problème ; quelques réponses reposent sur des principes généraux de conception, listées dans le rapport pour la correction ; compléments proposés aux chapitres 18, 19, 110, 113 |
| Q-dcid-1c | 43 questions, 0 problème ; le guide vPC de Cisco date de 2021 : seuls ses principes sont testés |
| C-dcit-7 | chapitres 44, 51, 52, 53 (au plus 2 184 mots) ; codes 401 et 403 d'Intersight et de l'APIC : non tranchés, aucune question ne doit en dépendre ; deux lectures de www.cisco.com non isolées, sans effet ; cours DCIT entièrement écrit (31 chapitres) |
| Q-dcid-2a | 58 questions, 0 problème ; chapitre 21 : nombre de liens d'un IFM contredit par les fiches Cisco, à corriger ; deux lectures de www.cisco.com dans un même message, sans effet |
| Q-dcid-1e | 45 questions, 0 problème ; quelques réponses découlent des règles de la source sans citation directe : à revoir à la correction ; domaine réseau complet (239 questions) |
| Q-dcid-2b | 61 questions, 0 problème ; nombre de liens d'un port channel SAN (4 au plus selon UCS Manager 6.0) contredit par le chapitre 22 et des questions 2a : à vérifier à la correction ; une lecture de www.cisco.com à côté d'une commande locale, sans effet |
| Q-dcid-2c | 52 questions, 0 problème ; débit du VIC 15230 donné dans les pièces jointes ; domaine calcul complet (171 questions) ; une lecture de www.cisco.com à côté d'une commande locale, sans effet |
| Q-dcit-1b | 57 questions, 0 problème ; la question sur PIM à travers un vPC repose sur une phrase « not supported » sans symptôme décrit : à revoir à la correction |
| Q-dcid-3a | 43 questions, 0 problème ; règles qu'aucune page ne donne placées dans l'énoncé ; recoupements avec 3b et 3c à vérifier à la correction ; une lecture de www.cisco.com à côté d'une commande locale, sans effet |
| Q-dcit-1a | 54 questions, 0 problème ; deux phrases des chapitres 12 (next hop) et 13 (propriétaire VRRP) semblent fausses : à corriger ; trois lectures de www.cisco.com à côté d'une commande locale, sans effet |
| Q-dcid-3b | 50 questions, 0 problème ; cinq questions proches des lots 3a et 2b, listées dans le rapport |
| Q-dcid-3c | 44 questions, 0 problème ; domaine stockage complet (137 questions) |
| Q-dcit-1c | 60 questions, 0 problème ; domaine réseau complet (171 questions) ; formulation « Optimized Flood » du chapitre 19 à corriger ; une lecture de www.cisco.com à côté d'une commande locale, sans effet |
| Q-dcid-4b | 42 questions, 0 problème ; un identifiant lu comme booléen (« off ») renommé ; effet d'une politique UCS partagée sur les profils issus d'un modèle initial à établir |
| Q-dcid-4a | 46 questions, 0 problème ; quelques réponses réunissent deux faits documentés séparément : à revoir à la correction ; une lecture de www.cisco.com à côté d'une commande locale, sans effet |
| Q-dcid-4c | 49 questions, 0 problème ; banque DCID complète (684 questions) ; deux questions réunissent deux faits documentés séparément ; une lecture de www.cisco.com à côté d'une recherche, sans effet |
| Q-dcit-3b | 51 questions, 0 problème ; libellés d'affichage Fibre Channel non définis par les guides 9.x à revoir à la correction ; deux lectures de www.cisco.com dans un même message, sans effet |
| Q-dcit-3a | 51 questions, 0 problème ; domaine stockage complet (102 questions) ; phrase du chapitre 31 sur auto-reconfigure contredite par le guide 9.x : à corriger ; règle d'une lecture par message manquée deux fois, sans effet |
| Q-dcit-4a | 53 questions, 0 problème ; trois états d'autocollect lus seulement dans un exemple d'affichage du guide : à revoir à la correction ; une lecture de www.cisco.com à côté d'une autre lecture, sans effet |
| Q-dcit-2b | 56 questions, 0 problème ; une question repose sur une seule note Cisco (221638) ; corrections proposées pour les chapitres 24 et 25 |
| Q-dcit-2c | 57 questions, 0 problème ; un identifiant lu comme booléen (« off ») renommé ; pièces jointes en grande partie reconstituées ; une lecture de www.cisco.com à côté d'une commande locale, sans effet |
| Q-dcit-4b | 49 questions, 0 problème ; domaine automatisation complet (102 questions) ; cinq recoupements à comparer à la correction |
| Q-dcit-2a | 58 questions, 0 problème ; domaine calcul complet (171 questions) ; tableau d'alimentation donné pour un châssis et appliqué à un serveur en rack : à vérifier ; une lecture de www.cisco.com à côté d'une recherche, sans effet |
| Q-dcit-5c | 41 questions, 0 problème ; une question sur l'autorisation des commandes MDS à revoir à la correction ; règle d'une lecture par message manquée deux fois, sans effet |
| Q-dcit-5b | 48 questions, 0 problème ; quelques réponses reposent sur une seule phrase du guide : à revoir à la correction ; deux lectures de www.cisco.com à côté d'un autre appel, sans effet |
| Q-dcit-5a | 48 questions, 0 problème ; banque DCIT complète (683 questions) ; deux énoncés appliquent une règle que la page ne donne pas en entier : à revoir à la correction ; deux lectures de www.cisco.com dans un même message, sans effet |
| QZ-dcid-11 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-dcid-12 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-dcid-13 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-dcid-14 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-dcid-15 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-dcid-16 | 10 (dragdrop 1, multi 4, single 5), 0 problème |
| QZ-dcid-17 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-dcid-18 | 10 (dragdrop 1, multi 3, ordering 1, single 5), 0 problème |
| QZ-dcid-19 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-dcid-110 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-dcid-111 | 10 (dragdrop 1, multi 2, single 7), 0 problème |
| QZ-dcid-112 | 10 (dragdrop 1, multi 1, single 8), 0 problème |
| QZ-dcid-32 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-dcid-33 | 10 (dragdrop 1, multi 2, single 7), 0 problème |
| QZ-dcid-34 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-dcid-35 | 10 (dragdrop 1, multi 1, single 8), 0 problème |
| QZ-dcid-24 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-dcid-25 | 10 (dragdrop 1, multi 1, single 8), 0 problème |
| QZ-dcid-26 | 10 (dragdrop 1, multi 1, single 8), 0 problème |
| QZ-dcid-31 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-dcid-41 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-dcid-42 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-dcid-43 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-dcid-44 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-dcid-45 | 10 (dragdrop 1, multi 1, single 8), 0 problème |
| QZ-dcid-46 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-dcid-47 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-dcid-113 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-dcid-21 | 10 (dragdrop 1, multi 2, single 7), 0 problème |
| QZ-dcid-22 | 10 (dragdrop 1, multi 1, single 8), 0 problème |
| QZ-dcid-23 | 10 (dragdrop 1, multi 1, single 8), 0 problème |
| QZ-dcit-11 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-dcit-12 | 10 (dragdrop 1, multi 3, single 6), 0 problème |
| QZ-dcit-13 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-dcit-14 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-dcit-15 | 10 (dragdrop 1, multi 2, single 7), 0 problème |
| QZ-dcit-16 | 10 (dragdrop 1, multi 2, single 7), 0 problème |
| QZ-dcit-17 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-dcit-18 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-dcit-31 | 10 (dragdrop 1, multi 2, single 7), 0 problème |
| QZ-dcit-32 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-dcit-33 | 10 (dragdrop 1, multi 2, single 7), 0 problème |
| QZ-dcit-34 | 10 (multi 2, ordering 1, single 7), 0 problème |
| QZ-dcit-19 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-dcit-110 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-dcit-21 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-dcit-22 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-dcit-23 | 10 (dragdrop 1, multi 2, single 7), 0 problème |
| QZ-dcit-24 | 10 (dragdrop 1, multi 2, single 7), 0 problème |
| QZ-dcit-25 | 10 (dragdrop 1, multi 1, single 8), 0 problème |
| QZ-dcit-26 | 10 (multi 1, ordering 1, single 8), 0 problème |
| FIX-dcid-bank-storage | 137 questions relues, 19 fichiers corrigés dont 3 réécrites et 10 pour un titre de référence, 0 problème |
| FIX-dcid-bank-network (1a, 1b, 1c) | 139 questions relues, 32 fichiers corrigés dont 7 réécrites et 18 pour un titre de référence, 0 problème ; deux lectures de www.cisco.com à côté d'une commande locale |
| FIX-dcid-bank-network (1d, 1e) | 100 questions relues, 29 fichiers corrigés dont 22 pour un titre de référence, 0 problème ; domaine terminé |
| QZ-dcit-54 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-dcit-55 | 10 (dragdrop 1, multi 2, single 7), 0 problème |
| QZ-dcit-56 | 10 (dragdrop 1, multi 3, ordering 1, single 5), 0 problème |
| FIX-dcid-bank-compute | 171 questions relues, 34 fichiers corrigés dont 26 pour un titre de référence, 0 problème |
| QZ-dcit-51 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-dcit-52 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-dcit-53 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-dcit-41 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-dcit-42 | 10 (dragdrop 1, multi 3, single 6), 0 problème |
| QZ-dcit-43 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-dcit-44 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| FIX-dcit-bank-network | 171 questions relues, 14 fichiers corrigés dont 6 pour un titre de référence, 0 problème |
| FIX-dcit-bank-automation | 102 questions relues, 13 fichiers corrigés dont 1 réécrite et 4 pour un titre de référence, 0 problème ; une lecture de www.cisco.com à côté d'une autre lecture |
| FIX-dcit-bank-storage | 102 questions relues, 6 corrigées sur le fond et 70 pour un titre de référence, 0 problème ; une lecture de www.cisco.com à côté d'une commande locale |
| FIX-dcit-bank-operations | 137 questions relues, 23 fichiers corrigés dont 7 pour un titre de référence, 0 problème ; une lecture de www.cisco.com à côté d'une commande locale |
| FIX-dcid-course-1 (11 à 19) | 9 chapitres et 4 quiz corrigés (2 200 mots au plus), 0 problème ; deux lectures de www.cisco.com dans un même message |
| FIX-dcit-bank-compute | 171 questions relues, 30 fichiers corrigés dont 6 réécrites (matériel retiré du catalogue Cisco, fait contredit, quasi-doublon), 0 problème ; deux lectures de www.cisco.com dans un même message ; les 5 domaines de la banque DCIT sont corrigés |
| FIX-dcid-course-2 (110 à 113, 21 à 26) | 10 chapitres et 3 quiz corrigés (2 307 mots au plus), 0 problème ; une lecture de www.cisco.com à côté d'une commande locale |
| FIX-dcid-bank-automation | 137 questions relues, 34 fichiers corrigés dont 15 pour un titre de référence, 0 problème ; une lecture de www.cisco.com à côté d'une commande locale ; les 4 domaines de la banque DCID sont corrigés |
| FIX-dcid-course-3 (31 à 35, 41 à 47) | 12 chapitres corrigés (2 210 mots au plus), 12 quiz relus sans changement, 0 problème ; une lecture de www.cisco.com à côté d'une commande locale ; cours DCID corrigé |
| FIX-dcit-course-1 (11 à 19, 110) | 10 chapitres et 1 quiz corrigés (moins de 2 200 mots), 0 problème ; une lecture de www.cisco.com à côté d'une commande locale |
| FIX-dcit-course-2 (21 à 26, 31 à 34) | 10 chapitres et 5 quiz corrigés (2 199 mots au plus), cas pratiques du chapitre 22 refaits sur du matériel en vente, 0 problème ; une lecture de www.cisco.com à côté d'une commande locale |
| FIX-dcit-course-3 (41 à 44, 51 à 56) | 10 chapitres et 3 quiz corrigés, 0 problème ; chapitres 51 (2 338 mots) et 55 (2 316) au-dessus de 2 200 ; deux lectures de www.cisco.com dans un même message |

## Review / FIX notes
- DCID, points not settled, so no question may depend on them until a page settles them: Ethernet mode needed by an FCoE storage port; default resolution (global or local) of a UCS Central policy; a port channel in place of iSCSI multipathing; split brain and distance of synchronous replication (chapter 112 must cite a source); SCSI and NVMe sharing one Fibre Channel fabric.
- DCIT, chapter 16 holds the whole of VXLAN EVPN and chapter 51 all the upgrades: recall in a line, spend the words on symptoms. If 2,200 words are not enough, say so in the report instead of dropping a symptom.
- DCID chapter 25: the VIC 15230 speed per IFM rests on a spec sheet that contradicts itself (throughput table followed). A question gives the bandwidth of the card in its exhibit. The correction pass looks for a second page. Same rule for the number of X580p per chassis.
- Reported, not modified: DCCOR chapter 26 states an old limit of UCS X-Series Direct in Intersight (second chassis and rack servers are accepted from infrastructure firmware 6.0(1.250198)). To list in SPECS-CISCO-13, section 4.
- DCID 1.1.5: no Cisco definition of operational sustainability; no question on the definition. SmartNIC against DPU: no question on the difference between the two words.
- DCID chapter 111: the single view over connected Nexus Dashboard clusters, used by the worked example, was seen only in search extracts: the correction pass opens the page or changes the example. No question on the ACI PBR action when all nodes are down (the pages disagree) nor on the maximum number of anycast border gateways (4 or 6).
- DCID chapters 21 and 22: the pages disagree on whether a change of Fibre Channel mode always restarts the fabric interconnect; no question on it, and the correction pass checks the wording of the chapters.
- DCID chapter 17: no question on whether a supervisor failure triggers a stateful or a graceful OSPF restart, nor on BFD during a switchover (pages disagree or are silent).
- DCIT chapter 17: Cisco notes disagree on whether a VLAN with fault F0467 is still deployed on the port: a question on it shows the show vlan output.
- DCIT chapter 33: the NPV state strings come only from the SAN-OS 3.x troubleshooting guide. The correction pass looks for them in a 9.x guide; otherwise a question describes the state in words.
- DCIT chapter 41: the exhibit where EEM blocks a command shows a silent return to the prompt; no page says it. The correction pass describes the effect in prose (the configuration is unchanged) or finds the page. No question on what the screen shows.
- SCSI and NVMe on one Fibre Channel fabric: settled (Cisco paper cited in DCID chapter 35), questions may use it.
- DCIT chapters 44 and 53: the 401 and 403 definitions of Intersight come from search extracts, and the pages disagree on the APIC code for a refused write: no question depends on them.
- DCID chapter 22 and dcid-2a-st questions use 5 or 6 Fibre Channel links in one SAN port channel; the UCS Manager 6.0 guide gives a maximum of four according to Q-dcid-2b. The correction pass opens the page (and the Intersight one), then changes the examples or gives the limit in the stem.
- DCIT dcit-1b-vpc-sequential-failure and the vPC chapters (DCIT 15, DCID 14): the correction pass confirms on the 10.6(x) vPC chapter whether auto-recovery is enabled by default, and the default of delay restore (30 seconds).
- delay restore default: 30 seconds in one source, 240 in another according to QZ-dcid-14 (240 is also the reload delay of auto-recovery). dcit-1b-vpc-delay-restore-routing rests on the 30-second default: the correction pass settles it on the vPC chapter 10.6(x), or puts the running value in the exhibit.
- HSRP and the anycast gateway on the same subnet: the NX-OS 10.6(x) VXLAN guide has a chapter on their coexistence during a migration (source in QZ-dcid-16). DCID bank: review dcid-1d-dci-order-legacy-migration (explanation and one distractor) and dcid-1d-dci-legacy-gateway (explanation, option b). DCID course: chapters 16 (section gateway and key points) and 110. Keep the rule of the Multi-Site paper for border gateways, and say which source it comes from.
- Nexus Dashboard secondary nodes (DCID chapter 111, proposed by QZ-dcid-111): DCCOR chapter 44 records that the 4.3.x guide says both that they are added at deployment only and that worker nodes can be added later. Read both sentences before writing a firm rule; if the contradiction remains, say that the design must size them from the start.
- FIX-dcid-bank-storage: human review first for dcid-3b-iq-independent-of-lan-policy, dcid-3a-isc-fabric-failover-off.
- FIX-dcid-bank-network: human review first for dcid-1a-rv-senders-never-slow, dcid-1c-mob-remote-host-routes, dcid-1b-mob-third-data-center, dcid-1d-dci-legacy-gateway, dcid-1d-dci-order-legacy-migration. Course: read the 'Chapter to complete / correct' sections of the FIX-dcid-bank-* reports (chapter 12 containment: keep it; chapter 110: 'The two types can't coexist in one site' belongs to TRM).
- SAN port channel of a fabric interconnect: SETTLED by FIX-dcid-bank-compute. 16 members on UCS 6400, 6500, 6600; the 'maximum of four' names only the 9108 100G (configuration limits 6.0 give 8 there). Q-dcid-2b point 1 and Q-dcit-2b are wrong as a general rule. Applies to DCIT chapter 24 and dcit-2b-san-*.
- FIX-dcid-bank-compute: human review first for dcid-2b-das-ord-cross-fabric-path, dcid-2a-mo-usable-uplinks.
- FIX-dcit-bank-network: human review first for dcit-1a-pim-ssm-range-overlap, dcit-1c-fw-stale-remote-entry. Delay restore: the 10.6(x) vPC chapter gives no default; 240 s is the auto-recovery reload delay.
- FIX-dcit-bank-storage: human review first for dcit-3a-fi-priority-not-running. Chapter 31: 'fcdomain restart vsan 10 is nondisruptive: it is enough for a priority change' is right and stays (doubt of QZ-dcit-31 answered); chapter 33: add 'switchport logical-type core' for an F port to an NPV switch.
- FIX-dcit-bank-operations: human review first for dcit-5a-nd-aaa-snmpv3-attributes, dcit-5a-up-aci-contracts-after-reboot, dcit-5b-ldap-map-no-match.
- FIX-dcid-course-1: human review first for chapter 16 section gateway, chapter 18 row 'Action when the devices are down', dcid-qz-16-10.
- FIX-dcit-bank-compute: human review first for the six rewritten questions (dcit-2a-rk-mu-legacy-boot, dcit-2c-fi-6454-breakout-chassis, -fi-secure-fpga-alarm, -iom-2304-new-fabric-interconnect, -iom-2408-device-connector, -iom-inaccessible-after-upgrade; some ids name the old subject), dcit-2c-vic-100g-on-6454, dcit-2b-san-login-vanishes-masking.
- FIX-dcid-course-2: human review first for chapter 111 worked example (requirement 3), chapter 110 HSRP sentences, chapter 22 limits (appliance ports, 9108 100G).
- FIX-dcid-bank-automation: human review first for dcid-4c-wf-two-subsidiaries, dcid-4b-vn-monthly-vlan-chain.
- FIX-dcid-course-3: human review first for chapter 44 (shared policies and initial templates), chapter 31 (iSCSI port binding), chapter 42 (on-change telemetry, gNMI confirmed commit).
- FIX-dcit-course-1: human review first for chapter 12 (next-hop worked case, rewritten), 17 (worked case Leaf103), 15 (dual-active detection status by release), 13 (VRRP row on the virtual IP), 19 (multicast in one bridge domain).
- FIX-dcit-course-2: human review first for chapter 22 (two new worked cases, dcit-qz-22-06, dcit-qz-22-10), chapter 33 (old NPV state strings), chapter 24 (rows on note 221638 and on the UEFI boot loader), chapter 31 (restart for a priority change).
- FIX-dcit-course-3: human review first for chapter 44 (new worked case, format of the Date header), chapter 51 (ACI faults before the reload), chapter 55 (role and locale together, wrong credentials), chapter 54 (exam trap on DHCP Drops). Gaps used by the bank and not taught, for lack of room, are listed in the report.
