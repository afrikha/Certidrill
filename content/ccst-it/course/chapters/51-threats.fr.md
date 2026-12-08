Le technicien du support est souvent la première personne qu'un utilisateur appelle quand quelque chose semble anormal : un e-mail étrange, une fenêtre qui ne se ferme pas, une alerte de connexion depuis un autre pays. Ce chapitre couvre les menaces que cite l'examen, les vérifications de base à mener avant d'escalader, la façon d'aider un utilisateur à lancer une analyse anti-logiciels malveillants, ce qui fait un mot de passe fort aujourd'hui, pourquoi le support technique lui-même est une cible de choix de l'ingénierie sociale, et comment reconnaître les données confidentielles, propriétaires et personnelles pour les traiter correctement.

<!-- section: threat-types | objectives: 5.1.1 -->
## Menaces courantes pour les utilisateurs finaux

| Menace | Ce que c'est | Ce que l'utilisateur signale | Première action du technicien |
| --- | --- | --- | --- |
| **Hameçonnage (phishing)** | Un message frauduleux (e-mail, SMS, appel) qui se fait passer pour un expéditeur de confiance afin de voler des identifiants ou de l'argent, ou de faire ouvrir un logiciel malveillant | « Ma banque me demande de confirmer mon mot de passe », « Une facture inattendue contient un lien » | Dire à l'utilisateur de ne pas cliquer ni répondre ; signaler le message selon la procédure de l'entreprise ; si l'utilisateur a déjà saisi un mot de passe, le changer et escalader |
| **Logiciel malveillant (malware)** | Un logiciel écrit pour nuire : virus, ver, cheval de Troie, rançongiciel, logiciel espion, publiciel | Ordinateur lent, fenêtres publicitaires, page d'accueil du navigateur modifiée, programmes inconnus, antivirus désactivé, fichiers renommés et illisibles | Déconnecter l'appareil du réseau (câble et Wi-Fi) s'il se propage ou chiffre des fichiers, puis escalader vers l'équipe de sécurité |
| **Spam** | Des messages non sollicités envoyés en masse, surtout publicitaires ; ils peuvent aussi transporter de l'hameçonnage ou des logiciels malveillants | « Je reçois des centaines de publicités par jour » | Marquer comme courrier indésirable ; ne pas répondre, et ne pas cliquer sur « se désabonner » dans un message suspect : cela confirme que l'adresse est active |
| **Tentatives d'accès non autorisé** | Quelqu'un essaie de se connecter à un compte ou à un appareil sans autorisation | Compte verrouillé, alerte de connexion depuis un lieu ou un appareil inconnu, invites MFA que l'utilisateur n'a pas déclenchées, mot de passe changé sans action de l'utilisateur | L'utilisateur ne doit jamais approuver une invite MFA qu'il n'a pas déclenchée ; escalader ; réinitialiser le mot de passe seulement après vérification d'identité |
| **Usurpation (spoofing)** | Falsifier une identité : expéditeur d'e-mail falsifié, numéro d'appelant usurpé, site ou domaine qui imite le vrai, adresse IP ou MAC falsifiée | « L'e-mail porte le nom de mon responsable, mais la réponse part ailleurs » | Comparer le nom affiché avec l'adresse réelle ; vérifier par un canal connu (appeler le responsable au numéro de l'annuaire) |

L'usurpation d'e-mail se combat sur le serveur de messagerie avec des contrôles de l'expéditeur (SPF, DKIM, DMARC), gérés par l'équipe messagerie. Pour un utilisateur, les indices sont un nom affiché qui ne correspond pas à l'adresse, une adresse de réponse différente de l'expéditeur et un domaine avec un caractère inversé ou ajouté.

<!-- section: investigate-escalate | objectives: 5.1.1 -->
## Investigation de base et escalade

L'objectif demande de **mener une investigation de base et d'escalader vers l'équipe appropriée**, pas de supprimer vous-même une menace avancée. Une séquence type :

1. **Recueillir les faits** : ce que l'utilisateur a vu, quand, sur quoi il a cliqué ou ce qu'il a ouvert, s'il a saisi un mot de passe, quel appareil et quel compte.
2. **Contenir** dans les limites de votre rôle : déconnecter du réseau un ordinateur infecté, mais le laisser allumé pour que l'équipe de sécurité conserve les preuves présentes en mémoire.
3. **Escalader** vers l'équipe de sécurité (ou l'équipe que nomme la procédure) avec les faits ; ne pas transférer par e-mail une pièce jointe suspecte à des collègues.
4. **Documenter** le ticket : symptômes, heures, actions menées, équipe à qui l'incident a été escaladé.

