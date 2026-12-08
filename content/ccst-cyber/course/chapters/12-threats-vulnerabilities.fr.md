L'objectif 1.2 liste les menaces qu'un technicien en sécurité rencontre chaque semaine : logiciels malveillants et rançongiciels, déni de service et botnets, ingénierie sociale, attaques physiques, attaques de l'homme du milieu, objets connectés vulnérables, menaces internes et menaces persistantes avancées. Les questions décrivent un symptôme ou un message et demandent de quelle menace il s'agit, quelle propriété CIA elle touche, ou quel contrôle l'aurait arrêtée.

<!-- section: malware | objectives: 1.2.1 -->
## Logiciels malveillants

Un **logiciel malveillant** (malware) est un programme écrit pour nuire à un système ou à son utilisateur. L'examen attend que vous distinguiez les types selon leur mode de propagation et ce qu'ils font :

| Type | Fonctionnement | Indice dans la question |
| --- | --- | --- |
| Virus | S'attache à un fichier ou programme légitime et s'exécute à son ouverture ; a besoin d'une action de l'utilisateur pour se propager | « document infecté », « s'est propagé quand le fichier a été partagé » |
| Ver (worm) | Se copie à travers le réseau en exploitant une vulnérabilité, sans action de l'utilisateur | « s'est propagé en quelques minutes à tous les ordinateurs non corrigés du sous-réseau » |
| Cheval de Troie (trojan) | Se cache dans un programme d'apparence utile | « jeu gratuit », « logiciel piraté », « fausse mise à jour » |
| Cheval de Troie d'accès à distance (RAT) | Cheval de Troie qui donne à l'attaquant le contrôle à distance | « l'attaquant contrôle le bureau à distance » |
| Logiciel espion (spyware) | Collecte en secret des informations sur l'utilisateur | « historique de navigation envoyé à un tiers » |
| Enregistreur de frappe (keylogger) | Enregistre les frappes au clavier, logiciel ou petit appareil matériel | « mots de passe capturés pendant la saisie » |
| Publiciel (adware) | Affiche de la publicité non désirée | « des fenêtres publicitaires partout » |
| Rootkit | Se cache au cœur du système, souvent avec des privilèges d'administrateur ou du noyau, pour se dissimuler et dissimuler d'autres logiciels malveillants | « l'antivirus ne voit rien, les outils système mentent » |
| Bombe logique | Code qui se déclenche sur une condition ou une date | « fichiers supprimés le jour où le compte du développeur a été désactivé » |
| Logiciel malveillant sans fichier (fileless) | S'exécute en mémoire avec des outils intégrés comme PowerShell, et laisse peu de fichiers sur le disque | « aucun fichier trouvé, lignes de commande PowerShell suspectes » |

Les logiciels malveillants atteignent leurs victimes par les pièces jointes et les liens des e-mails, les téléchargements malveillants, les supports amovibles infectés, les services non corrigés exposés au réseau et les sites web compromis.

<!-- section: ransomware | objectives: 1.2.1 -->
## Rançongiciels

Un **rançongiciel** (ransomware) chiffre les fichiers de la victime (ou verrouille tout le système) et exige un paiement, en général en cryptomonnaie, contre la clé de déchiffrement. La plupart des groupes **volent aussi les données avant de les chiffrer** et menacent de les publier (double extorsion) : restaurer les sauvegardes ne supprime donc pas toute la menace.

| Phase | Ce que fait le technicien |
| --- | --- |
| Prévention | Sauvegardes hors ligne ou immuables, testées ; correctifs ; MFA sur les accès à distance ; moindre privilège ; filtrage des e-mails ; formation des utilisateurs |
| Détection | Beaucoup de fichiers renommés avec une nouvelle extension, une demande de rançon dans chaque dossier, une activité disque soudainement élevée, des alertes de l'antivirus |
| Première réponse | Déconnecter l'appareil touché du réseau (câble et Wi-Fi) pour stopper la propagation, le laisser allumé, et prévenir immédiatement l'équipe de sécurité |
| Rétablissement | Supprimer le logiciel malveillant ou réinstaller l'appareil, restaurer les données depuis des sauvegardes saines, changer les identifiants |

