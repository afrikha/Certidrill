# Cisco wave 7 — CCNP Automation concentration (300-435 ENAUTO) and CCNP Data Center concentration (300-620 DCACI)

Started 2026-12-22, while PR #60 (wave 6) was waiting for CI, on the owner's instruction "En attendant continue les autres certifications" (delegated choice as before: "Agis en autonomie et prends les décisions qui te semblent pertinentes"). Choice: the two exams that complete a professional certification whose core exam is already in the catalogue: ENAUTO with AUTOCOR (CCNP Automation; it also counts for CCNP Enterprise) and DCACI with DCCOR (CCNP Data Center). Both run in parallel.

## Decisions
- Same choices as the previous waves (owner, 2026-12-07): realistic mock exams (bank ≈ questionCount max × 10 × 1.05), pass threshold 80 % (Cisco publishes pass/fail only), all or nothing, types single/multi/dragdrop/ordering.
- Version: the newest version announced by Cisco, once R-cisco-13 (ENAUTO) and R-cisco-14 (DCACI) have confirmed it.
- Queue `factory/cisco7queue.txt`; same task generator (`factory/cisco_tasks.py`, `WAVE` maps both codes to this file).
- Points carried over from the review of PR #60: rename the AUTOCOR question ids that no longer describe their content; narrow `/openconfig/` in `lib/vendors.ts` to the two repositories cited (`public`, `reference`).
- Nothing of this wave is pushed before PR #60 is merged (same working branch).