```text
Ticket 48213 - Priority: High - Category: Security
User: accounting assistant, laptop LT-0457
09:12 User clicked a link in an email "Invoice overdue" and entered her password.
09:20 Laptop disconnected from Wi-Fi and dock network cable. Left powered on.
09:22 Escalated to Security Operations (on-call analyst). Password reset requested
      through the security team per the incident procedure.
```

> **Piège d'examen.** « Supprimer l'e-mail et fermer le ticket » ne suffit jamais une fois que l'utilisateur a cliqué sur un lien ou tapé un mot de passe : les identifiants doivent être considérés comme compromis et l'incident escaladé. Éteindre ou effacer l'ordinateur n'est pas non plus la première étape.

<!-- section: malware-scan | objectives: 5.1.2 -->
## Aider l'utilisateur à lancer une analyse anti-logiciels malveillants

Sous Windows, l'**Antivirus Microsoft Defender** est intégré et se gère depuis l'application **Sécurité Windows**, page **Protection contre les virus & menaces**. Guidez l'utilisateur (ou faites-le avec lui pendant une session à distance) :

1. Ouvrir **Sécurité Windows** > **Protection contre les virus & menaces**.
2. Sous **Mises à jour de la protection contre les virus & menaces**, sélectionner **Rechercher les mises à jour** pour que l'analyse utilise les dernières informations de sécurité (elles arrivent normalement par Windows Update).
3. Sous **Menaces actuelles**, lancer une **Analyse rapide**.
4. Si l'analyse rapide trouve quelque chose, ou si les symptômes persistent, ouvrir **Options d'analyse** et choisir une analyse plus poussée.
5. Consulter l'**Historique de protection** pour voir ce qui a été trouvé et mis en quarantaine, puis documenter le résultat dans le ticket.

| Option d'analyse | Ce qu'elle fait | Quand la choisir |
| --- | --- | --- |
| **Analyse rapide** | Vérifie, en peu de temps, les emplacements où se trouvent habituellement les menaces | Première vérification |
| **Analyse complète** | Analyse tous les fichiers et programmes de l'appareil | Les symptômes persistent après une analyse rapide ; beaucoup plus longue |
| **Analyse personnalisée** | N'analyse que les fichiers et dossiers que vous sélectionnez | Un fichier téléchargé, une clé USB |
| **Antivirus Microsoft Defender (analyse hors ligne)** | Redémarre l'appareil et analyse avant le chargement de Windows, avec les dernières définitions | Un logiciel malveillant qui se cache ou résiste à la suppression pendant que Windows fonctionne ; enregistrer d'abord les fichiers ouverts |

Un technicien peut faire de même en PowerShell :

```powershell
Update-MpSignature                                 # download the latest security intelligence
Start-MpScan -ScanType QuickScan                   # QuickScan, FullScan or CustomScan
Start-MpScan -ScanType CustomScan -ScanPath "E:\"  # scan one drive or folder
Get-MpThreatDetection                              # detections on this computer
```

Sur un Mac, **XProtect**, intégré, détecte les logiciels malveillants connus par signature et les supprime sans action de l'utilisateur : il vérifie une application à son premier lancement, quand elle est modifiée sur le disque et quand ses signatures sont mises à jour, et Apple met à jour ces signatures automatiquement, indépendamment des mises à jour de macOS. Apple ne documente aucune analyse XProtect manuelle : l'utilisateur garde macOS à jour et lance le produit anti-logiciels malveillants de l'entreprise s'il y en a un.

> **Conseil d'examen.** L'analyse ne remplace pas l'escalade. Si la politique de l'entreprise veut que toute détection soit transmise à l'équipe de sécurité, signalez-la même quand l'analyse indique que la menace a été supprimée.

<!-- section: passwords | objectives: 5.1.3 -->
## Mots de passe forts et bonnes pratiques

Les recommandations actuelles (NIST SP 800-63B-4, juillet 2025) privilégient la **longueur** plutôt que les règles de complexité :

| Règle | NIST SP 800-63B-4 |
| --- | --- |
| Longueur minimale, mot de passe seul facteur | 15 caractères |
| Longueur minimale, mot de passe utilisé avec la MFA | 8 caractères |
| Longueur maximale que le système doit accepter | Au moins 64 caractères |
| Mélange imposé de types de caractères | Ne doit pas être imposé |
| Changement périodique forcé | Ne doit pas être exigé ; un changement est imposé quand il existe une preuve de compromission |
| Liste de blocage | Les mots de passe courants, prévisibles ou compromis sont refusés, avec la raison |
| Indices et questions de sécurité | Interdits |
| Gestionnaires de mots de passe | Doivent être autorisés ; le collage devrait l'être |

