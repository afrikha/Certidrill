La gestion des risques décide quels problèmes de sécurité sont corrigés en premier, lesquels sont confiés à un tiers et lesquels sont simplement acceptés. L'examen vérifie que vous savez distinguer une vulnérabilité d'un risque, classer les risques selon leur probabilité et leur impact, choisir une réponse (éviter, atténuer, transférer, accepter), comprendre pourquoi certaines données portent plus de risque que d'autres et dire ce qu'examine une évaluation de la sécurité d'un système informatique.

<!-- section: vulnerability-vs-risk | objectives: 4.3.1 -->
## Vulnérabilité, menace et risque

La publication NIST SP 800-30 définit une **vulnérabilité** comme une faiblesse d'un système d'information, des procédures de sécurité, des contrôles internes ou de leur mise en œuvre, qu'une source de menace pourrait exploiter. Une vulnérabilité seule n'est pas encore un risque : le **risque** est fonction de la **probabilité** qu'un événement menaçant se produise et de l'**impact** qu'il aurait.

| Terme | Signification | Exemple |
| --- | --- | --- |
| Actif | Ce qui a de la valeur et doit être protégé | Le serveur de la base de données clients |
| Vulnérabilité | Une faiblesse exploitable | Le serveur exécute une version non corrigée de la base de données |
| Menace | Une personne ou un événement qui pourrait exploiter la faiblesse ou causer un dommage | Un groupe de rançongiciel qui scanne Internet |
| Probabilité | La chance que l'événement menaçant se produise et cause un dommage | Élevée si le serveur est accessible depuis Internet |
| Impact | Le dommage s'il se produit | Données clients volées, service arrêté pendant des jours |
| Risque | La probabilité combinée à l'impact | Risque élevé : serveur exposé, données sensibles |

Une même vulnérabilité peut donner des risques très différents. Un serveur web non corrigé exposé à Internet et contenant des données clients présente un risque élevé ; la même version non corrigée sur une machine de test isolée avec des données fictives présente un risque faible, car la probabilité et l'impact sont tous deux plus petits.

> **Piège d'examen.** Une analyse de vulnérabilités liste des **vulnérabilités** avec une gravité (par exemple un score CVSS). Une évaluation des **risques** ajoute le contexte : l'exposition de l'actif, ce qu'il contient et ce que l'entreprise perdrait. Un « score CVSS critique » ne signifie pas automatiquement « risque le plus élevé ».

<!-- section: ranking-risks | objectives: 4.3.2, 4.3.5 -->
## Classer les risques et niveaux de risque

On classe les risques pour consacrer d'abord un temps et un budget limités aux pires. La publication NIST SP 800-30 décrit trois façons de les évaluer :

| Approche | Fonctionnement | Point fort | Point faible |
| --- | --- | --- | --- |
| Qualitative | Des catégories comme faible, moyen, élevé | Rapide, facile à expliquer aux dirigeants | Subjective ; difficile de comparer deux risques « élevés » |
| Quantitative | Des nombres, en général de l'argent | Appuie les décisions coût-bénéfice | Exige des chiffres fiables, souvent absents |
| Semi-quantitative | Des scores ou des tranches (1–10, 0–100) traduits en catégories | Permet de classer à l'intérieur d'une catégorie | Repose toujours sur le jugement d'experts |

Un calcul quantitatif courant exprime la perte à chaque occurrence (espérance de perte unitaire, SLE) et la perte totale sur une année (espérance de perte annuelle, ALE). Les formules ci-dessous sont une convention du secteur, non tirée d'une publication du NIST :

| Valeur | Formule | Exemple |
| --- | --- | --- |
| Espérance de perte unitaire (SLE) | Valeur de l'actif × facteur d'exposition (la part de la valeur perdue) | 200 000 USD × 25 % = 50 000 USD |
| Taux annuel d'occurrence (ARO) | Nombre d'événements attendus par an | Une fois tous les deux ans = 0,5 |
| Espérance de perte annuelle (ALE) | SLE × ARO | 50 000 × 0,5 = 25 000 USD par an |

Un contrôle qui coûte plus cher chaque année que la perte annuelle qu'il supprime ne vaut en général pas l'achat.

Une **matrice des risques** qualitative combine probabilité et impact. L'examen cite quatre **niveaux de risque** : faible, moyen, élevé et extrêmement élevé. Chaque organisation définit sa propre matrice ; en voici une typique :

| Probabilité / impact | Impact faible | Impact moyen | Impact élevé |
| --- | --- | --- | --- |
| Probabilité élevée | Moyen | Élevé | Extrêmement élevé |
| Probabilité moyenne | Faible | Moyen | Élevé |
| Probabilité faible | Faible | Faible | Moyen |

