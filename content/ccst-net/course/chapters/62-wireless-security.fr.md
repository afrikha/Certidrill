Sur un routeur domestique ou de petit bureau, la sécurité sans fil se résume à quelques paramètres sur une seule page web : le mode de sécurité (WPA2 ou WPA3, Personal ou Enterprise), la phrase secrète et quelques fonctions à activer ou désactiver. L'examen vous demande de choisir le bon mode selon la situation, de reconnaître les options faibles ou obsolètes, et d'expliquer ce qui arrive aux clients quand les paramètres changent.

<!-- section: wpa-versions | objectives: 6.3.1 -->
## WEP, WPA, WPA2 et WPA3

| Mode de sécurité | Chiffrement | État actuel |
| --- | --- | --- |
| **WEP** | RC4 avec des clés statiques courtes | Cassé : la clé peut être retrouvée à partir du trafic capturé. À ne jamais utiliser |
| **WPA** | TKIP (toujours fondé sur RC4) | Correctif provisoire de l'époque WEP, obsolète. À ne jamais utiliser |
| **WPA2** | AES (CCMP), IEEE 802.11i | Acceptable avec une longue phrase secrète quand un appareil ne gère pas WPA3 |
| **WPA3** | AES (CCMP ou GCMP) | **Recommandé** ; obligatoire pour les appareils Wi-Fi CERTIFIED |

Ce que WPA3 apporte par rapport à WPA2 :

- **WPA3-Personal** remplace l'échange par clé prépartagée par **SAE** (Simultaneous Authentication of Equals). Avec WPA2-Personal, un attaquant qui capture une négociation de connexion peut essayer des mots de passe **hors ligne** à grande vitesse ; SAE résiste à cette attaque par dictionnaire hors ligne et assure la **confidentialité persistante** (forward secrecy) : une phrase secrète découverte plus tard ne déchiffre pas le trafic capturé auparavant.
- Les **trames de gestion protégées** (PMF, Protected Management Frames) sont obligatoires avec WPA3 : les fausses trames de gestion, comme de faux messages de déconnexion, sont rejetées.
- **WPA3-Enterprise** conserve l'authentification 802.1X et propose un mode **192 bits** facultatif pour les réseaux sensibles.

WPA2 n'est pas autorisé en **6 GHz** (Wi-Fi 6E et Wi-Fi 7) : un client qui se connecte en 6 GHz utilise WPA3 (ou Wi-Fi Enhanced Open). Un point d'accès peut quand même proposer un SSID en mode de transition WPA2/WPA3 qui utilise WPA2 en 2,4 et 5 GHz et WPA3 en 6 GHz : un client qui ne gère que WPA2 se connecte alors en 2,4 ou 5 GHz.

> **Piège d'examen.** « WPA2 avec TKIP », le mode mixte « WPA/WPA2 » et WEP ne sont jamais la réponse sûre. Entre AES et TKIP, choisissez AES ; entre WPA2 et WPA3, quand tous les appareils gèrent WPA3, choisissez WPA3.

<!-- section: personal-enterprise | objectives: 6.3.1 -->
## Choisir entre Personal et Enterprise

