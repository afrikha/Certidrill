# Mise en ligne des certifications Cisco : consignes pour Claude Code

Document à donner à une session Claude Code ouverte sur ce dépôt. Écrit le 23/12/2026, après la fusion de la PR #63. Il complète `CLAUDE.md` et le `README.md`, qui priment en cas d'écart.

## 1. Point de départ

**Redéployer `main` ne suffit pas.** Le déploiement charge les certifications en base (le conteneur `migrate` lance les migrations puis `npm run seed`) et elles apparaissent dans le back-office, mais les candidats ne les voient pas. Deux verrous les retiennent :

| Verrou | Où | Valeur actuelle | Effet |
| --- | --- | --- | --- |
| Visibilité | `active` dans `content/<code>/blueprint.yaml` | `false` | Absente de l'accueil, du tableau de bord, des tarifs, du cours et des examens |
| Statut | `status` des questions, des chapitres et des quiz | `draft` | En production, seul le contenu `published` est montré ou tiré dans un examen |

L'état réel de la production se lit dans *Administration → Certifications*, car le back-office peut différer des fichiers (seule `az-104` y a `active: true`).

**Production relevée le 24/12/2026 (plan du site et pages publiques) :** les 87 certifications sont en ligne, avec leurs questions, leurs chapitres et 5 questions d'exemple par page.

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

Les 10 plus anciennes suivent la même procédure (`docs/SPECS-CISCO-4.md` à `docs/SPECS-CISCO-8.md`) : `enarsi`, `ensdwi`, `ensld`, `scor`, `sise`, `sncf`, `dccor`, `dcaci`, `autocor`, `enauto`.

## 2. Règles à respecter

- **La publication est une décision du propriétaire.** Claude prépare, corrige et vérifie. Il ne passe rien en `reviewed` ou `published`, et ne met aucun `active: true`, sans l'accord explicite du propriétaire pour les certifications nommées. Une relecture faite par Claude ne remplace pas la relecture humaine.
- Ne jamais mettre `EXAM_INCLUDE_UNPUBLISHED="true"` en production : les brouillons de toutes les certifications actives entreraient dans les examens.
- Pousser seulement sur la branche de travail désignée. Pas de PR sans demande.
- Aucun secret demandé dans la conversation. Aucun identifiant de modèle dans les fichiers, commits ou PR.
- Le VPS est partagé avec ClaiRH : suivre le README, section « Serveur actuel : partagé avec ClaiRH ». Jamais `docker compose down`, aucun `prune` de volumes ou de réseaux, rien sur les ports 80 et 443. Claude donne les commandes, le propriétaire les lance.
- Communiquer en français.

## 3. Périmètre

Décision du propriétaire (23/12/2026) : **mettre en ligne toutes les certifications**, donc les 28 qui manquent, en une fois.

## 4. Préparer un lot (Claude)

### 4.1 Corrections déjà connues : faites

Les numéros du Top 10 de l'OWASP pour les LLM cités sans année sont remplacés par le nom du risque, car l'édition 2026 a changé l'ordre (`scor`, `autocor`, `dcnauto`, et `scs-c03`, déjà en ligne). Les mentions datées (« LLM01:2025 ») restent : elles sont exactes et pointent vers les pages de cette édition.

Reste à vérifier sur le site de Cisco, juste avant la mise en ligne, qu'aucune nouvelle version d'examen n'est sortie.

### 4.2 Vérification à l'aveugle

Le README la demande avant la publication. **Faite les 24 et 25/12/2026 pour les 35 certifications Cisco.** Les questions corrigées portent `version: 2` ou plus : au prochain déploiement, elles repassent en brouillon et sont à relire puis à republier dans le back-office.

Deux questions n'ont pas pu être tranchées, car les pages d'aide d'Intersight ne se lisent que dans un navigateur. Ne pas les publier avant d'avoir vérifié :

| Question | À vérifier | Page |
| --- | --- | --- |
| `dcai-3b-pwr-mu-power-group-members` | X-Series Direct et Unified Edge sont-ils exclus des Power Groups ? | <https://intersight.com/help/saas/configure/power_groups> |
| `dcai-3d-is-policy-on-rack-node` | Le déploiement sur un serveur rack ignore-t-il la PCIe Connectivity Policy (chercher « skip ») ? | <https://intersight.com/help/saas/resources/server_policies> |

```bash
mkdir -p <dossier>     # hors du dépôt ; l'export ne crée pas le dossier
npm run content:blind:export -- --cert <code> all <dossier>/export.md --split 10
# des relecteurs indépendants répondent sans voir le corrigé : un fichier de réponses par partie
npm run content:blind:compare -- --cert <code> <dossier>/reponses.1.json --map <dossier>/export.1.md.map.json --out <dossier>/ecarts.1.json
```