| Niveau | Traitement habituel |
| --- | --- |
| Extrêmement élevé | Agir immédiatement ; la direction générale décide ; l'activité peut être arrêtée jusqu'à la réduction du risque |
| Élevé | Traiter en priorité avec une échéance ; la direction est informée |
| Moyen | Planifier le traitement dans les délais habituels ; surveiller |
| Faible | En général accepté et revu périodiquement |

> **Conseil d'examen.** La publication NIST SP 800-30 utilise cinq niveaux (très faible, faible, modéré, élevé, très élevé). Les sujets du CCST utilisent faible, moyen, élevé et extrêmement élevé. La logique est la même : le niveau vient de la probabilité **et** de l'impact ensemble, et le niveau le plus haut est traité en premier.

<!-- section: risk-management-approaches | objectives: 4.3.3 -->
## Approches de la gestion des risques

Le NIST décrit la gestion des risques comme quatre composantes qui se répètent en continu :

1. **Cadrer** (Frame) : fixer le contexte : tolérance au risque, priorités, contraintes, hypothèses.
2. **Évaluer** (Assess) : identifier les menaces, les vulnérabilités, l'impact et la probabilité, puis déterminer le risque.
3. **Répondre** (Respond) : choisir et mettre en œuvre une ligne d'action pour chaque risque.
4. **Surveiller** (Monitor) : vérifier que les réponses fonctionnent et repérer les changements (nouveaux systèmes, nouvelles menaces) qui exigent une nouvelle évaluation.

