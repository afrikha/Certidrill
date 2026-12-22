# Cisco wave 8 — CCNP Security concentration (300-710 SNCF) and CCNP Enterprise concentration (300-420 ENSLD)

Started 2026-12-22, while PR #61 (wave 7) was waiting for CI, on the owner's instruction "Puis lance la vague suivante" (delegated choice as before: "Agis en autonomie et prends les décisions qui te semblent pertinentes"). Choice: two concentration exams whose core exam is already in the catalogue: SNCF with SCOR (CCNP Security) and ENSLD with ENCOR (CCNP Enterprise). Both run in parallel.

## Decisions
- Same choices as the previous waves (owner, 2026-12-07): realistic mock exams (bank ≈ questionCount max × 10 × 1.05), pass threshold 80 % (Cisco publishes pass/fail only), all or nothing, types single/multi/dragdrop/ordering.
- Version: the newest version announced by Cisco, once R-cisco-15 (SNCF) and R-cisco-16 (ENSLD) have confirmed it. If one of the two exams is being retired, replace it before the architect step.
- Queue `factory/cisco8queue.txt`; same task generator (`factory/cisco_tasks.py`, `WAVE` maps both codes to this file).
- Nothing of this wave was committed or pushed before PR #61 was merged (same working branch).
- At most 10 agents at once; weekly credit limit of 50 % set by the owner: launch nothing more when they say it is near.

