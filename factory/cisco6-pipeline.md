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
| R-cisco-12 (research) | done 2026-12-15: ENSDWI v1.2 only (topics revised 2025 as « Implementing Cisco Catalyst SD-WAN Solutions »), no newer version announced; 6 domains 20/15/20/20/15/10 %, 28 topics, 43 lettered sub-topics; 90 min, English and Japanese (no French), US$300; question count and pass score not published; current software train Catalyst SD-WAN 26.x; no new documentation host required. A-ensdwi launched (questionCount 55-65 hypothesis as ENARSI and SISE, bank 683) |
| A-ensdwi | done: 6 domains, 60 objectives (28 topics, 43 sub-topics), 24 chapters (00 + 23); 3.5 and 5.2 kept as one dense chapter each; check-cert referential OK, 84 expected missing chapters; catalogOrder + test: ensdwi after enarsi (6 tests pass); cisco_tasks.py: WAVE ensdwi → cisco6, IOS XE rule; 21 write tasks generated, C-ensdwi-1..6 and Q-ensdwi-1a..1c launched |
| R-cisco-11 | OK : 350-901 AUTOCOR v2.0 (1er test 03/02/2026), code proposé autocor ; sources sauvegardées |
| C-ensdwi-2+3 | OK : chapitres 14, 21, 22, 31, 32, 33, 34, 35 (EN), check-cert sans problème sur leur périmètre |
| C-ensdwi-5 | OK : chapitres 44, 45, 51, 52 (EN), check-cert sans problème sur leur périmètre |
| C-ensdwi-1 | OK : chapitres 00, 11, 12, 13 (EN), check-cert sans problème sur leur périmètre |
| Q-ensdwi-1c | OK : 46 questions (brouillon), validate 0 problème ; Colocation à revoir en FIX |
| C-ensdwi-4 | OK : chapitres 36, 41, 42, 43 (EN), check-cert sans problème sur leur périmètre |
| C-ensdwi-6 | OK : chapitres 53, 54, 61, 62 (EN) ; cours complet, check-cert ensdwi sans problème (60/60 objectifs) |
| Q-ensdwi-1a | OK : 45 questions (brouillon), validate 0 problème |
| Q-ensdwi-1b | OK : 46 questions (brouillon), validate 0 problème ; 8 exhibits seulement |
| Orchestrator (reprise 2026-12-22) | reprise sur « Reprends » : main fusionnée dans la branche ; Q-ensdwi-2a..6b lancés (12) ; AUTOCOR : hôtes modelcontextprotocol.io, gofastmcp.com, registry.terraform.io (/providers/ciscodevnet/) et github.com/modelcontextprotocol/python-sdk ajoutés à l'entrée cisco de lib/vendors.ts, autocor en fin de catalogOrder (test mis à jour), WAVE autocor → cisco6 ; A-autocor lancé |
| A-autocor | OK : 4 domaines, 28 objectifs, 24 chapitres, bankTotal 1103, referential OK ; hôtes netboxlabs.com (/docs/), docs.nautobot.com, docs.influxdata.com (/telegraf/), www.openconfig.net et github.com/openconfig ajoutés ; cisco_tasks.py : découpage équilibré des lots (aucun au-delà de 62 questions) ; 6 tâches C et 24 tâches Q générées, C-autocor-1..6 lancés, Q-autocor en file |
| Q-ensdwi-4c | OK : 27 questions (brouillon), validate 0 problème ; défauts NAT et nat fallback contradictoires, aucune réponse n'en dépend |
| Q-ensdwi-6a | OK : 34 questions (brouillon), validate 0 problème ; renommage Link SLA → Link Performance Report à reporter au chapitre 61 |
| Q-ensdwi-3b | OK : 45 questions (brouillon), validate 0 problème ; défauts VRRP, OSPF externe et Track OMP contradictoires, évités |
| Q-ensdwi-5a | OK : 54 questions (brouillon), validate 0 problème ; forme « policy static sgt » sans trusted à confirmer en FIX |
| Q-ensdwi-6b | OK : 34 questions (brouillon), validate 0 problème ; 250 ou 100 sessions simultanées selon la page, aucune réponse n'en dépend |
| Q-ensdwi-4a | OK : 55 questions (brouillon), validate 0 problème ; direction par défaut « all » à confirmer en FIX |
| Q-ensdwi-3a | OK : 38 questions (brouillon), validate 0 problème ; « no port-hop » à vérifier en FIX |
| Q-ensdwi-2b | OK : 50 questions (brouillon), validate 0 problème ; CTORGNMMIS côté edge à vérifier en FIX |
| Q-ensdwi-5b | OK : 48 questions (brouillon), validate 0 problème ; unité du Shaping Rate à vérifier en FIX |
| C-autocor-6 | OK : chapitres 42, 43, 44, 45 (EN), check-cert sans problème sur leur périmètre, aucun nom de modèle ; Q-autocor-4b..4e lancés |
| Q-ensdwi-3c | OK : 54 questions (brouillon), validate 0 problème ; OSPF externe dans OMP : questions alignées sur le guide 26.x |
| Q-ensdwi-2a | OK : 52 questions (brouillon), validate 0 problème ; cloud-vedge-fleet à vérifier en FIX |
| Q-ensdwi-4b | OK : 55 questions (brouillon), validate 0 problème ; banque ENSDWI complète |
| ENSDWI banque complète | OK : 683 questions (brouillon), content:validate 0 problème 0 avertissement, check-cert 0, simulate 10 examens sans manque (591/683 vues), minutes.py appliqué ; tâches FIX (6 banque + cours) et QZ (23) générées ; FIX-ensdwi-bank-* lancés (points à régler tirés des notes), QZ-ensdwi et FIX-ensdwi-course en file |
| C-autocor-2 | OK : chapitres 14, 15, 16, 21 (EN), check-cert sans problème sur leur périmètre ; urllib3.readthedocs.io ajouté ; Q-autocor-1d, 1e, 1f, 2a lancés |
| C-autocor-5 | OK : chapitres 33, 34, 35, 41 (EN), check-cert sans problème sur leur périmètre ; Q-autocor-3d, 3e, 3f, 4a lancés |
| C-autocor-1 | OK : chapitres 00, 11, 12, 13 (EN), check-cert sans problème ; Terraform validé contre le provider 1.3.0, tâches Ansible vérifiées hors ligne ; github.com/YangModels/yang ajouté ; Q-autocor-1a, 1b, 1c lancés |
| C-autocor-3 | OK : chapitres 22, 23, 24, 25 (EN), check-cert sans problème ; Q-autocor-2b, 2c, 2d, 2e lancés |
| C-autocor-4 | OK : chapitres 26, 27, 31, 32 (EN) ; cours AUTOCOR complet, check-cert 0 problème ; Q-autocor-2f, 2g, 3a, 3b, 3c lancés (tous les lots AUTOCOR sont lancés) |
| FIX-ensdwi-bank-routers | OK : 9 questions corrigées, content:validate 0 problème ; corrections de chapitre signalées pour FIX-ensdwi-course dans le rapport |
| FIX-ensdwi-bank-security | OK : 9 questions corrigées, content:validate 0 problème ; corrections de chapitre signalées pour FIX-ensdwi-course dans le rapport |
| FIX-ensdwi-bank-controllers | OK : 15 questions corrigées, content:validate 0 problème ; corrections de chapitre signalées pour FIX-ensdwi-course dans le rapport |
| FIX-ensdwi-bank-architecture | OK : 11 questions Colocation reprises (7 réécrites, 4 gardées), 8 autres corrigées, titres de référence corrigés dans 101 fichiers, content:validate 0 problème ; corrections de chapitre signalées pour FIX-ensdwi-course dans le rapport |
| Q-autocor-4b | OK : 44 questions, 0 problème ; deux paires proches des lots 4c et 4d à comparer en FIX (readonly-hint, boucle sans plafond) |
| Q-autocor-4c | OK : 44 questions, 0 problème ; outil inconnu : FastMCP renvoie isError au lieu de l'erreur de protocole de la spec, aucune réponse n'en dépend |
| Q-autocor-4d | OK : 44 questions, 0 problème ; boucle sans plafond : paire proche avec 4b, à comparer en FIX |
| FIX-ensdwi-bank-policies | OK : 21 questions corrigées, content:validate 0 problème ; corrections de chapitre signalées pour FIX-ensdwi-course dans le rapport |
| Q-autocor-1e | OK : 55 questions, 0 problème ; faits Cisco Agentic Workflows (rétention des journaux, Automation Remote, licences) à revérifier en FIX |
| FIX-ensdwi-bank-operations | OK : 11 questions corrigées, content:validate 0 problème ; corrections de chapitre signalées pour FIX-ensdwi-course dans le rapport |
| Q-autocor-4e | OK : 44 questions, 0 problème ; chapitre 45 : « RAG triad » attribué à OWASP, terme absent de la page LLM09, à corriger en FIX |
| Q-autocor-2a | OK : 49 questions, 0 problème ; git reset --hard non testé (commande refusée dans le bac à sable), 3 questions fondées sur la doc git-scm seule |
| Q-autocor-3f | OK : 36 questions, 0 problème ; chapitre 35 : rejet des données contre les types YANG non retrouvé dans RFC 8040, à sourcer (RFC 7950) en FIX |
| Q-autocor-4a | OK : 45 questions, 0 problème ; GitLab : effet d'une étape test absente (pipeline entier ou seul job secret_detection) non vérifié, la réponse tient dans les deux cas |
| Q-autocor-3d | OK : 37 questions, 0 problème ; chapitre 33 faux sur pyats parse --raw : pyATS 26.11 renvoie « Could not find parser » et n'enregistre rien, à corriger en FIX |
| Q-autocor-3e | OK : 37 questions, 0 problème ; « show ip http server secure status » affichant le trustpoint : non confirmé, à revérifier en FIX |
| Q-autocor-1f | OK : 55 questions, 0 problème ; sessions simultanées SD-WAN Manager 100 ou 250 selon la page, aucune réponse n'en dépend |
| Q-autocor-1d | OK : 55 questions, 0 problème ; chapitre 14 : error-tag du 409 donné comme data-exists, RFC 8040 §4.4.1 dit resource-denied, à corriger en FIX |
| Q-autocor-1a | OK : 56 questions, 0 problème ; chapitre 11 : delegate_to: localhost présenté comme nécessaire, alors que copy s'exécute déjà sur le nœud de contrôle avec network_cli, à corriger en FIX |
| Q-autocor-1b | OK : 55 questions, 0 problème ; 15 exhibits sur 55, un peu sous le tiers visé |
| Q-autocor-2c | OK : 47 questions, 0 problème ; pyats learn / pyats diff (forme du chapitre 33) au lieu de genie learn / genie diff documentés : nom à harmoniser en FIX |
| Q-autocor-1c | OK : 55 questions, 0 problème ; chapitre 13 : même point que le 14 sur l'error-tag du 409 (data-exists / resource-denied) |
| Q-autocor-3a | OK : 37 questions, 0 problème ; chapitre 31 à compléter : IOS XE n'accepte que les abonnements gNMI STREAM ; un exhibit suit la note technique 217427 (show telemetry internal connection) |
| Q-autocor-2e | OK : 47 questions, 0 problème ; links vers un service d'un autre réseau : comportement du moteur Docker non testé, réponse fondée sur la spec Compose |
| Q-autocor-2d | OK : 47 questions, 0 problème ; doc virl2_client publiée limitée à 2.10 : run_cli_command et cml up --provision vérifiés dans le code du paquet |
| Q-autocor-2b | OK : 47 questions, 0 problème ; messages de pip, Ansible et virl2-client vérifiés par exécution ; code de sortie Ansible pour hôte injoignable non vérifié |
| QZ-ensdwi-11 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| Q-autocor-2f | OK : 47 questions, 0 problème ; NetBox : valeurs de tag répétées combinées en ET selon la doc, chapitre 26 dit OU, à corriger en FIX |
| QZ-ensdwi-13 | 10 (dragdrop 1, multi 1, single 8), 0 problème |
| QZ-ensdwi-12 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-ensdwi-14 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-ensdwi-21 | 10 (dragdrop 1, multi 3, ordering 1, single 5), 0 problème |
| Q-autocor-2g | OK : 47 questions, 0 problème ; interprétation octale et base 60 de PyYAML vérifiée par exécution seulement |
| Q-autocor-3b | OK : 37 questions, 0 problème ; pages webhooks de Webex illisibles sans JavaScript : questions écrites sur un point de réception JSON générique |
| QZ-ensdwi-22 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-ensdwi-34 | 10 (dragdrop 2, multi 1, ordering 1, single 6), 0 problème |
| QZ-ensdwi-32 | 10 (dragdrop 1, multi 3, ordering 1, single 5), 0 problème |
| QZ-ensdwi-35 | 10 (dragdrop 1, multi 3, ordering 1, single 5), 0 problème |
| QZ-ensdwi-33 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-ensdwi-31 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-ensdwi-36 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-ensdwi-41 | 10 (dragdrop 2, multi 3, ordering 1, single 4), 0 problème |
| QZ-ensdwi-42 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-ensdwi-45 | 10 (dragdrop 1, multi 3, ordering 1, single 5), 0 problème |
| QZ-ensdwi-44 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-ensdwi-52 | 10 (dragdrop 1, multi 3, ordering 1, single 5), 0 problème |
| Q-autocor-3c | OK : 37 questions, 0 problème ; resource-denied / data-exists pour un 409 : à trancher aussi dans le chapitre 32 |
| QZ-ensdwi-51 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-ensdwi-53 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-ensdwi-61 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-ensdwi-43 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-ensdwi-54 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-ensdwi-62 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| FIX-autocor-bank-automation-1 | OK : lots 1a 1b 1e ; 21 questions corrigées sur le fond, 26 sur les références seules ; content:validate 0 problème ; corrections de chapitre dans le rapport |
| FIX-autocor-bank-ai-1 | OK : lots 4a 4e ; 24 questions corrigées sur le fond, 16 sur les références seules ; content:validate 0 problème ; corrections de chapitre dans le rapport |
| FIX-autocor-bank-iac-2 | OK : lots 2e 2f 2g ; 21 questions corrigées sur le fond, 0 sur les références seules ; content:validate 0 problème ; corrections de chapitre dans le rapport |
| FIX-autocor-bank-ai-2 | OK : lots 4b 4c 4d ; 32 questions corrigées sur le fond, 24 sur les références seules ; content:validate 0 problème ; corrections de chapitre dans le rapport |
| FIX-ensdwi-course-1 | OK : 12 chapitres corrigés, 8 questions de quiz précisées ; send-path-limit : version antérieure à 17.18.2 ajoutée au stem ; contrôles à 0 problème |
| FIX-autocor-bank-automation-2 | OK : lots 1c 1d 1f ; 27 questions corrigées sur le fond, 26 sur les références seules ; content:validate 0 problème ; corrections de chapitre dans le rapport |
| FIX-autocor-bank-operations-1 | OK : lots 3a 3b 3c ; 11 questions corrigées sur le fond, 16 sur les références seules ; content:validate 0 problème ; corrections de chapitre dans le rapport |
| FIX-autocor-bank-operations-2 | OK : lots 3d 3e 3f ; 14 questions corrigées sur le fond, 13 sur les références seules ; content:validate 0 problème ; corrections de chapitre dans le rapport |
| FIX-ensdwi-course-2 | OK : 11 chapitres corrigés, 6 énoncés de quiz précisés, SCP ajouté à 2 questions de banque ; ENSDWI terminé : validate, check-cert et check-quiz à 0 problème, 10 examens simulés sans manque |
| FIX-autocor-bank-iac-1 | OK : lots 2a 2b 2c 2d ; 30 questions corrigées sur le fond, 11 sur les références seules ; content:validate 0 problème ; corrections de chapitre dans le rapport |
| QZ-autocor-11 | 10 (dragdrop 1, multi 3, ordering 1, single 5), 0 problème |
| QZ-autocor-25 | 10 (dragdrop 1, multi 3, ordering 1, single 5), 0 problème |
| QZ-autocor-15 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-autocor-12 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-autocor-26 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-autocor-27 | 10 (dragdrop 1, multi 2, single 7), 0 problème |
| QZ-autocor-13 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-autocor-42 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-autocor-41 | 10 (dragdrop 2, multi 2, ordering 1, single 5), 0 problème |
| QZ-autocor-43 | 10 (dragdrop 1, multi 3, ordering 1, single 5), 0 problème |
| QZ-autocor-21 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-autocor-16 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-autocor-14 | 10 (dragdrop 1, multi 3, ordering 1, single 5), 0 problème |
| QZ-autocor-22 | 10 (dragdrop 1, multi 3, ordering 1, single 5), 0 problème |
| QZ-autocor-23 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-autocor-31 | 10 (dragdrop 2, multi 2, ordering 1, single 5), 0 problème |
| QZ-autocor-32 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-autocor-33 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-autocor-34 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-autocor-24 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-autocor-44 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-autocor-35 | 10 (dragdrop 1, multi 3, ordering 1, single 5), 0 problème |
| QZ-autocor-45 | 10 (dragdrop 1, multi 3, ordering 1, single 5), 0 problème |
| FIX-autocor-course-1 | OK : 11 chapitres corrigés, 4 énoncés de quiz précisés ; 4 questions de banque corrigées ensuite (rendered avec ios_l2_interfaces, confirmé sur la page du module ; after_script « par défaut » ; 2 titres) |
| FIX-autocor-course-2 | OK : 10 chapitres corrigés, 4 énoncés de quiz précisés, mention « (Choose two.) » alignée dans tous les quiz ; AUTOCOR terminé : validate, check-cert et check-quiz à 0 problème |

