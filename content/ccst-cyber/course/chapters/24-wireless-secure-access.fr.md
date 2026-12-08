Un réseau sans fil de petit bureau ou de bureau à domicile (SoHo) est sécurisé avant tout par son réglage de chiffrement, pas en le cachant. Au-delà du point d'accès, les ACL, les pare-feu, les VPN et le contrôle d'accès au réseau (NAC) décident de qui atteint quoi. L'examen vous demande de choisir le bon mode de sécurité Wi-Fi, de reconnaître les protections faibles, de lire une ACL simple et de choisir la bonne technologie d'accès pour une exigence.

<!-- section: wireless-encryption | objectives: 2.4.2 -->
## Normes de chiffrement sans fil

| Norme | Chiffrement | Statut |
| --- | --- | --- |
| **WEP** | RC4 avec des clés statiques courtes | Cassé : la clé peut être retrouvée à partir du trafic capturé. À ne jamais utiliser |
| **WPA** | TKIP (toujours fondé sur RC4) | Correctif provisoire, obsolète. À ne jamais utiliser |
| **WPA2** | AES-CCMP (IEEE 802.11i) | Encore acceptable avec une longue phrase secrète, quand WPA3 n'est pas disponible |
| **WPA3** | AES (CCMP ou GCMP) | **À privilégier** : obligatoire pour les appareils Wi-Fi CERTIFIED |

Chaque génération WPA a deux modes :

- **Personal** : une seule phrase secrète partagée par tous. WPA2-Personal (PSK) permet à un attaquant de capturer une négociation et de deviner la phrase secrète **hors ligne** : une phrase courte tombe vite. **WPA3-Personal** utilise **SAE** (Simultaneous Authentication of Equals), qui résiste aux attaques par dictionnaire hors ligne et assure la **confidentialité persistante** (forward secrecy : une phrase secrète découverte plus tard ne déchiffre pas le trafic capturé auparavant).
- **Enterprise** : chaque utilisateur s'authentifie avec ses propres identifiants ou son certificat par **802.1X** et un serveur **RADIUS** ; retirer un utilisateur n'oblige pas à changer une clé partagée. WPA3-Enterprise ajoute un mode **192 bits** facultatif pour les réseaux sensibles.

WPA3 rend aussi obligatoires les **trames de gestion protégées** (PMF, Protected Management Frames), ce qui bloque les fausses trames de déconnexion. Le **mode de transition WPA3** (mode mixte WPA2+WPA3) permet aux anciens clients de se connecter en WPA2 ; ne l'utilisez que tant qu'il reste des appareils anciens. **Wi-Fi Enhanced Open** (OWE) chiffre les réseaux ouverts, comme le point d'accès d'un café, sans mot de passe, mais n'authentifie personne.

Désactivez **WPS** (Wi-Fi Protected Setup) : sa méthode par code PIN peut être forcée par essais successifs et contourne la phrase secrète.

> **Piège d'examen.** « WPA2 avec TKIP » ou « WPA/WPA2 mixte » n'est pas le choix sûr : TKIP est le chiffrement faible de l'époque WPA. La réponse la plus forte pour un SoHo est WPA3-Personal (SAE), ou WPA2 avec AES si un appareil ne gère pas WPA3.

<!-- section: ssid | objectives: 2.4.3 -->
## SSID

Le **SSID** est le nom du réseau sans fil, annoncé dans les balises (beacons) du point d'accès.

- **Changez le SSID par défaut** : un nom d'usine révèle la marque et le modèle du routeur, donc ses vulnérabilités connues et son mot de passe par défaut.
- **Masquer le SSID** (désactiver sa diffusion) **n'est pas un contrôle de sécurité** : le nom apparaît toujours dans les requêtes de sondage (probe requests) et les trames d'association de chaque client, si bien que n'importe quelle capture sans fil le révèle.
- Utilisez un **SSID invité distinct**, associé à son propre réseau avec un accès Internet uniquement et l'**isolation des clients** (les invités ne peuvent pas se joindre entre eux), et un SSID ou un réseau distinct pour les objets connectés.

<!-- section: mac-filtering | objectives: 2.4.1 -->
## Filtrage des adresses MAC

Le **filtrage des adresses MAC** n'autorise que les adresses MAC listées (liste d'autorisation) à rejoindre le point d'accès, ou bloque celles qui sont listées (liste de refus).

| Limite | Raison |
| --- | --- |
| Facile à contourner | Les adresses MAC circulent en clair dans chaque trame : un attaquant capture une adresse autorisée et la copie sur sa propre carte |
| Aucune confidentialité | Le filtrage ne chiffre rien ; sans WPA2 ou WPA3, le trafic reste lisible |
| Difficile à gérer | Chaque nouvel appareil doit être ajouté à la main ; les adresses MAC aléatoires (privées) des téléphones changent d'un réseau à l'autre |

