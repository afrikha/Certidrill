# Specs — Certification Cisco CCNA dans Certidrill

## 1. Objectif

Ajouter un cinquième éditeur au catalogue, après Microsoft, AWS, la CNCF et Google Cloud : Cisco, avec sa certification la plus passée, le **CCNA** (examen 200-301). La version couverte est la **v2.0** du programme officiel (décision du propriétaire du 07/12/2026), avec ses nouveautés : IA agentique et opérations réseau assistées par IA, clients Windows, macOS et Linux, Wi-Fi 6E/7.

Le contenu suit la chaîne de `factory/PROCEDURE-FABRIQUE.md` : architecte, cours, banque, quiz de fin de chapitre, deux passes de correction contre la documentation (banque, puis cours), puis une passe sur les quiz.

## 2. Contenu livré

| Élément | Détail |
| --- | --- |
| Dossier | `content/ccna/` |
| Examen | 200-301 v2.0 ; 120 min ; 100 à 110 questions (hypothèse de Certidrill, Cisco ne publie pas le nombre) ; réussite fixée à 80 % (seuil d'entraînement, Cisco ne publie aucun seuil) ; notation tout ou rien |
| Langues | Anglais seulement (`certification.languages: [en]`) : l'examen est proposé en anglais et en japonais, pas en français |
| Domaines | `infrastructure` 25 %, `switching` 25 %, `routing` 20 %, `services` 20 %, `operations` 10 % |
| Objectifs | 52, repris mot pour mot des 29 sujets de l'exam topics v2.0 (sous-sujets lettrés = un objectif chacun), codes `<section>.<sujet>.<n>` |
| Cours | 24 chapitres (≈ 45 700 mots, aucun au-delà de 2 200 mots) ; `00-getting-started` et `11-interfaces-virtualization` gratuits |
| Banque | 1 156 questions : 838 `single`, 197 `multi`, 82 `dragdrop` (associations), 39 `ordering` ; difficulté 344 / 580 / 232 ; 20 lots (préfixes `ccna-1a-` à `ccna-5b-`) |
| Quiz | 23 quiz de fin de chapitre (230 questions, ids `ccna-qz-<ch>-NN`) au format de `docs/SPECS-QUIZ-CHAPITRE.md`, avec au moins deux formats autres que `single` en positions 6 à 10 |

Répartition de la banque par domaine : infrastructure 289, switching 289, routing 231, services 231, operations 116. La banque a été répartie par sujet pondéré (`factory/cisco_tasks.py`, `TOPIC_WEIGHT`) et non par objectif, pour qu'un sujet à quatre sous-sujets n'ait pas quatre fois plus de questions qu'un sujet à un seul objectif.

Points communs avec les autres éditeurs : `vendor: Cisco`, `active: false`, tout en `draft` jusqu'à relecture humaine.

Choix de rédaction propres à Cisco (`factory/BRIEF-CISCO.md`) :

- **Pas de simulation** : les questions de configuration et de dépannage de l'examen réel deviennent des énoncés avec pièce (`show …`, extrait de configuration) dans un bloc `text`.
- **CLI IOS XE réelle**, vérifiée sur cisco.com quand une réponse en dépend ; adresses de documentation (192.0.2.0/24, 198.51.100.0/24, 203.0.113.0/24, 2001:db8::/32) et noms fictifs.
- **IA** : AI Canvas et Cisco AI Assistant sont en bêta ou en alpha ; aucune bonne réponse ne dépend de leur disponibilité générale. Les questions du domaine 5.1 évaluent des recommandations d'un assistant IA (concepts génériques d'IA agentique).
- **Sujets v1.1 retirés en v2.0** (WLC en interface graphique, NTP, QoS, TFTP/FTP, REST/JSON, SDN, BPDU filter, VRF…) : jamais matière d'examen. Liste complète dans `factory/reports/A-ccna.md`.
- **Faits ambigus contournés** : méthode de coût STP par défaut sur Catalyst 9000 (les coûts sont donnés dans l'énoncé), ports RADIUS par défaut (1645/1646 ou 1812/1813), mode IPsec par défaut.

Résultats (08/12/2026) : 0 problème et 0 avertissement partout ; voir §6.

## 3. Adaptations du code

### 3.1 Éditeur Cisco (`lib/vendors.ts`)

Nouvelle entrée `cisco` (alias `cisco`, `cisco systems`) :

- `name: "Cisco"`, `docsName: "Cisco Documentation"`.
- `docsHosts` :
  - Cisco : www.cisco.com, cisco.com, learningnetwork.cisco.com, learningcontent.cisco.com (exam topics), developer.cisco.com, documentation.meraki.com, cloud.cisco.com (Cisco Cloud Control : AI Canvas, AI Assistant) ;
  - normes : www.rfc-editor.org, datatracker.ietf.org, standards.ieee.org, www.ieee802.org, www.wi-fi.org ;
  - automatisation : docs.ansible.com, developer.hashicorp.com ;
  - systèmes des clients (objectif 1.6) : learn.microsoft.com, support.apple.com, man7.org.
- `docsPaths` : sur learn.microsoft.com, seules les références réseau sont admises pour Cisco (`windows-commands`, `troubleshoot/windows-client/networking`, `windows-server/networking`, modules PowerShell `nettcpip` et `netadapter`). Une URL learn.microsoft.com reste attribuée à Microsoft par `vendorOfUrl`.
- `localizeDocsUrl` et `docsPage` : identité (contenu anglais seul).
- `scoring` : `all_or_nothing` pour `multi` et `dragdrop` (Cisco ne donne pas de points partiels) ; `glossary: null` ; `catalogOrder: ["ccna"]`.

### 3.2 Textes (`messages/en.json`, `messages/fr.json`)

Sous `vendors.cisco` :

- `trademark` : « Cisco, CCNA and the Cisco certification names are trademarks or registered trademarks of Cisco Systems, Inc. and/or its affiliates. Certidrill is not affiliated with or endorsed by Cisco. » (et la traduction française).
- `scoreNote` : Cisco n'indique que la réussite ou l'échec et ne publie aucun seuil ; ici, score = 100 × points obtenus / points possibles, et 80 % est le seuil d'entraînement de Certidrill.

### 3.3 Tests

`tests/unit/vendors-cisco.test.ts` : alias, hôtes admis (dont les chemins restreints de learn.microsoft.com), liens anglais inchangés, textes de marque et de score, ordre du groupe dans le catalogue.

### 3.4 Interface

- Le catalogue groupe par éditeur : un groupe « Cisco » apparaît.
- Score en pourcentage (`maxScore: 100`) : même affichage que la CNCF et Google Cloud.
- Le type `ordering` est déjà pris en charge (`lib/content/schema.ts`, `lib/exam/results.ts`) ; c'est la première certification à en contenir dans la banque d'examen : à vérifier de bout en bout (§5).
- Blocs de code : `text` (IOS et sorties `show`), `yaml`, `json`, `bash`, `powershell`, `python`.

## 4. Décisions humaines en attente

- **Relecture** de tout le contenu (`status: draft`, `active: false`) avant publication.
- **Nombre de questions et seuil** : 100–110 questions et 80 % sont des hypothèses de Certidrill (Cisco ne publie ni l'un ni l'autre).
- **Faits non confirmés sur une page Cisco**, laissés tels quels (aucune réponse n'en dépend, ou la règle est donnée dans l'énoncé) : listés dans `factory/reports/*ccna*.md` (sections « Not confirmed / left as is ») et dans `factory/cisco-pipeline.md` ; les principaux :
  - textes exacts de certains messages syslog (`%PORT_SECURITY-2-PSECURE_VIOLATION`, `%OSPF-5-ADJCHG`, `%IP-4-DUPADDR`, `%CDP-4-*`) ;
  - coût du port de réception dans le calcul du coût vers la racine (norme IEEE 802.1D seulement) ; `spanning-tree portfast disable` ;
  - symptôme d'un type de réseau OSPF différent aux deux bouts (voisins Full mais routes absentes) ;
  - mise en page de plusieurs sorties `show` reconstituées d'après la documentation ;
  - VRRP priorité 255 = propriétaire de l'adresse (RFC 5798 seulement) ;
  - chapitre 13 : arrêt du traitement IPv6 sur une interface dont l'adresse link-local est en double (aucune question n'en dépend plus) ;
  - chapitre 22 : l'état `power-deny` de `show power inline`, documenté par Cisco, n'est pas cité (ajout possible lors d'une prochaine passe).
- **Quiz du chapitre 11** : la banque du chapitre est saturée ; quelques questions de quiz testent des décisions proches de questions d'examen blanc.
- **Produits IA** : à revoir quand AI Canvas et Cisco AI Assistant seront disponibles en général.

## 5. Procédure de vérification

Lancer `npm run -s content:validate -- --cert ccna`, `npx tsx factory/check-cert.ts ccna`, `npx tsx factory/check-quiz.ts ccna`, `CERT=ccna npx tsx factory/simulate.ts 10` et `npx vitest run`, puis un examen blanc CCNA de bout en bout (110 questions au plus, 120 minutes, questions `ordering` et `dragdrop`, score en pourcentage, mention de marque Cisco, contenu en anglais avec l'interface en français).

## 6. Critères d'acceptation et résultats

- `content:validate` : 0 problème et 0 avertissement (banque, cours, quiz).
- `check-cert` : 0 problème ; 52/52 objectifs couverts.
- `check-quiz` : 0 problème, 0 avertissement.
- 10 examens simulés : 100 à 109 questions, aucune question répétée, poids des domaines respectés à ±1 point (1 041 questions distinctes vues sur 1 156).
- Tests unitaires verts (422 réussis, 52 ignorés).

Résultats obtenus le 08/12/2026 : tous les critères ci-dessus sont remplis, sauf l'examen de bout en bout dans l'application, qui n'a pas été lancé.
- Le catalogue affiche le groupe Cisco ; la certification reste inactive jusqu'à relecture.