| | Personal | Enterprise |
| --- | --- | --- |
| Authentification | Une **phrase secrète partagée** par tous (WPA2 : clé prépartagée, PSK ; WPA3 : SAE) | Chaque utilisateur ou appareil a **ses propres identifiants** (nom d'utilisateur et mot de passe, ou certificat) via **802.1X** |
| Ce dont le routeur a besoin | Seulement la phrase secrète | L'adresse d'un **serveur RADIUS**, son port (UDP 1812) et un **secret partagé** entre le routeur et le serveur |
| Quand quelqu'un part | Changer la phrase secrète sur le routeur **et sur chaque appareil** | Désactiver ce seul compte (par exemple dans Active Directory) ; les autres ne sont pas touchés |
| Traçabilité | Impossible de distinguer les utilisateurs | Chaque connexion est journalisée par utilisateur |
| Usage type | Domicile, petit bureau, réseau invité | Réseau d'entreprise avec un annuaire et un serveur RADIUS |

La phrase secrète WPA2-Personal compte de 8 à 63 caractères ; choisissez-en une longue qui ne soit pas un mot du dictionnaire, car quiconque la connaît peut rejoindre le réseau.

| Situation | Mode |
| --- | --- |
| Domicile familial, quelques appareils | WPA3-Personal (ou mode de transition WPA2/WPA3 si un ancien appareil a besoin de WPA2) |
| Petit commerce, personnel et terminal de paiement, sans serveur | WPA3-Personal avec une longue phrase secrète, plus un réseau invité séparé |
| Entreprise de 300 employés avec Active Directory et un serveur RADIUS | WPA3-Enterprise (ou WPA2-Enterprise pour les clients plus anciens) |
| L'accès réseau de chaque utilisateur doit pouvoir être révoqué et journalisé individuellement | Enterprise |

> **Conseil d'examen.** « Enterprise » dans une réponse exige un serveur RADIUS. Si le scénario ne comporte aucun serveur d'authentification, la réponse réaliste est Personal avec une phrase secrète robuste, quelle que soit la taille apparente de l'entreprise.

<!-- section: home-router-setup | objectives: 6.3.1 -->
## Configurer un routeur domestique

Les paramètres se trouvent dans l'**interface web** du routeur, en général joignable à son adresse LAN (la passerelle par défaut des clients), avec les identifiants par défaut imprimés sur son étiquette. La CISA liste ces étapes sans fixer d'ordre ; un ordre courant, qui change d'abord le mot de passe administrateur pour que personne ne puisse se connecter au routeur avec les identifiants de l'étiquette depuis le réseau par défaut ouvert :

1. Connectez-vous par câble (ou au réseau par défaut), ouvrez une session et **changez le mot de passe administrateur par défaut**.
2. **Mettez à jour le micrologiciel** (firmware).
3. Dans les paramètres de sécurité sans fil, choisissez **WPA3-Personal**, ou le **mode de transition WPA2/WPA3** (mode mixte) si certains appareils ne gèrent pas WPA3 ; jamais WEP, WPA ou TKIP.
4. Saisissez une longue **phrase secrète**, et remplacez le **SSID** par défaut par un nom qui n'identifie ni le propriétaire ni le modèle du routeur.
5. **Désactivez WPS** (Wi-Fi Protected Setup) : sa méthode par code PIN peut être forcée par essais successifs et contourne la phrase secrète.
6. Créez un **réseau invité** pour les visiteurs et les appareils IoT, isolé du réseau principal.
7. Désactivez l'**administration à distance** depuis Internet sauf besoin, enregistrez les paramètres, puis reconnectez chaque client avec la nouvelle phrase secrète.

Le **mode de transition** permet aux clients WPA3 d'utiliser WPA3 pendant que les clients plus anciens se connectent en WPA2 sur le même SSID. C'est un outil de migration : pour les anciens clients, le réseau n'est pas plus robuste que WPA2 ; passez en WPA3 seul une fois qu'ils sont remplacés.

<!-- section: wireless-concepts | objectives: 6.3.1 -->
## Concepts de sécurité sans fil et résolution des problèmes

| Fonction | Vraie protection ? | Pourquoi |
| --- | --- | --- |
| Chiffrement robuste (WPA3, ou WPA2 avec AES) | **Oui** | Protège le trafic et contrôle qui se connecte |
| Masquer le SSID (pas de diffusion) | Non | Le nom apparaît toujours dans les trames de chaque client qui se connecte ; n'importe quelle capture sans fil le révèle |
| Filtrage des adresses MAC | Faible | Les adresses MAC circulent en clair et peuvent être copiées ; les téléphones utilisent des adresses MAC aléatoires (privées), ce qui casse les listes |
| Réseau invité avec isolation | Oui, pour la séparation | Les visiteurs accèdent à Internet mais pas aux ordinateurs ni aux imprimantes du réseau principal |
| Désactivation de WPS | Oui | Supprime un code PIN qui peut être deviné |
| Wi-Fi Enhanced Open | Partielle | Chiffre un réseau ouvert sans mot de passe (un café), mais n'authentifie personne |

Tickets typiques après une modification de sécurité :

| Symptôme | Cause probable et correction |
| --- | --- |
| Un ancien portable ne voit plus le réseau ou ne s'y connecte plus après le passage à WPA3 | Il ne gère pas WPA3 : utilisez le mode de transition, ou mettez à jour ou remplacez la carte |
| Un téléphone indique « mot de passe incorrect » après le changement de phrase secrète | Il garde l'ancienne phrase secrète enregistrée : oubliez le réseau et reconnectez-vous |
| Un client se connecte au réseau 2,4 ou 5 GHz mais jamais au réseau 6 GHz | La carte du client ne gère pas les 6 GHz (pas Wi-Fi 6E ou plus récent), ou le client ne gère que WPA2 |
| Les utilisateurs ne peuvent pas rejoindre le réseau Enterprise, le serveur RADIUS ne journalise rien | Mauvaise adresse de serveur sur le routeur, UDP 1812 bloqué, ou routeur que le serveur ne connaît pas comme client RADIUS (RFC 2865 : ses requêtes sont rejetées sans réponse) |

> **Piège d'examen.** Masquer le SSID et filtrer les adresses MAC sont des distracteurs quand la question demande le réglage qui sécurise réellement le réseau sans fil : la réponse est le mode de sécurité (WPA3, ou WPA2-AES) avec une phrase secrète robuste.

<!-- section: key-points -->
## Points clés

- WEP est cassé et WPA (TKIP) obsolète. WPA2 utilise AES. WPA3 ajoute SAE (résiste aux essais de mots de passe hors ligne, confidentialité persistante) et exige PMF ; WPA2 n'est pas autorisé en 6 GHz (WPA3 ou Enhanced Open ; un SSID en mode de transition ne garde WPA2 qu'en 2,4 et 5 GHz).
- Personal = une phrase secrète partagée (8 à 63 caractères en WPA2) ; Enterprise = identifiants par utilisateur via 802.1X et un serveur RADIUS (adresse, UDP 1812, secret partagé).
- Routeur domestique : mot de passe administrateur, micrologiciel, WPA3 ou mode de transition, longue phrase secrète, nouveau SSID, WPS désactivé, réseau invité, administration à distance désactivée.
- Le mode de transition sert à la migration ; les anciens clients restent en WPA2.
- Masquer le SSID et filtrer les adresses MAC ne sécurisent pas un réseau.
- Après une modification, les clients doivent oublier l'ancien réseau ; les clients sans WPA3 ont besoin du mode de transition.
