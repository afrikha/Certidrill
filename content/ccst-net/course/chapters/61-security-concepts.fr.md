Un technicien réseau n'est pas un analyste de sécurité, mais il rencontre la sécurité tous les jours : un pare-feu qui bloque une application, un utilisateur qui ne parvient pas à se connecter, un e-mail suspect, un avertissement de certificat. L'examen vérifie que vous savez lire des règles de pare-feu simples, expliquer pourquoi un port est bloqué et employer correctement le vocabulaire de base : CIA, AAA, MFA, chiffrement et certificats, Active Directory, menaces et attaques courantes.

<!-- section: firewall-rules | objectives: 6.1.1 -->
## Comment les règles de pare-feu filtrent le trafic

Un **pare-feu** se place entre des réseaux (ou sur un hôte) et décide, paquet par paquet ou connexion par connexion, si le trafic peut passer. Il compare chaque paquet à une liste ordonnée de **règles**. Une règle porte sur certains de ces champs et donne une action :

- Adresses **source** et **destination** (un hôte, un sous-réseau, `any`).
- **Protocole** (TCP, UDP, ICMP) et **port** (par exemple TCP 443 pour HTTPS).
- **Sens** ou zone : entrant depuis Internet, sortant depuis le réseau local.
- **Action** : **autoriser** (permit) ou **refuser** (deny).

Les règles sont lues **de haut en bas** ; la **première règle qui correspond** décide et les suivantes sont ignorées. Le trafic qui ne correspond à aucune règle est **refusé** (refus implicite, « refus par défaut »).

Exemple : le pare-feu d'un petit bureau protège un serveur web en `203.0.113.10`.

| Règle | Action | Protocole | Source | Destination | Port |
| --- | --- | --- | --- | --- | --- |
| 1 | Permit | TCP | any | 203.0.113.10 | 443 |
| 2 | Permit | TCP | 192.168.10.0/24 | 203.0.113.10 | 22 |
| 3 | Deny | any | any | any | any |

- Un internaute ouvre `https://203.0.113.10` : la règle 1 l'autorise.
- Un internaute tente une connexion SSH vers le serveur : la règle 2 ne correspond pas (mauvaise source), la règle 3 la refuse.
- Un administrateur de `192.168.10.0/24` utilise SSH : la règle 2 l'autorise.
- Si la règle 3 était placée en tête, elle correspondrait à tout en premier et bloquerait tout le trafic.

> **Piège d'examen.** L'ordre compte. Un refus large placé au-dessus d'une autorisation précise bloque le trafic autorisé ; une autorisation large placée au-dessus d'un refus précis laisse passer le trafic refusé. Lisez les règles de haut en bas et arrêtez-vous à la première correspondance.

<!-- section: firewall-types | objectives: 6.1.1 -->
## Types de pare-feu et ports bloqués

| Type | Décide selon | Emplacement type |
| --- | --- | --- |
| **Filtre de paquets** (sans état, une ACL) | Chaque paquet isolément : adresses, protocole, port | Interfaces de routeur |
| **Pare-feu avec état** (stateful) | Les paquets et l'**état de la connexion** : les réponses au trafic envoyé de l'intérieur sont autorisées automatiquement, le trafic entrant non sollicité est rejeté | Périmètre Internet, routeurs domestiques |
| **Pare-feu de nouvelle génération** | L'état, plus les applications, les utilisateurs et les menaces (prévention des intrusions, filtrage d'URL) | Périmètre de l'entreprise, entre zones |
| **Pare-feu d'hôte** | Le trafic d'un ordinateur, où qu'il se trouve | Windows Firewall, le pare-feu de macOS |

Un pare-feu **bloque un port** en refusant le protocole et le numéro de port qu'utilise un service. Les plus courants, à reconnaître quand un service « ne fonctionne pas » :

| Service | Port |
| --- | --- |
| FTP | TCP 20, 21 |
| SSH, SFTP | TCP 22 |
| Telnet | TCP 23 |
| DNS | UDP 53 (et TCP 53) |
| DHCP | UDP 67, 68 |
| TFTP | UDP 69 |
| HTTP, HTTPS | TCP 80, TCP 443 |
| NTP | UDP 123 |
| RDP | TCP 3389 |

Quand un pare-feu rejette le trafic sans réponse, le client attend jusqu'à l'**expiration du délai** ; ping et traceroute peuvent aussi échouer alors que les services autorisés fonctionnent (voir le chapitre sur les commandes de diagnostic). Avant de demander une modification de règle, notez la source, la destination, le protocole et le port : c'est exactement ce dont l'administrateur du pare-feu a besoin.

<!-- section: cia | objectives: 6.2.1 -->
## Confidentialité, intégrité et disponibilité (CIA)

