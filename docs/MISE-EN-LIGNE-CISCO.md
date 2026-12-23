# Mise en ligne des certifications Cisco : consignes pour Claude Code

Document à donner à une session Claude Code ouverte sur ce dépôt. Écrit le 23/12/2026, après la fusion de la PR #63. Il complète `CLAUDE.md` et le `README.md`, qui priment en cas d'écart.

## 1. Point de départ

**Redéployer `main` ne suffit pas.** Le déploiement charge les certifications en base (le conteneur `migrate` lance les migrations puis `npm run seed`) et elles apparaissent dans le back-office, mais les candidats ne les voient pas. Deux verrous les retiennent :

| Verrou | Où | Valeur actuelle | Effet |
| --- | --- | --- | --- |
| Visibilité | `active` dans `content/<code>/blueprint.yaml` | `false` | Absente de l'accueil, du tableau de bord, des tarifs, du cours et des examens |
| Statut | `status` des questions, des chapitres et des quiz | `draft` | En production, seul le contenu `published` est montré ou tiré dans un examen |

Au 23/12/2026, seule `az-104` a `active: true` dans les fichiers. L'état réel de la production se lit dans *Administration → Certifications*, car le back-office peut différer des fichiers.

### Certifications concernées

Les 18 de la PR #63, avec le document qui liste les points à relire (section 4 de chacun) :

| Codes | Relecture |
| --- | --- |
| `cbrcor`, `cbrfir` | `docs/SPECS-CISCO-9.md` |
| `dcnauto`, `dcai` | `docs/SPECS-CISCO-10.md` |
| `encc`, `ssca` | `docs/SPECS-CISCO-11.md` |
| `enna`, `sdsi` | `docs/SPECS-CISCO-12.md` |
| `dcit`, `dcid` | `docs/SPECS-CISCO-13.md` |
| `wlcor`, `wlsi` | `docs/SPECS-CISCO-14.md` |
| `clcor`, `clhct` | `docs/SPECS-CISCO-15.md` |
| `spcor`, `spri` | `docs/SPECS-CISCO-16.md` |
| `aitech`, `wlsd` | `docs/SPECS-CISCO-17.md` |

Les 17 certifications Cisco plus anciennes sont dans le même état et suivent la même procédure (`docs/SPECS-CISCO.md` à `docs/SPECS-CISCO-8.md`) : `ccst-it`, `ccst-net`, `ccst-cyber`, `ccna`, `ccna-auto`, `ccna-cyber`, `encor`, `enarsi`, `ensdwi`, `ensld`, `scor`, `sise`, `sncf`, `dccor`, `dcaci`, `autocor`, `enauto`.

## 2. Règles à respecter

- **La publication est une décision du propriétaire.** Claude prépare, corrige et vérifie. Il ne passe rien en `reviewed` ou `published`, et ne met aucun `active: true`, sans l'accord explicite du propriétaire pour les certifications nommées. Une relecture faite par Claude ne remplace pas la relecture humaine.
- Ne jamais mettre `EXAM_INCLUDE_UNPUBLISHED="true"` en production : les brouillons de toutes les certifications actives entreraient dans les examens.
- Pousser seulement sur la branche de travail désignée. Pas de PR sans demande.
- Aucun secret demandé dans la conversation. Aucun identifiant de modèle dans les fichiers, commits ou PR.
- Le VPS est partagé avec ClaiRH : suivre le README, section « Serveur actuel : partagé avec ClaiRH ». Jamais `docker compose down`, aucun `prune` de volumes ou de réseaux, rien sur les ports 80 et 443. Claude donne les commandes, le propriétaire les lance.
- Communiquer en français.

## 3. Choisir le premier lot

Demander au propriétaire quelles certifications mettre en ligne d'abord. Avancer par petits lots.

- **Au moins 4 certifications Cisco dans le premier lot.** `check:cert-pages` exige 3 liens vers d'autres certifications par page, et la page se complète avec les certifications actives du même éditeur.
- **Proposition : `ccna`, `ccna-auto`, `ccna-cyber`, `encor`, `ccst-net`.** Leur fiche d'examen et leurs certifications proches sont déjà renseignées, ce qui n'est pas le cas des 18 nouvelles (étape 4.3).

## 4. Préparer un lot (Claude)

### 4.1 Corrections déjà connues

- **OWASP Top 10 pour les LLM** : `scor`, `autocor`, `enauto`, `dcnauto`, `dcai` et `sdsi` citent les numéros de l'édition 2025. Vérifier l'édition 2026 sur le site d'OWASP, puis citer la bonne édition ou le nom du risque sans numéro. Pour les trouver : `grep -rnE 'LLM(0[1-9]|10)' content/`.
- `content/autocor/course/chapters/45-evaluating-ai-recommendations.en.md`, ligne 113 : `LLM01` est cité sans année.
- Vérifier sur le site de Cisco qu'aucune nouvelle version de l'examen n'est sortie depuis la rédaction.

### 4.2 Vérification à l'aveugle

Le README la demande avant la publication. Le dépôt n'en garde **aucune trace pour les certifications Cisco** : les banques ont eu une passe de correction par des agents, ce qui n'est pas la même chose.

```bash
mkdir -p <dossier>     # hors du dépôt ; l'export ne crée pas le dossier
npm run content:blind:export -- --cert <code> all <dossier>/export.md --split 10
# des relecteurs indépendants répondent sans voir le corrigé : un fichier de réponses par partie
npm run content:blind:compare -- --cert <code> <dossier>/reponses.1.json --map <dossier>/export.1.md.map.json --out <dossier>/ecarts.1.json
```

