Tous les autres thèmes de l'examen reposent sur quelques mots : vulnérabilité, menace, exploit, risque, vecteur d'attaque, renforcement (hardening), défense en profondeur et triade CIA, plus qui attaque, pourquoi, et les règles déontologiques qui séparent un technicien en sécurité d'un attaquant. Les questions donnent une situation courte et demandent quel terme elle illustre, quelle propriété CIA est touchée ou quel type d'attaquant est en cause.

<!-- section: core-terms | objectives: 1.1.1 -->
## Vulnérabilités, menaces, exploits et risques

| Terme | Sens | Exemple |
| --- | --- | --- |
| **Vulnérabilité** | Une faiblesse d'un système, d'une application, d'une procédure ou d'un contrôle qui pourrait servir à causer un dommage | Un serveur web auquel manque un correctif de sécurité ; un mot de passe administrateur par défaut |
| **Menace** | Toute circonstance, tout événement ou tout acteur susceptible de causer un dommage en utilisant une vulnérabilité | Un groupe de rançongiciel ; une inondation ; un employé négligent |
| **Exploit** | Le code, l'outil ou la technique qui tire parti d'une vulnérabilité précise | Un script qui envoie une requête forgée au serveur non corrigé |
| **Risque** | La probabilité qu'une menace utilise une vulnérabilité, combinée à l'impact si elle le fait | Élevé : le serveur non corrigé est exposé à internet et stocke des données clients |

Une vulnérabilité **zero-day** (jour zéro) est exploitée avant que l'éditeur en ait connaissance ou ait publié un correctif : il n'existe pas encore de correctif, donc seuls d'autres contrôles (segmentation, surveillance, moindre privilège) réduisent le risque.

Le risque n'existe que là où une menace et une vulnérabilité rencontrent quelque chose qui a de la valeur. Un ordinateur portable de test non corrigé qui ne quitte jamais un laboratoire fermé présente une vulnérabilité mais peu de risque ; le même ordinateur utilisé par la directrice financière sur le Wi-Fi d'un hôtel présente un risque bien plus élevé.

> **Piège d'examen.** Vous pouvez supprimer ou réduire les vulnérabilités (correctifs, configuration) et réduire l'impact (sauvegardes, chiffrement), mais vous contrôlez rarement la menace elle-même. « Éliminer la menace » n'est presque jamais la bonne réponse ; « réduire le risque » l'est.

<!-- section: attack-vectors | objectives: 1.1.1 -->
## Vecteurs d'attaque et surface d'attaque

Un **vecteur d'attaque** est le chemin ou le moyen qu'utilise un attaquant pour atteindre une cible. La **surface d'attaque** est la somme de tous les vecteurs d'un système : chaque port ouvert, compte, application, appareil et personne qui pourrait être utilisé.

| Vecteur | Exemple |
| --- | --- |
| E-mail | Message de phishing avec un lien ou une pièce jointe malveillante |
| Web | Site web compromis, téléchargement malveillant, application web vulnérable |
| Accès à distance | Service Bureau à distance ou SSH exposé avec un mot de passe faible |
| Sans fil | Point d'accès non autorisé (rogue), chiffrement Wi-Fi faible |
| Supports amovibles | Clé USB infectée laissée sur le parking |
| Chaîne d'approvisionnement | Mise à jour malveillante d'un éditeur de logiciels de confiance |
| Physique | Accès à un bureau non verrouillé ou à un poste de travail laissé sans surveillance |
| Personnes | Appel d'un faux support informatique |

Réduire la surface d'attaque, c'est supprimer les vecteurs dont on n'a pas besoin : fermer les ports inutilisés, désinstaller les logiciels inutilisés, désactiver les comptes inutilisés.

<!-- section: hardening | objectives: 1.1.1 -->
## Renforcement (hardening)

Le **renforcement** (hardening) réduit la surface d'attaque d'un système en supprimant ce qui n'est pas nécessaire et en sécurisant ce qui reste. Il s'applique aux systèmes d'exploitation, aux applications, aux équipements réseau et aux objets connectés (IoT).