## Runs
| Run | Result |
|---|---|
| Orchestrator | wave 7 set up (ENAUTO + DCACI). R-cisco-13 and R-cisco-14 launched |
| Carried over from PR #60 | OK : 33 identifiants AUTOCOR trompeurs renommés (tableau dans `factory/reports/RENAME-autocor-ids.md`), validate 0 problème ; `/openconfig/` resserré à `public` et `reference` dans lib/vendors.ts |
| R-cisco-14 | OK : DCACI v1.2 (21/05/2025) seule version, anglais seul ; 6 domaines 20/15/20/15/20/10 % ; écrire pour APIC 6.2(x) ; aucun hôte requis |
| R-cisco-13 | OK : ENAUTO v2.0 (03/02/2026) seule version, anglais et japonais ; 5 domaines 10/25/30/20/15 %, 28 sujets ; `cisco.dnac` déprécié au profit de `cisco.catalystcenter` ; hôtes Jinja, Netmiko, pyang, cisco-en-programmability, ansible-ise, ThousandEyes et catalystcentersdk ajoutés à lib/vendors.ts ; catalogOrder : dcaci après dccor, enauto après autocor (test mis à jour) ; cisco_tasks.py : règle ACI pour les chapitres DCACI |
| A-enauto | OK : 5 domaines, 28 objectifs, 24 chapitres, banque 683, referential OK ; plateformes nommées dans les titres de chapitre. Accès en lecture aux dépôts GitHub `catalystcenter-ansible` et `pyang` refusé à la session : non contourné, chemins retirés de lib/vendors.ts ; les rédacteurs utilisent docs.ansible.com, le paquet pyang et la RFC 8340 |
| A-dcaci | OK : 6 domaines, 35 objectifs (2.2, 3.1 et 3.2 découpés), 24 chapitres, banque 683, referential OK ; poids par sujet et par sous-sujet ajoutés à cisco_tasks.py. À corriger à part : le chapitre 17 de DCCOR présente SCVMM et vPod comme pris en charge |
| PR #60 | fusionnée le 2026-12-22 (CI verte, SonarCloud « Passed », revue traitée) ; branche remise sur main |
| Orchestrator | tâches générées (6 C et 17 Q pour ENAUTO, 6 C et 16 Q pour DCACI) ; C-enauto-1..5 et C-dcaci-1..5 lancés, le reste en file |
| C-dcaci-3 | OK : chapitres 21, 22, 31, 32 (EN), check-cert 0 problème ; valeurs MCP (délai 180 s, 256 ou 2000 VLAN, Per-VLAN Disable) contradictoires, à éviter dans les questions |
| C-dcaci-5 | OK : chapitres 43, 51, 52, 53 (EN), check-cert 0 problème ; chemins de menu variables selon les pages, 13 points dans le rapport |
| C-dcaci-4 | OK : chapitres 33, 34, 41, 42 (EN), check-cert 0 problème ; Export Route Control Subnet : guide 6.2(x) et livre blanc L3Out en désaccord, enseigné pour le transit seulement |
| C-dcaci-2 | OK : chapitres 14, 15, 16, 17 (EN), check-cert 0 problème ; ESG : sources Cisco en désaccord (EPG externe, labels de contrat, sélecteur par nom de VM), à éviter dans les questions |
| C-dcaci-1 | OK : chapitres 00, 11, 12, 13 (EN), check-cert 0 problème ; F0467 et Enforce Domain Validation : pages en désaccord, à éviter dans les questions |
| C-enauto-2 | OK : chapitres 22, 23, 24, 25 (EN), check-cert 0 problème ; gestionnaire iosxe de ncclient : clé d'hôte inconnue acceptée même avec hostkey_verify=True (à corriger dans AUTOCOR, chapitre 14) |
| C-enauto-1 | OK : chapitres 00, 11, 12, 21 (EN), check-cert 0 problème ; YANG Patch à la fois restreint et pris en charge selon le guide 17.18, à éviter dans les questions |
| Q-dcaci-3b | OK : 34 questions (brouillon), validate 0 problème ; tableaux F0467 des chapitres 13 et 32 (EPG sans domaine : invalid-path et non invalid-vlan) à corriger en FIX |
| C-dcaci-6 | OK : chapitres 54, 55, 61, 62 (EN) ; cours DCACI complet, check-cert 0 problème (35/35 objectifs) |
| Q-dcaci-3a | OK : 35 questions (brouillon), validate 0 problème ; chapitre 31 : arrêt du port par storm control non pris en charge depuis 4.1(1), à corriger en FIX |
| Q-dcaci-2b | OK : 44 questions (brouillon), validate 0 problème ; ARP flooding avec L2 Unknown Unicast en Flood : sources en désaccord, aucune réponse n'en dépend |
| Q-dcaci-4a | OK : 46 questions (brouillon), validate 0 problème ; quelques symptômes déduits de règles documentées, à relire en FIX |
| C-enauto-3 | OK : chapitres 26, 27, 31, 32 (EN), check-cert 0 problème ; champs de réponse de l'état d'action SD-WAN Manager non documentés, à éviter dans les questions |
| Q-dcaci-2a | OK : 58 questions (brouillon), validate 0 problème ; domaine 2 complet (102 questions) |
| Q-dcaci-3c | OK : 34 questions (brouillon), validate 0 problème ; chapitre 33 à corriger en FIX : BFD multihop pris en charge depuis 5.0(1), IP SLA non pris en charge sur vPC |
| Q-dcaci-3d | OK : 34 questions (brouillon), validate 0 problème ; domaine 3 complet (137 questions) |
| C-enauto-4 | OK : chapitres 33, 34, 35, 36 (EN), check-cert 0 problème ; options de cisco.catalystcenter et variables système de l'éditeur de modèles non lues, non enseignées |
| Q-enauto-2b | OK : 25 questions (brouillon), validate 0 problème ; content et save-config par RESTCONF fondés sur la RFC 8040 |
| Q-enauto-1a | OK : 28 questions (brouillon), validate 0 problème ; deux réponses déduites des fichiers YANG 17.18.1 (deviation-mtu, deprecated-1718), à relire en FIX |
| Q-enauto-2a | OK : 50 questions (brouillon), validate 0 problème ; nc-save-config-handler : erreur IOS XE déduite, à relire en FIX |
| Q-dcaci-5a | OK : 44 questions (brouillon), validate 0 problème ; portée de Common Policy pour les traps SNMP contradictoire, non testée |
| Q-enauto-1b | OK : 40 questions (brouillon), validate 0 problème ; domaine 1 complet (68 questions) ; options de pyang et json2xml vérifiées en exécutant pyang 2.7.1 |
| Q-enauto-2c | OK : 48 questions (brouillon), validate 0 problème ; question iPXE hors du chapitre 25, à couvrir en FIX |
| Q-enauto-3c | OK : 34 questions (brouillon), validate 0 problème ; comportement de l'éditeur de modèles lu dans le guide 3.1.x, non testé |
| C-enauto-5 | OK : chapitres 41 à 44 (EN), check-cert 0 problème ; JSON de télémétrie RESTCONF du chapitre 44 corrigé à partir d'exemples Cisco mal formés, aucune question sur le corps exact |
| Q-dcaci-4b | OK : 56 questions (brouillon), validate 0 problème ; domaine 4 complet (102 questions) |
| Q-dcaci-5b | OK : 43 questions (brouillon), validate 0 problème ; import-best-effort-children ne repose que sur un article de 2019, à relire en FIX |
| Q-dcaci-5c | OK : 50 questions (brouillon), validate 0 problème ; domaine 5 complet (137 questions) ; aaa-restricted-one-side : sens de la restriction à confirmer en FIX |
| Q-enauto-2d | OK : 48 questions (brouillon), validate 0 problème ; domaine 2 complet (171 questions) ; ob-configure-result à relire en FIX |
| Q-dcaci-1a | OK : 41 questions (brouillon), validate 0 problème ; extraits JSON convertis d'exemples Cisco, non testés sur un APIC |
| C-enauto-6 | OK : chapitres 45, 51, 52, 53 (EN) ; cours ENAUTO complet, check-cert 0 problème (28/28 objectifs) |
| Q-enauto-3d | OK : 34 questions (brouillon), validate 0 problème ; chapitre 34 trop large sur le mode check (les modules _info le prennent en charge), à corriger en FIX |
| Q-dcaci-1c | OK : 43 questions (brouillon), validate 0 problème ; recoupement avec dcaci-1b à vérifier |
| Q-enauto-3e | OK : 34 questions (brouillon), validate 0 problème ; chapitre 35 à corriger en FIX : OpenAPI d'ISE activée par défaut depuis 3.4 |
| Q-enauto-3f | OK : 34 questions (brouillon), validate 0 problème ; chapitre 36 à corriger en FIX : SD-WAN Manager ferme la session la moins récemment utilisée au lieu de refuser la connexion |
| Q-dcaci-6a | OK : 23 questions (brouillon), validate 0 problème |
| Q-dcaci-1b | OK : 53 questions (brouillon), validate 0 problème ; comparées à 1c, paires proches listées dans le rapport ; domaine 1 complet (137 questions) |
| Q-enauto-3a | OK : 35 questions (brouillon), validate 0 problème ; deux points d'accès SD-WAN lus dans le fichier OpenAPI, sans page DevNet |
| Q-enauto-4b | OK : 46 questions (brouillon), validate 0 problème ; signale enauto-3f-te-time-range-400 (paramètres de date ThousandEyes) à corriger en FIX |
| Q-dcaci-6b | OK : 45 questions (brouillon), validate 0 problème ; domaine 6 complet (68 questions) ; banque DCACI complète |
| DCACI banque complète | OK : 683 questions (brouillon), content:validate 0 problème 0 avertissement, check-cert 0, simulate 10 examens sans manque (591/683 vues), minutes.py appliqué ; tâches FIX (6 banque + cours) et QZ (23) générées |
| FIX-dcaci-bank-forwarding | OK : 7 questions corrigées, content:validate 0 problème ; corrections de chapitre signalées pour FIX-dcaci-course dans le rapport |
| FIX-dcaci-bank-external | OK : 6 questions corrigées, content:validate 0 problème ; corrections de chapitre signalées pour FIX-dcaci-course dans le rapport |
| FIX-dcaci-bank-integrations | OK : 6 questions corrigées, content:validate 0 problème ; corrections de chapitre signalées pour FIX-dcaci-course dans le rapport |
| Q-enauto-5b | OK : 50 questions (brouillon), validate 0 problème ; chapitre 53 à corriger en FIX (timeout des outils synchrones de FastMCP) |
| FIX-enauto-bank-device | OK : 8 questions corrigées, content:validate 0 problème ; corrections de chapitre signalées pour FIX-enauto-course dans le rapport |
| FIX-dcaci-bank-management | OK : 8 questions corrigées, content:validate 0 problème ; corrections de chapitre signalées pour FIX-dcaci-course dans le rapport |
| FIX-enauto-bank-foundation | OK : 14 questions corrigées, content:validate 0 problème ; corrections de chapitre signalées pour FIX-enauto-course dans le rapport |
| QZ-dcaci-21 | 10 (dragdrop 3, multi 1, ordering 1, single 5), 0 problème |
| Q-enauto-4a | OK : 46 questions (brouillon), validate 0 problème ; val-bfd-total-also-drops à relire en FIX ; chapitre 41 à corriger (images sans fil de CML) |
| Q-enauto-5a | OK : 52 questions (brouillon), validate 0 problème ; domaine 5 complet (102 questions) ; deux pages DevNet citées non chargées (3 questions), à revérifier en FIX |
| Q-enauto-4c | OK : 45 questions (brouillon), validate 0 problème ; mdt-receivers marqué deprecated dans le modèle 17.18.1, à traiter dans le chapitre 44 en FIX |
| QZ-enauto-11 | 10 (dragdrop 2, multi 1, ordering 1, single 6), 0 problème |
| QZ-dcaci-22 | 10 (dragdrop 2, multi 2, ordering 1, single 5), 0 problème |
| QZ-enauto-12 | 10 (dragdrop 1, multi 3, ordering 1, single 5), 0 problème |
| QZ-dcaci-31 | 10 (dragdrop 2, multi 2, ordering 1, single 5), 0 problème |
| QZ-enauto-22 | 10 (dragdrop 2, multi 1, ordering 1, single 6), 0 problème |
| QZ-enauto-21 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-dcaci-33 | 10 (dragdrop 1, multi 3, ordering 1, single 5), 0 problème |
| QZ-dcaci-32 | 10 (dragdrop 1, multi 3, ordering 1, single 5), 0 problème |
| FIX-dcaci-bank-anywhere | OK : 3 questions corrigées, aucune erreur sur les questions ; corrections de chapitre signalées pour FIX-dcaci-course dans le rapport |
| QZ-enauto-23 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| Q-enauto-3b | OK : 34 questions (brouillon), validate 0 problème ; domaine 3 complet (205 questions) ; banque ENAUTO complète ; cc-command-runner-report à revérifier en FIX |
| ENAUTO banque complète | OK : 683 questions (brouillon), content:validate 0 problème sur les questions, check-cert 0, simulate 10 examens sans manque (591/683 vues), minutes.py appliqué |
| FIX-dcaci-bank-infrastructure | OK : 10 questions corrigées, aucune erreur sur les questions ; banque DCACI entièrement relue (6 domaines) ; corrections de chapitre signalées pour FIX-dcaci-course dans le rapport |
| QZ-dcaci-34 | 10 (dragdrop 2, multi 2, ordering 1, single 5), 0 problème |
| QZ-dcaci-41 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-enauto-25 | 10 (dragdrop 2, multi 2, ordering 1, single 5), 0 problème |
| QZ-dcaci-42 | 10 (dragdrop 1, multi 3, single 6), 0 problème |
| QZ-enauto-24 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| FIX-enauto-bank-operations | OK : 12 questions corrigées, aucune erreur sur les questions ; mdt-receivers tranché (obsolète, désactivé par défaut à partir de 17.18.1) ; corrections de chapitre signalées pour FIX-enauto-course dans le rapport |
| FIX-enauto-bank-ai | OK : 22 questions modifiées (7 sur le fond ou les sources, 15 titres de référence), aucune erreur sur les questions ; corrections de chapitre signalées pour FIX-enauto-course dans le rapport |
| QZ-dcaci-53 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-dcaci-52 | 10 (dragdrop 1, multi 3, ordering 1, single 5), 0 problème |
| QZ-enauto-26 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-dcaci-43 | 10 (dragdrop 2, multi 1, ordering 1, single 6), 0 problème |
| QZ-enauto-27 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-dcaci-51 | 10 (dragdrop 1, multi 3, ordering 1, single 5), 0 problème |
| QZ-dcaci-54 | 10 (dragdrop 1, multi 3, ordering 1, single 5), 0 problème |
| QZ-dcaci-55 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-dcaci-11 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-dcaci-14 | 10 (dragdrop 2, multi 2, ordering 1, single 5), 0 problème |
| QZ-enauto-33 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-dcaci-12 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-dcaci-13 | 10 (dragdrop 1, multi 3, ordering 1, single 5), 0 problème |
| QZ-dcaci-15 | 10 (dragdrop 2, multi 2, single 6), 0 problème |
| FIX-enauto-bank-controller | OK : 14 questions modifiées (3 sur le fond, 11 sur les références), aucune erreur sur les questions ; paramètres de temps ThousandEyes v7 tranchés (startDate/endDate) ; banque ENAUTO entièrement relue (5 domaines) ; corrections de chapitre signalées pour FIX-enauto-course dans le rapport |
| QZ-enauto-31 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-enauto-34 | 10 (dragdrop 1, multi 3, single 6), 0 problème |
| QZ-enauto-32 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-enauto-35 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-dcaci-17 | 10 (dragdrop 1, multi 3, ordering 1, single 5), 0 problème |
| QZ-dcaci-16 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-enauto-36 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-dcaci-61 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-enauto-44 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-dcaci-62 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-enauto-41 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-enauto-52 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-enauto-51 | 10 (dragdrop 1, multi 3, ordering 1, single 5), 0 problème |
| QZ-enauto-45 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| FIX-dccor-vmm | OK : chapitre 17 de DCCOR, une question de quiz et une question de banque corrigés (SCVMM et vPod remplacés par Nutanix AHV), réponses inchangées, validate, check-cert et check-quiz 0 problème |
| QZ-enauto-53 | 10 (dragdrop 1, multi 3, ordering 1, single 5), 0 problème |
| QZ-enauto-42 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| FIX-dcaci-course | OK : 21 chapitres, 1 question de quiz et 4 questions de banque corrigés, réponses inchangées ; accès hors bande à l'APIC : plus rien ne dépend du point contradictoire ; validate, check-cert et check-quiz 0 problème |
| QZ-enauto-43 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| FIX-enauto-course-1 | OK : chapitres 11, 12 et 21 à 27 corrigés, une explication de question corrigée, réponses inchangées, validate, check-cert et check-quiz 0 problème |
| FIX-enauto-course-2 | OK : 14 chapitres (31 à 53) corrigés, 6 questions de banque modifiées (5 références, 1 énoncé), réponses inchangées, validate, check-cert et check-quiz 0 problème ; cours ENAUTO entièrement corrigé |
| Orchestrator, contrôles finaux | OK : content:validate, check-cert et check-quiz 0 problème (ENAUTO, DCACI, DCCOR, AUTOCOR) ; content:check 0 erreur ; 561 tests réussis, 52 ignorés ; seed deux fois, second passage sans changement ; SPECS-CISCO-7 écrit |