> **Piège d'examen.** Quand une question demande le contrôle qui protège réellement un réseau sans fil SoHo, masquer le SSID et filtrer les adresses MAC sont des distracteurs. La réponse est un chiffrement fort avec une phrase secrète forte (WPA3, ou WPA2-AES).

<!-- section: soho-checklist | objectives: 2.4.1, 2.4.2, 2.4.3 -->
## Sécuriser un routeur sans fil SoHo

Ordre de configuration type d'un nouveau routeur SoHo :

1. S'y connecter par câble et **changer le mot de passe administrateur par défaut** (et le nom d'utilisateur si possible).
2. **Mettre à jour le micrologiciel** (firmware), puis activer les mises à jour automatiques si elles sont proposées.
3. Régler le mode de sécurité sur **WPA3-Personal** (ou WPA2-Personal avec AES) avec une phrase secrète longue et unique ; **désactiver WPS**.
4. **Renommer le SSID** sans information identifiante ; créer un **SSID invité** avec isolation des clients.
5. **Désactiver l'administration à distance** depuis Internet et **UPnP** sauf besoin, et supprimer les règles de redirection de port inutiles.
6. Ajouter éventuellement le filtrage MAC, puis sauvegarder la configuration.

<!-- section: acl | objectives: 2.5.1 -->
## Listes de contrôle d'accès (ACL)

Une **ACL** est une liste ordonnée d'instructions **permit** (autoriser) et **deny** (refuser) qu'un routeur, un commutateur ou un pare-feu applique aux paquets d'une interface, dans un sens (**in**, entrant, ou **out**, sortant).

- Les instructions sont vérifiées **de haut en bas** ; la **première correspondance** décide et le reste est ignoré. Placez les instructions précises avant les générales.
- Chaque ACL se termine par un **refus implicite** (implicit deny) : le trafic qui ne correspond à aucune instruction est rejeté. Une ACL composée uniquement d'instructions deny bloque tout.
- Les ACL **standard** (numéros 1 à 99 et 1300 à 1999) ne vérifient que l'adresse **source**. Les ACL **étendues** (100 à 199 et 2000 à 2699) vérifient le protocole, la source, la destination et les ports. Les ACL nommées fonctionnent de la même façon.
- Les ACL Cisco utilisent un **masque générique** (wildcard mask) : un bit à 0 doit correspondre, un bit à 1 est ignoré. `0.0.0.255` correspond à un `/24`, `host 192.0.2.10` (ou le masque `0.0.0.0`) à une seule adresse, `any` à tout.

Exemple : les utilisateurs de `192.168.10.0/24` peuvent joindre le serveur web `192.0.2.10` en HTTPS uniquement, ne peuvent joindre aucun autre hôte de `192.0.2.0/24`, et gardent le reste de leurs accès.

```text
R1(config)# access-list 110 permit tcp 192.168.10.0 0.0.0.255 host 192.0.2.10 eq 443
R1(config)# access-list 110 deny ip 192.168.10.0 0.0.0.255 192.0.2.0 0.0.0.255
R1(config)# access-list 110 permit ip any any
R1(config)# interface GigabitEthernet0/0/1
R1(config-if)# ip access-group 110 in
```

Sans la dernière ligne, le refus implicite bloquerait tout autre trafic. Appliquez une ACL près de la **source** du trafic qu'elle filtre, pour que les paquets indésirables ne traversent pas le réseau.

<!-- section: firewall | objectives: 2.5.2 -->
## Pare-feu

| Type | Décide selon | Remarque |
| --- | --- | --- |
| **Filtre de paquets** (sans état, une ACL) | Chaque paquet isolément : adresses, protocole, ports | Le trafic de retour a besoin de ses propres règles |
| **Pare-feu avec état** (stateful) | Les paquets **et la table d'état des connexions** | Le trafic de retour d'une connexion autorisée est autorisé automatiquement ; les paquets entrants non sollicités sont rejetés |
| **Pare-feu de nouvelle génération** (NGFW) | L'état plus les **applications, utilisateurs, URL, menaces** | Intègre IPS, filtrage d'URL, détection des logiciels malveillants |
| **Pare-feu d'applications web** (WAF) | Les requêtes HTTP vers une application web | Bloque l'injection et les attaques web similaires ; en général devant les serveurs |

Un pare-feu **réseau** protège un réseau à sa bordure ou entre des zones ; un pare-feu **basé sur l'hôte** (Windows Firewall, le pare-feu de macOS, `ufw` sous Ubuntu) protège un appareil où qu'il soit. Par défaut, Windows Firewall bloque le trafic entrant qui n'est ni sollicité ni autorisé par une règle, et autorise le trafic sortant.