| Principe | Signifie | Attaque contre ce principe | Protection |
| --- | --- | --- | --- |
| **Confidentialité** | Seules les personnes autorisées peuvent lire les données | Écoute clandestine, vol d'un ordinateur portable | Chiffrement, contrôle d'accès |
| **Intégrité** | Les données ne sont pas modifiées sans autorisation, et les modifications sont détectées | Fichier ou message altéré en transit | Hachage, signatures numériques, autorisations |
| **Disponibilité** | Les données et les services sont utilisables quand on en a besoin | Déni de service, rançongiciel, panne matérielle | Redondance, sauvegardes, protection contre le DoS |

<!-- section: aaa | objectives: 6.2.1 -->
## Authentification, autorisation et traçabilité (AAA)

| Étape | Question | Exemple |
| --- | --- | --- |
| **Authentification** | Qui êtes-vous ? | Nom d'utilisateur et mot de passe, certificat, MFA |
| **Autorisation** | Qu'avez-vous le droit de faire ? | Accès `show` en lecture seule ou droits de configuration complets ; VLAN attribué à un utilisateur Wi-Fi |
| **Traçabilité** (accounting) | Qu'avez-vous fait, et quand ? | Journal des connexions et des commandes, durée de session |

L'AAA est en général centralisée sur un serveur, pour ne pas créer les comptes équipement par équipement : **RADIUS** (UDP 1812 pour l'authentification, 1813 pour la traçabilité) est courant pour l'accès au réseau, comme le Wi-Fi Enterprise et les VPN ; **TACACS+** (TCP 49) est courant pour l'accès des administrateurs aux équipements réseau.

> **Piège d'examen.** L'authentification prouve l'identité ; l'autorisation accorde des droits ensuite. Un utilisateur qui se connecte avec succès mais ne peut pas ouvrir un dossier a un problème d'**autorisation**, pas d'authentification.

<!-- section: mfa-passwords | objectives: 6.2.1 -->
## Authentification multifacteur et mots de passe

La **MFA** exige au moins deux facteurs de **natures différentes** :

| Facteur | Exemples |
| --- | --- |
| Ce que vous **savez** | Mot de passe, code PIN |
| Ce que vous **possédez** | Téléphone avec une application d'authentification, clé de sécurité, carte à puce |
| Ce que vous **êtes** | Empreinte digitale, visage |

Un mot de passe plus une question de sécurité restent **un seul** facteur (deux choses que vous savez). La MFA arrête la plupart des attaques qui utilisent un mot de passe volé.

Les politiques de mots de passe imposent traditionnellement une **complexité** : une longueur minimale et un mélange de majuscules, minuscules, chiffres et symboles. Les recommandations actuelles du NIST (SP 800-63B-4) privilégient la **longueur** : au moins 15 caractères quand le mot de passe est utilisé seul, une vérification contre les listes de mots de passe compromis connus, pas de changement périodique imposé sans indice de compromission. Les longues phrases de passe et un **gestionnaire de mots de passe** valent mieux que des mots de passe courts et complexes ; ne réutilisez jamais un mot de passe, et changez chaque **mot de passe par défaut** des nouveaux équipements.

<!-- section: encryption-certificates | objectives: 6.2.1 -->
## Chiffrement et certificats

Le **chiffrement** transforme des données lisibles en texte chiffré que seul le détenteur de la bonne clé peut lire.

| Type | Clés | Usage |
| --- | --- | --- |
| **Symétrique** | Une seule clé secrète partagée chiffre et déchiffre (AES) | Gros volumes de données, car il est bien plus rapide que la cryptographie asymétrique (NIST SP 800-175B) : Wi-Fi (WPA2/WPA3), tunnels VPN, chiffrement de disque |
| **Asymétrique** (à clé publique) | Une paire de clés : une **clé publique** que tout le monde peut avoir, une **clé privée** gardée secrète (RSA, courbes elliptiques) | Échange de clés et **signatures numériques**, par exemple au début d'une session HTTPS ou SSH |
| **Hachage** (pas un chiffrement) | Pas de clé : une empreinte à sens unique (SHA-256) | Contrôles d'intégrité, stockage des mots de passe |

Une signature numérique est générée avec la **clé privée** du signataire et vérifiée avec la **clé publique** correspondante, que chacun peut détenir (FIPS 186-5).

Protégez les données **en transit** (HTTPS, SSH, VPN, WPA3) et **au repos** (disques chiffrés avec BitLocker ou FileVault, par exemple).