Les bonnes pratiques à expliquer aux utilisateurs :

- Une **longue phrase de passe** de plusieurs mots sans rapport entre eux est plus forte et plus facile à retenir qu'un mot de passe court et complexe.
- **Un mot de passe par compte** : le réutiliser, c'est ouvrir tous les comptes à la première fuite.
- Un **gestionnaire de mots de passe** génère et conserve des mots de passe uniques.
- Activer la **MFA** partout où elle est proposée.
- **Ne jamais communiquer** un mot de passe, même à l'informatique : le support réinitialise les mots de passe, il ne les demande jamais.
- Changer **immédiatement** un mot de passe qui a pu être exposé (hameçonnage, avis de fuite de données).

> **Piège d'examen.** « Faire changer le mot de passe tous les 30 jours » et « exiger majuscule, chiffre et symbole » sont des pratiques anciennes. La réponse actuelle : des mots de passe longs vérifiés contre une liste de blocage, la MFA, et un changement seulement en cas de compromission soupçonnée.

<!-- section: help-desk-target | objectives: 5.2.1 -->
## Le support technique, cible de choix

Les attaquants appellent le support technique parce qu'il peut faire ce qu'ils veulent : réinitialiser un mot de passe, enregistrer un nouvel appareil MFA, déverrouiller un compte, accorder un accès. Le technicien est formé pour rendre service, travaille sous la pression du temps et des KPI, et parle à des inconnus toute la journée. La CISA décrit des groupes qui se font passer pour des employés afin de convaincre le support de réinitialiser mots de passe et jetons MFA, et pour du personnel informatique afin d'obtenir les codes à usage unique des utilisateurs ou de les inonder d'invites MFA jusqu'à ce qu'ils acceptent (fatigue MFA).

| Demande | Bonne réponse |
| --- | --- |
| Un appelant demande la réinitialisation de son mot de passe | Vérifier l'identité selon la procédure de l'entreprise (rappeler le numéro de l'annuaire, code envoyé à l'appareil enregistré, confirmation par le responsable) ; des informations publiques comme le nom, le poste ou le matricule ne sont pas une preuve |
| Un appelant se dit dirigeant et pressé | Même vérification ; l'urgence et l'autorité sont des moyens de pression ; faire appel à votre superviseur plutôt que sauter une étape |
| Un appelant demande d'enregistrer un nouveau téléphone pour la MFA | La traiter comme une réinitialisation de mot de passe, avec les contrôles les plus stricts ; informer l'utilisateur par un canal connu |
| Un « fournisseur » demande un accès à distance ou un compte VPN | Confirmer auprès du contact connu responsable du contrat, et exiger un ticket |
| Quelqu'un demande la liste du personnel, des détails du réseau ou les informations d'un autre utilisateur | Refuser poliment : accès selon le besoin d'en connaître uniquement ; signaler la tentative |

> **Conseil d'examen.** La réponse courtoise et la réponse sûre sont la même : expliquer que la vérification protège le compte de l'appelant lui-même, rester poli, et ne jamais contourner la procédure parce que l'appelant est en colère, haut placé ou pressé.

<!-- section: social-engineering | objectives: 5.2.2 -->
## Hameçonnage, usurpation d'identité et autres formes d'ingénierie sociale

L'ingénierie sociale manipule les personnes plutôt que les systèmes. Elle joue sur **l'urgence, la peur, l'autorité, la curiosité et l'envie de rendre service**.

| Technique | Canal | Exemple |
| --- | --- | --- |
| Hameçonnage (phishing) | E-mail envoyé à beaucoup de personnes | « Votre boîte aux lettres est pleine, connectez-vous ici » |
| Spear phishing | E-mail visant une personne ou une équipe, avec des détails personnels | Un message à une gestionnaire de paie qui nomme son responsable |
| Whaling | Spear phishing visant les dirigeants | Un faux avis juridique envoyé au directeur général |
| Vishing | Appel téléphonique | « Ici l'informatique, lisez-moi le code que vous venez de recevoir » |
| Smishing | SMS | « Votre colis est bloqué, payez les frais ici » |
| Usurpation d'identité et prétexte (pretexting) | Tout canal, avec une histoire inventée | Un appelant qui se fait passer pour un nouvel employé, un auditeur ou un technicien |
| Arnaque au support technique | Fenêtre surgissante ou appel non sollicité | « Votre PC est infecté, appelez ce numéro », puis une demande d'accès à distance |
| Talonnage (tailgating) | Physique | Suivre un employé à travers une porte à badge |
| Regard par-dessus l'épaule (shoulder surfing) | Physique | Lire un mot de passe tapé dans un open space |

