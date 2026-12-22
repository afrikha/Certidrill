# Specs — Cisco, huitième vague : CCNP Security SNCF et CCNP Enterprise ENSLD

## 1. Objectif

Ajouter au catalogue Cisco, après ENAUTO et DCACI (`docs/SPECS-CISCO-7.md`), deux examens de concentration. Avec un tronc commun déjà au catalogue, chacun complète une certification professionnelle :

- **Securing Networks with Cisco Firewalls (300-710 SNCF v1.2)**. Avec SCOR, il donne le CCNP Security. Seul, il donne le titre Cisco Certified Specialist – Securing Networks with Cisco Firewalls.
- **Designing Cisco Enterprise Networks (300-420 ENSLD v1.1)**. Avec ENCOR, il donne le CCNP Enterprise. Seul, il donne le titre Cisco Certified Specialist – Enterprise Design.

Le contenu suit la chaîne de `factory/PROCEDURE-FABRIQUE.md`, comme pour les vagues précédentes. Le suivi de la vague est dans `factory/cisco8-pipeline.md`, les rapports des agents dans `factory/reports/`.

## 2. Contenu livré

| Certification | Dossier | Examen | Langue | Domaines (poids) | Objectifs | Cours | Banque | Quiz |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| CCNP Security Firewall | `content/sncf/` | 300-710 v1.2 (premier passage le 27/08/2026) ; 90 min ; 55 à 65 questions | en | `deployment` 30 %, `configuration` 30 %, `troubleshooting` 25 %, `integration` 15 % | 45 | 28 chapitres, 213 sections, ≈ 64 300 mots | 683 | 27 (270 questions) |
| CCNP Enterprise Design | `content/ensld/` | 300-420 v1.1 (texte révisé en 2025) ; 90 min ; 55 à 65 questions | en | `routing` 25 %, `campus` 25 %, `wan` 20 %, `services` 20 %, `automation` 10 % | 65 | 27 chapitres, 208 sections, ≈ 61 900 mots | 684 | 26 (260 questions) |

Répartition des banques :

| Type | `single` | `multi` | `dragdrop` | `ordering` |
| --- | --- | --- | --- | --- |
| SNCF | 493 | 116 | 48 | 26 |
| ENSLD | 496 | 115 | 47 | 26 |

| Difficulté | 1 | 2 | 3 |
| --- | --- | --- | --- |
| SNCF | 170 | 343 | 170 |
| ENSLD | 169 | 346 | 169 |

Points communs avec les vagues précédentes :

- `vendor: Cisco`, `active: false`, tout en `draft` jusqu'à relecture humaine.
- Seuil de réussite de 80 % et notation tout ou rien. Cisco ne publie que « réussi / échoué ».
- Répartition des difficultés 25 / 50 / 25 (niveau professionnel).
- Anglais seulement. Cisco propose aussi ENSLD en japonais ; pour SNCF, ses pages ne concordent pas (anglais seul, ou anglais et japonais).
- Pas de simulation : les questions pratiques de Cisco deviennent des énoncés avec une pièce jointe (configuration, sortie de commande, événement, tableau).

Propre à SNCF :

- **Version du produit** : Cisco Secure Firewall 10.x, avec Snort 3 seulement. Le programme ne nomme aucune version. Les questions évitent les chemins de menu, qui ont changé avec la version 10.0.
- **ISE-PIC** n'est plus vendu depuis le 03/11/2025 : il n'apparaît que comme un serveur déjà en place.
- **Rien n'a été testé sur un pare-feu** : une partie des sorties de commandes est reconstituée à partir d'extraits des notes techniques de Cisco. Les rapports `FIX-sncf-*` et `QZ-sncf-*` les listent.

Propre à ENSLD :

- **Examen de conception** : les questions demandent quelle conception répond aux besoins et aux contraintes, pas la syntaxe de configuration.
- **Aucun contenu sur l'IA** : le domaine 5 s'appelle « Automation and Artificial Intelligence », mais aucun de ses sujets ne porte sur l'IA.
- **Valeurs propres à une version** : une question ne s'appuie sur un tel chiffre que si l'énoncé le donne.

## 3. Autres changements

### 3.1 Éditeur Cisco (`lib/vendors.ts`)

- **`catalogOrder`** : `ensld` après `ensdwi`, `sncf` après `sise`.
- **`docsHosts`** pour SNCF : `docs.snort.org`.
- **`docsHosts`** pour ENSLD : `www.mplify.net` et `docs.cloud.google.com` (limité à `/network-connectivity/docs/interconnect/`).
- **Chemins ajoutés à des hôtes déjà acceptés** : `/en-us/azure/expressroute/` (Microsoft) et `/directconnect/` (AWS).