## Review / FIX notes
- DCCOR, chapitre 17 et questions liées : SCVMM et vPod présentés comme pris en charge, à vérifier (rapport A-dcaci).
- `cisco.dnac` et `dnacentersdk` cités par des cours et des questions déjà publiés en brouillon : à revoir à part (rapport R-cisco-13).
- AUTOCOR, chapitre 14 : le gestionnaire iosxe de ncclient accepte une clé d'hôte inconnue (vérifié dans le code du paquet) ; ligne du tableau corrigée, questions relues sans changement.
- ISE : OpenAPI activée par défaut depuis la version 3.4 (guide 3.5) ; le chapitre 35 d'ENAUTO dit que les deux services sont désactivés. À corriger en FIX, et à vérifier dans les autres cours Cisco qui citent l'API d'ISE.
- ENAUTO, enauto-3f-te-time-range-400 : la question emploie from/to pour l'API ThousandEyes v7, la page de l'API dit startDate/endDate (rapport Q-enauto-4b). À trancher dans FIX-enauto-bank-controller.
- CML 2.11 propose des images d'AP et de client sans fil (rapport Q-enauto-4a) : corriger le chapitre 41 d'ENAUTO et toute phrase contraire dans les autres cours.
- ENAUTO, enauto-2c-ans-backup-missing : l'explication de l'option d dit que la collecte de facts standard n'est pas adaptée à IOS XE ; à corriger avec le chapitre 24 dans FIX-enauto-course (rapport QZ-enauto-24).
- CCNA Automation, ccnaauto-3b-ise-ers-enable : l'option a et l'explication disent que les services d'API d'ISE sont désactivés par défaut ; depuis ISE 3.4, seul ERS l'est (OpenAPI est activée). Réponse inchangée, texte à préciser à part.
- `cisco.dnac` et `dnacentersdk` dans AUTOCOR, CCNA Automation et ENCOR : occurrences relues le 22/12/2026, aucune réponse fausse (les paquets existent toujours et l'ancien nom est signalé) ; ajout facultatif de la dépréciation dans AUTOCOR, à décider par le propriétaire (SPECS-CISCO-7, section 4).
- FIX-enauto-course découpé en deux parties parallèles (chapitres 00 à 27, puis 31 à 53), comme à la vague 6.
- CCNA, chapitre 52 : la ligne « gather_facts: false » dit que la collecte générique vise les serveurs ; Ansible lance en fait ios_facts sur IOS XE (rapport FIX-enauto-course-1). Précision facultative, à reprendre à part.
- Vague terminée le 22/12/2026 : ENAUTO et DCACI complets en brouillon, contrôles finaux et double chargement de test réussis (docs/SPECS-CISCO-7.md). Pas de PR sans demande du propriétaire ; la PR devra citer les deux remarques reportées de la PR #60 comme traitées.