```text
From: "IT Service Desk" <helpdesk@example-support.example>
Subject: ACTION REQUIRED: mailbox disabled in 2 hours
Your mailbox exceeded its quota. To keep your messages, confirm your
password now: https://example.com.login-verify.example/reset
```

Signaux d'alerte de ce message : un domaine externe derrière un nom affiché familier, l'urgence, la demande d'un mot de passe, et un lien dont le vrai domaine est `login-verify.example`, pas `example.com`.

Microsoft rappelle qu'il ne prend jamais contact de façon non sollicitée pour demander l'accès à un appareil : n'autorisez une connexion à distance que si vous avez vous-même pris contact avec votre équipe informatique ou l'éditeur.

<!-- section: data-confidentiality | objectives: 5.3.1 -->
## Données confidentielles, propriétaires et personnelles

Les politiques de l'entreprise (classification des données, utilisation acceptable, confidentialité) indiquent aux employés quelles données protéger et comment. Le technicien voit beaucoup de données des utilisateurs en réparant leurs appareils et doit savoir les reconnaître.

| Catégorie | Définition | Exemples |
| --- | --- | --- |
| **Confidentielles** | Informations réservées aux personnes autorisées, car leur divulgation nuirait à l'entreprise, à son personnel ou à ses clients | Salaires, dossiers RH, contrats, résultats financiers non publiés, mots de passe et paramètres de sécurité |
| **Propriétaires** | Informations que l'entreprise possède et qui lui donnent un avantage concurrentiel (les thèmes d'examen écrivent « propriety ») | Code source, conceptions de produits, formules, modèles de tarification, listes de clients |
| **PII** (informations d'identification personnelle) | Informations qui permettent de distinguer ou de retrouver l'identité d'une personne, ou qui sont liées ou peuvent être reliées à une personne (NIST SP 800-122) | Nom avec date et lieu de naissance, numéro de sécurité sociale ou de passeport, données biométriques ; informations médicales, scolaires, financières et professionnelles liées |

Les règles de manipulation qu'applique le technicien :

- **Besoin d'en connaître** : n'ouvrir que les fichiers et boîtes aux lettres que le ticket exige ; demander à l'utilisateur avant de consulter ses documents, et lui demander de fermer les fenêtres confidentielles avant une session à distance.
- **Tickets et conversations** : ne jamais écrire un mot de passe, un numéro de carte complet ou des détails personnels inutiles dans un ticket ; les masquer.
- **Appareils** : verrouiller l'écran en partant (touche logo Windows+L, Contrôle+Commande+Q sur un Mac), garder un bureau rangé, suivre la procédure de destruction des disques et des impressions.
- **Outils** : aucune donnée de l'entreprise sur des appareils personnels ni dans des services cloud ou d'IA non approuvés.
- **Incidents** : signaler immédiatement une divulgation soupçonnée ; des lois comme le RGPD fixent des délais de notification aux autorités, chaque retard compte.

> **Piège d'examen.** Les PII ne se limitent pas à une fiche d'identité complète : une adresse e-mail personnelle, un numéro de téléphone ou un matricule lié à un nom identifient aussi une personne. En cas de doute, traitez la donnée comme protégée.

<!-- section: key-points -->
## Points clés

- L'hameçonnage vole des identifiants ou dépose un logiciel malveillant ; le spam est un envoi en masse non sollicité ; l'usurpation falsifie un expéditeur, un appelant, un site ou une adresse ; l'accès non autorisé se voit à des verrouillages, des invites MFA inattendues et des connexions inconnues.
- Investigation de base : recueillir les faits, contenir dans les limites de son rôle (déconnecter, laisser allumé), escalader vers la sécurité, documenter.
- Sécurité Windows > Protection contre les virus & menaces : mettre à jour, Analyse rapide, puis analyse complète, personnalisée ou hors ligne ; consulter l'Historique de protection. XProtect fonctionne automatiquement sous macOS.
- Mots de passe : longs (15 caractères seuls, 8 avec la MFA), uniques, dans un gestionnaire de mots de passe, avec la MFA ; ni changement périodique forcé ni règles de composition.
- Le support technique est une cible de choix : vérifier l'identité selon la procédure de l'entreprise avant toute réinitialisation, quels que soient le rang de l'appelant et l'urgence.
- Confidentielles (accès restreint), propriétaires (possédées, valeur concurrentielle), PII (identifient une personne) : besoin d'en connaître, masquage, verrouillage de l'écran, signalement immédiat des expositions.
