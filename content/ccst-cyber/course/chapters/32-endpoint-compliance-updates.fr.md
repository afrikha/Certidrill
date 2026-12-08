Une organisation ne peut protéger que les appareils et les logiciels qu'elle connaît, et seulement s'ils respectent sa politique et restent à jour. Ce chapitre montre comment un technicien vérifie la conformité des terminaux (inventaire, déploiement, sauvegardes, PCI DSS, HIPAA, RGPD, BYOD) et les tient à jour (Windows Update, applications, pilotes, micrologiciel, correctifs).

<!-- section: hardware-inventory | objectives: 3.3.1 -->
## Inventaire matériel et gestion des actifs

La **gestion des actifs** suit chaque appareil de son achat à sa mise au rebut. Son inventaire est le premier contrôle de sécurité : un portable inconnu n'est jamais mis à jour, jamais analysé et jamais effacé quand il quitte l'organisation.

| À enregistrer pour chaque actif | Pourquoi c'est important pour la sécurité |
| --- | --- |
| Étiquette d'inventaire et numéro de série | Identifie l'appareil perdu, volé ou restitué |
| Type, modèle, système d'exploitation | Indique quelles mises à jour et quelles vulnérabilités s'appliquent |
| Propriétaire, service, emplacement | Qui contacter ; qui est responsable |
| Identifiants réseau (nom d'hôte, adresse MAC) | Rapproche l'appareil vu sur le réseau de sa fiche ; un appareil sans fiche est un appareil pirate |
| Date d'achat, garantie, fin de support | Prévoit le remplacement avant que le fabricant cesse les mises à jour de sécurité |
| État dans le cycle de vie (en stock, déployé, en réparation, retiré) | Un appareil retiré doit voir ses données effacées de façon sûre avant sa mise au rebut |

Des outils de découverte et des agents de gestion (Microsoft Intune, Microsoft Configuration Manager, analyses réseau) constituent l'inventaire. Un technicien peut lire les identifiants localement :

```powershell
Get-CimInstance -ClassName Win32_BIOS | Select-Object SerialNumber
Get-ComputerInfo -Property CsManufacturer, CsModel, OsName
```

```bash
sudo dmidecode -s system-serial-number      # Linux
system_profiler SPHardwareDataType          # macOS: model, serial number
```

> **Piège d'examen.** La gestion des actifs est un contrôle de sécurité, pas seulement une tâche comptable : un appareil absent de l'inventaire est un appareil que personne ne met à jour ni ne surveille. La mise au rebut en fait partie : effacer ou détruire le stockage avant qu'un appareil quitte l'organisation.

<!-- section: software-inventory | objectives: 3.3.2 -->
## Inventaire logiciel

L'**inventaire logiciel** liste chaque application installée sur chaque terminal, avec sa version, son éditeur et sa licence. Il répond à trois questions de sécurité : quels ordinateurs exécutent une version affectée par une vulnérabilité connue, quels logiciels sont **non autorisés** (absents de la liste approuvée), et quels logiciels ont atteint leur fin de support.

```powershell
winget list                     # installed applications and versions (Windows)
```

```bash
dpkg -l                         # Debian, Ubuntu
rpm -qa                         # Red Hat family
system_profiler SPApplicationsDataType    # macOS
```

Les logiciels non autorisés sont supprimés ou soumis à approbation. La **liste d'autorisation des applications** (allowlisting) va plus loin et ne laisse s'exécuter que les programmes approuvés (AppLocker ou App Control for Business sous Windows) ; une **liste de blocage** (blocklist) interdit les programmes connus comme malveillants ou indésirables et laisse tout le reste s'exécuter.

> **Conseil d'examen.** La liste d'autorisation (seuls les programmes approuvés s'exécutent) est plus forte que la liste de blocage (les programmes connus comme malveillants sont bloqués), car un logiciel malveillant nouveau et inconnu ne figure sur aucune liste de blocage.

<!-- section: program-deployment | objectives: 3.3.3 -->
## Déploiement de programmes

Les logiciels arrivent sur les terminaux par un **déploiement contrôlé**, pas parce que les utilisateurs installent ce qu'ils trouvent :

- Les utilisateurs travaillent avec des **comptes standard** et ne peuvent donc pas installer seuls de logiciel pour tout le système.
- L'informatique publie les applications approuvées avec un outil de gestion (Microsoft Intune avec l'application Portail d'entreprise, Microsoft Configuration Manager, la stratégie de groupe, un outil de gestion Mac ou Linux) ou une **image standard** pour les nouveaux ordinateurs.
- Les paquets viennent de l'éditeur ou d'un dépôt de confiance et sont **signés**.
- Les nouveaux logiciels et les nouvelles versions suivent le même chemin que les correctifs : **test**, déploiement sur un groupe **pilote**, puis sur tous, avec une possibilité de retour arrière.

> **Piège d'examen.** Donner à un utilisateur les droits d'administrateur local pour qu'il installe une application règle le ticket du jour et ouvre chaque ordinateur à n'importe quel programme d'installation, logiciels malveillants compris. Déployez plutôt l'application de façon centralisée.

<!-- section: data-backups | objectives: 3.3.4 -->
## Sauvegardes de données

Les sauvegardes protègent la **disponibilité** et l'**intégrité** : elles sont le moyen de revenir en arrière après un rançongiciel, une suppression, une corruption ou une panne matérielle.

| Type | Copie | Vitesse et taille de la sauvegarde | Restauration |
| --- | --- | --- | --- |
| Complète | Tout ce qui est sélectionné | La plus lente, la plus volumineuse | La dernière sauvegarde complète seulement |
| Incrémentielle | Les changements depuis la dernière sauvegarde, quel que soit son type | La plus rapide, la plus petite | La dernière complète plus chaque incrémentielle depuis |
| Différentielle | Les changements depuis la dernière sauvegarde complète | Grossit chaque jour jusqu'à la complète suivante | La dernière complète plus la dernière différentielle |

Bonnes pratiques :

- **Règle 3-2-1** : au moins trois copies des données, sur deux types de supports différents, dont une hors site.
- Garder au moins une copie **hors ligne** ou **immuable** (impossible à modifier ou supprimer pendant une durée fixée) : un rançongiciel chiffre ou supprime les sauvegardes qu'il peut atteindre.
- **Chiffrer** les sauvegardes et contrôler qui peut les lire et les restaurer : une sauvegarde contient les mêmes données sensibles que l'original.
- **Tester les restaurations** régulièrement : une sauvegarde jamais restaurée n'a pas prouvé qu'elle fonctionne.

> **Piège d'examen.** La synchronisation (un dossier cloud qui reflète un portable) n'est pas une sauvegarde : une suppression ou un chiffrement par rançongiciel est synchronisé lui aussi. Une sauvegarde conserve des versions antérieures que l'incident ne peut pas atteindre.

<!-- section: regulatory-compliance | objectives: 3.3.5 -->
## Conformité réglementaire : PCI DSS, HIPAA, RGPD

Certaines données s'accompagnent d'obligations de sécurité légales ou contractuelles. Les terminaux qui les stockent ou les traitent doivent les respecter, et l'organisation doit pouvoir le prouver (audits, documentation).

| Réglementation | S'applique à | Données protégées | Conséquences sur les terminaux |
| --- | --- | --- | --- |
| **PCI DSS** (Payment Card Industry Data Security Standard), une norme du secteur imposée par contrat par les réseaux de cartes et les banques | Toute organisation qui stocke, traite ou transmet des données de cartes de paiement | Données du titulaire (numéro de carte, nom du titulaire, date d'expiration) et données d'authentification sensibles | Antimalware, correctifs rapides, pare-feu, contrôle d'accès strict, journalisation, protection des données de carte stockées ; audits ou auto-évaluations |
| **HIPAA** (loi américaine Health Insurance Portability and Accountability Act) | Entités couvertes aux États-Unis (assureurs santé, prestataires de soins, chambres de compensation) et leurs sous-traitants (business associates) | Informations de santé protégées (PHI) ; sa Security Rule protège les PHI électroniques (ePHI) | Mesures de protection administratives, physiques et techniques : contrôle d'accès, journaux d'audit, intégrité, chiffrement, contrôle des appareils et des supports |
| **RGPD** (Règlement général sur la protection des données de l'UE ; GDPR en anglais) | Organisations qui traitent des données personnelles de personnes situées dans l'UE, où que soit l'organisation | Données personnelles : toute information sur une personne identifiée ou identifiable | Sécurité adaptée au risque (chiffrement, pseudonymisation, contrôle d'accès, sauvegardes) ; violations notifiées à l'autorité de contrôle dans les 72 heures quand c'est exigé ; amendes jusqu'à 20 millions d'euros ou 4 % du chiffre d'affaires annuel mondial |

> **Piège d'examen.** Associez la réglementation aux **données**, pas seulement au pays ou au nom du secteur : numéros de carte → PCI DSS ; dossiers de santé de patients aux États-Unis → HIPAA ; données personnelles de résidents de l'UE → RGPD. Une même organisation peut être soumise aux trois.

<!-- section: byod | objectives: 3.3.6 -->
## BYOD

Le **BYOD** (bring your own device, « apportez votre équipement personnel ») permet aux employés d'utiliser leurs téléphones, tablettes ou portables personnels pour le travail. L'organisation ne possède pas l'appareil : elle sécurise donc les **données professionnelles** qu'il contient, dans le cadre d'une politique BYOD écrite que l'utilisateur accepte. L'examen cite quatre domaines :

| Domaine | Ce que cela signifie | Exemples |
| --- | --- | --- |
| **Gestion des appareils** | L'appareil est inscrit dans une solution de gestion des appareils mobiles (MDM) et doit respecter des règles de **conformité** avant d'accéder aux ressources de l'entreprise | Version minimale du système, verrouillage de l'écran et code, pas de jailbreak ni de root, chiffrement activé ; les appareils non conformes sont bloqués |
| **Chiffrement des données** | Les données professionnelles sont chiffrées au repos et en transit | Chiffrement de l'appareil (intégré à iOS et Android, BitLocker, FileVault), applications professionnelles chiffrées, VPN ou TLS |
| **Distribution d'applications** | Les applications professionnelles viennent d'une source gérée et peuvent être retirées par l'informatique | Catalogue d'applications de l'entreprise (Portail d'entreprise), applications Apple ou Google Play gérées |
| **Gestion de la configuration** | L'informatique pousse les paramètres au lieu de laisser l'utilisateur les configurer | Profils Wi-Fi et VPN, certificats, profil de messagerie, restrictions comme l'interdiction de copier des applications professionnelles vers les applications personnelles |

Deux approches : la **MDM** gère tout l'appareil (fréquent pour les appareils de l'entreprise) ; la **gestion des applications mobiles (MAM)** ne gère que les applications professionnelles et leurs données, ce qui convient aux appareils personnels dont les utilisateurs refusent un contrôle complet. Le **profil professionnel** d'Android et l'**inscription utilisateur** (User Enrollment) d'Apple séparent les données professionnelles et personnelles dans des conteneurs distincts.

Quand un employé part ou perd l'appareil, l'informatique effectue un **effacement sélectif** (Intune nomme cette action sur l'appareil **Retire** dans son interface anglaise) : il supprime les données et les applications de l'entreprise mais laisse les photos et applications personnelles. L'**effacement complet** (réinitialisation d'usine) est réservé aux appareils de l'entreprise ou se fait avec l'accord explicite de l'utilisateur.

> **Piège d'examen.** Sur un appareil personnel, la réponse proportionnée protège les données de l'entreprise (conteneur, effacement sélectif, protection des applications) au lieu de prendre le contrôle complet de l'appareil. Un effacement complet à distance du téléphone personnel d'un employé est rarement le bon premier choix.

<!-- section: windows-update | objectives: 3.4.1 -->
## Windows Update

Microsoft publie la **mise à jour de sécurité mensuelle** le **deuxième mardi de chaque mois** (Patch Tuesday, aussi appelé Update Tuesday), en général à 10 h, heure du Pacifique. Les mises à jour Windows sont **cumulatives** : la plus récente contient tous les correctifs précédents, si bien qu'un ordinateur qui a manqué plusieurs mois n'installe que la dernière.

| Publication | Quand | Remarques |
| --- | --- | --- |
| Mise à jour de sécurité mensuelle | Deuxième mardi | Correctifs de sécurité et de qualité ; la plupart des organisations la considèrent comme obligatoire |
| Préversion facultative non liée à la sécurité | Quatrième semaine du mois | Permet à l'informatique de tester en avance les changements non liés à la sécurité du mois suivant |
| Mise à jour hors bande (OOB) | Au besoin | Un correctif urgent qui ne peut pas attendre la mise à jour mensuelle suivante |
| Mise à jour de fonctionnalités annuelle | Second semestre | Nouvelle version de Windows ; ouvre sa période de support |

Sur un ordinateur isolé : **Paramètres, Windows Update, Rechercher des mises à jour** ; les mises à jour peuvent être suspendues pour une durée limitée, et la plupart demandent un redémarrage pour se terminer. `Get-HotFix` liste les mises à jour installées.

Dans les organisations, les mises à jour sont approuvées et planifiées de façon centralisée : **Windows Update client policies** gérées avec Microsoft Intune, **Windows Autopatch**, **Windows Server Update Services (WSUS)**, Microsoft Configuration Manager ou des outils non Microsoft. Les appareils sont répartis en **anneaux** (test, pilote, général) pour qu'une mise à jour défectueuse n'atteigne d'abord que quelques ordinateurs.

> **Piège d'examen.** Un redémarrage en attente signifie que la mise à jour n'est pas encore effective : l'ordinateur reste vulnérable jusqu'à son redémarrage. « Installée, redémarrage requis » n'est pas conforme.

<!-- section: application-updates | objectives: 3.4.2 -->
## Mises à jour des applications

Les attaquants visent souvent les applications plutôt que le système d'exploitation : navigateurs, lecteurs PDF, suites bureautiques, outils de collaboration et d'accès à distance. Windows Update ne met pas à jour la plupart des applications tierces.

- Activer les **mises à jour automatiques** quand l'application le permet (les navigateurs se mettent à jour eux-mêmes ; les redémarrer pour appliquer).
- Utiliser un outil de gestion ou un gestionnaire de paquets pour mettre à jour en masse : `winget upgrade` liste les mises à niveau disponibles sous Windows et `winget upgrade --all` les installe ; `softwareupdate --list` sous macOS ; le gestionnaire de paquets de la distribution sous Linux.
- **Supprimer** les applications inutiles : un logiciel inutilisé porte toujours ses vulnérabilités.

```bash
sudo apt update && sudo apt upgrade     # Debian, Ubuntu: refresh package lists, then upgrade
sudo dnf upgrade                        # Red Hat family
```

> **Conseil d'examen.** Un système d'exploitation entièrement à jour avec un navigateur ou un lecteur PDF obsolète reste vulnérable. L'inventaire logiciel indique quelles versions sont installées ; les mises à jour des applications comblent l'écart.

<!-- section: device-drivers | objectives: 3.4.3 -->
## Pilotes de périphériques

Un **pilote** permet au système d'exploitation de commander un matériel (carte graphique, carte réseau, stockage). Les pilotes s'exécutent avec des privilèges élevés, souvent dans le noyau : un pilote vulnérable ou malveillant peut donner à un attaquant le contrôle total.

- Obtenir les pilotes par **Windows Update** ou auprès du **fabricant du matériel**, jamais sur des sites de téléchargement ou par des liens reçus par e-mail.
- Préférer les pilotes **signés** ; Windows exige que les pilotes en mode noyau soient signés, et Microsoft tient une liste de blocage des pilotes vulnérables connus.
- Si un nouveau pilote pose problème : **Gestionnaire de périphériques**, **Propriétés** du périphérique, onglet **Pilote**, **Version précédente du pilote** (Roll Back Driver).

```text
C:\>pnputil /enum-drivers
```

`pnputil /enum-drivers` liste les paquets de pilotes tiers installés sous Windows, avec leur fournisseur, leur version et leur date.

> **Piège d'examen.** Un pilote obtenu sur un site non officiel de « mise à jour de pilotes » est un vecteur classique de logiciels malveillants. Les sources sûres sont Windows Update et le site de support du fabricant.

<!-- section: firmware | objectives: 3.4.4 -->
## Micrologiciel (firmware)

Le **micrologiciel** (firmware) est le logiciel stocké dans le matériel lui-même : l'UEFI de l'ordinateur (ou l'ancien BIOS), et le micrologiciel des SSD, cartes réseau, routeurs, commutateurs, points d'accès, imprimantes et objets connectés. Il s'exécute avant le système d'exploitation : un logiciel malveillant qui s'y loge survit à une réinstallation du système.

- Mettre à jour le micrologiciel auprès du **fabricant** (par Windows Update pour de nombreux PC, par l'outil du fabricant ou par la page d'administration de l'appareil), et vérifier le **hachage** du fichier quand le fabricant le publie.
- Ne pas interrompre une mise à jour du micrologiciel : une coupure de courant peut rendre l'appareil inutilisable. Brancher les portables sur secteur.
- Protéger le micrologiciel : mot de passe administrateur sur les paramètres UEFI, **Secure Boot** activé (seuls des chargeurs d'amorçage signés démarrent), TPM activé pour le chiffrement du disque.
- Les équipements réseau et IoT sont souvent oubliés : ils demandent le même suivi, et un remplacement quand les mises à jour du micrologiciel cessent.

Sous Linux, `fwupdmgr get-updates` liste les mises à jour de micrologiciel publiées pour l'ordinateur par le Linux Vendor Firmware Service.

> **Conseil d'examen.** Un routeur SoHo dont le micrologiciel date de plusieurs années est un scénario d'examen courant : la réponse est de mettre à jour son micrologiciel auprès du fabricant (et de changer les identifiants par défaut), pas de remplacer l'antivirus des postes.

<!-- section: patching | objectives: 3.4.5 -->
## Le processus d'application des correctifs

La **gestion des correctifs** (patch management) est le processus reproductible qui applique tout ce qui précède. Son ordre habituel :

1. **Inventorier** le matériel et les logiciels (on ne corrige pas ce qu'on ne connaît pas).
2. **Surveiller** les avis des fabricants et les sources de vulnérabilités pour repérer les nouveaux correctifs.
3. **Évaluer et prioriser** : gravité, exploitation active ou non de la faille, exposition et criticité des systèmes concernés.
4. **Tester** le correctif sur des systèmes représentatifs.
5. **Déployer** par anneaux (groupe pilote, puis tous), dans une fenêtre de maintenance, avec un plan de **retour arrière** et une sauvegarde.
6. **Vérifier** que chaque appareil l'a installé (rapports, nouvelle analyse) et traiter les échecs.
7. **Documenter** le changement et mettre à jour l'inventaire.

Les correctifs d'urgence pour des failles activement exploitées raccourcissent le test, jamais la vérification. Quand un système **ne peut pas être corrigé** (pas encore de correctif, fin de support, appareil médical ou industriel qui ne doit pas changer), appliquez des **contrôles compensatoires** : l'isoler dans son propre segment réseau, restreindre l'accès par des règles de pare-feu, désactiver le service vulnérable, le surveiller de près et planifier son remplacement.

> **Piège d'examen.** « Installer les correctifs dès leur publication sur tous les serveurs de production » saute l'étape de test ; « attendre plusieurs mois pour être sûr » laisse les systèmes exposés. La réponse attendue est un déploiement priorisé, testé et progressif, le plus rapide pour les failles critiques et activement exploitées.

<!-- section: key-points -->
## Points clés

- L'inventaire d'abord : matériel (numéro de série, propriétaire, fin de support, mise au rebut) et logiciel (versions, logiciels non autorisés). La liste d'autorisation l'emporte sur la liste de blocage ; déployer les logiciels de façon centralisée.
- Sauvegardes : complète, incrémentielle (changements depuis la dernière sauvegarde), différentielle (changements depuis la dernière complète) ; 3-2-1, une copie hors ligne ou immuable, chiffrées, restaurations testées. La synchronisation n'est pas une sauvegarde.
- PCI DSS → données de carte ; HIPAA → informations de santé aux États-Unis (ePHI) ; RGPD → données personnelles de personnes situées dans l'UE (notification d'une violation à l'autorité dans les 72 heures quand c'est exigé).
- BYOD : conformité MDM, chiffrement, distribution gérée des applications, configuration poussée ; MAM ou profil professionnel pour les appareils personnels ; effacement sélectif des données de l'entreprise.
- Mise à jour de sécurité mensuelle de Windows le deuxième mardi, cumulative ; redémarrage en attente = pas protégé ; anneaux avec Intune, Autopatch, WSUS ou Configuration Manager.
- Mettre aussi à jour les applications tierces ; pilotes et micrologiciel uniquement par Windows Update ou le fabricant.
- Correctifs : inventorier, surveiller, prioriser, tester, déployer par anneaux avec retour arrière, vérifier, documenter ; contrôles compensatoires pour ce qui ne peut pas être corrigé.