Un **certificat numérique** associe une clé publique à une identité (un nom de site web, un utilisateur, un appareil). Il est émis et signé par une **autorité de certification (CA)** et n'est valide que pendant une durée limitée. Un avertissement du navigateur signifie que le certificat est **expiré**, émis pour **un autre nom**, ou signé par une CA à laquelle l'ordinateur **ne fait pas confiance** (par exemple un certificat auto-signé sur la page web d'un équipement).

<!-- section: identity-stores | objectives: 6.2.1 -->
## Magasins d'identités : Active Directory

Un **magasin d'identités** est la base centrale des comptes que l'authentification vérifie. **Active Directory Domain Services (AD DS)**, l'annuaire local de Microsoft, stocke les comptes d'utilisateurs et d'ordinateurs, les groupes, les imprimantes et d'autres objets. Ses **contrôleurs de domaine** détiennent chacun une copie complète de l'annuaire du domaine et se répliquent les modifications. Avec un seul nom d'utilisateur et un seul mot de passe, un utilisateur se connecte aux ordinateurs du domaine et atteint les ressources autorisées partout sur le réseau, et les administrateurs appliquent des stratégies de façon centralisée (stratégie de groupe, Group Policy).

Un équipement réseau peut utiliser les mêmes comptes : un serveur RADIUS vérifie les identifiants d'un utilisateur Wi-Fi ou VPN dans Active Directory, si bien que désactiver le compte de l'utilisateur lui retire aussi l'accès au réseau. **Microsoft Entra ID** (anciennement Azure AD) est le service d'identité cloud de Microsoft, utilisé pour Microsoft 365 et d'autres applications cloud.

<!-- section: threats | objectives: 6.2.1 -->
## Menaces, vulnérabilités et attaques courantes

- Une **vulnérabilité** est une faiblesse : logiciel non corrigé, mot de passe par défaut, port inutilisé ouvert, erreur de configuration.
- Une **menace** est ce qui pourrait l'exploiter : un attaquant, un logiciel malveillant, voire une inondation ou l'erreur d'un employé.
- Le **risque** est la probabilité et l'impact de l'exploitation de la vulnérabilité par la menace. Les correctifs, le durcissement et la formation le réduisent.

| Attaque | Ce que c'est | Défense |
| --- | --- | --- |
| **Spam** | E-mail non sollicité envoyé en masse ; vecteur d'escroqueries et de logiciels malveillants | Filtres antispam |
| **Hameçonnage** (phishing) | Un faux message (e-mail, SMS = smishing, appel téléphonique = vishing) qui pousse l'utilisateur à donner ses identifiants ou à ouvrir un lien malveillant ; le **harponnage** (spear phishing) vise une personne ou une équipe précise | Formation des utilisateurs, filtrage des e-mails, MFA, vérification par un autre canal |
| **Logiciel malveillant** (malware) | **Virus** (s'attache à des fichiers, se propage quand ils s'exécutent), **ver** (se propage seul sur le réseau), **cheval de Troie** (se cache dans un programme d'apparence légitime), **rançongiciel** (chiffre les données et exige un paiement), **logiciel espion** | Antimalware, correctifs, privilège minimum, sauvegardes hors ligne |
| **Déni de service (DoS)** | Submerge un service ou un lien pour que les utilisateurs légitimes ne puissent plus s'en servir ; le **DDoS** utilise de nombreuses sources à la fois, souvent un **botnet** | Filtrage par le pare-feu et l'opérateur, redondance |

> **Conseil d'examen.** Associez l'attaque au principe CIA : l'hameçonnage et l'écoute visent la confidentialité, la falsification vise l'intégrité, le DoS vise la disponibilité, et le rançongiciel frappe la disponibilité (et souvent la confidentialité, quand les données sont volées avant d'être chiffrées).

<!-- section: key-points -->
## Points clés

- Les règles de pare-feu portent sur la source, la destination, le protocole et le port, puis autorisent ou refusent ; de haut en bas, première correspondance, refus implicite à la fin.
- Les pare-feu avec état autorisent automatiquement les réponses et rejettent le trafic entrant non sollicité ; les pare-feu d'hôte protègent un seul ordinateur.
- CIA : confidentialité (chiffrement), intégrité (hachage, signatures), disponibilité (redondance, sauvegardes).
- AAA : authentification (qui), autorisation (quoi), traçabilité (ce qui a été fait) ; RADIUS UDP 1812/1813, TACACS+ TCP 49.
- MFA = deux types de facteurs différents (savoir, posséder, être). Longues phrases de passe, gestionnaire de mots de passe, aucun mot de passe par défaut.
- Symétrique (AES, gros volumes) ou asymétrique (paire de clés, échange de clés et signatures) ; le hachage n'est pas un chiffrement. Les certificats sont signés par une CA, expirent et doivent correspondre au nom.
- AD DS : annuaire local sur des contrôleurs de domaine ; Microsoft Entra ID : identité cloud.
- Vulnérabilité = faiblesse, menace = ce qui l'exploite. Spam, hameçonnage, types de logiciels malveillants, DoS et DDoS.