| Étape de renforcement | Pourquoi |
| --- | --- |
| Changer les mots de passe par défaut et supprimer les comptes par défaut | Les identifiants par défaut sont publiés dans les manuels et essayés en premier |
| Supprimer ou désactiver les services, applications et ports inutiles | Chacun est un point d'entrée possible |
| Appliquer les mises à jour de sécurité et du micrologiciel (firmware) | Ferme les vulnérabilités connues |
| Appliquer le moindre privilège : comptes d'utilisateur standard pour le travail quotidien | Un logiciel malveillant s'exécute avec les droits de l'utilisateur qui l'a lancé |
| Remplacer les protocoles en clair (Telnet, HTTP, FTP) par des protocoles chiffrés (SSH, HTTPS, SFTP) | Les identifiants ne sont pas lisibles sur le réseau |
| Activer le pare-feu de l'hôte, l'antivirus et la journalisation | Bloque, détecte et enregistre |
| Suivre une configuration de référence sécurisée, comme les CIS Benchmarks | Une configuration testée, documentée et vérifiable |

<!-- section: defense-in-depth | objectives: 1.1.1 -->
## Défense en profondeur

La **défense en profondeur** empile plusieurs contrôles indépendants pour que la défaillance de l'un n'expose pas le bien protégé : un attaquant qui franchit une couche rencontre la suivante.

| Couche | Exemples de contrôles |
| --- | --- |
| Politiques et personnes | Politique de sécurité, sensibilisation, vérification des antécédents |
| Physique | Portes verrouillées, badges, caméras, câbles antivol |
| Périmètre | Pare-feu, DMZ, filtrage des e-mails |
| Réseau | Segmentation (VLAN), ACL, IDS/IPS, VPN |
| Terminal | Antivirus, pare-feu de l'hôte, correctifs, chiffrement du disque |
| Application | Développement sécurisé, validation des entrées, authentification |
| Données | Chiffrement, autorisations d'accès, sauvegardes |