## Runs
| Run | Result |
|---|---|
| Orchestrator | wave 8 set up (SNCF + ENSLD). R-cisco-15 and R-cisco-16 launched |
| R-cisco-16 | OK : ENSLD v1.1 (texte révisé en 2025) seule version, anglais et japonais ; 5 domaines 25/25/20/20/10 %, 27 sujets, 49 sous-sujets ; coquille de lettres en 5.3 ; hôtes Direct Connect, ExpressRoute, Cloud Interconnect et Mplify ajoutés à lib/vendors.ts ; catalogOrder : ensld après ensdwi, sncf après sise (test mis à jour) ; cisco_tasks.py : règle « conception » pour ENSLD |
| R-cisco-15 | OK : SNCF v1.2 (27/08/2026) en vigueur, v1.1 retirée ; anglais (japonais selon deux pages) ; 4 domaines 30/30/25/15 %, 23 sujets, 25 sous-sujets ; écrire pour la version 10.x sans dépendre des menus ; hôte docs.snort.org ajouté ; cisco_tasks.py : règle « pare-feu » pour SNCF |
| A-ensld | OK : 5 domaines, 65 objectifs, 27 chapitres, banque 683, referential OK ; 3.1 regroupé avec 3.2.b et 3.2.c, 4.4 avec 4.5 ; les pièges du profil viennent du cadrage : chaque rédacteur les vérifie sur les sources |
| Orchestrator | tâches ENSLD générées (7 C, 15 Q) ; C-ensld-1..5 lancés, le reste en file |
| A-sncf | OK : 4 domaines, 45 objectifs (2.2, 2.5.b et 2.5.c découpés), 28 chapitres, banque 683, referential OK ; www.cisco.com a refusé une rafale de 32 requêtes (403), l'accès est normal à l'unité : les rédacteurs espacent leurs lectures et vérifient les pièges du profil |
| Orchestrator | tâches SNCF générées (7 C, 13 Q) ; C-sncf-1..5 lancés, le reste en file |
| PR #61 | fusionnée le 2026-12-22 (CI verte, SonarCloud « Passed », revue traitée) ; branche remise sur main |
| C-ensld-5 | OK : chapitres 32 à 35 (EN), check-cert 0 problème ; chiffres SD-WAN tirés du guide de conception (Manager 20.6 au plus) ; fenêtre anti-rejeu et délai OMP contradictoires, à éviter dans les questions |
| C-ensld-4 | OK : chapitres 25, 26, 27, 31 (EN), check-cert 0 problème ; « environ 8 VRF » et « 25 routeurs par VLAN » viennent de guides anciens : aucune question ne doit demander ces nombres |
| C-ensld-2 | OK : chapitres 14, 15, 16, 17 (EN), check-cert 0 problème ; profil corrigé : 6to4 et ISATAP ne sont pas « retirés » (RFC 7526 ne déprécie que le relais anycast) ; choix du cluster ID des route reflectors déduit de la RFC 4456 |
| C-ensld-3 | OK : chapitres 21 à 24 (EN), check-cert 0 problème ; NSR OSPF sur une paire StackWise Virtual déduit et non écrit par Cisco : à relire en FIX, à éviter dans les questions |
| C-ensld-1 | OK : chapitres 00, 11, 12, 13 (EN), check-cert 0 problème ; auto-summary EIGRP et préférence ULA/IPv4 à éviter dans les questions |
| C-sncf-4 | OK : chapitres 26, 27, 28, 29 (EN), check-cert 0 problème ; « Fastpath et Trust ignorent la découverte » ne repose que sur le chapitre 25 de SCOR, à confirmer en FIX |
| C-sncf-5 | OK : chapitres 210, 211, 212, 31 (EN), check-cert 0 problème ; accès zero trust sans client et politique de contrôle d'accès : relation non documentée, non enseignée |
| C-sncf-2 | OK : chapitres 14, 15, 16, 21 (EN), check-cert 0 problème ; paquet reçu par un nœud non propriétaire : guides en désaccord, à éviter |
| C-sncf-1 | OK : chapitres 00, 11, 12, 13 (EN), check-cert 0 problème ; profil corrigé : l'accès distant VPN est une authentification active, trafic non IP hors ARP non documenté en 10.x ; espacement des sorties CLI à relire |
| C-ensld-7 | OK : chapitres 51, 52, 53 (EN), check-cert 0 problème ; YANG Patch contradictoire selon le guide 17.18.x, non enseigné, à éviter dans les questions |
| C-sncf-3 | OK : chapitres 22 à 25 (EN), check-cert 0 problème ; listes Security Intelligence, objets sinkhole et jeux de variables lus dans les guides 7.x : à recontrôler en FIX |
| C-ensld-6 | OK : chapitres 41 à 44 (EN) ; cours ENSLD complet, check-cert 0 problème (65/65 objectifs) ; marquages CS3/CS5 inversés entre RFC 4594 et Cisco |
| C-sncf-6 | OK : chapitres 32 à 35 (EN), check-cert 0 problème ; sorties CLI assemblées à partir d'extraits, à comparer aux originaux en FIX |
| Q-ensld-1a | OK : 49 questions (brouillon), validate 0 problème ; deux scénarios IS-IS déduits des règles, à relire en FIX |
| Q-ensld-1b | OK : 23 questions (brouillon), validate 0 problème ; retrait d'une route par défaut filtrée quand le hub perd le cœur : déduit, 2 questions à confirmer en FIX |
| Q-sncf-1d | OK : 52 questions (brouillon), validate 0 problème ; 15 tableaux ou sorties déplacés de l'énoncé vers une annexe par l'orchestrateur ; sorties de cluster d'une version ancienne à relire en FIX |
| C-sncf-7 | OK : chapitres 41 à 44 (EN) ; cours SNCF complet, check-cert 0 problème (45/45 objectifs) ; procédure ISE documentée pour l'ancien module EPS seulement |
| Q-sncf-1a | OK : 46 questions (brouillon), validate 0 problème ; EtherChannel dans un bridge group en mode routé : pages Cisco en désaccord, à confirmer en FIX |
| Q-ensld-1c | OK : 55 questions (brouillon), validate 0 problème ; trou noir et lien direct entre ABR déduits de la RFC 2328 |
| Q-sncf-1c | OK : 54 questions (brouillon), validate 0 problème ; deux extraits de show failover assemblés, à comparer en FIX ; chapitre 14 à compléter (5 faits) |
| Q-sncf-1b | OK : 53 questions (brouillon), validate 0 problème ; raisons de « Would have dropped » tirées du guide 7.6 ; chapitres 12 et 13 à compléter |
| Q-ensld-1d | OK : 44 questions (brouillon), validate 0 problème ; identifiants de cluster différents : déduit de la RFC 4456 |
| Q-ensld-2a | OK : 60 questions (brouillon), validate 0 problème ; priorité BGP graceful restart / NSR du chapitre 21 à vérifier en FIX |
| Q-sncf-3a | OK : 58 questions (brouillon), validate 0 problème ; chapitre 31 à corriger (blocked packets) |
| Q-sncf-2a | OK : 53 questions (brouillon), validate 0 problème ; déploiement des listes Security Intelligence à vérifier dans le chapitre 23 ; 10 faits à ajouter au cours |
| Q-ensld-2c | OK : 58 questions (brouillon), validate 0 problème ; trois faits SD-Access tirés du cours seul, à vérifier en FIX |
| Q-sncf-2b | OK : 49 questions (brouillon), validate 0 problème ; inspecteur désactivé mais utilisé : à confirmer en FIX |
| Q-sncf-2c | OK : 46 questions (brouillon), validate 0 problème ; ir-home-net repose sur les guides 7.0 et 7.2, à vérifier en FIX |
| Q-ensld-3a | OK : 47 questions (brouillon), validate 0 problème ; sources WAN anciennes (principes seulement) ; 9 points à ajouter au cours, surtout chapitre 31 |
| Q-ensld-2b | OK : 53 questions (brouillon), validate 0 problème ; VACL (2 questions) à ajouter au chapitre 23 |
| Q-sncf-2d | OK : 57 questions (brouillon), validate 0 problème ; sorties CLI assemblées et compteurs NAT à relire en FIX ; 9 points à ajouter au cours |
| Q-ensld-3c | OK : 44 questions (brouillon), validate 0 problème ; valeurs par défaut SD-WAN d'un guide ancien, à vérifier en FIX |
| Q-ensld-3b | OK : 46 questions (brouillon), validate 0 problème ; exception fail-close de GET VPN et ordre de migration déduits du guide |
| Q-sncf-3b | OK : 58 questions (brouillon), validate 0 problème ; sorties CLI assemblées à partir d'extraits, à comparer aux originaux en FIX |
| Q-ensld-4a | OK : 46 questions (brouillon), validate 0 problème ; clinic-backup-admission (RSVP à travers un opérateur) à confirmer en FIX |
| Q-ensld-4b | OK : 36 questions (brouillon), validate 0 problème ; classe CoPP partagée posée comme fait de l'énoncé ; question proche d'une question de 4a à comparer en FIX |
| Q-sncf-3c | OK : 55 questions (brouillon), validate 0 problème ; niveau de détail de Security Cloud Control à juger en FIX |
| Q-sncf-4a | OK : 52 questions (brouillon), validate 0 problème ; chapitre 41 à corriger (adresse IP des événements Secure Endpoint), 4 faits à ajouter aux chapitres 41 et 44 |
| Q-ensld-5a | OK : 35 questions (brouillon), validate 0 problème ; deux questions NETCONF/RESTCONF (configuration candidate partagée) suivent la RFC 8040, non vérifiées sur IOS XE |
| Q-ensld-5b | OK : 33 questions (brouillon), validate 0 problème ; échec de gNMI derrière un proxy HTTP/1.1 déduit |
| Q-ensld-4c | OK : 55 questions (brouillon), validate 0 problème ; surcharge WAN de PIM bidirectionnel et indépendance DR/HSRP déduites |
| FIX-ensld-bank-routing | OK : 171 questions relues, 9 corrigées sur le fond ou les sources, 65 titres de références complétés, aucune réponse changée ; content:validate 0 |
| Q-sncf-4b | OK : 50 questions (brouillon), validate 0 problème ; banque SNCF complète (683) ; confinement ISE fondé sur une note de la version 6.1, à vérifier en FIX |
| QZ-ensld-11 | 10 (dragdrop 2, multi 1, single 7), 0 problème |
| QZ-sncf-12 | 10 (dragdrop 1, multi 3, ordering 1, single 5), 0 problème |
| QZ-sncf-11 | 10 (dragdrop 1, multi 2, single 7), 0 problème |
| QZ-ensld-12 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| FIX-ensld-bank-campus | OK : 171 questions relues, 11 corrigées sur le fond ou les sources (une était fausse : GLBP), 57 titres de références complétés, aucune lettre de réponse changée ; content:validate 0 |
| QZ-sncf-13 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| FIX-sncf-bank-deployment | OK : 205 questions relues, 18 corrigées sur le fond ou les sources, 89 titres de références complétés, aucune lettre de réponse changée ; content:validate 0 |
| QZ-sncf-14 | 10 (dragdrop 1, multi 3, ordering 1, single 5), 0 problème |
| QZ-ensld-13 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-ensld-14 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| FIX-sncf-bank-configuration | OK : 205 questions relues, 18 corrigées (dont un quasi-doublon réécrit, renommé sncf-2a-dns-rule-zone-condition), aucune lettre de réponse changée ; content:validate 0 ; erreurs de cours aux chapitres 23, 27 et 31 |
| QZ-sncf-15 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-ensld-15 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-ensld-17 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-sncf-21 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-ensld-21 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-sncf-22 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-sncf-16 | 10 (dragdrop 2, multi 2, single 6), 0 problème |
| QZ-ensld-16 | 10 (dragdrop 1, multi 2, single 7), 0 problème |
| QZ-sncf-23 | 10 (dragdrop 1, multi 3, ordering 1, single 5), 0 problème |
| QZ-ensld-22 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-sncf-24 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-ensld-23 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-sncf-26 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-sncf-25 | 10 (dragdrop 1, multi 3, ordering 1, single 5), 0 problème |
| QZ-sncf-27 | 10 (dragdrop 1, multi 4, ordering 1, single 4), 0 problème |
| QZ-ensld-24 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-ensld-27 | 10 (dragdrop 1, multi 3, single 6), 0 problème |
| QZ-ensld-26 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-ensld-25 | 10 (dragdrop 1, multi 1, single 8), 0 problème |
| QZ-ensld-31 | 10 (dragdrop 1, multi 2, single 7), 0 problème |
| QZ-sncf-28 | 10 (dragdrop 1, multi 3, ordering 1, single 5), 0 problème |
| QZ-sncf-29 | 10 (dragdrop 1, multi 3, ordering 1, single 5), 0 problème |
| QZ-ensld-32 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-sncf-210 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-sncf-31 | 10 (dragdrop 1, multi 3, ordering 2, single 4), 0 problème |
| QZ-ensld-34 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-ensld-33 | 10 (dragdrop 1, multi 1, single 8), 0 problème |
| QZ-sncf-212 | 10 (dragdrop 1, multi 3, ordering 1, single 5), 0 problème |
| QZ-ensld-41 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-sncf-211 | 10 (dragdrop 1, multi 3, single 6), 0 problème |
| QZ-sncf-32 | 10 (dragdrop 1, multi 3, ordering 1, single 5), 0 problème |
| QZ-ensld-35 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-ensld-42 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-sncf-33 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-sncf-34 | 10 (dragdrop 1, multi 4, ordering 1, single 4), 0 problème |
| QZ-ensld-43 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-sncf-42 | 10 (dragdrop 1, multi 3, ordering 1, single 5), 0 problème |
| QZ-ensld-51 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-sncf-41 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-ensld-52 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-sncf-35 | 10 (dragdrop 2, multi 1, ordering 1, single 6), 0 problème |
| QZ-ensld-44 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-sncf-43 | 10 (dragdrop 2, multi 2, ordering 1, single 5), 0 problème |
| QZ-ensld-53 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-sncf-44 | 10 (dragdrop 1, multi 3, ordering 1, single 5), 0 problème |
| FIX-ensld-bank-automation | OK : 68 questions relues, 10 corrigées sur le fond ou les sources (dont un quasi-doublon réécrit, ensld-5b-sm-steady-and-variable), 8 titres de référence ; aucune lettre de réponse changée ; plus aucune question ne dépend du nombre de récepteurs par abonnement ; content:validate 0 |
| FIX-ensld-course (partie 1) | OK : chapitres 11 à 17 corrigés (exemple EIGRP du chapitre 13 conforme au RFC 7868, identifiants de grappe BGP, FTP et NAT64 retirés des certitudes) ; aucun quiz modifié ; check-cert 0. Ouverts : RFC 7868 §3.2 et §3.5 se contredisent, chaînes de clés IS-IS (quiz 12, question 04) |
| FIX-ensld-bank-wan | OK : 137 questions relues, 5 corrigées sur le fond (dont un quasi-doublon réécrit, ensld-3a-dw-shared-fiber-fate), titres ou adresses de référence corrigés dans 30 fichiers ; aucune lettre de réponse changée ; content:validate 0 |
| FIX-sncf-bank-integration | OK : 102 questions relues, 8 corrigées sur le fond, 2 sur les références, 43 titres de référence ; doublon réécrit et renommé sncf-4a-mal-first-time-analysis ; ISE-PIC présenté comme un serveur existant (vente arrêtée) ; aucune lettre de réponse changée ; content:validate 0 |
| FIX-ensld-bank-services | OK : 137 questions relues, 9 corrigées sur le fond ou la source (dont ensld-4c-reflection-two-borders selon le RFC 9856), 17 titres de référence ; aucune lettre de réponse changée ; content:validate 0 |
| FIX-sncf-bank-troubleshooting | OK : 171 questions relues, 19 corrigées sur le fond ou la source, 13 titres de référence ; aucune lettre de réponse changée ; content:validate 0 ; banque SNCF entièrement relue |
| FIX-ensld-course (partie 2) | OK : chapitres 21 à 27 et 31 à 33 corrigés, une explication du quiz 27 précisée ; check-cert 0. Non confirmés : NSR OSPF sur StackWise Virtual, portée exacte des VLAN maps (page Cisco contradictoire) |
| FIX-sncf-course (partie 2) | OK : chapitres 21 à 29 et 210 à 212 corrigés ; aucun quiz ni question de banque à changer ; check-cert 0. Ouverts (pages Cisco contradictoires, à ne pas interroger) : groupes d'interfaces dans les règles de contrôle d'accès, déploiement après une mise à jour de géolocalisation |
| FIX-sncf-course (partie 1) | OK : chapitres 11 à 16 et 31 à 33 corrigés ; aucun quiz ni question de banque à changer ; check-cert 0. À faire par un humain : comparer les sorties CLI des chapitres 32 et 33 aux notes techniques 212321 et 214577 dans un navigateur (comparaison faite sur extraits seulement) |
| FIX-ensld-course (partie 3) | OK : chapitres 34, 35, 41 à 44 et 51 à 53 corrigés ; aucun quiz ni question de banque à changer ; check-cert 0 ; cours ENSLD entièrement relu |
| FIX-sncf-course (partie 3) | OK : chapitres 34, 35 et 41 à 44 corrigés, une référence ajoutée au quiz 43 (question 07), NAT ID précisé au chapitre 28 ; aucune question de banque à changer ; check-cert 0 ; cours SNCF entièrement relu. Temps de lecture recalculés pour SNCF et ENSLD |
| Orchestrator, contrôles finaux | OK : content:validate, check-cert et check-quiz 0 problème (SNCF, ENSLD) ; content:check 0 erreur ; 561 tests réussis, 52 ignorés ; seed deux fois, second passage sans changement ; SPECS-CISCO-8 écrit |