### 3.2 Tests et fabrique

- `tests/unit/vendors-cisco.test.ts` : ordre du catalogue avec les deux nouvelles certifications.
- `factory/cisco_tasks.py` : poids par sujet pour les deux codes, règle « conception » pour ENSLD, règle « pare-feu » pour SNCF.
- Fichiers de la vague : file d'attente `factory/cisco8queue.txt`, profils `factory/profiles/sncf.md` et `factory/profiles/ensld.md`.

Aucun contenu déjà au catalogue n'est modifié.

## 4. Décisions humaines en attente

- **Relecture** de tout le contenu (`status: draft`, `active: false`) avant publication.
- **Hypothèses de Certidrill** à valider : 55 à 65 questions, seuil de 80 %, répartition des types et des difficultés. Les sources et le raisonnement sont en tête des deux fichiers `blueprint.yaml`.
- **À relire en priorité** :
  - SNCF, quiz 31 (question 10) et quiz 33 (questions 7 et 10) : comportements déduits et sorties reconstituées, à essayer si possible sur un équipement ;
  - SNCF, chapitres 32 et 33 : comparer les sorties de commandes aux notes techniques 212321 et 214577 dans un navigateur ; la comparaison n'a porté que sur des extraits ;
  - ENSLD, quiz 12 (question 4) : changement de clé IS-IS sans perte d'adjacence, sur lequel deux guides Catalyst 9300 ne concordent pas ;
  - ENSLD, SD-WAN : une partie des chiffres vient d'un guide de conception fondé sur Manager 20.6.
- **Sources contradictoires**. Aucune bonne réponse ne doit en dépendre. Les principales :
  - SNCF : groupes d'interfaces dans les règles de contrôle d'accès, déploiement après une mise à jour de géolocalisation, paquet reçu par un nœud de cluster qui n'est pas propriétaire de la connexion, TLS vers Splunk depuis les interfaces de données ;
  - ENSLD : choix du successeur EIGRP (RFC 7868, sections 3.2 et 3.5), FTP et ICMP avec NAT64 à états, marquages CS3 et CS5 (RFC 4594 et Cisco), fenêtre anti-rejeu maximale de SD-WAN, portée des VLAN maps.
- **Questions proches** à juger par le relecteur : les rapports `QZ-*` listent les questions de quiz voisines d'une question de la banque. La décision testée diffère. Dans la banque d'ENSLD, `ensld-4a-one-template-many-rates` et `ensld-4b-q-one-template-many-rates` sont voisines.
- **Reste de la vague 7**, non traité ici : les trois points « à corriger à part » de `docs/SPECS-CISCO-7.md`, section 4.

## 5. Procédure de vérification

Pour `sncf` puis `ensld` :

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

- `content:validate` : 0 problème et 0 avertissement (banque, cours, quiz) ; 683 fichiers pour SNCF, 684 pour ENSLD.
- `check-cert` : 0 problème ; SNCF 45 objectifs sur 45 couverts, ENSLD 65 sur 65.
- `check-quiz` : 0 problème, 0 avertissement ; 27 quiz et 270 questions pour SNCF, 26 quiz et 260 questions pour ENSLD.
- Relecture : les 1 367 questions des banques et les 53 chapitres numérotés ont eu une passe de correction (pas les deux chapitres d’accueil `00`) ; aucune bonne réponse de la banque n'a changé de lettre.
- 10 examens simulés par certification :
  - aucune question répétée dans un examen, aucune manquante ;
  - 591 questions distinctes vues, sur 683 pour SNCF et sur 684 pour ENSLD.
- `content:check` : 0 erreur.
- Tests unitaires : 561 réussis, 52 ignorés.
- `npm run seed` sur une base de test :
  - `sncf` se charge avec 4 domaines, 45 objectifs, 683 questions, 28 chapitres, 213 sections et 27 quiz ;
  - `ensld` se charge avec 5 domaines, 65 objectifs, 684 questions, 27 chapitres, 208 sections et 26 quiz ;
  - un nouveau passage ne modifie rien.
- Aucun identifiant de modèle dans les fichiers de la vague.

Longueur : 22 chapitres SNCF et 23 chapitres ENSLD dépassent la cible de 2 200 mots (comptés avec `wc -w`, balisage et code compris ; 2 666 au plus). Le validateur ne signale rien.

Résultats obtenus le 22/12/2026. L'examen de bout en bout dans l'application n'a pas été lancé.
