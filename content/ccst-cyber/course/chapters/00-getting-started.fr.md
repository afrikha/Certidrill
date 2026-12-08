L'examen CCST Cybersecurity vérifie que vous avez le vocabulaire et les réflexes d'un technicien en sécurité débutant : nommer la menace dans une situation courte, choisir le contrôle qui y répond, lire une ligne de journal ou la sortie d'une commande simple, et suivre la bonne procédure quand quelque chose tourne mal. Il ne demande aucun outil d'attaque et presque aucune configuration d'équipement. Ce chapitre présente le format, la lecture des questions, les réponses que l'examen oppose, les noms et versions à retenir, et un plan de travail.

<!-- section: exam-format -->
## Le déroulement de l'examen

| Élément | Valeur |
| --- | --- |
| Examen | Cisco Certified Support Technician (CCST) Cybersecurity, examen 100-160 |
| Durée | 50 minutes |
| Questions | Nombre non publié par Cisco (« le nombre de questions de votre examen peut varier ») ; les examens blancs Certidrill en comptent 40 à 50 |
| Formats | Non détaillés par Cisco, qui mentionne des questions basées sur la performance ; Certidrill les présente sous forme de pièces jointes (exhibits) |
| Résultat | Cisco ne publie pas de score de réussite ; les examens blancs Certidrill sont réussis à 80 % |
| Passation | Certiport |
| Langues | Anglais, arabe, chinois, espagnol, français, japonais, portugais |
| Prix | 125 dollars US |
| Prérequis | Aucun prérequis formel |
| Validité | 5 ans pour une certification obtenue à partir du 15 juillet 2025 |

Les objectifs de l'examen (datés du 23 janvier 2023) comptent cinq sections. Cisco ne publie pas de pondération : Certidrill pondère ses examens blancs selon le nombre d'objectifs de chaque section.

| Section | Poids Certidrill | Chapitres du cours |
| --- | --- | --- |
| 1. Principes de sécurité essentiels | 10 % | 11 à 13 |
| 2. Concepts de base de la sécurité réseau | 20 % | 21 à 24 |
| 3. Concepts de sécurité des terminaux | 30 % | 31 à 33 |
| 4. Évaluation des vulnérabilités et gestion des risques | 25 % | 41 à 43 |
| 5. Gestion des incidents | 15 % | 51 à 53 |

Les questions Certidrill sont de quatre types : une réponse parmi quatre ; deux réponses parmi cinq (« Choose two. ») ; association par glisser-déposer (des éléments vers des catégories ou des définitions) ; et mise en ordre (des étapes à classer). Chaque question est notée en tout ou rien.

> **Conseil d'examen.** L'examen est défensif. Quand une option propose de contre-attaquer, de « tester » un système sans autorisation ou de taire un incident, elle est fausse.

<!-- section: reading-questions -->
## Lire une question

La plupart des énoncés décrivent une situation de support courte (un utilisateur, un ordinateur portable, un ticket, une alerte) et demandent un concept, un contrôle ou l'étape suivante. Transformez la situation en mot-clé :

| Mots de la question | Pensez à |
| --- | --- |
| « une personne non autorisée a lu le fichier » | Confidentialité |
| « le montant a été modifié pendant le transfert » | Intégrité, hachage, signature numérique |
| « le site web est inaccessible pour les clients » | Disponibilité, déni de service |
| « un SMS avec un lien qui semble venir de la banque » | Smishing |
| « a suivi un employé par la porte à badge » | Tailgating |
| « vérifier qui est l'utilisateur » / « ce qu'il peut faire » / « enregistrer ce qu'il a fait » | Authentification / autorisation / comptabilisation |
| « quelque chose que l'on sait plus quelque chose que l'on possède » | Authentification multifacteur |
| « la même clé chiffre et déchiffre » | Chiffrement symétrique |
| « prouver que le fichier n'a pas changé » | Hachage |
| « ordinateur portable volé, les données doivent rester illisibles » | Chiffrement des données au repos |
| « détecte et alerte » / « détecte et bloque » | IDS / IPS |
| « identifiant d'une vulnérabilité publiée » | CVE |

Pour les questions « Que doit faire le technicien en premier ? », la réponse est en général l'étape qui limite les dégâts ou préserve les preuves (déconnecter du réseau l'ordinateur infecté, prévenir l'équipe de sécurité) plutôt que celle qui répare tout (réinstaller le système).

> **Piège d'examen.** Les mots absolus (« toujours », « uniquement », « complètement », « jamais ») méritent une seconde lecture. Le filtrage des adresses MAC ne protège pas « complètement » un réseau sans fil, et un antivirus ne détecte pas « toujours » les logiciels malveillants.