Ne pas utiliser `--apply` : cette option change les statuts dans les fichiers. Traiter chaque écart à partir de la documentation officielle : corriger la question ou justifier le corrigé.

### 4.3 Données des pages publiques : faites

`lib/certification-data/` est rempli pour les 28 certifications : fiche de l'examen (`exam-facts.json`), certifications proches (`related.json`) et titres français (`fr-titles.json`).

Le prix de `wlsd` et de `wlsi` reste vide (`null`) : la page de la certification et celle du Learning Network indiquent 300 $, leur page d'examen 400 $. À remplir quand les pages de Cisco concorderont.

### 4.4 Contrôles

```bash
npm run -s content:validate -- --cert <code>
npx tsx factory/check-cert.ts <code>
npx tsx factory/check-quiz.ts <code>
CERT=<code> npx tsx factory/simulate.ts 10
npm run content:check
npm run typecheck && npm run lint && npx vitest run
```

**Répétition faite le 23/12/2026** sur une base jetable, avec les 87 certifications publiées et activées par les mêmes fonctions que le back-office :

- la banque de chacune permet des examens complets, et chacune a ses 5 questions d'exemple ;
- `check:cert-pages` : 174 pages sur 174 sans échec ;
- un examen créé, rempli avec le corrigé et noté pour chacune des 28 certifications : 28 réussis sur 28, sans question manquante. Ce test passe par le moteur d'examen, pas par l'interface.

### 4.5 Remise au propriétaire

Donner pour chaque certification : les corrections faites, les écarts de la vérification à l'aveugle et leur traitement, et la liste courte des questions, chapitres et quiz à relire, tirée de la section 4 des specs. Pousser sur la branche de travail, puis attendre sa demande pour ouvrir la PR.

## 5. Déployer (propriétaire)

Une fois la PR fusionnée, sur le serveur :

```bash
cd /opt/certidrill
df -h /          # le contenu a beaucoup grossi : vérifier la place avant de construire l'image
docker compose exec backup pg_dump -h db -U certidrill -d certidrill -Fc -f /backups/avant-maj-$(date +%F-%H%M).dump
git pull --ff-only --tags origin main
docker compose build migrate        # une image à la fois : le 24/12/2026, le site n'a plus répondu pendant la construction des deux
APP_VERSION=$(git describe --tags --always) docker compose build app
docker compose run --rm migrate     # charge le contenu pendant que le site actuel tourne encore
# seulement si la ligne précédente s'est terminée sans erreur :
APP_VERSION=$(git describe --tags --always) docker compose up -d --no-deps app
docker compose ps -a                # app (certidrill-app-1), db, backup : Up
curl -sI https://certidrill.com | head -3
```

Le seed lit maintenant environ 60 000 questions de banque. Durée mesurée le 24/12/2026 avec la lecture certification par certification : 11 min 15 dans une base vide. Avant cette correction, la répétition du 23/12/2026 avait donné 12 minutes dans une base vide et 6 min 30 quand rien ne change ; ce second cas n'a pas été mesuré de nouveau. Avec le `docker compose up -d --build` habituel, la nouvelle application attend la fin de ce chargement et le site peut rester coupé pendant ce temps. D'où l'ordre ci-dessus : le contenu est chargé d'abord, pendant que le site tourne, puis seule `app` est remplacée (`--no-deps` évite de relancer `migrate`). Cet ordre n'a pas été essayé sur le serveur.

Le chargement affiche `checked 10/87 certifications`, etc. (tout est relu avant la moindre écriture), puis une ligne `✔` par certification. Si la commande s'arrête avant la dernière ligne `✔`, ne pas passer à `up` : garder le message affiché. `Killed` ou `heap out of memory` veut dire que la mémoire a manqué. Les certifications sont lues une à une depuis la correction du 24/12/2026 ; avant, elles étaient toutes gardées en mémoire (plus de 4 Go).

À ce stade, un lot jamais publié est dans le back-office, toujours invisible des candidats.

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
docker compose run --rm -v "$PWD/scripts/out:/app/scripts/out" migrate npm run check:cert-pages -- --base http://app:3000
```

La première commande choisit les 5 questions d'exemple publiques de chaque certification active, la seconde contrôle toutes les pages du site. Vérifier ensuite sur le site :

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
- [ ] `samples:select` donne 5 exemples par certification et `check:cert-pages` ne signale aucun échec ;
- [ ] un examen blanc complet a été passé sur le site pour chaque certification du lot.
