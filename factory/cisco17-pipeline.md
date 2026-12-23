# Cisco wave 17 — 810-110 AITECH (Cisco AI Technical Practitioner) and 300-110 WLSD (CCNP Wireless, design)

Set up on 2026-12-23, during the correction passes of wave 16, on the owner's instruction "continue avec la vague suivante, ne t'arrête plus, ne fais plus attention aux crédits". Choice: the next two exams of the order in `factory/reports/R-cisco-19.md`, section 4. AITECH is a complete certification with one exam; WLSD is the second concentration of CCNP Wireless, whose core exam (WLCOR) is in the catalogue.

## Decisions
- Same choices as the previous waves (owner, 2026-12-07): realistic mock exams (bank ≈ questionCount max × 10 × 1.05), pass threshold 80 % (Cisco publishes pass/fail only), all or nothing, types single/multi/dragdrop/ordering, English only.
- Version: the one confirmed by R-cisco-34 (AITECH) and R-cisco-35 (WLSD).
- No commercial AI model name in the content. AITECH is about principles: a question says "a large language model", "a hosted model", "a model that runs locally", never a brand of model or its limits, prices or context size.
- An answer never rests on a deduction about a product: the deciding fact is on an official page, or in the stem.
- At most 10 agents at once, wave 16 included. A pull request is opened only when the owner asks for it.