> **Conseil d'examen.** Un pare-feu avec état est la réponse quand le trafic de retour doit être autorisé automatiquement tandis que les nouvelles connexions entrantes sont bloquées. Une simple ACL ne le peut pas, car elle ne suit pas les connexions.

<!-- section: vpn | objectives: 2.5.3 -->
## VPN

Un **VPN** construit un **tunnel** chiffré à travers un réseau non fiable comme Internet : confidentialité, intégrité et authentification des extrémités.

| Type | Relie | Technologie type |
| --- | --- | --- |
| **Site à site** | Deux réseaux, par leurs passerelles (routeurs ou pare-feu) ; les utilisateurs n'installent rien | IPsec |
| **Accès à distance** | L'appareil d'un utilisateur au réseau de l'organisation | Client VPN (par exemple Cisco Secure Client), IPsec ou TLS |
| **Sans client (SSL/TLS)** | Un navigateur vers des applications web internes par un portail | TLS sur TCP 443 |

- **IPsec** utilise IKE pour négocier les clés (UDP 500, et UDP 4500 quand une NAT se trouve sur le chemin) et **ESP** (protocole IP 50) pour chiffrer les paquets.
- Les **VPN TLS** utilisent TCP 443, qui traverse presque tous les pare-feu des réseaux d'hôtel ou invités.
- Le **tunnel complet** (full tunnel) fait passer tout le trafic de l'utilisateur par le VPN (inspecté par l'entreprise) ; le **tunnel partagé** (split tunnel) n'y fait passer que le trafic de l'entreprise, ce qui économise de la bande passante mais laisse le trafic Internet hors des contrôles de l'entreprise.

> **Piège d'examen.** Un VPN ne protège que les données **en transit**. Un ordinateur portable compromis connecté au VPN fait entrer le logiciel malveillant dans le réseau : c'est pourquoi l'accès VPN est souvent combiné à la MFA et aux contrôles de conformité (posture) du NAC.

<!-- section: nac | objectives: 2.5.4 -->
## Contrôle d'accès au réseau (NAC)

Le **NAC** décide si un appareil peut rejoindre le réseau, et avec quel accès, selon **qui** (l'identité de l'utilisateur et de l'appareil) et **dans quel état** (la posture : antivirus actif et à jour, correctifs installés, pare-feu activé, disque chiffré). Le produit NAC de Cisco est **Cisco Identity Services Engine** (ISE).

**802.1X** est la norme de contrôle d'accès par port sur les réseaux filaires et sans fil :

| Rôle | Appareil | Fonction |
| --- | --- | --- |
| **Supplicant** (demandeur) | L'appareil client | Envoie les identifiants de l'utilisateur ou de l'appareil (EAP) |
| **Authenticator** (authentificateur) | Le commutateur ou le point d'accès sans fil | Bloque le port sauf pour le trafic d'authentification, qu'il relaie au serveur |
| **Serveur d'authentification** | Un serveur RADIUS (par exemple Cisco ISE) | Vérifie les identifiants et la posture, renvoie la décision d'accès |

Les appareils sans supplicant 802.1X (imprimantes, caméras) peuvent utiliser **MAB** (MAC Authentication Bypass), qui authentifie par l'adresse MAC : c'est plus faible, donnez-leur donc un accès limité. Les invités peuvent passer par un **portail web**.

Résultats types : accès complet ; accès limité (un VLAN invités ou IoT) ; ou **mise en quarantaine** dans un réseau de remédiation où l'appareil peut seulement télécharger des mises à jour, avant d'être vérifié de nouveau.

<!-- section: key-points -->
## Points clés

- WEP est cassé et WPA (TKIP) est obsolète. WPA2 exige AES et une longue phrase secrète. WPA3 (SAE, confidentialité persistante, PMF obligatoire) est à privilégier. Le mode Enterprise utilise 802.1X et RADIUS. Désactivez WPS.
- Masquer le SSID et filtrer les adresses MAC ne sécurisent pas un réseau ; changez le SSID par défaut et utilisez un SSID invité avec isolation des clients.
- Configuration SoHo : mot de passe administrateur, micrologiciel, WPA3, SSID et réseau invité, administration à distance et UPnP désactivés.
- ACL : de haut en bas, première correspondance, refus implicite ; standard (source uniquement) ou étendue ; masques génériques ; appliquées en entrée ou en sortie d'une interface.
- Les pare-feu avec état suivent les connexions ; les NGFW ajoutent les applications et l'IPS ; les pare-feu d'hôte protègent un appareil partout.
- VPN : site à site ou accès à distance ; IPsec (IKE UDP 500/4500, ESP) ou TLS (TCP 443) ; tunnel complet ou partagé ; protège uniquement les données en transit.
- Le NAC vérifie l'identité et la posture ; rôles 802.1X : supplicant, authenticator, serveur d'authentification ; MAB pour les appareils sans supplicant ; quarantaine pour les appareils non conformes.
