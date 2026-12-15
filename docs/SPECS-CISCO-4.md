# Specs — Cisco, quatrième vague : CCNP Enterprise ENARSI et CCNP Security SCOR

## 1. Objectif

Ajouter au catalogue Cisco, après ENCOR (`docs/SPECS-CISCO-3.md`), deux examens de niveau professionnel :

- **Implementing Cisco Enterprise Advanced Routing and Services (300-410 ENARSI v1.1)**. C'est l'examen de concentration le plus passé du CCNP Enterprise. Avec ENCOR, il donne le CCNP Enterprise ; seul, il donne le titre Cisco Certified Specialist – Enterprise Advanced Infrastructure Implementation.
- **Implementing and Operating Cisco Security Core Technologies (350-701 SCOR v2.0)**. C'est l'examen de tronc commun du CCNP Security et l'examen de qualification du CCIE Security. Seul, il donne le titre Cisco Certified Specialist – Security Core.

Le contenu suit la chaîne de `factory/PROCEDURE-FABRIQUE.md`, comme pour les vagues précédentes :
1. veille de version ;
2. architecte ;
3. cours et banque ;
4. quiz de fin de chapitre ;
5. correction de la banque contre la documentation ;
6. correction du cours et des quiz.

Les deux certifications ont été produites en parallèle. Le suivi de la vague est dans `factory/cisco4-pipeline.md`, les rapports des agents dans `factory/reports/`.

## 2. Contenu livré

| Certification | Dossier | Examen | Langue | Domaines (poids) | Objectifs | Cours | Banque | Quiz |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| CCNP Enterprise Advanced Routing | `content/enarsi/` | 300-410 v1.1 ; 90 min ; 55 à 65 questions | en | `layer3` 35 %, `vpn` 20 %, `security` 20 %, `services` 25 % | 45 | 23 chapitres, 150 sections, ≈ 51 800 mots | 684 | 22 (220 questions) |
| CCNP Security Core | `content/scor/` | 350-701 v2.0 (en vigueur depuis le 27/08/2026) ; 120 min ; 95 à 105 questions | en | `concepts` 20 %, `network` 25 %, `cloud` 15 %, `sse` 10 %, `endpoint` 15 %, `access` 15 % | 47 | 28 chapitres, 189 sections, ≈ 67 300 mots | 1 102 | 27 (270 questions) |

Répartition des banques :

| Type | `single` | `multi` | `dragdrop` | `ordering` |
| --- | --- | --- | --- | --- |
| ENARSI | 496 | 116 | 46 | 26 |
| SCOR | 802 | 184 | 77 | 39 |

| Difficulté | 1 | 2 | 3 |
| --- | --- | --- | --- |
| ENARSI | 172 | 343 | 169 |
| SCOR | 275 | 553 | 274 |

Points communs avec ENCOR :

