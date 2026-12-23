# Cisco wave 15 — 350-801 CLCOR and 300-820 CLHCT (CCNP Collaboration)

Set up on 2026-12-23, during the correction passes of wave 14, on the owner's instruction "continue avec la vague suivante, ne t'arrête plus, ne fais plus attention aux crédits". Choice: numbers 11 and 12 of the order in `factory/reports/R-cisco-19.md`, section 4. CLCOR is the core exam of CCNP Collaboration and CLHCT its hybrid and cloud concentration: together they give the whole certification.

## Decisions
- Same choices as the previous waves (owner, 2026-12-07): realistic mock exams (bank ≈ questionCount max × 10 × 1.05), pass threshold 80 % (Cisco publishes pass/fail only), all or nothing, types single/multi/dragdrop/ordering, English only.
- Version: the one confirmed by R-cisco-30 (CLCOR) and R-cisco-31 (CLHCT). If one of the exams is being retired or replaced soon, change the choice before the architect step.
- No commercial AI model name in the content.
- An answer never rests on a deduction about a product: the deciding fact is on an official page, or in the stem.
- At most 10 agents at once, wave 14 included. A pull request is opened only when the owner asks for it.

## Runs
| Run | Result |
|---|---|
| Orchestrator | wave 15 set up |
| R-cisco-30 (CLCOR) | v2.0 seule version, 120 min, anglais seulement ; SRST, H.323, Skinny et Jabber exclus par Cisco ; trois lectures de www.cisco.com avec un autre appel |
| R-cisco-31 (CLHCT) | v2.0 seule version, 90 min, anglais seulement ; remplace CLCEI sous le même numéro ; hôtes roomos.cisco.com et apphub.webex.com ajoutés |
| A-clcor | 6 domaines, 85 objectifs, 41 chapitres (dont 00), banque de 1 103 prévue ; un écart de lecture sur www.cisco.com |
| C-clcor-1 (ch. 00, 11–13) | Quatre chapitres, 0 problème ; 14 doutes dans le rapport (débit d’Opus : deux pages de Cisco se contredisent) ; deux écarts de lecture sur www.cisco.com |
| C-clcor-8 (ch. 44, 51–53) | Quatre chapitres, 0 problème ; doute : routage horaire d’un groupe de recherche, deux pages de Webex se contredisent ; un écart de lecture sur www.cisco.com |
| C-clcor-5 (ch. 32–35) | Quatre chapitres, 0 problème ; ordre des partitions réglé par un guide de dépannage ; quelques faits seulement dans des guides antérieurs à la version 15 |
| C-clcor-7 (ch. 310, 41–43) | Quatre chapitres, 0 problème ; priorité KPML ou rtp-nte : deux pages de Cisco se contredisent (ch. 25 à corriger) ; un git status et un écart de lecture sur www.cisco.com |
| C-clcor-4 (ch. 24–26, 31) | Quatre chapitres, 0 problème ; règle de la correspondance la plus proche lue dans deux anciens guides ; deux écarts de lecture sur www.cisco.com |
| C-clcor-9 (ch. 54–57) | Quatre chapitres, 0 problème, aucun écart de règle ; doute : type d’appel d’un utilisateur contre motif d’un site, ordre non documenté |
| C-clcor-2 (ch. 14–17) | Quatre chapitres, 0 problème ; signataire de l’ITL : deux pages de Cisco se contredisent ; deux écarts de lecture sur www.cisco.com |
| C-clcor-3 (ch. 18, 21–23) | Quatre chapitres, 0 problème ; option 150 contre 66 : sources en désaccord, pas de question ; quatre écarts de lecture sur www.cisco.com |
| A-clhct | 7 domaines, 51 objectifs, 32 chapitres (dont 00), banque de 683 prévue, 682 à écrire ; trois pièges proposés écartés faute de source |
| C-clcor-11 (ch. 63) | Un chapitre, 0 problème ; doute sur la base du pourcentage dans une policy fille ; un écart de lecture sur www.cisco.com |
| C-clcor-10 (ch. 58, 59, 61, 62) | Quatre chapitres, 0 problème ; seuils de perte, gigue et délai différents selon les pages : toujours dans l’énoncé ; deux écarts de lecture sur www.cisco.com |
| C-clhct-1 (ch. 00, 11–13) | Quatre chapitres, 0 problème ; synchronisation des groupes : pages Webex contradictoires, pas de question ; espace rétabli dans une expression du ch. 12 |
| Q-clcor-3b | 50 questions, 0 problème ; priorité de la route list sur le pattern et bascule entre membres documentées seulement dans des guides 4.x ; un écart de lecture sur www.cisco.com |
| C-clcor-6 (ch. 36–39) | Quatre chapitres, 0 problème, cours CLCOR complet (41 chapitres) ; en-têtes exacts envoyés par Unity Connection non trouvés chez Cisco, pas de question ; trois écarts de lecture sur www.cisco.com |
| C-clhct-2 (ch. 14–17) | Quatre chapitres, 0 problème ; noms exigés dans le certificat d’un trunk SRV : deux pages en désaccord, le cours conseille de mettre tous les noms |
| Q-clcor-4a | 55 questions, 0 problème ; valeur par défaut de direct-inward-dial : deux pages en désaccord, réglage montré dans l’énoncé ; un écart de lecture sur www.cisco.com |
| Q-clcor-1a | 59 questions, 0 problème ; abonnés actif/actif (PA 15) contre 100:0 (design 14) : la question ne demande que l’effet |
| Q-clcor-3a | 52 questions, 0 problème ; quelques règles de routage trouvées seulement dans des guides anciens encore en ligne ; un écart de lecture sur www.cisco.com |
| Q-clcor-2a | 56 questions, 0 problème ; priorité des réglages limitée aux cas montrés dans l’énoncé |
| Q-clcor-2b | 54 questions, 0 problème ; motifs d’alarme et règles des appareils SIP tiers lus dans des pages 14 et 12.0 ; un écart de lecture sur www.cisco.com |
| C-clhct-3 (ch. 21–23, 31) | Quatre chapitres, 0 problème ; les seuils de Control Hub diffèrent des cibles de conception de CLCOR 61 : toujours dans l’énoncé |
| C-clhct-4 (ch. 32–35) | Quatre chapitres, 0 problème ; déroulé du routage et codes SIP de bascule documentés seulement dans la Preferred Architecture ; peu de sources sur les messages (3.4.1) |
| C-clhct-6 (ch. 44, 51–53) | Quatre chapitres, 0 problème ; PSTN cloud pour les utilisateurs Unified CM : seulement avec une route list, phrase de CLCOR 53 corrigée |
| C-clhct-5 (ch. 36, 41–43) | Quatre chapitres, 0 problème ; nom du statut après désactivation et licences d’hôte des invités : pages en désaccord, pas de question |
| C-clhct-7 (ch. 61–64) | Quatre chapitres, 0 problème ; réunions Zero-Trust dans le navigateur et sous Linux : pages en désaccord, pas de question |
| Q-clcor-3c | 59 questions, 0 problème ; local route group sans valeur : règle lue dans le design validé 12.x seulement (4 questions) |
| Q-clcor-1b | 52 questions, 0 problème ; changements entre installation et bascule : guide contradictoire, question valable dans les deux cas ; un écart de lecture sur www.cisco.com |
| Q-clcor-5a | 50 questions, 0 problème ; 5.2.1 repose surtout sur la Preferred Architecture de Webex Calling ; un écart de lecture sur www.cisco.com |
| Q-clcor-3e | 53 questions, 0 problème ; tonalité d’occupation rapide pour un pilote injoignable : vient du cours, pas d’une page Cisco |
| Q-clcor-5b | 40 questions, 0 problème ; fuseau d’un service après sa création : pages Webex en désaccord, pas de question |
| Q-clcor-1c | 54 questions, 0 problème ; quelques faits lus seulement dans d’anciennes notes Cisco ; un écart de lecture sur www.cisco.com |
| Q-clcor-3f | 55 questions, 0 problème ; quelques réglages Unity Connection lus dans des guides 10.x et 1.x ; deux écarts de lecture sur www.cisco.com |
| Q-clcor-5c | 46 questions, 0 problème ; bascule entre trunks et unicité des motifs lues seulement dans la Preferred Architecture d’août 2025 |
| Q-clcor-4b | 55 questions, 0 problème ; ressources DSP lues dans un guide IOS 15M&T ; deux écarts de lecture sur www.cisco.com |
| Q-clcor-3d | 62 questions, 0 problème ; urgence et tonalité d’un code refusé documentées seulement dans de vieux guides ; un écart de lecture sur www.cisco.com |
| Q-clcor-5d | 58 questions, 0 problème ; identifiant d’organisation différent sur un ordinateur : page Webex à deux lectures, cas précisé dans l’énoncé |
| C-clhct-8 | 4 chapitres (71 à 74), check-cert 0 sur les 32 chapitres ; aucune macro ni requête exécutée sur un vrai système ; points à ne pas interroger listés dans le rapport |
| Q-clcor-5f | 45 questions, 0 problème ; réponse SCIM 409 fondée sur la RFC 7644 seule, énoncé neutre ; une explication corrigée à la relecture |
| Q-clcor-5e | 37 questions, 0 problème ; règle des groupes imbriqués tirée d’un texte Cisco mal rédigé, l’exemple est clair |
| Q-clcor-6a | 35 questions, 0 problème ; quelques faits lus dans des pages anciennes (12.5, 2006) ; deux écarts de lecture sur www.cisco.com |
| Q-clcor-6b | 31 questions, 0 problème ; une affirmation du chapitre 62 à corriger au FIX ; un écart de lecture sur www.cisco.com |
| Q-clhct-1c | 28 questions, 0 problème ; alias-of-the-proxy à relire en priorité ; une phrase du chapitre 14 à corriger au FIX |
| Q-clhct-1a | 49 questions, 0 problème ; sso-jit-second-group à relire, la page Webex se contredit sur l’appartenance à plusieurs groupes |
| Q-clcor-6c | 44 questions, 0 problème ; banque CLCOR complète ; une phrase du chapitre 62 à corriger au FIX ; un écart de lecture sur www.cisco.com ; 40 tâches de quiz générées |
| Q-clhct-1b | 47 questions, 0 problème ; adresse Google citée comme mauvaise réponse non vérifiée ; un écart de lecture sur www.cisco.com |
| Q-clhct-1d | 47 questions, 0 problème ; ordre des politiques d’une file d’appels à relire, la page Webex est ambiguë |
| Q-clhct-2a | 38 questions, 0 problème ; deux passages du chapitre 22 à corriger au FIX (files d’appels et administrateur de site) |
| Q-clhct-2b | 30 questions, 0 problème ; objectif de deux sections du chapitre 23 à rectifier au FIX ; quelques conclusions fondées sur les preuves de l’énoncé |
| Q-clhct-4a | 29 questions, 0 problème ; conservation du même utilisateur au changement d’adresse non écrite telle quelle par Webex, à relire |
| Q-clhct-3a | 59 questions, 0 problème ; pages Webex en désaccord sur le fuseau d’un service, seule la cause est demandée |
| Q-clhct-5b | 27 questions, 0 problème ; la plupart des réponses reposent sur la seule Preferred Architecture |
| Q-clhct-6b | 32 questions, 0 problème ; environ un tiers repose sur un document Cisco de décembre 2022, à relire |
| Q-clhct-4b | 39 questions, 0 problème ; quatre questions reposent sur des pages Site Administration dont une datée de 2023 ; une phrase du chapitre 43 à corriger au FIX |
| Q-clhct-3b | 62 questions, 0 problème ; bascule entre trunks documentée seulement dans la Preferred Architecture ; un point clé du chapitre 33 à corriger au FIX |
| Q-clhct-6a | 36 questions, 0 problème ; mtg-room-device-refused repose sur une lecture de la page Webex, à relire |
| Q-clhct-3c | 50 questions, 0 problème ; définition d’un invité ajoutée à la relecture dans mt-who-waits-in-lobby, car les pages Webex divergent |
| Q-clhct-5a | 41 questions, 0 problème ; ccuc-directory-remove-a-group à relire, la page Webex se contredit |
| QZ-clcor-11 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-clcor-12 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-clcor-13 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-clcor-14 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-clcor-15 | 10 (dragdrop 1, multi 2, single 7), 0 problème |
| Q-clhct-7b | 35 questions, 0 problème ; fuseau UTC par défaut écrit dans le seul guide Meetings ; 31 tâches de quiz CLHCT générées |
| QZ-clcor-32 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-clcor-33 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-clcor-34 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-clcor-35 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-clcor-36 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-clcor-53 | 10 (dragdrop 1, multi 1, single 8), 0 problème |
| QZ-clcor-54 | 10 (dragdrop 2, multi 1, single 7), 0 problème |
| QZ-clcor-55 | 10 (dragdrop 1, multi 2, single 7), 0 problème |
| QZ-clcor-56 | 10 (dragdrop 1, multi 3, single 6), 0 problème |
| QZ-clcor-57 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-clcor-42 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-clcor-43 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-clcor-44 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-clcor-51 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-clcor-52 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-clcor-16 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-clcor-17 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-clcor-18 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-clcor-21 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-clcor-22 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-clcor-23 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-clcor-24 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-clcor-25 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-clcor-26 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-clcor-31 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-clcor-58 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-clcor-59 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-clcor-61 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-clcor-62 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-clcor-63 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-clcor-37 | 10 (dragdrop 1, multi 2, single 7), 0 problème |
| QZ-clcor-38 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-clcor-39 | 10 (dragdrop 2, multi 1, ordering 1, single 6), 0 problème |
| QZ-clcor-310 | 10 (dragdrop 1, multi 3, ordering 1, single 5), 0 problème |
| QZ-clcor-41 | 10 (dragdrop 1, multi 3, single 6), 0 problème |
| Q-clhct-7a | 33 questions, 0 problème : banque CLHCT complète ; identifiants off renommés dans deux questions (clcor-5d, clhct-6b) |
| FIX-clcor (tâches) | tâches de correction CLCOR générées ; 40 quiz CLCOR, 400 questions, 0 problème |
| QZ-clhct-16 | 10 (dragdrop 1, multi 2, single 7), 0 problème |
| QZ-clhct-17 | 10 (dragdrop 1, multi 1, single 8), 0 problème |
| QZ-clhct-21 | 10 (dragdrop 1, multi 2, single 7), 0 problème |
| QZ-clhct-22 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-clhct-23 | 10 (dragdrop 1, multi 2, single 7), 0 problème |
| QZ-clhct-11 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-clhct-12 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-clhct-13 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-clhct-14 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-clhct-15 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-clhct-31 | 10 (dragdrop 1, multi 2, single 7), 0 problème |
| QZ-clhct-32 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-clhct-33 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-clhct-34 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-clhct-35 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| FIX-clhct (tâches) | tâches de correction CLHCT générées |
| FIX-clcor-bank-callcontrol-1 | 161 questions relues (3a, 3b, 3c), 14 fichiers modifiés dont 3 quasi-doublons réécrits, aucune clé fausse ; écart : 2 lectures www.cisco.com non isolées ; à relire d'abord : lrg-match-call-exit, lrg-which-sites-fail, significant-digits |
| FIX-clcor-bank-cloud | 276 questions relues, 10 fichiers modifiés (5 conditions sur les listes de routes, 1 quasi-doublon réécrit), aucune clé fausse |
| QZ-clhct-51 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-clhct-52 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-clhct-53 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-clhct-61 | 10 (dragdrop 1, multi 2, single 7), 0 problème |
| QZ-clhct-62 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-clhct-36 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-clhct-41 | 10 (dragdrop 1, multi 2, single 7), 0 problème |
| QZ-clhct-42 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-clhct-43 | 10 (dragdrop 1, multi 2, single 7), 0 problème |
| QZ-clhct-44 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| FIX-clcor-bank-callcontrol-2 | 170 questions relues (3d, 3e, 3f), 12 fichiers modifiés, aucune réponse changée ; écart : 2 lectures www.cisco.com non isolées ; à relire d'abord : 3f-rbac-sign-in-role (deux pages Cisco divergent), 3f-uc-prepend-digits, 3f-uc-keys-safe-to-lock |
| FIX-clcor-bank-endpoints | 110 questions relues, 17 corrigées (réponse SDP H.264, commande named-event, service TCP 2445…) ; écart : 2 lectures www.cisco.com non isolées ; à relire d'abord : 2b-reg-third-party-tls, 2b-reg-cube-503-sources |
| FIX-clhct-bank-cloudmgmt | 68 questions relues, 11 fichiers modifiés, aucune clé fausse ; à relire d'abord : 2a-scim-migrate-existing-app-fails, 2b-windows-one-shared-port |
| FIX-clhct-bank-management | 171 questions relues, 7 fichiers modifiés dont 2 quasi-doublons réécrits, aucune clé fausse |
| FIX-clhct-bank-config | 171 questions relues, 3 corrigées (sso-jit-second-group, alias-of-the-proxy, cq-policy-priority) |
| FIX-clhct-bank-admin | 68 questions relues, 11 corrigées, 0 problème ; six à relire d'abord (voir le rapport) |
| FIX-clcor-bank-design | 165 questions relues, 53 fichiers modifiés (12 sur le fond dont 1 quasi-doublon réécrit, 41 titres de référence) ; écart : 1 lecture www.cisco.com non isolée ; trois à relire d'abord (voir le rapport) |
| FIX-clhct-bank-migration, -security | 136 questions relues, 4 modifiées dont 1 réécrite (6b-cmp-integration-decrypts-locally, à relire d'abord), aucune clé fausse |
| QZ-clhct-63 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-clhct-64 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-clhct-71 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-clhct-72 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-clhct-73 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-clhct-74 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| FIX-clcor-bank-gateways, -media | 220 questions relues, 81 fichiers modifiés (11 sur le texte, 70 titres de référence), aucune réponse changée ; écart : 2 lectures www.cisco.com non isolées |
| FIX-clcor-course-5 (ch. 51–59) | neuf chapitres et six questions de quiz corrigés, 0 problème ; huit chapitres dépassent 2 200 mots (jusqu'à 2 470) ; à relire d'abord : listes de routes (ch. 51), contradictions de Cisco sur les modes et le fuseau (ch. 52) |
| FIX-clcor-course-2 (ch. 21–26) | six chapitres et quatre questions de quiz corrigés, 0 problème ; à relire d'abord : quiz 26-09 et 2b-reg-both-certificates-renewed (signataire de l'ITL, pages Cisco en désaccord) |
| FIX-clhct-course-3 (ch. 31–36, 41–44) | dix chapitres corrigés (5 erreurs, dont couleurs des modes ch. 32, fuseau du site ch. 42, AI Notes ch. 43), quiz relus sans changement, 0 problème ; huit chapitres dépassent 2 200 mots (jusqu'à 2 478) |
| FIX-clhct-course-1 (ch. 11–17, 21–23) | dix chapitres corrigés (erreurs ch. 12, 14, 22, 23), 2 questions du quiz 12 reformulées, 0 problème ; à relire d'abord : asserted-id pai (ch. 14), ordre des politiques de file (ch. 17), ports QoS des appareils de salle (ch. 23) |
| FIX-clcor-course-3 (ch. 31–39, 310) | dix chapitres et cinq questions de quiz corrigés, 0 problème ; neuf chapitres dépassent 2 200 mots (jusqu'à 2 416) ; écart : 2 lectures www.cisco.com non isolées ; à relire d'abord : rôle de connexion (ch. 310), groupe local à None (ch. 33), champs 10.x (ch. 39) |
| FIX-clhct-course-5 (ch. 51–53, 61–64) | sept chapitres et un quiz corrigés, 0 problème ; chapitres de 2 226 à 2 482 mots ; à relire d'abord : class-of-call (ch. 53, une seule source) et maintenance (ch. 64) |
| FIX-clhct-bank-apis | 68 questions relues, 7 fichiers corrigés, aucune réponse changée, 0 problème : banque CLHCT entièrement corrigée (682 questions) |
| FIX-clcor-course-1 (ch. 00, 11–18) | huit chapitres et cinq quiz corrigés, ch. 00 sans changement, 0 problème ; écart : 2 lectures www.cisco.com non isolées ; à relire d'abord : cdp-lldp (ch. 18), srtp-keys (ch. 15), quiz 18-09 |
| FIX-clcor-course-4 (ch. 41–44, 61–63) | sept chapitres et trois questions de quiz corrigés, 0 problème ; écart : 1 lecture www.cisco.com non isolée ; à relire d'abord : markings et trust-boundary (ch. 62) ; corrections CLCOR terminées |
| FIX-clhct-course-7 (ch. 00, 71–74) et contrôles finaux | quatre chapitres corrigés, ch. 00 sans changement ; durées des chapitres recalculées ; CLCOR et CLHCT : 0 problème, 0 avertissement ; examens simulés sans répétition ni manque (991 questions vues sur 1 102, 591 sur 682) |
| Clôture | content:check 0 erreur, 561 tests réussis, double chargement en base de test sans différence ; docs/SPECS-CISCO-15.md ; vague 15 terminée, tout en brouillon, sans PR |

## Review / FIX notes
- CLCOR: 41 chapters accepted (telephony starts from zero). Chapter 11 owns the general vocabulary; the other chapters define a term in a few words and refer to it. The order of partitions as a tie-breaker, and the closest match with an urgent pattern, need a page that opens today (A-clcor, section 'Read today'): until then, no question rests on them. The SRND 12 pages open on a landing page: don't cite them.
- CLCOR: the partition order as a tie-breaker is settled (12.5 Troubleshooting Guide, see C-clcor-5): a question may use it. Read the section 'Doubts' of the C- reports before you write.
- CLCOR chapter 25 to correct in the correction pass: section dtmf-negotiation gives the order out-of-band then rtp-nte (CUBE guide); tech note 200412 says that with KPML and NTE both negotiated the gateway uses NTE. No question on the order between KPML and rtp-nte.
- CLCOR ch. 33 et 34, ajouts facultatifs proposés par Q-clcor-3b (à voir au FIX) : ordre discard, mask, prefix ; modification d’un pattern qui remet à zéro le trunk visé ; Run On All Active Unified CM Nodes.
- CLCOR ch. 41 à 43 : compléments listés dans factory/reports/Q-clcor-4a.md (fin de pattern sans $, dial-peer hunt 2, dial-peer group indisponible, priorité du voice port, codec transparent), à reprendre au FIX.
- CLCOR ch. 12, 13 et 15 : compléments listés dans factory/reports/Q-clcor-1a.md (choix du chemin par poids cumulé, appel en cours lors d’une bascule, certificat CAPF dans l’ITL), à reprendre au FIX.
- CLCOR ch. 31 et 35 : compléments listés dans factory/reports/Q-clcor-3a.md (hunt pilot, Significant Digits puis Prefix DN, valeur par défaut de Drop Ad Hoc Conference, sonnerie OnNet/OffNet, ordre de l’autoregistration), à reprendre au FIX.
- CLCOR ch. 21 et 22 : compléments listés dans factory/reports/Q-clcor-2a.md (TAPS et pseudo MAC, même modèle par fichier CSV, TVS TCP 2445, portail Self-Care hors MRA, provisionnement automatique), à reprendre au FIX.
- CLCOR ch. 24, 25 et 26 : corrections et compléments listés dans factory/reports/Q-clcor-2b.md (ordre KPML et rtp-nte, SIP INFO, referto-passing, supplementary-service media-renegotiate, session target registrar, appareils SIP tiers, utils itl reset), à reprendre au FIX.
- CLCOR ch. 53 : phrase sur le PSTN cloud corrigée (vrai seulement sans route list, page x3f0tm). Une question sur ce point doit dire si une route list existe.
- CLHCT ch. 12 : « The user becomes inactive » à remplacer par « The user is deactivated » au FIX (nom du statut différent selon les pages).
- CLCOR ch. 32 et 33 : compléments facultatifs dans factory/reports/Q-clcor-3c.md (local route group à <None> sauté, horaires et hunt pilot, groupe d’interception, extension mobility), à voir au FIX.
- CLCOR ch. 13, 14 et 17 : compléments listés dans factory/reports/Q-clcor-1b.md (contrôles avant mise à niveau, firmware à l’avance, ce que la sauvegarde ne contient pas, ports entrants d’Expressway, flow-through, métadonnées après renouvellement Tomcat), à reprendre au FIX.
- CLCOR ch. 51 et 54 : compléments listés dans factory/reports/Q-clcor-5a.md (Diversion avant From, 911 et 9911, codes de fonction après traduction, code 604, vue webcast, CSV REPLACE), à reprendre au FIX. Relire avant publication les deux points de la vue webcast.
- CLCOR ch. 37 et 38 : compléments facultatifs dans factory/reports/Q-clcor-3e.md (cookie UDS par nœud, rang d’utilisateur, file listChange, limite RisPort70, classe de service, digest), à voir au FIX.
- CLCOR ch. 52 : compléments listés dans factory/reports/Q-clcor-5b.md (fin des exceptions de mode, suppression d’un site et numéros, numéro de rappel d’urgence, chiffre de sortie, déplacement d’un utilisateur avec son numéro), à reprendre au FIX. Changement du fuseau d’un service après création : pages en désaccord.
- CLCOR ch. 15, 17 et 18 : compléments listés dans factory/reports/Q-clcor-1c.md (préférence de suite côté CUBE, ligne partagée, 75 % de la durée du jeton à sourcer, VLAN voix actif, messages Duplicate IP et No default router, DNS en TCP), à reprendre au FIX.
- CLCOR ch. 310 et 39 : compléments listés dans factory/reports/Q-clcor-3f.md (une seule configuration d’authentification LDAP par cluster, filtres sans recouvrement, rôle de connexion Standard CCM Admin Users, chiffres ajoutés par Unity Connection), à reprendre au FIX.
- CLCOR ch. 53 : compléments listés dans factory/reports/Q-clcor-5c.md (départage à égalité, certificats wildcard, enregistrement A et non CNAME, trunk utilisé non supprimable, format de l’identité de l’appelant), à reprendre au FIX.
- CLCOR ch. 41 à 44 : compléments listés dans factory/reports/Q-clcor-4b.md (hôte avant utilisateur dans une URI, VRF, max-conn et 503, règles avec type, request ANY, effet d’un bind, port d’écoute d’un tenant), à reprendre au FIX.
- CLCOR ch. 31, 35 et 36 : compléments listés dans factory/reports/Q-clcor-3d.md (base du Dialed Number Analyzer, Monitor User Event, Any Status, numéros non affectés, nom du code FAC) ; ch. 31 : phrase sur \+! urgent à confirmer ou retirer au FIX.
- CLCOR ch. 54 à 56 : compléments listés dans factory/reports/Q-clcor-5d.md (permissions entrantes, réponse 608, PIN téléphonique, import CSV de domaines, espaces publics, mode annonce, rôle de compliance officer), à reprendre au FIX.
- CLCOR ch. 58 et 59 : compléments listés dans factory/reports/Q-clcor-5f.md (utilisateur supprimé côté Entra ID, 409 SCIM, rôles et groupes, seuils des appels courts, @webex et @meet, port mTLS séparé, débordement Video Mesh), à reprendre au FIX.
- CLCOR ch. 57 et 58 : compléments listés dans factory/reports/Q-clcor-5e.md (Call Controls Members pour les service apps, 451, secret régénéré, double rôle pour spark-compliance, ownedBy non modifiable, groupes imbriqués, casse des adresses), à reprendre au FIX.
- CLCOR ch. 61 : compléments listés dans factory/reports/Q-clcor-6a.md (pas de repli TCP pour Webex Calling, validation de la source RTP sur IOS XE, MTP matériel, taux de dissimulation, CMR, media statistics), à reprendre au FIX.
- CLCOR ch. 62, section markings : À CORRIGER, les plages de ports audio et vidéo séparées de l’application Webex ne sont pas une option documentée de Control Hub (réglage sur le poste Windows ou demande à l’équipe de compte). Compléments pour ch. 61 et 62 dans factory/reports/Q-clcor-6b.md.
- CLHCT ch. 14 : À CORRIGER, phrase sur Dual Identity Support et la facturation (avec asserted-id pai dans le tenant, le fournisseur reçoit la ligne directe dans les deux en-têtes) ; compléments dans factory/reports/Q-clhct-1c.md. À relire en priorité par une personne : clhct-1c-alias-of-the-proxy (nom contrôlé par cn-san-validate server).
- CLHCT ch. 11 et 12 : compléments listés dans factory/reports/Q-clhct-1a.md (déplacement entre deux domaines, opérateurs d’expressions, arrêt d’un attribut, attribution de licences aux utilisateurs existants, Entra ID Wizard, revendication AD FS, externalId), à reprendre au FIX. À relire par une personne : clhct-1a-sso-jit-second-group (page Webex contradictoire sur les groupes).
- CLCOR ch. 62, section trust-boundary : À CORRIGER, un téléphone reconnu ne réécrit que le CoS de l’ordinateur branché derrière lui, pas son DSCP ; il faut une politique d’entrée. Même correction dans les points clés. Autres compléments (ch. 62 et 63) dans factory/reports/Q-clcor-6c.md. Proximités à comparer : voir le point 10 de ce rapport.
- CLHCT ch. 13 à 15 : compléments facultatifs listés dans factory/reports/Q-clhct-1b.md (Privileged Role Administrator, preferredWebExSite en CSV, STUN derrière un NAT, réponses 503 et 505, paire CUBE en haute disponibilité), à reprendre au FIX.
- CLHCT ch. 16 et 17 : compléments listés dans factory/reports/Q-clhct-1d.md (certificat wildcard refusé, correspondance des types de hunt group, service à désaffecter avant, code PIN verrouillé, fuseau d’un horaire, ordre des politiques d’une file), à reprendre au FIX. À relire par une personne : clhct-1d-cq-policy-priority (transfert forcé dit indépendant sur la même page).
- CLHCT ch. 22, section location-administrator : À CORRIGER, un administrateur de site peut ajouter à une file d’appels des utilisateurs d’autres sites (pas à un hunt group) ; remplacer « call queue » par « hunt group » dans l’exemple de Carla, corriger la ligne du tableau. Compléments ch. 21 et 22 (rôle de site d’un administrateur externe) dans factory/reports/Q-clhct-2a.md.
- CLHCT ch. 23 : marqueurs des sections bandwidth et loss à passer de 2.2.2 à 2.2.1 (l’énoncé officiel place la bande passante en 2.2.1) ; compléments listés dans factory/reports/Q-clhct-2b.md (appels enregistrés sans optimisation, étapes ICE, inspection TLS des réunions, QoS Windows, Webex Edge Connect), à reprendre au FIX.
- CLHCT ch. 41 et 42 : compléments listés dans factory/reports/Q-clhct-4a.md (colonne User ID/Email à ne pas modifier, licences et modèles à la sortie d’un groupe, étapes pour retirer une revendication, délai d’inactivité, propriétaire d’un espace d’équipe, pays de l’organisation), à reprendre au FIX. À relire par une personne : clhct-4a-user-csv-new-address-column.
- CLHCT ch. 31 et 32 : compléments listés dans factory/reports/Q-clhct-3a.md (indicateur de réponse, vue minute par minute, bases DECT, destination par défaut d’un mode, numéro de rappel supprimé, numérotation abrégée, extension automatique), à reprendre au FIX. Avant publication : vérifier clhct-3a-om-reception-open-keys (touches de mode sur les espaces de travail).
- CLHCT ch. 53 : compléments listés dans factory/reports/Q-clhct-5b.md (P-Asserted-Identity et confidentialité, ancien motif de traduction à retirer, numéros RTC normalisés à l’entrée, longueur maximale des extensions inconnues, motifs de domaine), à reprendre au FIX. À relire par une personne : clhct-5b-withheld-number-to-extension (un seul paragraphe de la Preferred Architecture).
- CLHCT ch. 63 et 64 : compléments listés dans factory/reports/Q-clhct-6b.md (montage de l’ISO, port 22 d’administration, certificats RSA, base non migrable, nom d’hôte en minuscules, Digest avec un proxy HTTPS, syslog en TLS, états des clés, SDK contre API REST), à reprendre au FIX. À relire par une personne : clhct-6b-cmp-integration-decrypts-locally.
- CLHCT ch. 43, section devices-audio : À CORRIGER, AI Notes concerne les réunions Webex sur un appareil ; pour une conversation en salle, la fonction est Notetaker (réglages généraux de l’IA). Compléments ch. 42, 43 et 44 dans factory/reports/Q-clhct-4b.md, à reprendre au FIX. Avant publication : revoir les quatre questions fondées sur Site Administration.
- CLHCT ch. 33, points clés : À CORRIGER, des valeurs différentes de Dialed digits et Called number ne prouvent pas toujours une traduction ; confirmer avec Verify Call Routing. Compléments ch. 33 et 34 dans factory/reports/Q-clhct-3b.md.
- CLHCT ch. 61 à 63 : compléments facultatifs listés dans factory/reports/Q-clhct-6a.md (durée des jetons, verrouillage des appareils partagés, compte exigé par téléphone, espaces quittés sous conservation légale, DLP des fichiers seulement), à reprendre au FIX. À relire par une personne : clhct-6a-mtg-room-device-refused.
- CLHCT ch. 35 et 36 : compléments listés dans factory/reports/Q-clhct-3c.md (exemple NTP d’Oslo à vérifier ou à remplacer par un téléphone de bureau, certificats d’un PAC en HTTPS, réseau d’un ATA, Cloud Connection Test, rôle Advanced Troubleshooting Access, anciennes politiques de messagerie, notifications manquantes), à reprendre au FIX.
- CLHCT ch. 51 et 52 : compléments listés dans factory/reports/Q-clhct-5a.md (groupes d’un accord Directory Service, taux d’utilisation d’un trunk, suppression d’un groupe de clusters, licence au niveau de l’organisation), à reprendre au FIX. À relire par une personne : clhct-5a-ccuc-directory-remove-a-group (page Webex contradictoire).
- CLHCT ch. 72 à 74 : compléments listés dans factory/reports/Q-clhct-7b.md (emails d’invitation, réunion ad hoc, changement d’hôte, participants d’une date, endpointId, divert et transfer, filtre id sans licences, statut 206, appId et attachmentActions), à reprendre au FIX.
- CLCOR quiz (40 chapitres) : compléments et corrections listés dans la section « Chapter to complete / correct » de chaque factory/reports/QZ-clcor-<chapitre>.md. À CORRIGER en priorité : ch. 56 point clé « It doesn’t remove existing members » vrai seulement pour External Communication ; ch. 52 mode « No schedule » (page fozeml) ; ch. 51 Vidcast dans la suite (page jil5i) ; ch. 23 en-tête Via (paramètre received) ; ch. 25 et question clcor-2b-dtmf-debug-for-events : commande avec tiret « debug voip rtp session named-event » ; ch. 17 seuil de 75 % sans source ; ch. 15 liste de l’ITL (certificat CAPF).
- CLCOR quiz : à relire d’abord QZ-clcor-22 question 07 (lien entre message d’erreur et réglage déduit du texte du message).
- CLHCT ch. 71 et 73 : compléments listés dans factory/reports/Q-clhct-7a.md, à reprendre au FIX. À relire d’abord : clhct-7a-msg-spaces-of-one-employee.
- CLHCT quiz (31 chapitres) : corrections et compléments dans la section « Chapter to complete / correct » de chaque factory/reports/QZ-clhct-<chapitre>.md. À CORRIGER en priorité : ch. 14 phrase de facturation sur Dual Identity Support et condition ICE Lite (question 14-10) ; ch. 22 files d’appels de l’administrateur de site, rôle de site des administrateurs externes ; ch. 23 repères bandwidth et loss 2.2.2 → 2.2.1, plages UDP propres à Webex Calling.
- CLHCT ch. 53 : phrase sur le numéro présenté par un site sans préfixe de routage, la source Cisco se contredit (voir QZ-clhct-53) : à nuancer ou retirer.