Les contrôles se classent aussi selon ce qu'ils font : **préventifs** (empêcher l'événement : une règle de pare-feu, la MFA), **de détection** (le découvrir : un IDS, la revue des journaux, une caméra), **correctifs** (réparer après coup : restauration depuis une sauvegarde, réinstallation d'un ordinateur portable). La défense en profondeur combine les trois.

> **Piège d'examen.** Ajouter un second pare-feu du même type devant le premier n'est pas de la défense en profondeur si les deux échouent de la même façon. Le principe, ce sont plusieurs couches **différentes** : techniques, physiques et administratives.

<!-- section: cia-triad | objectives: 1.1.1 -->
## Confidentialité, intégrité et disponibilité

La **triade CIA** nomme les trois propriétés que protège la sécurité. Les questions d'examen décrivent un incident et demandent quelle propriété a été touchée.

| Propriété | Sens | Attaques qui la visent | Contrôles qui la protègent |
| --- | --- | --- | --- |
| **Confidentialité** | Seules les personnes autorisées peuvent lire l'information | Vol de données, écoute du réseau, regard par-dessus l'épaule (shoulder surfing), ordinateur portable non chiffré perdu | Chiffrement, contrôle d'accès, MFA, classification des données |
| **Intégrité** | L'information est exacte et n'est modifiée que par des personnes et des processus autorisés | Modification d'un virement pendant le transfert, défiguration d'un site web, falsification des journaux | Hachage, signatures numériques, autorisations, gestion de versions, journaux d'audit |
| **Disponibilité** | Les systèmes et les données sont accessibles aux utilisateurs autorisés quand ils en ont besoin | Déni de service, rançongiciel, panne matérielle, coupure de courant | Redondance, sauvegardes, onduleur, protection DDoS, correctifs |

Le rançongiciel est le cas classique où plusieurs propriétés sont touchées à la fois : le chiffrement des fichiers atteint la **disponibilité**, et le vol des données avant le chiffrement (pour menacer de les publier) atteint la **confidentialité**.

> **Conseil d'examen.** Le hachage protège l'intégrité, pas la confidentialité : une empreinte prouve que les données n'ont pas changé mais ne les cache pas. Le chiffrement protège la confidentialité.

<!-- section: attackers | objectives: 1.1.1 -->
## Types d'attaquants et raisons des attaques

| Attaquant | Motivation habituelle | Compétences et moyens |
| --- | --- | --- |
| Script kiddie | Curiosité, notoriété, amusement | Faibles : utilise des outils et des exploits écrits par d'autres |
| Hacktiviste | Cause politique ou sociale | Variables : défigurations, DDoS, fuites de données embarrassantes |
| Cybercriminels organisés | L'argent : rançongiciel, fraude, revente de données volées | Élevés ; achètent souvent des outils et des accès à d'autres criminels |
| Attaquant parrainé par un État | Espionnage, sabotage, avantage géopolitique | Très élevés : campagnes longues et discrètes (menaces persistantes avancées) |
| Initié (menace interne) | Vengeance, argent, ou simple négligence | Dispose d'un accès légitime, qui contourne les contrôles du périmètre |
| Cyberterroriste | Semer la peur, perturber les infrastructures critiques | Variables |

Les hackers se distinguent aussi par leur **autorisation**, pas par leurs compétences : un **white hat** (hacker éthique, testeur d'intrusion) travaille avec une autorisation écrite ; un **black hat** agit sans autorisation, pour son profit ou pour nuire ; un **gray hat** agit sans autorisation mais sans intention malveillante, par exemple en sondant un site puis en prévenant son propriétaire. Sans autorisation, cela reste illégal.

Les principales **raisons des attaques** : le gain financier, l'espionnage (industriel ou politique), l'idéologie ou la contestation, la vengeance, la notoriété ou le frisson, la perturbation ou le sabotage, et la guerre entre États.

<!-- section: code-of-ethics | objectives: 1.1.1 -->
## Code de déontologie

Un technicien en sécurité a accès à des systèmes, des mots de passe et des données personnelles. Un **code de déontologie** fixe les règles d'usage de cet accès. Les organismes professionnels publient le leur ; par exemple, le code de déontologie d'ISC2 compte quatre principes : protéger la société, le bien commun et les infrastructures ; agir de manière honorable, honnête, juste, responsable et légale ; fournir un service diligent et compétent à ceux pour qui l'on travaille ; faire progresser et protéger la profession.

| Principe | En pratique |
| --- | --- |
| N'agir qu'avec une autorisation | Ne jamais analyser, tester ou accéder à un système sans une autorisation écrite qui en définit le périmètre |
| Respecter la confidentialité et la vie privée | Ne lire que les données dont la tâche a besoin ; ne pas divulguer ce que l'on voit |
| Agir dans la légalité | Les lois sur l'accès non autorisé s'appliquent aussi aux bonnes intentions (par exemple le Computer Fraud and Abuse Act aux États-Unis, ou l'article 323-1 du Code pénal en France) |
| Être honnête | Signaler ses propres erreurs et les constats réels ; ne pas cacher un incident |
| Ne pas nuire | Éviter les actions qui perturbent la production ou détruisent des preuves |
| Divulguer de façon responsable | Signaler une vulnérabilité découverte à son propriétaire ou à l'éditeur, et lui laisser le temps de la corriger avant toute publication |

> **Piège d'examen.** « Le technicien a trouvé le mot de passe d'un collègue sur un post-it et s'en est servi pour vérifier si le compte était compromis » est contraire à la déontologie, même avec de bonnes intentions. La bonne action est de le signaler et de faire changer le mot de passe.

<!-- section: key-points -->
## Points clés

- Vulnérabilité = faiblesse ; menace = danger potentiel ; exploit = le moyen d'utiliser la faiblesse ; risque = probabilité × impact.
- Vecteur d'attaque = le chemin d'entrée ; le renforcement réduit la surface d'attaque en supprimant ce qui n'est pas nécessaire.
- Défense en profondeur = plusieurs couches différentes et indépendantes : contrôles préventifs, de détection et correctifs.
- Confidentialité (qui peut lire), intégrité (qui peut modifier), disponibilité (accessible au besoin) : identifiez celle qu'un incident touche.
- White hat, gray hat et black hat se distinguent par l'autorisation et l'intention ; les initiés ont déjà un accès.
- Déontologie : autorisation écrite, confidentialité, légalité, honnêteté, divulgation responsable.
