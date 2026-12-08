Les objectifs 1.3 et 1.4 couvrent la façon dont un système décide qui entre et ce qu'il a le droit de faire (AAA, RADIUS, authentification multifacteur, politiques de mots de passe) et la façon dont la cryptographie protège les données (chiffrement, hachage, certificats et PKI, algorithmes forts et faibles, états des données, protocoles chiffrés). Les questions demandent quelle fonction AAA ou quel facteur illustre une situation, quel algorithme ou protocole choisir, et quelle protection convient aux données au repos, en transit ou en cours d'utilisation.

<!-- section: aaa | objectives: 1.3.1 -->
## Authentification, autorisation et comptabilisation (AAA)

**AAA** est le cadre qui contrôle l'accès aux réseaux, aux équipements et aux applications en trois étapes distinctes :

| Fonction | Question à laquelle elle répond | Exemples |
| --- | --- | --- |
| **Authentification** | Qui êtes-vous ? Prouvez-le | Mot de passe, certificat, empreinte digitale, code à usage unique |
| **Autorisation** | Qu'avez-vous le droit de faire ? | Accès en lecture seule à un partage, VLAN attribué à l'utilisateur, commandes qu'un administrateur peut exécuter |
| **Comptabilisation** (accounting) | Qu'avez-vous fait, et quand ? | Journal des connexions et déconnexions, durée de session, commandes saisies, données transférées |

L'authentification vient toujours en premier : un système ne peut pas autoriser quelqu'un qu'il n'a pas identifié. La comptabilisation fournit la piste d'audit utilisée pour le dépannage, la facturation, les enquêtes et la **non-répudiation** (l'utilisateur ne peut pas nier de façon crédible une action enregistrée sous un compte que lui seul pouvait utiliser).

L'autorisation suit le principe du **moindre privilège** : chaque utilisateur reçoit seulement l'accès que son travail exige, pas plus et pas plus longtemps que nécessaire.

> **Piège d'examen.** Se connecter avec un mot de passe valide, c'est l'authentification ; se voir refuser l'accès au dossier de la paie après la connexion, c'est l'autorisation ; la ligne de journal qui enregistre le refus, c'est la comptabilisation. Repérez laquelle des trois l'énoncé décrit.

<!-- section: radius | objectives: 1.3.2 -->
## RADIUS

**RADIUS** (Remote Authentication Dial-In User Service, RFC 2865) centralise l'AAA : au lieu de conserver des comptes sur chaque commutateur, point d'accès ou passerelle VPN, ces équipements interrogent un serveur RADIUS central, qui vérifie l'utilisateur dans sa propre base ou dans un annuaire comme Active Directory.

- L'équipement qui reçoit la connexion de l'utilisateur est le **serveur d'accès réseau (NAS)**, un **client** RADIUS : un commutateur, un point d'accès ou contrôleur sans fil, une passerelle VPN.
- Le NAS envoie un **Access-Request** ; le serveur répond **Access-Accept** (avec des attributs d'autorisation comme un VLAN ou un délai de session), **Access-Reject**, ou **Access-Challenge** quand il lui faut une information de plus, par exemple un code à usage unique.
- RADIUS utilise **UDP** : port **1812** pour l'authentification et **1813** pour la comptabilisation (les premiers déploiements utilisaient 1645 et 1646).
- Le NAS et le serveur partagent un **secret partagé** qui n'est jamais envoyé sur le réseau. Seul l'attribut **User-Password** est masqué (avec MD5 et le secret partagé) ; les autres attributs, nom d'utilisateur compris, circulent en clair.

Avec le contrôle d'accès par port **802.1X**, l'appareil de l'utilisateur (supplicant) dialogue en EAP avec le commutateur ou le point d'accès (authenticator), qui relaie l'échange vers le serveur RADIUS (serveur d'authentification). C'est ainsi que WPA2 et WPA3 Enterprise authentifient individuellement chaque utilisateur Wi-Fi.