## Review / FIX notes
- ENSLD, à éviter dans les questions (sources en désaccord, anciennes ou déduites) : valeur par défaut d'auto-summary EIGRP ; préférence ULA ou IPv4 (RFC 10076) ; nombre de VRF en VRF-lite et de routeurs par VLAN WAN ; fenêtre anti-rejeu maximale et délai OMP ; multipath-relax sur IOS XE ; ICMP avec NAT64 à états ; NSR OSPF sur StackWise Virtual ; nombre maximal d'instances MST ; délai Fast PoE ; puissance UPOE à l'équipement.
- SNCF, à éviter dans les questions : relation entre accès zero trust sans client et politique de contrôle d'accès (aucune page Cisco lue ne la décrit) ; modes et niveaux d'EVE, valeur par défaut d'EVE ; longueur de la clé d'enregistrement ; place des exemptions VPN automatiques dans l'ordre NAT ; « Fastpath et Trust ignorent la découverte » tant que ce point n'est pas confirmé.
- SNCF, à éviter aussi : sort d'un paquet reçu par un nœud de cluster qui n'est pas propriétaire de la connexion (transmis ou rejeté selon les guides).
- SNCF, à éviter aussi : plage de métrique des routes statiques (1 à 254 ou 255), combinaison du suivi de route et d'ECMP, valeur par défaut de Snort fail open, MTU d'un inline set, trafic non IP autre qu'ARP en mode transparent, liste des hyperviseurs de la haute disponibilité du Management Center virtuel.
- SNCF, à éviter aussi : ordre exact entre déchiffrement, identité et analyse réseau ; statut « faisant autorité ou non » de l'agent d'identité passive ; politiques de base qui activent SnortML ; place des règles d'URL. ENSLD, à éviter aussi : YANG Patch, encodages gNMI pris en charge par IOS XE, chiffres commerciaux des fournisseurs de cloud.
- ENSLD, QoS : signalisation d'appel et vidéo diffusée ont des marquages inversés entre la RFC 4594 (CS5, CS3) et Cisco (CS3, CS5) ; une question doit nommer sa source ou éviter ces deux classes. La limite LLQ de 33 % est une recommandation ; l'Anycast RP avec MSDP ne vaut que pour IPv4.
- SNCF, FIX du cours : comparer les sorties CLI des chapitres 32 et 33 (packet-tracer, capture, firewall-engine-debug, system support trace) avec le texte complet des notes techniques Cisco 212321 et 214577, car elles ont été assemblées à partir d'extraits.
- ENSLD, chapitre 12 à compléter en FIX : une route redescendue (leaked) est moins préférée que les routes de niveaux 1 et 2 (RFC 5302, 3.2) ; chapitre 11 : la RFC 3531 recommande les bits de gauche pour la partie gauche seulement.
- SNCF, FIX de la banque : états PRIMARY et SECONDARY des sorties de cluster (note technique 216745, version 9.12) à comparer aux états affichés par la version 10.x ; chapitres 15 et 16 à compléter avec les faits listés dans Q-sncf-1d.
- SNCF, FIX : sncf-1a-rt-etherchannel-member suit la restriction explicite du guide (EtherChannel refusé dans un bridge group en mode routé) alors que la page des interfaces ne précise pas le mode : à confirmer ou à remplacer.
- SNCF, FIX de la banque : les raisons de « Would have dropped » (série 1b) viennent du guide 7.6, aucune page 10.x trouvée ; la note technique 221692 documente ECMP avec suivi de route (peut lever la restriction).
- ENSLD, chapitre 21 à vérifier en FIX : priorité entre BGP graceful restart et NSR (la page IOS XE suggère l'inverse du cours) ; aucune question n'en dépend. Chapitre 17 : FTP avec NAT64 à état, la page Cisco se contredit.
- SNCF, chapitre 31 à corriger en FIX : « blocked packets » de show snort statistics désigne selon la référence des commandes des rejets du plan de données, pas des blocages de Snort ; aucune question n'en dépend.
- SNCF, chapitre 23 à vérifier en FIX : une liste Security Intelligence personnalisée modifiée demande-t-elle un déploiement ? (le guide 10.x semble dire non) ; aucune question n'en dépend.
- SNCF, FIX : sncf-2b-nap-rule-needs-disabled-inspector (inspecteur désactivé mais utilisé quand même) à confirmer sur le texte de Cisco ; chapitre 27 : cas où la qualification par profil d'hôte est indisponible, à compléter.
- ENSLD, FIX du domaine wan : les valeurs par défaut SD-WAN de la série 3c viennent d'un guide fondé sur Manager 20.6 ; les vérifier sur un guide récent.
- SNCF, chapitre 41 à corriger en FIX : un événement de fichier de Secure Endpoint porte l'adresse du poste (Receiving IP) ; seuls les événements rétrospectifs n'ont pas d'adresse. docs.xdr.security.cisco.com (documentation publique de Cisco) sert WebFetch normalement, seul le navigateur sans interface avait été refusé : hôte accepté avec WebFetch seulement ; ne pas insister s'il refuse.
- ENSLD : banque complète, 684 questions (171/171/137/137/68 ; les quotas par domaine arrondis donnent 684 et non 683).
- SNCF, banque deployment : sncf-1a-tr-mac-learning-disabled, l'option a (entrées ARP statiques) est défendable (le guide 10.x dit qu'une entrée ARP statique ajoute une entrée MAC statique) : à réécrire.
- SNCF : sncf-1a-tr-mac-learning-disabled corrigée par FIX-sncf-bank-deployment (option a remplacée).
- SNCF : ISE-PIC n'est plus vendu depuis le 03/11/2025 (fin de support 30/11/2027) : revoir sncf-4b-px-pic-possible-rule (déploiement neuf) dans FIX-sncf-bank-integration et ajouter la mention aux chapitres 24 et 43. Entra ID avec le portail captif : pages 10.x contradictoires, aucune question ne doit en dépendre.
- ENSLD chapitre 13, exemple « If A fails, B takes over immediately, although C has the better total » : contraire au RFC 7868 §3.2, à corriger dans FIX-ensld-course. SNCF chapitre 14, redémarrage d'une unité suspendue : à corriger dans FIX-sncf-course.
- Vague terminée le 22/12/2026 : SNCF et ENSLD complets en brouillon, contrôles finaux et double chargement de test réussis (docs/SPECS-CISCO-8.md). Pas de PR sans demande du propriétaire.