## Review / FIX notes
- ENSDWI Umbrella vs Secure Access : les guides Catalyst SD-WAN documentent à la fois l'intégration Cisco Umbrella et l'intégration Cisco Secure Access (depuis 20.13.1 / 17.13.1a) ; R-cisco-12 confirme qu'Umbrella n'est pas renommé côté SD-WAN, alors que le profil ENCOR parle de « Secure Access DNS Defense (formerly Umbrella DNS) ». Décision orchestrateur : écrire les deux noms tels que les guides SD-WAN les emploient ; aucune réponse ne doit dépendre du choix entre ces noms.
- ENSDWI 1.3.b IaaS et 1.3.c Colocation : le guide Cloud OnRamp 26.x n'a plus de chapitre IaaS ni Colocation ; le chapitre 14 les enseigne d'après le guide Cisco le plus récent qui les documente, en nommant sa version, et aucune réponse ne dépend d'un détail absent des guides actuels.
- C-ensdwi-2/3 : sources Cisco contradictoires, non enseignées comme faits d'examen (VRRP défaut/départage, distance BGP locale 200 vs 20, nombre de Controllers 8 vs 12, TLOC extension sur LTE, mode switch et CDB). Aucune question ne doit en dépendre ; à revoir en passe FIX.
- C-ensdwi-5 : les deux descriptions Cisco du NAT fallback divergent (historique 17.x et procédure 26.x) ; aucune question ne doit dépendre de la différence.
- C-ensdwi-1 : le titre du chapitre 13 dans course.yaml mentionne encore les subregions, que Cisco a retirées depuis 20.15.1 / 17.15.1a ; le chapitre les présente comme retirées (remplacées par les tunnel groups ou affinity groups). Titre à revoir en passe FIX.
- Q-ensdwi-1c : les 11 questions Colocation reposent sur le seul guide Cisco Colocation 20.10.1 (aucun guide 26.x). Décision : on les garde en brouillon, puisque l'objectif 1.3.c est toujours au programme v1.2. La passe FIX vérifiera que chaque réponse porte sur un principe stable (rôle, architecture, flux) et non sur un détail propre à 20.10, et que l'explication cite la version du guide ; elle réécrira ou supprimera les autres. Précision sur la note 1.3.b/1.3.c : « détail absent des guides actuels » visait les détails de version, pas les objectifs eux-mêmes.
- C-ensdwi-4 : 11 contradictions Cisco listées dans factory/reports/C-ensdwi-4.md (plages de set preference, sens du NAT fallback, route leaking ou export-to). Les chapitres évitent ces détails ; aucune question ne doit en dépendre.
- C-ensdwi-6 : défauts contradictoires dans les guides 26.x (verrouillage de compte, timeout RADIUS, emplacement de la CLI adaptive QoS), absents des chapitres ; zones sans question.
- Q-ensdwi-1a : syntaxe IOS XE du mot-clé TLOC restrict introuvable (question rédigée en prose) ; maximum de la replay window et dead time BFD contradictoires chez Cisco, aucune réponse n'en dépend.
- Q-ensdwi-1b : seulement 8 questions à exhibit sur 46 (moins d'un tiers), faute de sorties show Cisco lisibles en entier ; à compléter en passe FIX si possible.
- AUTOCOR : chapitre 22 (2.3, construire le pipeline) placé avant le 23 (2.2, diagnostiquer) ; 3.1 et 3.2 partagent le chapitre 31. Code LLM : nom du modèle lu dans la configuration, jamais de nom de modèle commercial. Les agents AUTOCOR peuvent exécuter git ou Python dans un dossier jetable de leur scratch, jamais dans le dépôt.
- Q-ensdwi-6a : Cisco a renommé le Link SLA Report en Link Performance Report en 26.2.1 ; le chapitre 61 dit encore Link SLA. À corriger en passe FIX (nom actuel, ancien nom en « formerly »).
- Q-ensdwi-5a : content/ensdwi/questions/security/ensdwi-5a-ts-trusted-off.yaml montre `policy static sgt 2` sans `trusted`, forme absente du guide Cisco (qui ne montre que la ligne avec `trusted`). La passe FIX doit confirmer cette forme sur la référence de commandes, ou réécrire la question.
- Q-ensdwi-4a : seule la référence de commandes donne `all` comme direction par défaut d'une data policy ; la passe FIX vérifiera les questions qui en dépendent. Chevauchement des site lists et préférence dans une TLOC list (la plus haute ou la plus basse gagne) : sources contradictoires, aucune réponse n'en dépend.
- Q-ensdwi-3a : le mot-clé IOS XE `no port-hop` reste à vérifier sur la référence de commandes (passe FIX) ; syntaxe CLI de la préférence de chemin du transport gateway différente selon deux pages Cisco, la question tg-path-preference n'utilise que les noms de champs.
- Q-ensdwi-2b : aucun exemple Cisco ne montre CTORGNMMIS consigné côté edge (la tech note 214509 le montre sur le Validator) ; la passe FIX vérifiera les questions qui le placent côté edge.
- Q-ensdwi-5b : unité kbps du champ Shaping Rate non confirmée sur une page 26.x (à vérifier en FIX) ; PLP non configurable sur IOS XE selon Cisco alors que `exceed remark` met la PLP à high, aucune réponse n'en dépend.
- C-autocor-6 : la spécification MCP actuelle (2026-07-28 : sans état, sampling déprécié) et FastMCP 4 sont plus récents que le programme ; les questions 4.3 et 4.4 s'en tiennent aux concepts stables (tools, resources, prompts, transports, boucle d'agent), sans détail propre à une version.
- Q-ensdwi-3c : la référence de commandes dit les routes OSPF externes annoncées dans OMP par défaut, le guide 26.x et le Design Guide disent qu'il faut `advertise ospf external` ; les questions suivent le guide. La passe FIX vérifiera la cohérence avec le chapitre 34.
- Q-ensdwi-2a : la question ensdwi-2a-cloud-vedge-fleet suppose que Cloud-Pro prend en charge les routeurs vEdge, ce qu'aucune page lue n'affirme explicitement ; la passe FIX la vérifie, sinon la réécrit ou la supprime.
- Q-ensdwi-4b : entrée CLI vpn-membership introuvable dans la référence de commandes, donc aucun exhibit VPN membership.
- C-autocor-2 : valeurs par défaut de urllib3 Retry (chapitre 16) tirées de la bibliothèque installée ; urllib3.readthedocs.io ajouté aux hôtes cisco pour que la passe FIX les confirme sur la documentation.
- C-autocor-5 : la documentation pyATS ne dit pas quel code de sortie renvoie `pyats diff` (0 constaté sur pyATS 26.11 même avec des différences) ; le chapitre 33 fonde la porte pass/fail sur `pyats run job`, dont les codes sont documentés. Aucune question ne doit dépendre du code de sortie de `pyats diff`.
- C-autocor-1 : le provider Terraform IOS XE est NETCONF uniquement depuis 1.0.0 : aucune question ne doit présenter `url` ou `protocol` comme arguments valides. Types de feuilles YANG confirmés sur github.com/YangModels/yang, chemin ajouté aux hôtes cisco.
- C-autocor-3 : version 0.3.2 du fichier de topologie CML tirée des seules notes de version 2.11 (l'exemple officiel montre 0.1.0) : aucune réponse ne doit dépendre du numéro de version du schéma. Certains messages d'erreur Ansible et pip ont été vérifiés en exécutant les outils, sans page de documentation acceptée.
- C-autocor-4 : la documentation montre le format du chemin du module Ansible restconf_config de façon incohérente ; le chapitre 27 envoie la charge avec requests. Aucune question ne doit dépendre de ce format de chemin.
- Interruption du 2026-12-22 : limite hebdomadaire atteinte, 30 agents coupés (6 FIX-ensdwi-bank, 24 Q-autocor). Travail partiel relu et commité (Q-autocor-1e, 4b, 4c, 4d ; 1 question Colocation corrigée). Reprise des mêmes agents par groupes de 10 au plus.
- ENSDWI, à traiter après les quiz (signalé par QZ-ensdwi-11) : la question ensdwi-1a-omp-send-path-limit compte un chemin par TLOC, or depuis IOS XE 17.18.2 les Controllers peuvent n'envoyer qu'une annonce par system IP ; préciser l'énoncé ou réécrire.
- ENSDWI, 2026-12-22 : « par défaut » ajouté à 3 explications sur l'absence d'IKE et 1 explication GRE reformulée (IKEv2 facultatif depuis 26.2.1) ; ensdwi-1b-last-release complété (ISR 4000 : 17.12.x et 17.18.6+ dans la branche 17.18.x, page Cisco du 2026-10-05).
- ENSDWI, 2026-12-22 : corrigées dans la banque après les quiz 34 et 35 : ensdwi-3b-multi-omp-overlay-as (propagate-aspath ajouté à l'énoncé, note technique 215992), ensdwi-3c-mcast-unicast-route (chaîne de transfert et non liste de réplication, note 223043), MSDP limité à « entre deux sites » dans multi-mcast-supported, mcast-msdp-external et multi-mcast-config-roles.
- AUTOCOR, passe FIX : la banque est corrigée en 8 lots (automation : 1a+1b+1e et 1c+1d+1f ; iac : 2a à 2d et 2e à 2g ; operations : 3a à 3c et 3d à 3f ; ai : 4a+4e et 4b+4c+4d), car 221 à 331 questions par domaine dépassent ce qu'un agent relit bien. Nom de commande : `pyats learn`, `pyats parse` et `pyats diff` (outil pyATS actuel) partout ; `genie learn` et `genie diff` (forme de la documentation Genie) seulement comme forme équivalente dans une explication.
- ENSDWI, passe FIX du cours en 2 lots : chapitres 00 à 36 et chapitres 41 à 62 (avec leurs quiz). Points tranchés après les quiz, qui priment sur les rapports FIX-ensdwi-bank : chapitre 13, le VRF de gestion à la place des régions de gestion est confirmé (QZ-13) ; chapitre 54, garder la règle « une perte réparée par groupe de 4 paquets » (confirmée sur la page FEC 26.x, QZ-54) ; chapitre 44, garder « PPR non pris en charge pour Cloud OnRamp for SaaS » (confirmé, QZ-44) ; policer : exceed n'a pas de valeur par défaut, rate, burst et exceed sont tous obligatoires (QZ-42).
- AUTOCOR, paires proches entre domaines (1d-rc-verify-ca / 3f-au-verify-false ; 1d-rc-raise-for-status / 4a-code-raise-for-status) : gardées, car les objectifs diffèrent et la règle sur les doublons vise un même objectif. Tâche Catalyst Center : l'appel /task/{taskId} est déprécié, le cours doit enseigner GET /dna/intent/api/v1/tasks/{id} et son champ status.
- AUTOCOR : banque entièrement corrigée (8 lots, 1 104 questions). Mention « (Choose two.) » alignée avec parenthèses sur 82 questions. Aucun exhibit de plus de 15 lignes. Reste : 23 quiz, puis FIX-autocor-course.
- Vague 6 terminée le 2026-12-22 : ENSDWI (683 questions, 24 chapitres, 23 quiz) et AUTOCOR (1 104 questions, 24 chapitres, 23 quiz), tout en brouillon ; contrôles finaux et import en base de test sans problème ; fiche docs/SPECS-CISCO-6.md. PR en attente de la demande du propriétaire.