Ne pas utiliser `--apply` : cette option change les statuts dans les fichiers. Traiter chaque écart à partir de la documentation officielle : corriger la question ou justifier le corrigé.

### 4.3 Données des pages publiques

Dans `lib/certification-data/`. Il manque des données pour les 18 nouvelles et pour `enarsi`, `ensdwi`, `ensld`, `scor`, `sise`, `sncf`, `dccor`, `dcaci`, `autocor`, `enauto` :

- `exam-facts.json` : prix, centre d'examen, validité, page de réservation. Uniquement ce qu'une page officielle indique, avec `sources` et `lastChecked`. Une donnée introuvable reste à `null`, jamais devinée.
- `related.json` : 3 ou 4 certifications proches, chacune présente dans `exam-facts.json` (un test le vérifie).
- `fr-titles.json` : titres français des domaines, modules et chapitres. Sans eux, la page française affiche les titres anglais.

Mettre aussi à jour le nombre de certifications dans le README, qui en annonce encore 52.

### 4.4 Contrôles

```bash
npm run -s content:validate -- --cert <code>
npx tsx factory/check-cert.ts <code>
npx tsx factory/check-quiz.ts <code>
CERT=<code> npx tsx factory/simulate.ts 10
npm run content:check
npm run typecheck && npm run lint && npx vitest run
```

Puis un **examen blanc de bout en bout** dans l'application, en local, avec `EXAM_INCLUDE_UNPUBLISHED="true"` dans le `.env` local et la certification rendue active dans la base locale seulement. Il n'a été fait pour aucune des 18 nouvelles certifications.

### 4.5 Remise au propriétaire

Donner pour chaque certification : les corrections faites, les écarts de la vérification à l'aveugle et leur traitement, et la liste courte des questions, chapitres et quiz à relire, tirée de la section 4 des specs. Pousser sur la branche de travail, puis attendre sa demande pour ouvrir la PR.

## 5. Déployer (propriétaire)

Une fois la PR fusionnée, sur le serveur :

```bash
cd /opt/certidrill
df -h /          # le contenu a beaucoup grossi : vérifier la place avant de construire l'image
docker compose exec backup pg_dump -h db -U certidrill -d certidrill -Fc -f /backups/avant-maj-$(date +%F-%H%M).dump
git pull --ff-only --tags origin main
APP_VERSION=$(git describe --tags --always) docker compose up -d --build
docker compose ps -a                # migrate : Exited (0) ; app, db, backup : Up
curl -sI https://certidrill.com | head -3
```

Le seed lit maintenant environ 60 000 questions, contre 13 000 quand le README a mesuré 50 s : prévoir plusieurs minutes.

À ce stade, le lot est dans le back-office, toujours invisible des candidats.

## 6. Relire, publier, activer

### Méthode recommandée : le back-office (propriétaire)

Les fichiers restent en `draft` et `active: false`. Les changements faits ici survivent aux déploiements. Pour chaque certification, dans cet ordre :

1. *Administration → Questions* : relire les questions de la liste courte, puis le reste selon le niveau de contrôle voulu.
2. *Administration → Questions*, filtre sur la certification : publier la **banque d'examen** par lot.
3. Même page, usage « quiz » : publier les **quiz**. C'est un lot séparé.
4. *Administration → Certifications* : publier le **cours**.
5. Même page : vérifier que la colonne *Examen* annonce des examens complets, puis *Activer*. Le bouton est refusé si la banque publiée ne suffit pas.

### Autre méthode : les fichiers (Claude, après accord explicite)

```bash
npm run content:status -- --cert <code> published all --from reviewed            # banque
npm run content:status -- --cert <code> published all --from reviewed --course   # chapitres
# puis active: true dans content/<code>/blueprint.yaml, PR, déploiement
```

Elle suppose que les éléments relus sont déjà en `reviewed` (même commande avec `reviewed <préfixe-id>`). Deux limites :

- `content:status` ne traite pas les quiz : les publier dans le back-office.
- Le seed ne vérifie pas que les examens sont complets : contrôler la colonne *Examen* après le déploiement.

## 7. Après l'activation (propriétaire)

```bash
cd /opt/certidrill
docker compose run --rm migrate npm run samples:select
docker compose run --rm -v "$PWD/scripts/out:/app/scripts/out" migrate npm run check:cert-pages -- --base http://app:3000 --cert <codes du lot, séparés par des virgules>
```

La première commande choisit les 5 questions d'exemple publiques de chaque certification active, la seconde contrôle les pages du lot. Sans `--cert`, elle contrôle tout le site : la page d'AZ-104 y échoue sur le nombre de liens tant que moins de 3 autres certifications Microsoft ou proches sont actives. Vérifier ensuite sur le site :

- la page `/fr/certifications/<code>` et sa version anglaise ;
- un chapitre, un quiz et un examen blanc avec un compte de test ;
- le prix affiché : celui du tarif, sauf prix particulier dans *Administration → Droits*.

## 8. En cas de problème

- **Retirer une certification** : *Administration → Certifications → Désactiver*. Elle disparaît aussitôt du site, sans déploiement.
- **Corriger une question déjà publiée** : modifier son fichier et augmenter `version`. Au déploiement suivant, elle revient au statut de son fichier (`draft`) et doit être republiée.

## 9. Terminé quand

- [ ] le propriétaire a donné son accord pour chaque certification du lot ;
- [ ] les écarts de la vérification à l'aveugle sont tous traités ;
- [ ] banque, quiz et cours sont publiés, et la colonne *Examen* est bonne ;
- [ ] `samples:select` donne 5 exemples par certification et `check:cert-pages` ne signale aucun échec sur les pages du lot ;
- [ ] un examen blanc complet a été passé sur le site pour chaque certification du lot.