| Caractéristique | RADIUS | TACACS+ |
| --- | --- | --- |
| Norme | Norme ouverte (RFC 2865, 2866) | Développé par Cisco, documenté dans la RFC 8907 |
| Transport | UDP 1812 et 1813 | TCP 49 |
| Protection | Masque seulement le mot de passe | Chiffre tout le corps du paquet (la RFC 8907 parle d'obfuscation) |
| Fonctions AAA | Authentification et autorisation combinées ; comptabilisation séparée | Authentification, autorisation et comptabilisation séparées |
| Usage type | Accès réseau des utilisateurs : Wi-Fi, 802.1X, VPN | Accès des administrateurs aux équipements réseau, avec autorisation commande par commande |

> **Conseil d'examen.** « Les utilisateurs s'authentifient sur le Wi-Fi de l'entreprise avec leurs propres identifiants » désigne WPA2 ou WPA3 Enterprise avec 802.1X et un serveur RADIUS ; « contrôler quelles commandes chaque administrateur peut exécuter sur les routeurs » désigne TACACS+.

<!-- section: mfa | objectives: 1.3.3 -->
## Authentification multifacteur (MFA)

L'**authentification multifacteur** exige deux facteurs ou plus de catégories **différentes** :

| Facteur | Exemples |
| --- | --- |
| Quelque chose que l'on **sait** | Mot de passe, code PIN, réponse à une question de sécurité |
| Quelque chose que l'on **possède** | Téléphone avec une application d'authentification, clé de sécurité matérielle, carte à puce, code à usage unique par SMS |
| Quelque chose que l'on **est** | Empreinte digitale, visage, iris, voix |

L'emplacement (l'endroit où l'on se trouve) et le comportement peuvent servir de signaux supplémentaires, mais ce sont les trois catégories ci-dessus qui constituent les facteurs.

La MFA arrête la plupart des attaques fondées sur des mots de passe volés : l'attaquant a aussi besoin du téléphone, de la clé ou de l'empreinte. Tous les seconds facteurs ne se valent pas :

| Méthode | Faiblesse |
| --- | --- |
| Code par SMS ou appel vocal | Échange de carte SIM (SIM swapping), interception, hameçonnage du code |
| Code à usage unique d'une application d'authentification (TOTP) | L'utilisateur peut encore le saisir sur une page de phishing |
| Notification push | « Fatigue MFA » : des demandes répétées jusqu'à ce que l'utilisateur approuve ; la correspondance de nombres la réduit |
| Clé de sécurité ou clé d'accès (passkey) FIDO2/WebAuthn, carte à puce | Résistante au phishing : la clé est liée au vrai site et n'est jamais saisie |

> **Piège d'examen.** Un mot de passe plus un code PIN, ou un mot de passe plus une question de sécurité, ce n'est **pas** de la MFA : les deux sont quelque chose que l'on sait. Un mot de passe plus un code envoyé sur le téléphone de l'utilisateur, c'est de la MFA.

<!-- section: password-policies | objectives: 1.3.4 -->
## Politiques de mots de passe

Une **politique de mots de passe** fixe la façon dont les mots de passe sont créés, stockés et protégés. Les recommandations actuelles (NIST SP 800-63B, révision 4) ont abandonné les règles de complexité et les changements forcés, qui poussaient les utilisateurs vers des schémas prévisibles comme `Summer2026!` :

| Règle (NIST SP 800-63B-4) | Valeur |
| --- | --- |
| Longueur minimale, mot de passe seul facteur | 15 caractères |
| Longueur minimale, mot de passe utilisé avec la MFA | 8 caractères |
| Longueur maximale que le système devrait accepter | Au moins 64 caractères |
| Règles de composition (mélange de types de caractères) | Ne doivent pas être imposées |
| Changement périodique forcé | Ne doit pas être imposé ; forcer un changement en cas d'indice de compromission |
| Liste de blocage | Refuser les mots de passe courants, prévisibles ou compromis, et dire pourquoi à l'utilisateur |
| Indices et questions de sécurité | Interdits |
| Gestionnaires de mots de passe et collage | Doivent être autorisés (le collage devrait l'être) |
| Tentatives échouées | Limitation du nombre de tentatives obligatoire |

Beaucoup d'organisations et d'anciens supports de cours utilisent encore des règles de complexité et d'expiration. Pour l'examen, retenez les principes que toutes les politiques partagent :

- La **longueur** compte plus que la complexité : une longue phrase de passe résiste mieux aux tentatives de devinette qu'un mot de passe court et complexe.
- Chaque compte a un mot de passe **unique** : la réutilisation permet à une seule fuite d'ouvrir d'autres services (credential stuffing). Un **gestionnaire de mots de passe** rend praticables des mots de passe longs et uniques.
- Le **verrouillage du compte** ou des délais après des tentatives échouées ralentissent les attaques par force brute et par devinette.
- Les mots de passe par défaut sont changés à l'installation ; un mot de passe ne se partage pas, ne s'écrit pas sur un post-it et ne s'envoie pas par e-mail.
- Les systèmes stockent les mots de passe sous forme d'**empreintes salées**, jamais en clair ni avec un chiffrement réversible (voir la section sur le hachage).

<!-- section: encryption-types | objectives: 1.4.1 -->
## Chiffrement symétrique et asymétrique

Le **chiffrement** transforme des données lisibles (texte en clair) en données illisibles (texte chiffré) à l'aide d'un algorithme et d'une clé ; la bonne clé les rend à nouveau lisibles. Il protège la confidentialité.

| Type | Clés | Points forts | Points faibles | Exemples |
| --- | --- | --- | --- | --- |
| **Symétrique** | Une seule clé secrète partagée chiffre et déchiffre | Rapide, adapté aux gros volumes | Partager la clé de façon sûre ; une clé par paire d'interlocuteurs | AES, ChaCha20 (actuels) ; DES, 3DES, RC4 (faibles) |
| **Asymétrique** (à clé publique) | Une paire de clés : une clé publique que tout le monde peut avoir et une clé privée que seul le propriétaire détient | Aucun secret partagé à échanger ; permet les signatures numériques | Beaucoup plus lent ; clés plus longues | RSA, cryptographie à courbes elliptiques (ECC), échange de clés Diffie-Hellman |

Avec une paire de clés :

- Les données chiffrées avec la **clé publique** du destinataire ne peuvent être déchiffrées qu'avec la **clé privée** du destinataire : confidentialité.
- Les données signées avec la **clé privée** de l'expéditeur peuvent être vérifiées par quiconque possède la **clé publique** de l'expéditeur : authenticité et intégrité (signature numérique).

Les protocoles réels sont **hybrides** : TLS, par exemple, utilise la cryptographie asymétrique pour authentifier le serveur et convenir d'une clé de session, puis le chiffrement symétrique (AES) pour les données elles-mêmes.

> **Piège d'examen.** Pour envoyer un message confidentiel à Alice, vous chiffrez avec la **clé publique d'Alice**. Pour signer un message, vous utilisez **votre propre clé privée**. Une clé privée ne se partage jamais.

<!-- section: hashing | objectives: 1.4.1 -->
## Hachage

Une **fonction de hachage** transforme des données de n'importe quelle taille en une valeur de taille fixe (hash, condensé ou empreinte). Elle est **à sens unique** : on ne peut pas retrouver les données à partir de l'empreinte. La même entrée donne toujours la même empreinte, et le moindre changement en donne une complètement différente :

```text
$ printf 'Transfer 100 EUR' | sha256sum
a7b7ecfb79fe21c80a4f758ed4791ea04476063e86fa5bf0490531d4ff21cc34  -
$ printf 'Transfer 900 EUR' | sha256sum
a5a8df845a58099c9c2dfc1eeb1b5877c0cc4496dcde063e0c0907e981735de3  -
```

| Usage | Comment |
| --- | --- |
| Intégrité d'un fichier | Comparer l'empreinte d'un fichier téléchargé à celle publiée par l'éditeur (`sha256sum` sous Linux, `shasum -a 256` sous macOS, `Get-FileHash` dans PowerShell) |
| Stockage des mots de passe | Stocker une empreinte du mot de passe avec un **sel** aléatoire, pour que deux mots de passe identiques donnent des empreintes différentes et que les tables précalculées (rainbow tables) soient inutiles |
| Signatures numériques | L'empreinte d'un document est signée avec la clé privée |
| Authentification des messages (HMAC) | Une empreinte combinée à une clé secrète prouve l'intégrité et l'origine |
| Preuves | L'empreinte d'une image disque prouve qu'elle n'a pas changé depuis sa collecte |

| Algorithme | Taille de l'empreinte | Statut |
| --- | --- | --- |
| MD5 | 128 bits | Cassé (collisions) : pas pour la sécurité |
| SHA-1 | 160 bits | Cassé (collisions) : interdit par le NIST pour générer des signatures numériques |
| SHA-256, SHA-384, SHA-512 (SHA-2) | 256, 384, 512 bits | Actuel |
| SHA-3 | 224 à 512 bits | Actuel |

> **Piège d'examen.** Le hachage n'est pas du chiffrement : il n'y a pas de clé pour « déchiffrer » une empreinte. Une question qui demande comment **vérifier** qu'un fichier n'a pas été modifié attend un hachage ; une question qui demande comment en **cacher** le contenu attend un chiffrement.

<!-- section: certificates-pki | objectives: 1.4.1 -->
## Certificats et infrastructure à clé publique (PKI)

Une clé publique seule ne dit pas à qui elle appartient. Un **certificat numérique** (format X.509) lie une clé publique à une identité (un nom de site web, une personne, un appareil) et est signé par une **autorité de certification (CA)** qui s'en porte garante. Principaux champs : sujet et autres noms du sujet (subject alternative names), émetteur, période de validité (not before, not after), clé publique, numéro de série, algorithme de signature et usage de la clé.

La **PKI** regroupe tout ce qu'il faut pour émettre, approuver et révoquer des certificats :

| Élément | Rôle |
| --- | --- |
| CA racine | Sommet de la hiérarchie ; son certificat autosigné est préinstallé dans le magasin de confiance des systèmes d'exploitation et des navigateurs |
| CA intermédiaire (émettrice) | Signée par la CA racine ; émet les certificats des serveurs et des utilisateurs, pour que la clé de la racine reste hors ligne |
| Autorité d'enregistrement (RA) | Vérifie l'identité du demandeur avant que la CA émette le certificat |
| Demande de signature de certificat (CSR) | Demande créée avec la paire de clés du demandeur ; contient la clé publique, jamais la clé privée |
| Liste de révocation (CRL) et OCSP | Indiquent si un certificat a été révoqué avant son expiration, par exemple parce que sa clé privée a été volée |

Quand un navigateur se connecte en HTTPS, il vérifie la **chaîne de confiance** (certificat du serveur, CA intermédiaire, racine approuvée), que le nom correspond au site, que le certificat est dans sa période de validité et qu'il n'est pas révoqué. Tout échec produit un avertissement. Un certificat **autosigné** n'est pas approuvé par les autres systèmes, car aucune CA ne s'en porte garante : acceptable pour un laboratoire, pas pour un service public.

<!-- section: strong-weak | objectives: 1.4.2 -->
## Algorithmes forts et faibles

La solidité du chiffrement dépend de l'algorithme, de la **longueur de la clé** et de la mise en œuvre. Un algorithme devient faible quand des attaques ou la puissance de calcul permettent de le casser.

| Faible ou déconseillé | Pourquoi | À utiliser à la place |
| --- | --- | --- |
| DES | Clé de 56 bits, facile à casser par force brute | AES avec des clés de 128 ou 256 bits |
| 3DES (Triple DES) | Petit bloc de 64 bits ; le NIST l'interdit pour le chiffrement après 2023 | AES |
| RC4 | Flux de clé biaisé ; interdit dans TLS | AES-GCM, ChaCha20-Poly1305 |
| MD5, SHA-1 | Collisions réalisables en pratique | SHA-256 ou SHA-3 |
| Clés RSA de moins de 2048 bits | Sous la sécurité minimale du NIST (112 bits) | RSA de 2048 bits ou plus, ou ECC (par exemple une courbe de 256 bits) |
| SSL 2.0 et 3.0, TLS 1.0 et 1.1 | Versions de protocole dépréciées | TLS 1.2 ou TLS 1.3 |
| WEP, WPA avec TKIP | Chiffrement Wi-Fi cassé | WPA3, ou WPA2 avec AES (CCMP) |

L'ECC offre la même solidité que RSA avec des clés bien plus courtes, ce qui convient aux téléphones et aux objets connectés. Un algorithme fort reste inutile si la clé est faible, réutilisée ou mal protégée : la **gestion des clés** (génération, stockage, rotation, révocation) fait partie de la solidité.

<!-- section: data-states | objectives: 1.4.3 -->
## États des données et chiffrement approprié

| État | Où se trouvent les données | Risques | Protection appropriée |
| --- | --- | --- | --- |
| **Au repos** | Stockées : disques, clés USB, bases de données, sauvegardes, stockage cloud | Vol ou perte d'un appareil, sauvegarde volée, accès non autorisé au stockage | Chiffrement complet du disque (BitLocker sous Windows, FileVault sous macOS, LUKS sous Linux), bases de données et sauvegardes chiffrées, autorisations sur les fichiers |
| **En transit** | En déplacement sur un réseau : réseau local, Wi-Fi, internet | Écoute, homme du milieu, falsification | TLS (HTTPS), SSH, VPN IPsec ou TLS, WPA2 ou WPA3 |
| **En cours d'utilisation** | En cours de traitement en mémoire (RAM) et par le processeur d'une application | Lecture de la mémoire par un logiciel malveillant, hôte ou administrateur compromis | Informatique confidentielle (environnements d'exécution de confiance matériels), contrôle d'accès, protection des terminaux, moindre privilège |

Les données en cours d'utilisation sont les plus difficiles à protéger, car elles doivent être déchiffrées pour être traitées. Les données changent souvent d'état : un fichier lu sur un disque chiffré est en cours d'utilisation en mémoire, puis en transit quand il est envoyé par e-mail.

> **Piège d'examen.** Le chiffrement complet du disque protège un **ordinateur portable volé et éteint** ; il ne fait rien pour les données envoyées sur le réseau ni contre un logiciel malveillant qui s'exécute dans la session ouverte. Associez la protection à l'état nommé dans la question.

<!-- section: encrypted-protocols | objectives: 1.4.4 -->
## Protocoles qui utilisent le chiffrement

| Besoin | Protocole en clair (port) | Protocole chiffré (port) |
| --- | --- | --- |
| Web | HTTP (TCP 80) | HTTPS : HTTP sur TLS (TCP 443) |
| Ligne de commande à distance | Telnet (TCP 23) | SSH (TCP 22) |
| Transfert de fichiers | FTP (TCP 21), TFTP (UDP 69) | SFTP et SCP sur SSH (TCP 22) ; FTPS : FTP sur TLS (TCP 990 implicite, ou 21 avec TLS explicite) |
| Envoi d'e-mails | SMTP (TCP 25) | Soumission SMTP avec STARTTLS (TCP 587), ou TLS implicite (TCP 465) |
| Lecture d'e-mails | IMAP (TCP 143), POP3 (TCP 110) | IMAPS (TCP 993), POP3S (TCP 995) |
| Annuaire | LDAP (TCP 389) | LDAPS (TCP 636) |
| Supervision des équipements | SNMPv1 et v2c (UDP 161), chaîne de communauté en clair | SNMPv3 avec authentification et confidentialité (chiffrement) |
| Résolution de noms | DNS (UDP et TCP 53) | DNS over TLS (TCP 853), DNS over HTTPS (TCP 443) |
| VPN de site à site et d'accès à distance | — | IPsec : IKE (UDP 500, 4500 à travers le NAT) et ESP (protocole IP 50), qui chiffre ; VPN basés sur TLS (TCP 443) |
| Bureau à distance | — | RDP (TCP 3389), protégé par TLS |
| Sans fil | Réseau ouvert | WPA2 ou WPA3 |

**TLS** (Transport Layer Security) succède à SSL et protège HTTPS, SMTP, IMAP, LDAP, FTPS et de nombreux VPN ; TLS 1.3 est la version actuelle. Dans IPsec, le protocole **ESP** chiffre et authentifie les paquets, tandis qu'**AH** les authentifie sans les chiffrer.

> **Conseil d'examen.** Quand une question demande comment sécuriser un protocole en clair, la réponse est son remplaçant chiffré sur la même ligne : Telnet → SSH, HTTP → HTTPS, FTP → SFTP ou FTPS, SNMPv2c → SNMPv3.

<!-- section: key-points -->
## Points clés

- Authentification (qui vous êtes), autorisation (ce que vous pouvez faire), comptabilisation (ce que vous avez fait) ; l'authentification vient en premier.
- RADIUS : norme ouverte, UDP 1812 et 1813, ne masque que le mot de passe, combine authentification et autorisation ; TACACS+ : TCP 49, chiffre tout le corps, sépare les trois fonctions, pour l'administration des équipements.
- La MFA exige des facteurs de catégories différentes : savoir, posséder, être ; les clés FIDO2 et les clés d'accès résistent au phishing.
- NIST SP 800-63B-4 : longueur (15 seul, 8 avec MFA), listes de blocage, pas de changement périodique forcé, pas de règles de composition, pas d'indices.
- Symétrique = une clé partagée, rapide (AES) ; asymétrique = paire de clés (RSA, ECC) ; chiffrer avec la clé publique du destinataire, signer avec sa propre clé privée.
- Le hachage est à sens unique et prouve l'intégrité ; saler les empreintes des mots de passe ; MD5 et SHA-1 sont faibles, SHA-256 est actuel.
- Un certificat lie une clé publique à une identité, signé par une CA ; la confiance remonte la chaîne jusqu'à une racine approuvée ; CRL et OCSP signalent la révocation.
- Au repos : chiffrement du disque ; en transit : TLS, SSH, VPN ; en cours d'utilisation : informatique confidentielle.
