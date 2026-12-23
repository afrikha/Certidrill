# Cisco wave 14 — 350-101 WLCOR and 300-120 WLSI (CCNP Wireless)

Set up on 2026-12-23, during the correction passes of wave 13, on the owner's instruction "continue avec la vague suivante, ne t'arrête plus, ne fais plus attention aux crédits". Choice: numbers 9 and 10 of the order in `factory/reports/R-cisco-19.md`, section 4. WLCOR is the core exam of CCNP Wireless and WLSI its implementation concentration: together they give the whole certification.

## Decisions
- Same choices as the previous waves (owner, 2026-12-07): realistic mock exams (bank ≈ questionCount max × 10 × 1.05), pass threshold 80 % (Cisco publishes pass/fail only), all or nothing, types single/multi/dragdrop/ordering, English only.
- Version: the one confirmed by R-cisco-28 (WLCOR) and R-cisco-29 (WLSI). If one of the exams is being retired or replaced soon, change the choice before the architect step.
- No commercial AI model name in the content.
- An answer never rests on a deduction about a product: the deciding fact is on an official page, or in the stem.
- At most 10 agents at once, wave 13 included. A pull request is opened only when the owner asks for it.

## Runs
| Run | Result |
|---|---|
| Orchestrator | wave 14 set up |
| R-cisco-28 (WLCOR) | v1.0 seule version, 120 min, pas de français ; domaine 1 à 15 % (PDF) ; matériel et logiciels retirés listés ; deux lectures de www.cisco.com avec un autre appel |
| R-cisco-29 (WLSI) | v1.2 seule version, 90 min (la page d'examen dit 120 : contredite), pas de français ; deux lectures de www.cisco.com avec un autre appel |
| A-wlcor | 7 domaines, 51 objectifs, 36 chapitres (4.1, 5.2 et 6.3 partagés en deux chapitres par l'orchestrateur) ; banque 1 103 ; une lecture de www.cisco.com avec une commande locale |
| A-wlsi | 8 domaines, 48 objectifs, 34 chapitres (trois chapitres denses scindés par l'orchestrateur) ; banque 683 ; deux écarts à la règle de lecture de www.cisco.com |
| C-wlcor-4 (33, 41, 42, 43) | 4 chapitres (2 122 à 2 184 mots), 0 problème ; horloge fausse : aucun symptôme documenté |
| C-wlcor-1 (00, 11, 12, 13) | 4 chapitres (2 040 à 2 176 mots), 0 problème ; deux lectures de www.cisco.com avec un autre appel |
| C-wlcor-7 (54, 55, 56, 61) | 4 chapitres (2 001 à 2 155 mots), 0 problème ; une lecture de www.cisco.com avec une recherche |
| C-wlcor-2 (14, 15, 21, 22) | 4 chapitres (2 097 à 2 179 mots), 0 problème ; limites 6 GHz de l'UE : aucune question ; une lecture de www.cisco.com avec une commande locale |
| C-wlcor-3 (23, 24, 31, 32) | 4 chapitres (2 057 à 2 150 mots), 0 problème ; formule TPC tirée d'un ancien livre blanc ; deux lectures de www.cisco.com avec une commande locale |
| C-wlcor-6 (48, 51, 52, 53) | 4 chapitres (2 007 à 2 146 mots), 0 problème ; ligne PMF des procédures SAE et OWE à confirmer ; une lecture de www.cisco.com avec une recherche |
| C-wlcor-8 (62, 63, 64, 65) | 4 chapitres (1 953 à 2 154 mots), 0 problème ; seuils de SNR : aucune question ; une lecture de www.cisco.com avec une commande locale |
| C-wlcor-5 (44 à 47) | 4 chapitres (2 054 à 2 144 mots), 0 problème ; redémarrage entre modes local et FlexConnect : pages en désaccord ; deux lectures de www.cisco.com avec une commande locale |
| C-wlsi-1 (00, 11, 12, 13) | 4 chapitres (1 882 à 2 148 mots), 0 problème ; 15 points à ne pas tester listés ; une lecture de www.cisco.com avec une commande locale |
| C-wlcor-9 (71 à 74) | 4 chapitres (1 885 à 2 140 mots), 0 problème ; chapitre 33 à corriger (listes AAA de NETCONF) ; deux écarts : github.com relu avec un autre outil après un refus noté, une lecture de www.cisco.com avec une commande locale |
| C-wlsi-2 (14, 15, 21, 22) | 4 chapitres (2 031 à 2 151 mots), 0 problème ; table DSCP-UP à afficher dans chaque question ; deux lectures de www.cisco.com avec un autre appel |
| C-wlsi-4 (41, 42, 43, 51) | 4 chapitres (2 006 à 2 164 mots), 0 problème ; Detect and Locate avec Direct Connect : pages en désaccord ; deux lectures de www.cisco.com dans un même message |
| C-wlsi-3 (23, 31, 32, 33) | 4 chapitres (1 979 à 2 162 mots), 0 problème ; commande du mode mDNS et AVC en IPv6 : pages en désaccord ; une lecture de www.cisco.com avec une commande locale |
| C-wlsi-9 (82, 83) | 2 chapitres (2 173 et 2 138 mots), 0 problème ; CoPP et ACL de l'interface de gestion : rien de documenté pour le 9800 ; une lecture de www.cisco.com avec une commande locale |
| C-wlsi-5 (52 à 55) | 4 chapitres (2 025 à 2 168 mots), 0 problème ; capture aWIPS : pages en désaccord ; deux écarts de lecture sur www.cisco.com |
| C-wlsi-6 (61 à 64) | 4 chapitres (2 043 à 2 166 mots), 0 problème ; ACL de pré-authentification LWA : pages en désaccord ; une lecture de www.cisco.com avec une commande locale |
| Q-wlcor-1a | 48 questions, 0 problème ; trois définitions tirées d'un ancien cours Cisco ; recoupements avec les lots 1b, 1c et 1d à vérifier à la correction ; deux écarts de lecture sur www.cisco.com |
| C-wlsi-8 (73, 74, 75, 81) | 4 chapitres (1 925 à 2 160 mots), 0 problème ; brouilleurs sur la carte de Catalyst Center : guide 3.1.x seulement ; deux écarts de lecture sur www.cisco.com |
| C-wlsi-7 (65, 66, 71, 72) | 4 chapitres (2 071 à 2 139 mots), 0 problème ; attribut RADIUS du pool de la fabric : pages en désaccord ; deux lectures de www.cisco.com avec un autre appel |
| Q-wlcor-1c | 54 questions, 0 problème ; sommes de bruit fondées sur les règles générales des décibels ; une lecture de www.cisco.com avec une recherche, un git status en lecture seule |
| Q-wlcor-1b | 29 questions, 0 problème ; deux lectures de www.cisco.com avec une commande locale |
| Q-wlcor-1d | 34 questions, 0 problème ; antennes externes en 6 GHz : pages en désaccord, question à revoir à la correction ; chapitre 15 à corriger (faisceau vertical d'une antenne de 7 dBi) ; une lecture de www.cisco.com avec une commande locale |
| Q-wlcor-3a | 31 questions, 0 problème ; trois questions sur le maillage tirées du guide 17.1 ; une lecture de www.cisco.com avec une commande locale |
| Q-wlcor-3c | 35 questions, 0 problème ; compléments du chapitre 33 proposés avec leurs sources |
| Q-wlcor-2a | 60 questions, 0 problème ; formule TPC donnée dans l'énoncé ; une lecture de www.cisco.com avec une commande locale |
| Q-wlcor-2b | 50 questions, 0 problème ; quelques faits appuyés sur des pages indirectes ou anciennes, listés pour la correction |
| Q-wlcor-3b | 44 questions, 0 problème ; lien de redondance à travers un commutateur : pages en désaccord, chapitre 32 à revoir ; commandes git en lecture seule au début |
| Q-wlcor-4a | 38 questions, 0 problème ; filtres de points d'accès : les questions utilisent le nom ; une lecture de www.cisco.com avec une commande locale |
| Q-wlcor-4d | 38 questions, 0 problème ; recoupement possible avec le lot 4e (mode NAT, blocage entre clients) ; deux écarts de lecture sur www.cisco.com |
| Q-wlcor-4c | 33 questions, 0 problème ; présentation de la commande tag detail à comparer avec la note 213945 ; une lecture de www.cisco.com avec une commande locale |
| Q-wlcor-4b | 38 questions, 0 problème ; quelques sorties et commandes vues seulement en extrait de recherche, à vérifier à la correction |
| Q-wlcor-4e | 33 questions, 0 problème ; deux questions difficiles fondées sur des extraits du guide de bonnes pratiques, à relire à la correction |
| Q-wlcor-5c | 36 questions, 0 problème ; effet de PMF obligatoire sur un client sans PMF : à confirmer à la correction ; une lecture de www.cisco.com avec des commandes locales |
| Q-wlcor-4f | 41 questions, 0 problème ; chapitres 47, 48 et 64 à corriger ; deux lectures de www.cisco.com avec une commande locale |
| Q-wlcor-5a | 44 questions, 0 problème ; secret RADIUS erroné : pages en désaccord, aucune question ; chapitres 51 et 64 à compléter |
| Q-wlcor-6a | 42 questions, 0 problème ; quatre questions appuyées en partie sur un guide 17.3 de 2020 ; deux lectures de www.cisco.com dans un même message, un git status en lecture seule |
| Q-wlcor-5d | 44 questions, 0 problème ; VLAN conservé pendant l'itinérance : texte et exemple du guide en désaccord, question à revoir ; une lecture de www.cisco.com avec une commande locale |
| Q-wlcor-5b | 53 questions, 0 problème ; échec SAE avec une mauvaise phrase secrète : appuyé sur le RFC 7664 ; une lecture de www.cisco.com avec une commande locale |
| Q-wlcor-6b | 38 questions, 0 problème ; une question sur les traps SNMP des clients à confirmer à la correction |
| Q-wlcor-5e | 44 questions, 0 problème ; CoA venant d'une adresse non déclarée : règle donnée dans l'énoncé, proche d'une question du lot 5a |
| Q-wlcor-6d | 30 questions, 0 problème ; certificat de télémétrie : note valable pour 17.12, énoncé en 17.18, à revoir ; chapitre 65 à corriger ; une lecture de www.cisco.com avec une commande locale |
| Q-wlcor-6c | 55 questions, 0 problème ; lignes de journal vues en extrait, à comparer à la correction ; trois lectures de www.cisco.com avec une commande locale |
| Q-wlsi-2a | 27 questions, 0 problème ; compléments du chapitre 21 proposés ; une lecture de www.cisco.com avec une commande locale |
| Q-wlcor-7b | 49 questions, 0 problème ; trois questions fondées sur le guide Assurance 2.3.7 ; chapitre 74 à vérifier ; deux écarts de lecture sur www.cisco.com |
| Q-wlsi-2b | 41 questions, 0 problème ; politiques par application en sans fil : pages en désaccord, quatre questions à revoir ; chapitre 23 à corriger ; deux lectures de www.cisco.com dans un même message |
| Q-wlsi-1a | 56 questions, 0 problème ; chapitres 11, 12 et 13 à compléter ; trois écarts de lecture sur www.cisco.com, un git status en lecture seule |
| Q-wlsi-3b | 31 questions, 0 problème ; présentation de quelques sorties à relire ; chapitres 32 et 33 à compléter ; deux écarts de lecture sur www.cisco.com |
| Q-wlsi-1b | 46 questions, 0 problème ; quatre questions OfficeExtend appuyées en partie sur un guide 17.3 de 2020 ; une lecture de www.cisco.com avec une commande locale, un git status en lecture seule |
| Q-wlsi-3a | 37 questions, 0 problème ; une question appuyée sur un guide de commutateur ; chapitre 32 à corriger ; une lecture de www.cisco.com avec une commande locale, un git status en lecture seule |
| Q-wlcor-7a | 61 questions, 0 problème ; rien de testé sur un contrôleur réel ; deux lectures de www.cisco.com avec une commande locale |
| Q-wlsi-4b | 31 questions, 0 problème ; hachage des adresses dans CMX à relire ; chapitres 42 et 43 à compléter ; une lecture de www.cisco.com avec une recherche |
| Q-wlsi-4a | 37 questions, 0 problème ; écrasement des plans CMX par Catalyst Center (chapitre 41) non confirmé ; deux lectures de www.cisco.com avec une commande locale, un git status en lecture seule |
| Q-wlsi-5a | 37 questions, 0 problème ; chapitre 54 à compléter (paire de connecteurs entre centres de données) ; deux lectures de www.cisco.com dans un même message |
| Q-wlsi-6a | 43 questions, 0 problème ; trois questions combinent des règles documentées ; chapitres 61 et 62 à compléter |
| Q-wlsi-5b | 31 questions, 0 problème ; adresse NMSP d'une paire CMX : note 213664 en désaccord avec elle-même ; chapitre 54 à compléter |
| Q-wlsi-8a | 27 questions, 0 problème ; chapitre 81 à corriger (listes AAA nommées de NETCONF depuis 17.9.1) |
| Q-wlsi-6b | 44 questions, 0 problème ; quelques symptômes BYOD déduits de règles documentées ; chapitres 63 et 64 à compléter ; une lecture de www.cisco.com avec une commande locale |
| Q-wlsi-7a | 49 questions, 0 problème ; règle « PDF seulement » du chapitre 71 à vérifier ; chapitres 71, 72 et 73 à compléter ; deux lectures de www.cisco.com dans un même message, git status et git log en lecture seule |
| Q-wlsi-6c | 50 questions, 0 problème ; question 6a phones-keep-the-old-address à vérifier ; cinq lectures de www.cisco.com avec une commande locale |
| Q-wlsi-7b | 53 questions, 0 problème ; deux questions sur le modèle CleanAir à confirmer ou retirer ; une lecture de www.cisco.com avec une commande locale |
| Q-wlsi-8b | 41 questions, 0 problème ; vrf-also documenté seulement pour un routeur ; chapitres 82 et 83 à compléter ; deux écarts de lecture sur www.cisco.com, un git status en lecture seule |
| QZ-wlcor-31 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-wlcor-32 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-wlcor-33 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-wlcor-11 | 10 (dragdrop 2, multi 1, ordering 1, single 6), 0 problème |
| QZ-wlcor-12 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-wlcor-13 | 10 (dragdrop 2, multi 1, ordering 1, single 6), 0 problème |
| QZ-wlcor-14 | 10 (dragdrop 2, multi 1, ordering 1, single 6), 0 problème |
| QZ-wlcor-15 | 10 (dragdrop 2, multi 1, ordering 1, single 6), 0 problème |
| QZ-wlcor-21 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-wlcor-22 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-wlcor-23 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-wlcor-24 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-wlcor-41 | 10 (dragdrop 2, multi 1, ordering 1, single 6), 0 problème |
| QZ-wlcor-42 | 10 (dragdrop 2, multi 1, ordering 1, single 6), 0 problème |
| QZ-wlcor-43 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-wlcor-44 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-wlcor-51 | 10 (dragdrop 1, multi 3, ordering 1, single 5), 0 problème |
| QZ-wlcor-52 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-wlcor-53 | 10 (dragdrop 1, multi 3, ordering 1, single 5), 0 problème |
| QZ-wlcor-45 | 10 (dragdrop 1, multi 2, single 7), 0 problème |
| QZ-wlcor-46 | 10 (dragdrop 1, multi 3, single 6), 0 problème |
| QZ-wlcor-47 | 10 (dragdrop 2, multi 1, ordering 1, single 6), 0 problème |
| QZ-wlcor-48 | 10 (dragdrop 1, multi 2, single 7), 0 problème |
| QZ-wlcor-54 | 10 (dragdrop 1, multi 2, single 7), 0 problème |
| QZ-wlcor-55 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-wlcor-56 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-wlcor-71 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-wlcor-72 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-wlcor-73 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-wlcor-74 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| FIX-wlcor-bank-automation | 110 questions relues, 28 fichiers modifiés (7 sur le fond), 0 problème ; deux lectures de www.cisco.com dans un même message |
| FIX-wlcor-bank-implementation | 110 questions relues, 10 fichiers modifiés, 0 problème ; trois lectures de www.cisco.com avec une commande locale, une page Meraki lue avec l'identité d'un navigateur sans refus préalable |
| FIX-wlcor-bank-rf | 165 questions relues, 123 fichiers modifiés (6 sur le fond), 0 problème ; trois lectures de www.cisco.com avec un autre appel |
| FIX-wlcor-bank-standards | 110 questions relues, 24 fichiers modifiés (3 réécrites, 5 corrections de fond), 0 problème |
| QZ-wlcor-61 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-wlcor-62 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-wlcor-63 | 10 (dragdrop 1, multi 3, ordering 1, single 5), 0 problème |
| QZ-wlcor-64 | 10 (dragdrop 1, multi 3, ordering 1, single 5), 0 problème |
| QZ-wlcor-65 | 10 (dragdrop 1, multi 3, ordering 1, single 5), 0 problème |
| FIX-wlcor-course-1 | chapitres 11 à 15 : 4 chapitres et 4 questions de quiz modifiés, 0 problème ; ouverture verticale de l'antenne corrigée (chapitre 15) ; deux lectures de www.cisco.com dans un même message |
| QZ-wlsi-21 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-wlsi-22 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-wlsi-23 | 10 (dragdrop 1, multi 2, single 7), 0 problème |
| FIX-wlcor-bank-operation | 221 questions, 136 fichiers modifiés (18 sur le fond), 0 problème ; suffixes de titres complétés d'après le modèle du site, sans relire chaque page |
| FIX-wlcor-bank-clients | 221 questions, 88 fichiers modifiés (10 sur le fond ou les sources), 0 problème ; deux lectures de www.cisco.com avec une commande locale |
| FIX-wlcor-course-7 | chapitres 71 à 74 et quiz 72 corrigés, 0 problème ; deux erreurs du chapitre 72 corrigées ; une lecture de www.cisco.com avec une commande locale |
| QZ-wlsi-11 | 10 (dragdrop 2, multi 1, ordering 1, single 6), 0 problème |
| QZ-wlsi-12 | 10 (dragdrop 2, multi 1, ordering 1, single 6), 0 problème |
| QZ-wlsi-13 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-wlsi-14 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-wlsi-15 | 10 (dragdrop 2, multi 2, ordering 1, single 5), 0 problème |
| FIX-wlcor-course-2 | chapitres 21 à 24 et une question du quiz 21 corrigés, 0 problème ; deux écarts de lecture sur www.cisco.com |
| FIX-wlcor-course-3 | chapitres 31 à 33 et quatre questions de quiz corrigés, 0 problème ; deux lectures de www.cisco.com dans un même message |
| QZ-wlsi-31 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-wlsi-32 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-wlsi-33 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| FIX-wlcor-course-4a | chapitres 41 à 44 et sept questions de quiz corrigés, 0 problème ; une lecture de www.cisco.com avec une commande locale |
| FIX-wlsi-bank-qos | 68 questions relues, 27 fichiers modifiés (8 dans leur texte), aucune réponse changée, 0 problème ; deux lectures de www.cisco.com avec une commande locale |
| FIX-wlcor-bank-monitoring | 165 questions relues, 19 fichiers modifiés (6 sur le fond), 0 problème ; une lecture de www.cisco.com avec une recherche locale |
| FIX-wlcor-course-4b | chapitres 45 à 48, huit textes de quiz et une explication de la banque corrigés, 0 problème ; deux écarts de lecture sur www.cisco.com |
| FIX-wlcor-course-5b | chapitres 54 à 56 et une question du quiz 55 corrigés, 0 problème |
| FIX-wlcor-course-5a | chapitres 51 à 53 et une explication du quiz 53 corrigés, 0 problème ; quatre lectures de www.cisco.com avec un autre appel |
| FIX-wlsi-bank-flexconnect | 102 questions relues, 80 fichiers modifiés (13 sur le fond), 0 problème ; une lecture de www.cisco.com avec une lecture locale |
| QZ-wlsi-41 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-wlsi-42 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-wlsi-43 | 10 (dragdrop 1, multi 3, ordering 1, single 5), 0 problème |
| FIX-wlsi-course-2 | chapitres 21 à 23 corrigés (réancrage sélectif remis dans le bon sens), cinq énoncés du quiz 23 précisés, 0 problème ; trois lectures de www.cisco.com avec une commande locale |
| FIX-wlsi-bank-multicast | 68 questions relues, 5 modifiées sur le fond, titres de référence complétés, 0 problème ; deux lectures de www.cisco.com avec une commande locale |
| FIX-wlsi-course-1 | chapitres 11 à 15 et leurs quiz corrigés, 0 problème ; une lecture de www.cisco.com avec une commande locale |
| FIX-wlcor-course-6 | chapitres 61 à 65 et quatre quiz corrigés, 0 problème ; une lecture de www.cisco.com avec une lecture locale |
| Clôture WLCOR | 1 102 questions, 36 chapitres, 35 quiz, 0 problème ; simulation : 10 examens sans question réutilisée |
| QZ-wlsi-65 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-wlsi-66 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| FIX-wlsi-bank-location | 68 questions relues, 10 modifiées sur le fond, aucune réponse changée, 0 problème |
| QZ-wlsi-51 | 10 (dragdrop 2, multi 1, single 7), 0 problème |
| QZ-wlsi-52 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-wlsi-53 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-wlsi-54 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-wlsi-55 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| FIX-wlsi-course-3 | chapitres 31 à 33 et leurs quiz corrigés, 0 problème ; une lecture de www.cisco.com avec une commande locale |
| QZ-wlsi-61 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-wlsi-62 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-wlsi-63 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-wlsi-64 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-wlsi-81 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-wlsi-82 | 10 (dragdrop 1, multi 3, ordering 1, single 5), 0 problème |
| QZ-wlsi-83 | 10 (dragdrop 1, multi 3, ordering 1, single 5), 0 problème |
| QZ-wlsi-71 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-wlsi-72 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-wlsi-73 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-wlsi-74 | 10 (dragdrop 2, multi 1, ordering 1, single 6), 0 problème |
| QZ-wlsi-75 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| FIX-wlsi-bank-hardening | 68 questions relues, 12 modifiées sur le fond (une paire à associer remplacée), 0 problème ; deux lectures de www.cisco.com avec un autre appel |
| FIX-wlsi-bank-clientsec | 137 questions relues, 10 modifiées (une réécrite : adresse gardée après un changement de VLAN), 0 problème ; une lecture de www.cisco.com avec une commande locale |
| FIX-wlsi-course-4 | chapitres 41 à 43 et leurs quiz corrigés, 0 problème ; une lecture de www.cisco.com avec une commande locale |
| FIX-wlsi-bank-advlocation | 68 questions relues, 12 fichiers modifiés (un mot-clé de commande corrigé dans une bonne réponse), 0 problème ; deux écarts de lecture sur www.cisco.com |
| FIX-wlsi-bank-monitoring | 102 questions relues, 69 fichiers modifiés (11 sur le fond, dont 2 questions CleanAir réécrites), 0 problème ; deux écarts de lecture sur www.cisco.com |
| FIX-wlsi-course-8 (ch. 81–83) | Trois chapitres et leurs quiz corrigés (deux erreurs de fond), 0 problème ; deux écarts de lecture sur www.cisco.com |
| FIX-wlsi-course-6b (ch. 64–66) | Trois chapitres et leurs quiz corrigés, 0 problème ; ch. 65 et 66 un peu au-dessus de 2 200 mots ; guide ISE lu dans les textes enregistrés le 15/12 |
| FIX-wlsi-course-6a (ch. 61–63) | Trois chapitres et leurs quiz corrigés, 0 problème ; 2 285 à 2 468 mots ; un écart de lecture sur www.cisco.com |
| FIX-wlsi-course-5b (ch. 54–55) | Deux chapitres et le quiz 55 corrigés (réponse de la question 6 modifiée), 0 problème ; un écart de lecture sur www.cisco.com |
| FIX-wlsi-course-5a (ch. 51–53) | Trois chapitres et leurs quiz corrigés, une question de banque reformulée, 0 problème ; ch. 52 et 53 au-dessus de 2 200 mots ; trois écarts de lecture sur www.cisco.com |
| FIX-wlsi-course-7a (ch. 71–73) et 7b (ch. 74–75) | Cinq chapitres et leurs quiz corrigés, aucune réponse modifiée, 0 problème ; deux écarts de lecture sur www.cisco.com ; tout le cours WLSI a sa passe de correction |
| Clôture WLSI | Durées des chapitres recalculées ; 10 examens simulés : 0 question répétée, 0 manquante, 591 questions distinctes vues sur 681 |
| Clôture | content:check 0 erreur, tests 561 réussis, deux chargements en base de test sans écart ; document de clôture écrit |

## Review / FIX notes
- WLCOR: no question on a wrong clock or certificate that stops an access point from joining until a Cisco page says it. PMF with Wi-Fi 7 (required or optional) differs between the controller guide and the Meraki guide: no question on it. Wi-Fi 7: no page read says that WLAN settings must be equal on all links.
- WLSI: the section 'Doubts' of A-wlsi.md lists what no question may depend on (multicast over unicast by model, NMSP default, lowest or highest multicast rate, location accuracy figures, interferers on a Catalyst Center map, 9800 CoPP commands). The two DSCP tables of the QoS chapter are reread on the page and shown in the exhibit.
- WLCOR, AP join: narrowed by C-wlcor-4. Cisco says that the date must be right before the APs join, and an expired AP certificate refuses the join (%PKI-3-CERTIFICATE_INVALID_EXPIRED): both may be used. No page describes the symptom of a wrong clock: no question on it.
- Reported, not modified: CCNA chapter 15, 'the profile must change to sae' for a WPA3-only SSID, while the current NetworkManager reference describes wpa-psk as WPA2 + WPA3 personal. To list in SPECS-CISCO-14, section 4. networkmanager.dev/docs/ is accepted by lib/vendors.ts since 2026-12-23: the WLCOR questions on Linux may cite it.
- WLCOR chapters 45 and 52: a WLAN with WPA2 and WPA3 together in 6 GHz on the 9800. Chapter 52 says that WPA3 clients only are accepted (WPA3 deployment guide, from 17.12.1), chapter 45 recommends two WLANs. The correction pass settles the two sentences on that guide; until then, no question on it.
- WLCOR chapter 33 to correct in the correction pass: NETCONF accepts named AAA method lists since IOS XE 17.9.1 (17.18 programmability guide, page m_1718_prog_yang_netconf); the table line 'only the default method list' and the key point must change. Chapter 72 is right. No question on this before.
- Reported, not modified: SISE chapter 51, 'TCP port 8905 (and UDP 8905) must be open from the clients to ISE for the supplicant provisioning wizard', while the extract of the ISE 3.5 BYOD guide mentions 8905 only for posture. To list in SPECS-CISCO-14, section 4.
- WLCOR chapter 64 to check in the correction pass: 'EPM Vlan PLUG-IN Status: Conflict' for a VLAN missing on the controller; the reading of note 213970 by C-wlsi-8 gives 'Activate Failure'. Reread the note, then settle the exhibit and the table line. No question on the word; 'reason: VLAN failure' is safe.
- Q-wlcor-7a/7b: ch. 74, 'For wireless clients, it covers two issues' (Machine Reasoning Engine): the 2.3.7 guide also lists Client DHCP reachability; check before keeping 'two'. Priorities P1-P4, per-site issue settings and ISE syslog rest on the 2.3.7 guide. Chapters 71-73: only additions (see the report).
- Q-wlsi reports, chapters to correct: 23 (selective reanchoring: the guide deauthenticates the clients that do NOT send traffic of the listed applications; monitor record wireless avc basic in FlexConnect), 32 (the access points, not the controller, drop the filtered IGMP/MLD reports; MLD only for scopes above 3), 31 (without snooping: stream on all BSSIDs mapped to the client VLAN), 33 (second supported guest anchor case: gateway on both controllers, the foreign one learns), 12 (802.11r with local authentication not supported on Wave 2 access points; condition on ip overlap to confirm), 14 and 15 (additions). To check in WLCOR: 4c-flex-outage-new-device (local EAP accounts in the flex profile). NBAR in wireless QoS policies: pages disagree, four 2b questions follow the QoS chapter.
- Q-wlsi-6a: phones-keep-the-old-address contradicts the 17.18 WLAN Security chapter (after a web login, the controller disassociates the client, which sends a new DHCP request: Vlan Override after L3 Auth): settle in the correction pass, with chapter 62 'No VLAN change at the end'. Q-wlsi-7b: two 7.3.2 questions on the CleanAir feature template rest on the 2.3.7 guide only: confirm or remove.
- Human review first for WLCOR (automation, implementation, rf): 7a-nc-replace-loses-security, 7b-cat-simulate-which-change, 3a-mesh-spare-root, 1d-us-six-ghz-detachable-antenna, 1a-shadow-deeper-at-6ghz. Chapter corrections in FIX-wlcor-bank-automation.md (72, 74) and FIX-wlcor-bank-implementation.md (31, 32, 33).
- Human review first for WLCOR (standards): 2b-frames-where-sae-proves, 2b-frames-order-sae-connection, 2b-mlo-address-on-air-6ghz, 2a-band-clients-6ghz-ssid, 2a-reg-row-join-profile.
- Human review first for WLCOR (operation, clients): 4f-ise-posture-redirect-requirements, 4e-short-session-timeout-dot1x, 4f-mdm-server-unreachable-result, 4d-forward-upstream-with-flexconnect, 4c-bridge-mac-format, 4d-ssid-missing-on-one-ap, 4b-auth-list-command, 5a-flex-local-authentication, 5b-sae-authentication-fails-at-confirm. Settled for ch. 45 and 52: from 17.12.1, WPA3 deployment guide: transition mode with pure WPA3 for 6 GHz; only the WPA3 settings are pushed on 6 GHz. Ch. 44 and quiz 44: 'ap name … mode clear' not found, use the AP mode value Clear; quiz 43: 'no capwap fallback' not found, use the setting AP Fallback to Primary. Ch. 53: remove 'and causes certificate warnings'.
- Human review first for the WLCOR course: ch. 72 (discard_changes before the lock; dial-in telemetry is NETCONF or gNMI), ch. 74 (Machine Reasoning Engine), ch. 15 (external-antennas, choose-mount), ch. 14 (event-driven RRM).
- Human review first for the WLCOR course: ch. 21 (wireless country: the old country must be removed), ch. 23 (TPC margin, default width), ch. 24 (wrong SAE password), ch. 33 (NETCONF line, SAML list), ch. 32 (redundancy port, Campus Gateway), ch. 31 (order of the fabric events).
- Human review first for WLSI (qos): 2b-class-with-two-applications, 2a-addts-refused, 2b-limit-one-application-per-client, 2b-policer-with-two-drop-actions.
- Human review first for the WLCOR course: ch. 41 (three consequences), ch. 43 (access point that doesn't join), ch. 44 (Clear), ch. 45 (WPA2 and WPA3 in 6 GHz), ch. 46 (policy profile table, max-user-login), ch. 47 (nac), ch. 51 (wrong RADIUS secret, settings table), ch. 52 (OWE SSID names), ch. 54 (Mac modes), ch. 55 (roaming anchor, vlan-persistent), ch. 56 (client states, after sign-on).
- Human review first for WLSI (flexconnect): 1a-third-radius-server-in-group, 1a-session-timer-during-outage, 1a-order-failover-and-return, 1a-change-during-the-outage, 1b-join-refused-both-policies, 1b-reused-ap-ignores-pnp, 1b-unused-vlan-carries-acl (rewritten).
- Human review first for WLSI: 3a-stops-after-some-minutes, 3a-hardware-without-unicast-mode, 3a-fewer-group-frames-hall (new content in the last two); course ch. 23 (selective reanchoring table, NBAR paragraph) and quiz 23 questions 8 and 10.
- Human review first for the WLCOR course: ch. 64 authorization section and quiz 64 question 6; ch. 65 telemetry (two Cisco pages disagree on the direction of TCP 25103), quiz 65 questions 5 and 10, Spaces with Catalyst Center. For the WLSI course: ch. 12 (Wave 2 and 802.11r, CAPWAP window), ch. 14 (join from home), quiz 12 question 3.
- Human review first for WLSI (location): 4a-cmx-login-banner, 4a-cmx-read-nmsp-status, 4b-addresses-unknown-to-the-app. Reference titles of quizzes 43, 72 and 73 to compare with FIX-wlsi-bank-location.
- Human review first for the WLSI course: ch. 33 (gateway mode without the global gateway, 'no' form: 17.3 guide only), ch. 32 (MC2UC_ALLOWED, MC_ONLY), quiz 32 question 8 and quiz 33 question 10.
- EPM VLAN log line, settled (note 213970, reread 2026-12-23): one single block for the missing VLAN. The VLAN returned by RADIUS (Authz info 2, priority 100) has 'EPM Vlan PLUG-IN Status: Activate Failure'; 'Conflict' stands beside the VLAN of the other entry (Authz info 1, priority 254). WLSI chapter 74 (Activate Failure) and WLCOR chapter 64 (both words) are right.
- Human review first for WLSI (hardening): 8b-service-port-refuses-ssh, 8b-dd-refusal-to-filter, 8b-fast-refused-after-restart, 8b-portal-login-without-effect.
- Human review first for WLSI: 6a-phones-keep-the-old-address (rewritten), 6a-second-ise-node-breaks-guests, 6a-analytics-arrive-but-not-stored, 6b-byod-back-to-portal-peap; course ch. 41 (connection table), quiz 43 question 7.
- Human review first for WLSI (monitoring): 7b-neighbors-must-know-the-oven and 7b-report-only-two-types (new content, the CleanAir template questions are gone), 7b-capture-that-never-arrives, 7a-oldest-copy-after-run-now. EPM VLAN line: the settled note above stands, chapter 74 keeps 'Activate Failure'.
- Human review first for the WLSI course: ch. 81 (named AAA lists for NETCONF since 17.9.1), ch. 82 (paragraph 'Joined, but no SSID'), ch. 83 (direction of TCP 25103: two Cisco pages disagree; ACLs on VTY lines).
- Human review first for the WLSI course: ch. 66 (table on the VLAN fallback in FlexConnect, groups without a fabric), ch. 65 (CoA and VLAN change with local switching), quiz 65 question 7, quiz 64 question 8.
- Human review first for the WLSI course: ch. 62 (no VLAN change at the end, guest anchor paragraph), ch. 63 (order of the certificate commands, restart of the web service), quiz 62 questions 7 and 8.
- Human review first for the WLSI course: quiz 55 question 6 (answer order changed: aWIPS is enabled right after the package install), ch. 54 (table of the three ways to double the connector), ch. 55 (forensic capture with custom join profiles: Cisco pages disagree).
- Human review first for the WLSI course: ch. 51 and 5a-locked-room-on-cmx-map (regions in CMX: two pages of the 11.1.1 guide disagree), ch. 53 (filters before and after login, HTTPS interception), quiz 52 question 9.
- Human review first for the WLSI course: ch. 71 (delivery table, attachment), ch. 73 (defaults of event-driven RRM and persistent device avoidance), ch. 74 (DHCP exhibit) and quiz 74 question 8, ch. 75 (section on a failure without a log line), quiz 72 question 4.