## Runs
| Run | Result |
|---|---|
| Orchestrator | wave 17 set up |
| Orchestrator (tâches R) | tâches R-cisco-34 et R-cisco-35 écrites et lancées |
| R-cisco-34 (AITECH) et R-cisco-35 (WLSD) | AITECH v1.0 seule version (depuis le 18/12/2025), 60 min, anglais seulement, 27 sujets ; WLSD v1.2 seule version (depuis le 19/03/2026), 90 min, anglais et japonais, 19 sujets et 20 sous-sujets ; écarts de R-35 : une lecture www.cisco.com non isolée, une lecture de blogs.cisco.com avec un User-Agent de navigateur (sans refus préalable), non répétée ; dix sites ajoutés à lib/vendors.ts |
| A-aitech | 6 domaines, 52 objectifs, 31 chapitres (dont 00 ; trois chapitres scindés par l'orchestrateur), banque de 578 prévue ; une lecture www.cisco.com non isolée |
| A-wlsd | 4 domaines, 38 objectifs, 31 chapitres (dont 00), banque de 683 prévue ; une lecture www.cisco.com non isolée ; ekahau.com illisible par WebFetch |
| C-aitech-8 | 3 chapitres (64, 65, 66), 0 problème ; relus en entier, calculs vérifiés |
| C-aitech-1 | 4 chapitres (00, 11, 12, 13), 0 problème ; calculs de 00 et 13 vérifiés |
| C-aitech-2 | 4 chapitres (14, 15, 16, 21), 0 problème ; calculs de 14 et 16 vérifiés |
| C-aitech-7 | 4 chapitres (55, 61, 62, 63), 0 problème ; durées et calculs vérifiés |
| C-aitech-6 | 4 chapitres (51 à 54), 0 problème ; tous les calculs de 53 et 54 refaits |
| C-aitech-3 | 4 chapitres (22 à 25), 0 problème ; tableaux de mesures vérifiés |
| C-aitech-5 | 4 chapitres (41 à 44), 0 problème ; moyennes, médianes et tableaux vérifiés |
| C-aitech-4 | 4 chapitres (31 à 34), 0 problème ; article 5 de l'AI Act non lu (429, non réessayé) |
| C-wlsd-1 | 4 chapitres (00, 11, 12, 13), 0 problème ; calculs refaits ; une lecture www.cisco.com (404) non isolée |
| C-wlsd-2 | 4 chapitres (14 à 17), 0 problème ; bilans de liaison refaits ; 1 lecture www.cisco.com sur 13 (404) non isolée |
| C-wlsd-8 | 3 chapitres (43, 44, 45), 0 problème ; capacités recalculées ; une lecture www.cisco.com non isolée |
| C-wlsd-4 | 4 chapitres (24 à 27), 0 problème ; calculs refaits ; une fois deux lectures www.cisco.com dans le même message |
| C-wlsd-6 | 4 chapitres (32 à 35), 0 problème ; calculs refaits ; une lecture www.cisco.com non isolée |
| Q-aitech-2a | 43 questions, 0 problème ; relues en entier |
| Q-aitech-1b | 59 questions, 0 problème ; relues en entier |
| C-wlsd-3 | 4 chapitres (18, 21 à 23), 0 problème ; calculs refaits ; une lecture www.cisco.com non isolée |
| Q-aitech-1a | 57 questions, 0 problème ; relues en entier |
| C-wlsd-5 | 4 chapitres (28, 29, 210, 31), 0 problème ; calculs refaits |
| C-wlsd-7 | 4 chapitres (36, 37, 41, 42), 0 problème ; calculs refaits ; une lecture www.cisco.com non isolée |
| Cours WLSD | 31 chapitres, contrôle d'ensemble à 0 problème, durées de lecture calculées |
| Q-aitech-2b | 44 questions, 0 problème ; relues en entier |
| Q-aitech-6c | 33 questions, 0 problème ; relues en entier |
| Q-aitech-3a, Q-aitech-6a | 42 et 34 questions, 0 problème ; relues en entier |
| Q-aitech-3b | 45 questions, 0 problème ; relues en entier |
| Q-aitech-4a | 58 questions, 0 problème ; relues en entier |
| Q-aitech-5b | 58 questions, 0 problème ; relues en entier |
| Q-aitech-5a | 58 questions, 0 problème ; relues en entier ; doublon avec 5b noté |
| Q-aitech-6b | 49 questions, 0 problème ; relues en entier ; banque AITECH complète (578) |
| quiz aitech | 30 tâches de quiz générées, réparties en huit groupes |
| Q-wlsd-1a | 41 questions, 0 problème ; relues en entier |

## Review / FIX notes
- R-cisco-34 (AITECH) : aucun nom de modèle ou d'assistant du commerce ; MCP : outils, ressources et prompts seulement (roots, sampling, logging et sessions retirés ou obsolètes depuis la révision 2026-07-28) ; OWASP édition 2026, jamais de numéro ; aucune date de l'AI Act ; AI RMF 1.0 ; à revoir juste avant publication (aucun cycle de révision publié).
- R-cisco-35 (WLSD) : la page de l'examen imprime 120 minutes et 400 $ (valeurs de l'examen principal) : garder 90 minutes ; EWC sur points d'accès en fin de vente depuis le 29/11/2024 ; priorité d'ancrage par les noms, pas les numéros ; valeurs discordantes au § 3.6 du rapport.
- AITECH : sources rares sur 2.2.2 (image, audio), 6.5 et « response management » : lecture donnée dans le rapport A-aitech ; ne jamais écrire qu'un modèle de diffusion ne peut pas produire de texte ; « anonymized » : décrire les données.
- WLSD : répartition par site tag : ne pas écrire que des voisins dans des site tags différents sont un défaut en mode local (17.18) ; -6 dB des clients : règle à ne pas donner pour toutes les bandes ; pertes de mur : aller simple ou double non précisé, valeur dans l'énoncé ; 3.2.1 (33, 34) et 4.1.3 (43, 44) : ne pas répéter une décision entre les deux chapitres.
- AITECH 64-66 : ne pas demander la différence entre mapping et transformation (définitions du cours) ; l'énoncé MCP dit qui déclenche l'usage (modèle, application, utilisateur) ; HITL : l'énoncé dit ce que fait la personne et quand ; ne jamais demander le nombre ou l'ordre des listes propres au cours.
- AITECH 00, 11-13 : un calcul de fenêtre dit « input and output together » ; ce qui arrive quand la fenêtre déborde est montré dans l'énoncé ; ne pas demander si une température de 0 garantit des textes identiques ; l'énoncé dit qui exploite le modèle hébergé et où vont les données.
- AITECH 14-16, 21 : pas de « composant obligatoire » du RAG ; un code voisin renvoyé est montré dans l'énoncé ; ni ordre ni liste « officielle » des parties d'un prompt d'image ou audio ; aucun effet d'un format strict sur la qualité ; ne pas écrire que le fine-tuning ne peut pas apporter de faits ; modèle de raisonnement : donner les mesures.
- AITECH 55, 61-63 : ne jamais demander le nom d'un degré d'autonomie ni d'un schéma d'orchestration (termes du cours) : décrire le comportement ; l'orchestrateur : l'énoncé dit si l'ordre est fixe ou varie ; un calcul de fiabilité par étape dit « independent steps, no correction ». Chapitre 55 : 22 mots de marge.
- AITECH 51-54 : déploiement (5.1.3) : tester le contrôle, pas une liste ; un test généré faux est montré avec l'exigence et le code ; mise en cache : la règle est dans l'énoncé ; ne pas opposer « workflow » et « agent » par le mot ; dire qui choisit l'étape suivante ; pas de « data drift » contre « concept drift » ; ne pas réutiliser les chiffres du cours.
- AITECH 22-25 : effets de l'ordre et de l'équilibre des exemples : montrer les réponses mesurées ; ne pas opposer règles positives et interdictions ; un accord entre plusieurs réponses n'est ni une preuve ni inutile ; ne pas dire qu'un modèle ne peut pas améliorer son propre texte ; document piégé : dire s'il donne un ordre ou un fait faux.
- AITECH 41-44 : décrire le défaut de données, ne pas opposer deux noms de contrôle (validity / range) ; pas de question sur l'ordre dédoublonnage / découpage ; seules les valeurs apprises (moyenne, min, max) décident du découpage préalable ; seuil de petit groupe dans l'énoncé ; idéation : un fait énoncé doit décider ; aucun article de loi.
- AITECH 31-34 : AI RMF : seulement les cas nets (contexte = MAP, tests = MEASURE, décision = MANAGE, politique = GOVERN), pas d'ordre des fonctions ; reconnaissance des émotions au travail : pas de question sur une exception (article 5 non lu, 429) ; toute règle ou échelle interne est dans l'énoncé ; document RAG piégé : citer son texte ; désinformation : donner l'intention.
- WLSD 00, 11-13 : nombre de clients par radio (75 ou 25) et débit par radio dans l'énoncé ; radios arrondies au supérieur, éviter un cas où Meraki arrondirait autrement ; ne pas demander les chiffres de latence ou de gigue ; hauteurs nettes seulement (2,8 m ou 12 m) ; pas de VLP en extérieur ; entrepôt : ne pas opposer patch au-dessus de l'allée et patch au bout ; largeur de canal pour la voix : préciser la densité. Chapitres 11-13 : 2 170 à 2 195 mots, couper avant d'ajouter.
- WLSD 14-17 : perte d'un mur toujours dans l'énoncé (10 ou 5 dB pour la brique selon la source) ; ne pas demander la distance de mesure d'un mur, ni l'ordre spectre / conception, ni si AP on a stick remplace ou complète le modèle ; valeurs tête et main dans l'énoncé ; dire si la radio CleanAir sert des clients ; la mesure qui décide d'une cause est montrée.
- WLSD 43-45 : ne pas demander si les invités reviennent sur l'ancre prioritaire rétablie, ni un nouveau login web, ni quels AP de même priorité obtiennent les dernières places ; lien Internet de la DMZ coupé : dire que l'ancre et son tunnel restent actifs ; 80 % de la capacité : dire si la règle s'applique ; limite EWC dans l'énoncé ; capacité d'un modèle dans l'énoncé.
- WLSD 24-27 : localisation (-67 dBm, 25 dB, trois AP) : nommer le guide Meraki ou donner la cible ; utilisation du canal (40 % ou 50 %) : donner la cible ; admission control : exigence du téléphone dans l'énoncé ; lire RRM : montrer puissance, signal et voisins ; pas de question sur la perte du cloud avec AI-Enhanced RRM, sur les profils RF par défaut, sur RX-SOP auto / 6 GHz ni sur l'ordre des réglages d'une zone dense ; aucune précision chiffrée pour UWB ou FTM.
- WLSD 32-35 : itinérance entre contrôleurs : écrire « 802.11r or OKC, same group name » (les pages divergent sur l'authentification complète) ; même numéro de VLAN sur deux sous-réseaux : montrer VLAN, sous-réseaux et symptôme ; même sous-réseau sur deux VLAN : ne pas demander si cela marche ; troisième contrôleur ou retour à l'ancre : pas de question ; temps d'itinérance et limite dans l'énoncé ; noms de policy profile : dire ancre invités ou itinérance ; chiffrement différent des deux côtés : demander la cause, pas l'état exact.
- Q-aitech-2a : 43 questions lues, calculs refaits, aucune erreur ; à comparer à la passe de correction : rule-never-broken avec 2.4.1 et valid-dates-wrong avec 2.4.2 (lot 2b).
- Q-aitech-1b : 59 questions lues, calculs refaits, aucune erreur ; 27 supports visuels (46 %) au lieu d'un tiers, acceptés parce qu'ils décident de la réponse ; voisines à comparer à la passe de correction : sel-cost-with-engineer et 1a-corrections-change-ranking, resp-streaming-wait et 1a-report-takes-eleven-seconds.
- WLSD 18, 21-23 : licences : écrire « no licence to connect access points » et ne pas prendre un 9800-L ; règle « un niveau par contrôleur » : la donner dans l'énoncé ; mélange DNA et unifiées, durées de grâce : pas de question ; watts consommés par une borne : dans l'énoncé ; ne pas demander l'ordre de coupure des ports ni la classe PoE ; seuil de retransmissions : dans l'énoncé ; Cat6 à 5 Gbit/s : pas de question. À la relecture humaine : des notes de version IOS XE 26.2 existent pour le 9800, le cours est écrit pour la 17.18.
- Q-aitech-1a : 57 questions lues, calculs refaits, aucune erreur.
- WLSD 28, 29, 210, 31 : clients par radio, surface couverte par faisceau, débit par saut de mesh et réglages d'un WGB : valeurs dans l'énoncé ; WPA2-Enterprise et WGB : portée peu claire dans le guide, pas de question ; 802.11r adaptatif et WGB : seulement si l'énoncé nomme les deux ; deux racines dans le même VLAN et multicast in-out : ne pas opposer ; paire SSO : ne pas la compter dans les 24 membres ; entre deux groupes de mobilité, nommer 802.1X dans l'énoncé.
- WLSD 36, 37, 41, 42 : tunnel de données seul en panne : donner le symptôme ; port de redondance SSO : ne pas demander par quel switch il passe (deux pages divergent), seulement qu'une panne ne coupe pas RP et RMI ; pas de durée exacte de bascule ; contrôle de la passerelle : dire s'il est activé ; équilibrage RF : seulement « réseau neuf : site tags bien dessinés » ; en mode local, deux site tags voisins ne sont pas une faute ; LACP et 9800-CL : modèles physiques seulement ; PMTU : pas de seuil.
- Q-aitech-2b : 44 questions lues, calculs refaits, aucune erreur ; contrôles hors du prompt et proximité avec 2a-rule-never-broken : décisions différentes, on garde ; inj-tuned-classifier (données empoisonnées contre injection) à comparer avec le lot de 3.3.1 à la passe de correction.
- Q-aitech-6c : 33 questions lues, calculs refaits, aucune erreur ; agent coupé par la limite d'usage après son rapport ; à comparer à la passe de correction avec les questions MCP et orchestration de 6b.
- Q-aitech-3a (42) et 6a (34) : lues, calculs refaits, aucune erreur ; paires à comparer à la passe de correction : ga-five-hundred-identical-runs et 6b-orch-same-four-agents-every-time (la plus proche), des-limit-reached-supplier et 6b-auto-forty-pages-updated, priv-taxi-booking et 6b-mcp-personal-data-in-a-search, priv-head-of-laboratory et 4a-ctl-comments-still-personal, fair-form-language et 4a-eth-part-time-column.
- Q-aitech-3b (45) : lu, calculs refaits, aucune erreur. À relire avant publication : cmp-strict-obligations et cmp-oversight-person (obligations « haut risque » de l'AI Act, applicables à une date ultérieure, dates modifiées en 2026) — à soumettre à la relecture humaine. Voisins à comparer : rsk-order-before-launch / 3a safe-crane-launch, thr-compressed-file-tests / 1b hub-altered-behavior, mis-parcel-trace / 2b def-address-change.
- Q-aitech-4a (58) : lu, calculs refaits (médiane, secret statistique, jointure, fuseaux, paradoxe de Simpson), aucune erreur. À comparer à la passe de correction : eth-part-time-column / 3a fair-form-language, eth-comments-in-german / 3a fair-island-accent et fair-open-languages, res-five-articles / 3b mis-five-pages-one-origin (même décision : pages qui remontent à une seule source).
- Q-aitech-5b (58) : lu, calculs refaits (budget, cache, historique, étapes en parallèle, centiles), aucune erreur. Règles de cache et courbes de qualité données par l'énoncé, non sourcées. À comparer à la passe de correction avec 5a (5.2 et 5.3.1) : mon-stop-the-damage, mon-small-share-first, tok-steps-side-by-side ; et avec 6a : tok-thirty-tools / des-thirty-five-tools, tok-useless-tool-fields / des-five-thousand-lines.
- Q-aitech-5a (58) : lu, calculs refaits, aucune erreur. À traiter à la passe de correction : wf-two-pumps et 5b err-order-sent-twice testent la même décision (même numéro à chaque tentative) : en changer une. À comparer : dep-prompt-sentence / 5b mon-versions-in-the-log.
- Q-aitech-6b (49) : lu, calculs refaits (0,98^5, 74 étapes, chemin critique), aucune erreur. À la passe de correction : orch-same-four-agents-every-time et 6a ga-five-hundred-identical-runs (même décision, contexte différent) : en garder une ou en changer une. À relire avant publication : mcp-bank-key-in-a-form (mode « page web » de l'elicitation, encore susceptible de changer selon la spécification).
- Q-wlsd-1a (41) : lu, calculs refaits, aucune erreur. Cours, chapitre 13, à reprendre à la correction : by-height, ligne « 3 to 8 m | omnidirectional with downtilt » (règle Meraki) alors que le guide Cisco des grands réseaux publics interdit l'omnidirectionnel au-dessus de 6 m : nommer les deux sources ; aucune question de quiz entre 6 et 8 m. internal-external : le CW9174E accepte certaines antennes bi-bande, radio 6 GHz éteinte. À relire avant publication : spain-external-antennas (6 GHz du CW9174E limité aux États-Unis et au Canada).