<!-- section: confusing-pairs -->
## Les réponses que l'examen oppose

| Ne confondez pas | Avec | Différence |
| --- | --- | --- |
| Menace | Vulnérabilité | Le danger potentiel ; la faiblesse qu'il pourrait utiliser |
| Vulnérabilité | Risque | La faiblesse ; la probabilité et l'impact de son exploitation |
| Authentification | Autorisation | Qui vous êtes ; ce que vous avez le droit de faire |
| Hachage | Chiffrement | Empreinte à sens unique ; réversible avec une clé |
| Phishing | Spear phishing | Un message de masse ; un message visant une personne ou un groupe précis |
| IDS | IPS | Alerte sur une copie du trafic ; placé en ligne, il bloque |
| Analyse de vulnérabilités | Test d'intrusion | Liste les faiblesses connues ; les exploite activement, avec autorisation |
| Reconnaissance active | Reconnaissance passive | Touche la cible (analyse de ports) ; sources publiques uniquement |
| CVE | CVSS | Identifiant d'une vulnérabilité ; score de sa gravité |
| SIEM | SOAR | Collecte et corrèle les événements ; automatise la réponse |
| Plan de reprise après sinistre | Plan de continuité d'activité | Restaure l'informatique après un sinistre ; maintient l'activité de l'entreprise |
| Contrôle préventif | Contrôle de détection | Empêche l'événement ; le découvre |

<!-- section: names-versions -->
## Noms et versions en décembre 2026

Les objectifs de l'examen ont été rédigés en 2023. Certidrill enseigne ce qu'ils énoncent et utilise les noms actuels :

| Dans les objectifs | Ce qu'enseigne Certidrill | Contexte actuel |
| --- | --- | --- |
| NIST SP 800-61 (objectif 5.4) | Le cycle de vie de la réponse aux incidents de la Rev. 2 : Preparation ; Detection and Analysis ; Containment, Eradication, and Recovery ; Post-Incident Activity | La Rev. 3 (avril 2025) remplace la Rev. 2 et organise la réponse aux incidents autour du NIST Cybersecurity Framework 2.0 |
| Windows Defender (objectif 3.1) | Microsoft Defender Antivirus et Windows Firewall (Pare-feu Windows) | Les produits ont été renommés ; les anciens noms n'apparaissent qu'à titre historique |
| « Cisco's CyberOps » comme certification suivante | CCNA Cybersecurity (examen 200-201 CCNACBR) | « CyberOps Associate » est l'ancien nom |
| Windows (objectif 3.1) | Windows 11 | Windows 10 n'est plus pris en charge depuis le 14 octobre 2025 |
| Bases de données de vulnérabilités (objectif 4.2.1) | Les métriques de base et les niveaux qualitatifs de CVSS v3.1 | CVSS v4.0 (2023) est la version actuelle ; les niveaux qualitatifs sont les mêmes |
| Politiques de mots de passe (objectif 1.3.4) | NIST SP 800-63B-4 : 15 caractères pour un mot de passe utilisé seul, 8 avec la MFA | La révision précédente fixait 8 caractères ; aucune réponse de Certidrill ne dépend de cette différence |
| MITRE ATT&CK (objectif 5.2.1) | Les tactiques (pourquoi) et les techniques (comment) | MITRE révise régulièrement la matrice : aucune réponse de Certidrill ne dépend du nombre de tactiques, d'une tactique renommée dans une version récente ni d'un identifiant de technique |

Une question Certidrill qui dépend d'une version la nomme dans l'énoncé. Un nom retiré n'est jamais une bonne réponse.

<!-- section: study-plan -->
## Un plan de travail efficace

1. Lisez les chapitres dans l'ordre : le module 1 (principes, menaces, accès et chiffrement) donne le vocabulaire que tous les autres modules utilisent.
2. Entraînez-vous sur vos propres machines, jamais sur celles des autres : lancez `netstat`, `nslookup` et `ipconfig` ou `ip a`, ouvrez l'Observateur d'événements sous Windows ou les fichiers de `/var/log` sous Linux, vérifiez les réglages du pare-feu et de l'antivirus, et affichez le certificat d'un site web dans votre navigateur.
3. Apprenez les tableaux par cœur : la triade CIA, les attaques d'ingénierie sociale, les fonctions AAA, les algorithmes forts et faibles, les protocoles chiffrés et leurs ports, les quatre traitements du risque et les quatre phases NIST de réponse aux incidents.
4. Après chaque module, passez un examen blanc. Pour chaque question, y compris celles que vous avez réussies, dites pourquoi chaque mauvaise option échoue.
5. Réservez l'examen quand trois examens blancs complets de suite atteignent 80 % ou plus en 50 minutes, sur des questions que vous n'aviez jamais vues.