Payer est une décision de la direction, jamais du technicien, et le paiement ne garantit ni le déchiffrement ni la suppression des données ; il finance aussi d'autres attaques. La CISA conseille de consulter les forces de l'ordre fédérales, qui peuvent connaître un outil de déchiffrement disponible.

> **Piège d'examen.** Éteindre l'ordinateur infecté peut détruire des preuves présentes en mémoire ; la première étape attendue est de **l'isoler du réseau** et de signaler l'incident, pas de l'éteindre ni de l'effacer.

<!-- section: dos-botnets | objectives: 1.2.1 -->
## Déni de service et botnets

Une attaque par **déni de service (DoS)** rend un système ou un réseau indisponible pour ses utilisateurs légitimes : elle vise la **disponibilité**. Une attaque par **déni de service distribué (DDoS)** envoie le trafic depuis des milliers d'appareils à la fois, ce qui la rend bien plus difficile à bloquer par adresse source.

| Type | Cible | Exemple |
| --- | --- | --- |
| Volumétrique | La bande passante du lien | Des flots de paquets UDP ou ICMP |
| Protocolaire | Les ressources des serveurs, pare-feu et équilibreurs de charge | SYN flood : de nombreuses connexions TCP semi-ouvertes remplissent la table de connexions du serveur |
| Couche application | Un service précis | Des milliers de requêtes HTTP vers une page de recherche coûteuse |
| Amplification (réflexion) | La victime, par l'intermédiaire de serveurs tiers | De petites requêtes usurpées envoyées à des serveurs DNS ou NTP ouverts produisent de grosses réponses envoyées à la victime |

Un **botnet** est un réseau d'appareils compromis (des **bots** ou zombies) contrôlés à distance par un attaquant au moyen d'un serveur de **commande et contrôle (C2)**. Les botnets servent aux attaques DDoS, au spam, au bourrage d'identifiants (credential stuffing) et à la diffusion d'autres logiciels malveillants. Signes qu'un appareil appartient à un botnet : des connexions sortantes régulières vers une adresse inconnue, un trafic sortant élevé, des performances dégradées.

<!-- section: social-engineering | objectives: 1.2.1 -->
## Ingénierie sociale

L'**ingénierie sociale** manipule les personnes pour obtenir des informations ou un accès. Elle exploite la confiance, l'urgence, la peur, l'autorité et la curiosité plutôt qu'une faille technique.

| Attaque | Canal et cible | Exemple |
| --- | --- | --- |
| Phishing (hameçonnage) | E-mail envoyé à beaucoup de personnes | « Votre boîte aux lettres est pleine, connectez-vous ici pour conserver vos messages » |
| Spear phishing | E-mail visant une personne ou un groupe précis, avec des détails personnels | Un message à la comptable qui nomme son responsable et un vrai fournisseur |
| Whaling | Spear phishing visant les dirigeants | Fausse convocation judiciaire envoyée au directeur général |
| Vishing | Appel vocal | « Ici le support informatique, j'ai besoin de votre mot de passe pour réparer votre compte » |
| Smishing | SMS ou messagerie instantanée | « Votre colis est bloqué, payez les frais de douane via ce lien » |
| Pretexting | Un scénario inventé qui justifie la demande | L'appelant se fait passer pour un auditeur qui a besoin de la liste des employés |
| Baiting (appâtage) | Un objet tentant laissé à découvrir | Une clé USB étiquetée « Salaires 2026 » sur le parking |
| Quid pro quo | Un service offert en échange d'informations | « Mise à niveau gratuite, donnez-moi juste votre identifiant » |
| Tailgating | Physique : suivre une personne autorisée à travers une porte sécurisée | Une personne chargée de cartons demande à un employé de lui tenir la porte à badge |
| Shoulder surfing | Regarder quelqu'un taper ou lire | Lire un code PIN par-dessus l'épaule dans un café |
| Dumpster diving | Fouiller les poubelles | Des impressions non détruites avec des numéros de compte |

Certaines sources parlent de **piggybacking** quand l'employé fait entrer la personne en connaissance de cause et de tailgating quand cela se fait à son insu ; la défense est la même : chacun badge, et des sas d'accès (mantraps) là où le risque est élevé.