- `vendor: Cisco`, `active: false`, tout en `draft` jusqu'à relecture humaine.
- Seuil de réussite de 80 % et notation tout ou rien. Cisco ne publie que « réussi / échoué ».
- Répartition des difficultés 25 / 50 / 25 (niveau professionnel).
- Les deux premiers chapitres du cours sont gratuits (`free: true`).
- Anglais seulement : Cisco propose les deux examens en anglais et en japonais.
- Pas de simulation : les questions pratiques de Cisco deviennent des énoncés avec une pièce jointe (sortie de commande, configuration, réponse d'API). Une sortie de commande suit toujours une mise en page vue sur une page Cisco consultée.
- Chaque commande et chaque mot-clé IOS XE ont été vérifiés dans les guides et les références de commandes 17.x.

Propre à ENARSI :

- **Version** : v1.1, révision 2025 du texte (`factory/reports/R-cisco-7.md`). La télémétrie et IPFIX sont ajoutés, NetFlow v5 est retiré, Cisco DNA Center devient Catalyst Center. Aucune v1.2 ni v2.0 n'est annoncée au 15/12/2026.
- **« Infrastructure automation »** figure dans la description de Cisco, mais dans aucun domaine ni objectif : rien n'est écrit pour elle.
- **Nombre de questions** : 55 à 65, hypothèse de Certidrill pour un examen de concentration de 90 minutes.

Propre à SCOR :

- **Version** : v2.0, première refonte majeure du programme (`factory/reports/R-cisco-8.md`). Première date de passage le 27/08/2026 ; la v1.1 a été retirée le 26/08/2026. Aucune version suivante n'est annoncée au 15/12/2026.
- **Hors programme en v2.0** : l'ancien domaine « Content Security » (Secure Email Gateway, Secure Web Appliance, Umbrella). Entrent au programme : Secure Access (SSE), la sécurité du cloud, l'IA et les LLM, et Splunk.
- **Contenu défensif uniquement** (règle CCNA Cybersecurity de `factory/BRIEF-CISCO.md`, appliquée à SCOR) : attaques, exploits, exfiltration et injection de prompt sont expliqués pour être reconnus, détectés et bloqués. Aucun code d'exploitation, aucune charge utile fonctionnelle, aucune consigne de contournement.
- **Nombre de questions** : 95 à 105, la même hypothèse que pour ENCOR (examen de tronc commun de 120 minutes).

Faits tranchés pendant la vague. Le détail et les sources sont dans `factory/cisco4-pipeline.md` (« Review / FIX notes ») et dans les rapports `FIX-enarsi-*` et `FIX-scor-*` :

- **ENARSI, routage** :
  - la distance administrative d'un résumé EIGRP est 5 (référence de commandes, note technique et guide IOS XE 17) ;
  - le minuteur actif EIGRP est enseigné à 3 minutes (RFC 7868 et `show eigrp protocols`) ; la référence de commandes dit « disabled by default », et le chapitre signale l'écart ;
  - le conseil « augmenter le délai sur le chemin principal » (1.9.3) est retiré : il n'est pas fiable d'après la définition de la distance faisable du RFC 7868 ;
  - EIGRP installe par défaut jusqu'à quatre routes de même coût (note technique 16406) ;
  - l'activation automatique d'IPv6 sur toutes les interfaces en mode EIGRP nommé n'est plus enseignée comme règle (seulement des messages de la communauté Cisco).
- **ENARSI, DMVPN** : `ip nhrp shortcut` est actif par défaut depuis IOS XE 16.6.2 ; la cause « raccourci manquant » a été reformulée.
- **SCOR, réseau** :
  - FTD : `sysopt permit-vpn` (contournement de la politique d'accès) ne s'applique pas aux VPN route-based ;
  - le déchiffrement entrant par défaut est « Replace Cert », pas seulement « Known Key » ;
  - `test aaa group` fonctionne aussi pour TACACS+ (notes techniques 222880 et 200467), mais l'utilitaire est déprécié (220919) ;
  - sur Catalyst 9300 17.15, le suivi des équipements SISF doit être activé pour que 802.1X fonctionne ;
  - un IKE dont le port UDP 4500 est bloqué échoue dès la phase 1 (RFC), contrairement au piège initial du chapitre 13.
- **SCOR, produits renommés ou retirés** :
  - Duo Trust Monitor est retiré depuis juillet 2026 et remplacé par Cisco Identity Intelligence ;
  - CDO s'appelle Security Cloud Control ;
  - les crypto maps sont annoncées en fin de vie depuis IOS XE 17.6.

## 3. Adaptations du code

### 3.1 Éditeur Cisco (`lib/vendors.ts`)

- **`catalogOrder`** : `ccst-it`, `ccst-net`, `ccst-cyber`, `ccna`, `ccna-auto`, `ccna-cyber`, `encor`, `enarsi`, `scor`.
- **`docsHosts`** (SCOR) : documentation des produits de sécurité Cisco hors de www.cisco.com, de Duo et de Splunk, et des normes et projets nommés par le programme. Chaque hôte a été vérifié en ligne.
  - Produits : `docs.sse.cisco.com`, `securitydocs.cisco.com`, `docs.amp.cisco.com`, `docs.xdr.security.cisco.com`, `docs.cmd.cisco.com`, `docs.manage.security.cisco.com`, `duo.com`, `help.splunk.com`, `splunk.github.io`.
  - Normes et projets : `genai.owasp.org`, `www.cisecurity.org`, `ebpf.io`, `kubernetes.io`, `oasis-open.github.io`, `cloudsecurityalliance.org`.
- **`docsPaths`** : sur les hôtes partagés, seuls les chemins utiles comptent :
  - `duo.com` : `/docs/` ;
  - `kubernetes.io` : pages de sécurité ;
  - `oasis-open.github.io` : `/cti-documentation/` ;
  - `www.cisecurity.org` : benchmarks ;
  - `cloudsecurityalliance.org` : `/research/`.

### 3.2 Tests

`tests/unit/vendors-cisco.test.ts` :
- les nouveaux hôtes et chemins sont acceptés, les autres chemins des hôtes partagés refusés ;
- l'ordre du catalogue Cisco est vérifié : CCST, puis CCNA, puis CCNP (ENCOR, ENARSI, SCOR).

### 3.3 Fabrique

- **`factory/cisco_tasks.py`** :
  - `enarsi` suit les règles de vérification des commandes IOS XE, comme le CCNA et ENCOR ;
  - les tâches des deux examens lisent le suivi de la vague 4 ;
  - les tâches SCOR portent la règle « contenu défensif uniquement ».
- **Correction du cours** : chaque certification a été corrigée en trois parties parallèles sur des fichiers distincts, comme pour ENCOR. Rapports : `factory/reports/FIX-enarsi-course-{1,2,3}.md` et `factory/reports/FIX-scor-course-{1,2,3}.md`.
- **Fichiers de la vague** : file d'attente `factory/cisco4queue.txt`, mise en attente `factory/cisco4hold.txt`, profils `factory/profiles/enarsi.md` et `factory/profiles/scor.md`, plans `factory/plans/enarsi.json` et `factory/plans/scor.json`.

## 4. Décisions humaines en attente

- **Relecture** de tout le contenu (`status: draft`, `active: false`) avant publication.
- **Hypothèses de Certidrill** à valider :
  - nombre de questions : 55–65 pour ENARSI, 95–105 pour SCOR ;
  - seuil de 80 % ;
  - répartition des types et des difficultés.

  Cisco ne publie ni le nombre de questions ni le seuil. Les sources et le raisonnement sont en tête de `content/enarsi/blueprint.yaml` et de `content/scor/blueprint.yaml`.
- **Sources contradictoires ou absentes**. Aucune bonne réponse n'en dépend, ou bien l'énoncé fixe le cadre. La liste complète est dans `factory/cisco4-pipeline.md` ; les principales :
  - **ENARSI** :
    - délai de rétention NHRP par défaut (7 200, 600 ou 2 400 s selon la page) ;
    - ports RADIUS par défaut (1645 ou 1812) ;
    - durée de la protection de session LDP (indéfinie ou 86 400 s) ;
    - délai du ping DHCP (2 s ou 500 ms) ;
    - intervalle par défaut du jitter UDP d'IP SLA (10 ou 20 ms) ;
    - routeur ID OSPFv3 sur un routeur sans adresse IPv4.
  - **SCOR** :
    - les pages Secure Email Threat Defense se contredisent sur les listes d'autorisation Exchange, sur la case « Safe Sender » et sur « Deliver to Quarantine » en mode passerelle ;
    - « Disable Decryption for Specific Sources » de Secure Access : IPS seul ou portée large selon la page ;
    - TLS syslog sur FMC 7.6 (sens unique seulement, mais certificat FTD à envoyer au serveur ; port 1470 et plage 1025–65535) ;
    - nombre de PIN de l'architecture SAFE (6 ou 7) ;
    - page Event Hub de l'add-on Splunk Microsoft Cloud Services (limite contre passage à l'échelle en 5.x) ;
    - Termination-Action RADIUS-Request d'ISE, décrite de deux façons opposées.
  - **Pages inaccessibles** : certaines pages d'aide Secure Access (503), les sections profiler de la page Asset Visibility d'ISE 3.4 (403 ou page tronquée), les PDF des benchmarks CIS (non lus) et les pages Talos (403). Les faits qui en dépendent sont donnés tels que la documentation lisible les confirme.
- **Questions proches** à juger par le relecteur : plusieurs quiz SCOR reprennent, en combinaison, une décision d'une question d'examen blanc (signalés dans les rapports `QZ-scor-*`). Deux paires de la banque endpoint sont gardées parce que leurs objectifs diffèrent.
- **ENARSI, quiz 41** : les questions 7 et 10 s'appuient sur l'attribution des lignes VTY (une session prend n'importe quelle ligne libre qui l'accepte), qu'aucune page Cisco consultée ne décrit.
- **Longueur** : après les ajouts demandés par les corrections, beaucoup de chapitres dépassent la cible de 2 200 mots (comptés avec `wc -w`, balisage et code compris) :
  - ENARSI : 15 chapitres sur 23, le plus long étant le chapitre 23 (DMVPN et IPsec, 2 740 mots) ;
  - SCOR : 22 chapitres sur 28, les plus longs étant les chapitres 42 (accès Internet sécurisé, 2 864 mots) et 41 (SSE et accès privé, 2 807 mots).

  Le validateur ne signale rien. À raccourcir si le relecteur le juge utile.

## 5. Procédure de vérification

Pour `enarsi` puis `scor` :

- `npm run -s content:validate -- --cert <code>`
- `npx tsx factory/check-cert.ts <code>`
- `npx tsx factory/check-quiz.ts <code>`
- `CERT=<code> npx tsx factory/simulate.ts 10`

Puis, pour l'ensemble :

- `npm run content:check`
- `npx vitest run`
- `npm run seed` sur une base PostgreSQL de test, deux fois, puis suppression de la base.
- Examen blanc de bout en bout dans l'application, interface en français.

## 6. Critères d'acceptation et résultats

- `content:validate` : 0 problème et 0 avertissement (banque, cours, quiz) :
  - ENARSI : 684 fichiers ;
  - SCOR : 1 102 fichiers.
- `check-cert` : 0 problème ; ENARSI 45 objectifs sur 45 couverts, SCOR 47 sur 47.
- `check-quiz` : 0 problème, 0 avertissement :
  - ENARSI : 22 quiz, 220 questions ;
  - SCOR : 27 quiz, 270 questions.
- 10 examens simulés par certification :
  - aucune question répétée, aucune manquante ;
  - poids des domaines respectés à chaque tirage ;
  - questions distinctes vues : 591 sur 684 (ENARSI), 991 sur 1 102 (SCOR).
- `content:check` : 0 erreur.
- Tests unitaires : 538 réussis, 52 ignorés.
- `npm run seed` sur une base de test :
  - `enarsi` se charge inactif, avec 4 domaines, 45 objectifs, 684 questions, 23 chapitres, 150 sections et 22 quiz ;
  - `scor` se charge inactif, avec 6 domaines, 47 objectifs, 1 102 questions, 28 chapitres, 189 sections et 27 quiz ;
  - un second passage ne modifie rien.
- Aucun identifiant de modèle dans le contenu, les rapports ou les tâches de la vague.

Résultats obtenus le 15/12/2026 : tous les critères ci-dessus sont remplis, sauf l'examen de bout en bout dans l'application, qui n'a pas été lancé.