Une évaluation des risques peut partir de différents points (approches d'analyse de la publication NIST SP 800-30) :

| Approche | Point de départ | Question posée |
| --- | --- | --- |
| Orientée menaces | Les sources et événements de menace | Qui pourrait nous attaquer, et comment ? |
| Orientée actifs ou impacts | Les actifs critiques et les impacts redoutés | Qu'est-ce qui nous ferait le plus de mal ? |
| Orientée vulnérabilités | Les faiblesses connues | Quelles faiblesses pourraient être exploitées, et par qui ? |

L'**appétence au risque** (ou tolérance au risque) est la quantité de risque que l'organisation accepte pour atteindre ses objectifs. Un hôpital ou une banque a en général une faible tolérance ; une start-up qui teste un nouveau produit peut en accepter davantage. La gestion des risques est une décision de la **direction**, éclairée par les équipes de sécurité, et non une tâche purement technique.

<!-- section: risk-responses | objectives: 4.3.4 -->
## Réponses aux risques et stratégies d'atténuation

La publication NIST SP 800-30 cite les réponses possibles au risque : acceptation, évitement, atténuation, partage ou transfert.

| Réponse | Signification | Exemple |
| --- | --- | --- |
| Éviter | Arrêter l'activité qui crée le risque | Ne plus stocker les numéros de carte ; retirer un service ancien dont personne n'a besoin |
| Atténuer (réduire) | Ajouter des contrôles pour baisser la probabilité ou l'impact | Corriger, activer la MFA, segmenter le réseau, chiffrer, former les utilisateurs |
| Transférer (partager) | Partager une partie des conséquences avec un tiers | Souscrire une cyberassurance ; remplacer une application interne par un SaaS dont le fournisseur applique les correctifs |
| Accepter | Conserver le risque en connaissance de cause, avec une décision documentée | Laisser en l'état un PC de borne à faible risque, car la correction coûte plus que la perte |

Les **stratégies d'atténuation** courantes combinent plusieurs contrôles (défense en profondeur) : correctifs et renforcement, moindre privilège et MFA, segmentation du réseau et pare-feu, chiffrement, sauvegardes, surveillance et sensibilisation des utilisateurs. Ce qui reste après les contrôles est le **risque résiduel** ; la direction doit l'accepter.

Un logiciel qui ne pourra jamais être corrigé n'est pas laissé tel quel : le NIST SP 800-40 Rev. 4 atténue ce risque par d'autres contrôles, comme des pare-feu et une segmentation du réseau qui l'isolent. Quand une même modification fait deux choses, nommez la réponse par son effet : ne plus stocker les données ou retirer l'actif vulnérable, c'est l'évitement ; partager les conséquences avec un fournisseur ou un assureur, c'est le transfert.

> **Piège d'examen.** L'assurance **transfère** la perte financière, pas la responsabilité : l'organisation subit toujours l'interruption et l'atteinte à sa réputation, et reste responsable devant les autorités de contrôle. « Ignorer » un risque n'est pas l'accepter : l'acceptation est une décision documentée, prise par une personne qui en a l'autorité.

<!-- section: data-classification | objectives: 4.3.6 -->
## Risques liés aux types de données et classifications

Certaines données portent plus de risque, car leur perte nuit à des personnes ou entraîne des amendes :

| Type de données | Principaux risques | Règles habituelles |
| --- | --- | --- |
| Données personnelles (PII) | Usurpation d'identité, atteinte à la vie privée | RGPD dans l'UE, lois nationales sur la vie privée |
| Données de santé protégées (PHI) | Atteinte à la vie privée, fraude, dommage aux patients | HIPAA aux États-Unis |
| Données des titulaires de carte | Fraude au paiement | PCI DSS |
| Propriété intellectuelle, secrets d'affaires | Perte d'avantage concurrentiel | Contrats, politique interne |
| Identifiants et clés | Accès à tout le reste | Coffres, rotation, MFA |
| Informations publiques | L'intégrité (défiguration, fausses informations) plutôt que la confidentialité | Gestion des changements |

La **classification des données** étiquette les données selon leur sensibilité pour que chaque niveau reçoive les bons contrôles. Le propriétaire des données attribue l'étiquette.

| Schéma | Niveaux habituels, du plus au moins sensible |
| --- | --- |
| Gouvernement (États-Unis) | Top Secret, Secret, Confidential, Unclassified |
| Commercial (défini par chaque entreprise) | Restreint, Confidentiel, Interne, Public |

Les systèmes fédéraux américains utilisent aussi la norme FIPS 199, qui note l'impact potentiel d'une perte de confidentialité, d'intégrité ou de disponibilité comme faible, modéré ou élevé.

> **Piège d'examen.** Un ensemble de données prend la classification de son élément **le plus sensible** : un tableur de noms de produits publics accompagnés de numéros de carte des clients contient des données de titulaires de carte. La combinaison d'enregistrements peu sensibles peut aussi créer des données sensibles (noms, dates de naissance et adresses).

<!-- section: security-assessments | objectives: 4.3.7 -->
## Évaluations de la sécurité des systèmes informatiques

Une évaluation de la sécurité vérifie que les contrôles sur lesquels l'organisation compte existent et fonctionnent. Les sujets du CCST citent quatre domaines :

| Domaine | Ce que l'évaluation vérifie |
| --- | --- |
| Sécurité de l'information | Politiques, contrôle d'accès et revues des comptes, paramètres de mots de passe et de MFA, chiffrement, niveaux de correctifs, résultats des analyses de vulnérabilités, sécurité physique |
| Gestion des changements | Chaque changement est demandé, revu, approuvé, testé, documenté et dispose d'un plan de retour arrière ; les changements urgents sont revus après coup ; aucun changement non autorisé |
| Exploitation informatique | L'informatique au quotidien : les sauvegardes s'exécutent et les restaurations sont testées, les traitements et la supervision fonctionnent, les journaux sont examinés, les incidents sont traités, les contrôles environnementaux (alimentation, refroidissement) sont en place |
| Assurance de l'information | Que l'information conserve sa confidentialité, son intégrité et sa disponibilité, ainsi que l'authentification et la non-répudiation, tout au long de son cycle de vie |

Les évaluations peuvent être internes (autoévaluation, audit interne) ou externes (auditeur indépendant, autorité de contrôle, société de tests d'intrusion). Leur résultat est un **rapport** : constats, niveau de risque de chacun et recommandations, qui alimentent le cycle suivant de gestion des risques.

> **Conseil d'examen.** La gestion des changements est un contrôle de sécurité : une modification non approuvée d'un pare-feu peut ouvrir une brèche aussi sûrement qu'un correctif manquant. Si un scénario décrit une panne ou une intrusion causée par un changement non testé et non documenté, le contrôle manquant est la gestion des changements.

<!-- section: key-points -->
## Points clés

- Vulnérabilité = faiblesse. Menace = qui ou quoi pourrait l'exploiter. Risque = probabilité × impact pour un actif donné.
- Classer les risques avec une matrice probabilité-impact (qualitatif), en argent (quantitatif : SLE = valeur de l'actif × facteur d'exposition, ALE = SLE × ARO) ou par scores (semi-quantitatif).
- Niveaux de l'examen : faible, moyen, élevé, extrêmement élevé ; traiter les plus hauts d'abord.
- Cycle de gestion des risques : cadrer, évaluer, répondre, surveiller.
- Réponses : éviter (arrêter l'activité), atténuer (ajouter des contrôles), transférer (assurance, externalisation), accepter (décision documentée). Le risque résiduel est ce qui reste.
- Les PII, les PHI et les données de titulaires de carte portent un risque juridique et financier ; un ensemble de données prend sa classification la plus sensible.
- Les évaluations de la sécurité couvrent la sécurité de l'information, la gestion des changements, l'exploitation informatique et l'assurance de l'information, et se terminent par un rapport de constats et de recommandations.