```text
From: IT Service Desk <support@helpdesk-example.example>
Subject: URGENT: your password expires in 2 hours

Dear user,
Your password expires today. To avoid losing access to your email,
confirm your credentials here: https://example.com.account-verify.example/login
```

Signes d'alerte de ce message, pour une entreprise dont le domaine est `example.com` : le domaine de l'expéditeur n'est pas celui de l'entreprise, le vrai domaine du lien est `account-verify.example` (`example.com` placé devant n'est qu'un sous-domaine), l'urgence et la menace, la formule de politesse générique, et un lien qui demande des identifiants.

> **Conseil d'examen.** La défense contre l'ingénierie sociale est surtout procédurale : sensibilisation à la sécurité, vérification de toute demande inhabituelle par un **canal distinct** (rappeler au numéro de l'annuaire, pas à celui fourni), ne jamais donner son mot de passe à quiconque, et signaler les messages suspects à l'équipe de sécurité.

<!-- section: physical-attacks | objectives: 1.2.1 -->
## Attaques physiques

L'accès physique met en échec de nombreux contrôles techniques. Les attaques physiques typiques :

| Attaque | Contrôle |
| --- | --- |
| Vol d'un ordinateur portable, d'un téléphone ou d'un disque | Chiffrement complet du disque, câbles antivol, effacement à distance par la gestion des appareils |
| Accès à un poste de travail déverrouillé et sans surveillance | Verrouillage de l'écran avec un délai court ; verrouiller la session (touche Windows + L) en partant |
| Périphérique USB malveillant branché sur un ordinateur | Bloquer ou contrôler les supports amovibles ; ne jamais brancher un appareil trouvé |
| Enregistreur de frappe matériel entre le clavier et l'ordinateur | Inspecter le matériel ; restreindre l'accès physique |
| Skimmer sur un lecteur de cartes | Inspecter les lecteurs ; paiement sans contact |
| Entrée dans les salles serveurs et les locaux techniques | Portes verrouillées, lecteurs de badges, registre et accompagnement des visiteurs, caméras |

<!-- section: man-in-the-middle | objectives: 1.2.1 -->
## Attaque de l'homme du milieu

Dans une attaque de l'**homme du milieu** (man in the middle, MITM), aussi appelée attaque on-path, l'attaquant se place entre deux parties qui croient communiquer directement. Il peut lire le trafic (confidentialité) et le modifier (intégrité).

| Technique | Comment l'attaquant se place sur le chemin |
| --- | --- |
| Usurpation ARP (ARP spoofing, ARP poisoning) | Envoie de fausses réponses ARP sur le réseau local pour que le trafic destiné à la passerelle lui parvienne |
| Point d'accès non autorisé (rogue) ou evil twin | Un point d'accès Wi-Fi portant le même nom (SSID) qu'un point d'accès légitime |
| Usurpation DNS (DNS spoofing) | Renvoie une fausse adresse pour un nom légitime |
| Détournement de session (session hijacking) | Vole le cookie de session d'un utilisateur authentifié |

Défenses : chiffrement de bout en bout avec validation des certificats (HTTPS, SSH, VPN sur les Wi-Fi publics), ne jamais ignorer un avertissement de certificat, WPA2 ou WPA3 Enterprise avec vérification du certificat du serveur, et des fonctions des commutateurs comme Dynamic ARP Inspection.

> **Piège d'examen.** Un navigateur qui signale que le certificat d'un site connu n'est pas valide, sur le Wi-Fi d'un hôtel ou d'un café, est un signe classique de tentative de MITM. La réponse n'est pas « accepter le certificat » ; c'est se déconnecter, ou utiliser un VPN, et le signaler.

<!-- section: iot-vulnerabilities | objectives: 1.2.1 -->
## Vulnérabilités de l'IoT

Les objets connectés de l'**Internet des objets (IoT)** (caméras, imprimantes, téléviseurs connectés, thermostats, lecteurs de badges, appareils médicaux) sont souvent moins protégés que les ordinateurs. L'OWASP IoT Top 10 liste leurs faiblesses habituelles, parmi lesquelles les mots de passe faibles, devinables ou codés en dur, les services réseau non sécurisés et l'absence de mécanisme de mise à jour sécurisé.

| Faiblesse | Contrôle |
| --- | --- |
| Mots de passe par défaut ou codés en dur | Les changer à l'installation ; refuser les appareils dont le mot de passe ne peut pas être changé |
| Aucune mise à jour, ou des mises à jour rarement appliquées | Choisir des fabricants qui publient des mises à jour du micrologiciel ; inclure l'IoT dans la gestion des correctifs |
| Services en clair (Telnet, HTTP) et ports ouverts inutiles | Les désactiver ; utiliser l'option d'administration chiffrée |
| Paramètres par défaut non sécurisés, absence de gestion | Inventorier chaque appareil ; renforcer sa configuration |
| Réseau plat partagé avec les ordinateurs | Placer les objets connectés dans leur propre segment (VLAN), avec des règles de pare-feu qui limitent ce qu'ils peuvent joindre |

Les objets connectés compromis sont une ressource de choix pour les botnets : le botnet Mirai (2016) se propageait en se connectant à des caméras et des routeurs avec leurs identifiants d'usine par défaut et s'en servait pour de très grosses attaques DDoS.

<!-- section: insider-threats | objectives: 1.2.1 -->
## Menaces internes

Une **menace interne** vient d'une personne qui dispose d'un accès légitime : un employé, un prestataire ou un partenaire. Elle peut être **malveillante** (vol de données avant un départ, sabotage après un conflit) ou **involontaire** (un employé qui tombe dans un phishing, envoie un fichier au mauvais destinataire ou perd un ordinateur portable). Un attaquant externe qui a volé les identifiants d'un employé se comporte comme un initié.

| Contrôle | Pourquoi |
| --- | --- |
| Moindre privilège et besoin d'en connaître | Limite ce qu'une personne peut atteindre |
| Séparation des tâches | Personne ne peut mener seul une action sensible de bout en bout |
| Départs traités sans délai | Comptes désactivés le jour du départ |
| Surveillance, journalisation et prévention des pertes de données (DLP) | Détecte les téléchargements ou transferts inhabituels |
| Sensibilisation | Réduit les erreurs |

<!-- section: apt | objectives: 1.2.1 -->
## Menace persistante avancée (APT)

Une **menace persistante avancée (APT)** est un adversaire bien financé et très compétent, souvent parrainé par un État, qui poursuit une cible précise sur une longue période :

- **Avancée** : logiciels malveillants sur mesure, exploits zero-day, plusieurs vecteurs (techniques, physiques, sociaux).
- **Persistante** : reste des mois dans le réseau, se ménage plusieurs voies de retour et s'adapte aux défenses.
- **Menace** : un adversaire capable, motivé et organisé qui poursuit un but, en général l'espionnage ou le sabotage.

Une APT avance lentement et discrètement pour éviter la détection : spear phishing pour le premier accès, puis vol d'identifiants, déplacement latéral et exfiltration progressive des données. La défense repose sur la défense en profondeur, la surveillance des comportements inhabituels et le renseignement sur les menaces plutôt que sur un produit unique.

<!-- section: key-points -->
## Points clés

- Le virus a besoin d'une action de l'utilisateur ; le ver se propage seul ; le cheval de Troie se cache dans un programme d'apparence utile ; le rootkit se dissimule.
- Rançongiciel : isoler du réseau et signaler d'abord ; restaurer depuis des sauvegardes hors ligne testées ; payer ne garantit rien.
- DoS et DDoS visent la disponibilité ; un botnet est un réseau de bots contrôlés par un serveur C2.
- Phishing (beaucoup de destinataires), spear phishing (ciblé), whaling (dirigeants), vishing (voix), smishing (SMS) ; le tailgating est physique.
- L'homme du milieu lit et modifie le trafic : le chiffrement avec validation des certificats le met en échec.
- IoT : changer les mots de passe par défaut, mettre à jour le micrologiciel, isoler dans un segment séparé.
- Les initiés ont déjà un accès : moindre privilège, séparation des tâches, départs traités, surveillance.
- APT : compétente, financée, discrète, sur la durée, souvent parrainée par un État.
