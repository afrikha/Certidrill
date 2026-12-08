Chaque terminal exécute un système d'exploitation qui a ses propres comptes, autorisations, antimalware, pare-feu et ligne de commande. Un technicien de support doit savoir où se trouvent ces contrôles sous Windows, macOS et Linux, comment les vérifier, et comment les attaquants tentent d'obtenir plus de droits qu'on ne leur en a donné. La seconde moitié du chapitre présente les trois outils de terminal que l'examen cite pour collecter des informations de sécurité : `netstat` (connexions et ports en écoute), `nslookup` (résolution de noms) et `tcpdump` (capture de paquets).

<!-- section: os-security-features | objectives: 3.1.1 -->
## Sécurité de Windows, macOS et Linux en un coup d'œil

Les trois systèmes résolvent les mêmes problèmes avec des outils différents. L'examen attend que vous reconnaissiez le nom de chaque contrôle et la plateforme à laquelle il appartient.

| Contrôle | Windows | macOS | Linux |
| --- | --- | --- | --- |
| Comptes et droits d'administration | Comptes locaux ou de domaine ; les membres du groupe local Administrateurs sont administrateurs | Comptes standard et administrateur | `root` (UID 0) ; les utilisateurs ordinaires obtiennent des droits avec `sudo` |
| Invite d'élévation | Contrôle de compte d'utilisateur (UAC) | Demande du mot de passe administrateur | `sudo` demande le mot de passe de l'utilisateur lui-même |
| Antimalware | Microsoft Defender Antivirus (le « Windows Defender » des thèmes d'examen), dans l'application Sécurité Windows | XProtect (signatures intégrées), Gatekeeper (vérifie que les applications téléchargées sont signées et notarisées) | Non intégré ; un produit antimalware est installé quand la politique l'exige |
| Pare-feu de l'hôte | Windows Firewall (Pare-feu Windows) | Pare-feu applicatif (Réglages Système, Réseau, Coupe-feu) | Netfilter, géré avec `nftables`, `iptables`, `firewalld` ou `ufw` |
| Chiffrement du disque | BitLocker | FileVault | LUKS (dm-crypt) |
| Mises à jour | Windows Update | Mise à jour de logiciels | Gestionnaire de paquets (`apt`, `dnf`) |
| Journaux | Observateur d'événements (Event Viewer) | Application Console, `log show` | `/var/log/`, `journalctl` |
| Shell | Invite de commandes (`cmd.exe`), PowerShell | Terminal (`zsh` par défaut) | Terminal (`bash` sur la plupart des distributions) |

Le renforcement (hardening) d'un système d'exploitation suit partout les mêmes étapes : installer les mises à jour, supprimer ou désactiver les logiciels et services inutilisés, utiliser des comptes standard pour le travail quotidien, activer le pare-feu et l'antimalware, chiffrer le disque, exiger le verrouillage de l'écran, et garder une version du système qui reçoit encore des mises à jour de sécurité. Windows 10 a atteint sa fin de support le 14 octobre 2025 : un ordinateur sous Windows 10 ne reçoit plus de mises à jour de sécurité régulières et doit être mis à niveau ou remplacé.

> **Piège d'examen.** Un système d'exploitation qui n'est plus pris en charge est en soi une vulnérabilité, même à jour de son dernier correctif : les nouvelles failles ne seront jamais corrigées. « Installer les dernières mises à jour » ne règle pas le problème ; mettre à niveau ou isoler le système, si.

<!-- section: defender-host-firewall | objectives: 3.1.2 -->
## Microsoft Defender Antivirus et pare-feu basés sur l'hôte

**Microsoft Defender Antivirus** est intégré à Windows et apparaît dans l'application **Sécurité Windows**, sous **Protection contre les virus et menaces**. Ses principales fonctionnalités :

- **Protection en temps réel** : analyse les fichiers quand ils sont ouverts, téléchargés ou exécutés.
- **Protection fournie par le cloud** : envoie les métadonnées des éléments suspects à Microsoft pour obtenir rapidement un verdict sur les nouvelles menaces.
- **Mises à jour de la veille de sécurité** (security intelligence) : les définitions de signatures, mises à jour plusieurs fois par jour.
- **Protection contre les falsifications** (tamper protection) : bloque les modifications des paramètres de sécurité faites par un logiciel malveillant ou un outil non autorisé.
- **Analyses** : rapide, complète, personnalisée et Microsoft Defender Offline (voir le chapitre sur la suppression des logiciels malveillants).

Vérifications et actions en PowerShell (une invite élevée peut être nécessaire) :

```powershell
Get-MpComputerStatus          # protection status: real-time protection, signature age, last scans
Update-MpSignature            # download the latest security intelligence
Start-MpScan -ScanType QuickScan
Get-MpThreatDetection         # history of detections on this computer
```

Un **pare-feu basé sur l'hôte** filtre le trafic qui entre dans un ordinateur et qui en sort, avec des règles qui peuvent désigner un programme, pas seulement des adresses et des ports. Il protège un portable sur un réseau non fiable (hôtel, aéroport) et bloque le trafic entre hôtes d'un même sous-réseau, qui ne traverse jamais le pare-feu réseau.

**Windows Firewall** (le service s'affiche encore sous le nom Windows Defender Firewall) est activé par défaut. Par défaut, il **bloque le trafic entrant** sauf s'il répond à une connexion ouverte par l'ordinateur ou correspond à une règle d'autorisation, et **autorise le trafic sortant** sauf si une règle le bloque. Il applique l'un de trois **profils** selon le réseau : **Domaine** (un contrôleur de domaine est joignable), **Privé** (un réseau que l'utilisateur a marqué comme privé) et **Public** (tout autre réseau, le plus restrictif).

```powershell
Get-NetFirewallProfile | Format-Table Name, Enabled, DefaultInboundAction, DefaultOutboundAction
```

Sous Linux, `sudo ufw status verbose` (Ubuntu) ou `sudo firewall-cmd --list-all` (famille Red Hat) affiche les règles actives.

> **Piège d'examen.** Un pare-feu basé sur l'hôte filtre des connexions ; il ne trouve pas de logiciel malveillant dans les fichiers (c'est le rôle de l'antimalware). Et un pare-feu d'hôte ne remplace pas le pare-feu réseau : ce sont deux couches de la défense en profondeur.

<!-- section: cli-powershell | objectives: 3.1.3 -->
## Ligne de commande et PowerShell

La ligne de commande permet au technicien de vérifier rapidement de nombreux paramètres et d'automatiser ces vérifications par script. Windows dispose de deux shells : l'**Invite de commandes** (`cmd.exe`, commandes classiques comme `ipconfig`, `netstat`, `whoami`) et **PowerShell**, dont les commandes (cmdlets) suivent le modèle **Verbe-Nom** (`Get-Process`, `Get-LocalUser`) et renvoient des objets qu'on peut filtrer et trier. macOS et Linux utilisent un shell Unix (`zsh`, `bash`).

| Tâche | Invite de commandes | PowerShell | Linux / macOS |
| --- | --- | --- | --- |
| Qui suis-je, quels groupes et privilèges | `whoami /groups`, `whoami /priv` | `whoami /groups` | `id` |
| Lister les utilisateurs locaux | `net user` | `Get-LocalUser` | `cat /etc/passwd` |
| Lister les administrateurs | `net localgroup administrators` | `Get-LocalGroupMember -Group "Administrators"` | `getent group sudo` (Debian, Ubuntu) ou `getent group wheel` (famille Red Hat) |
| Lister les processus en cours | `tasklist` | `Get-Process` | `ps aux` |
| Configuration réseau | `ipconfig /all` | `Get-NetIPConfiguration` | `ip a` (Linux), `ifconfig` (macOS) |

Les commandes qui modifient le système demandent une élévation : **Exécuter en tant qu'administrateur** sous Windows, `sudo` sous Linux et macOS.

La **stratégie d'exécution** (execution policy) de PowerShell décide quels scripts peuvent s'exécuter : `Restricted` autorise les commandes individuelles mais aucun script ; `RemoteSigned` exige une signature approuvée sur les scripts téléchargés depuis Internet. La valeur par défaut dépend de l'édition de Windows et de la version de PowerShell : vérifiez-la avec `Get-ExecutionPolicy -List` au lieu de la supposer. Microsoft précise que ce n'est pas une frontière de sécurité mais une défense en profondeur : elle évite l'exécution accidentelle d'un script, et un utilisateur peut facilement la contourner. Les attaquants utilisent PowerShell parce qu'il est déjà installé et considéré comme fiable (« living off the land ») : son activité est donc journalisée et surveillée, pas seulement bloquée.

```powershell
Get-ExecutionPolicy -List
```

> **Conseil d'examen.** Quand une question demande quel outil permet d'automatiser une vérification de sécurité sur des ordinateurs Windows, la réponse est PowerShell (un script), pas une console graphique.

<!-- section: file-permissions | objectives: 3.1.4 -->
## Autorisations sur les fichiers et les répertoires

**Windows (NTFS).** Chaque fichier et dossier possède une liste de contrôle d'accès (ACL) dont les entrées accordent ou refusent des droits à des utilisateurs et à des groupes. Les autorisations de base sont **Contrôle total**, **Modification**, **Lecture et exécution**, **Affichage du contenu du dossier** (dossiers), **Lecture** et **Écriture**. Règles à retenir :

- Les autorisations sont **héritées** du dossier parent, sauf si l'héritage est désactivé.
- Un **Refuser** explicite l'emporte sur un Autoriser de même niveau.
- Quand un dossier est partagé sur le réseau, les **autorisations de partage** et les **autorisations NTFS** s'appliquent toutes les deux aux utilisateurs du réseau : le partage doit autoriser l'accès, et les autorisations NTFS des dossiers le restreignent à ce dont chaque utilisateur a besoin.

`icacls` affiche ou modifie les ACL. Dans sa sortie, des lettres indiquent les droits (`F` contrôle total, `M` modification, `RX` lecture et exécution, `R` lecture, `W` écriture) et `(I)` signale une entrée héritée ; `(OI)(CI)` signifie que l'entrée s'applique aux fichiers et aux sous-dossiers.

```text
C:\>icacls D:\Finance
D:\Finance BUILTIN\Administrators:(OI)(CI)(F)
           EXAMPLE\Finance-Staff:(OI)(CI)(M)
           EXAMPLE\Interns:(OI)(CI)(RX)
```

**Linux et macOS.** Chaque fichier a un propriétaire, un groupe et trois jeux d'autorisations : **propriétaire**, **groupe**, **autres**, chacun avec **r** (lecture, 4), **w** (écriture, 2) et **x** (exécution, 1 ; pour un répertoire, y entrer).

```bash
ls -l /var/log/auth.log
# -rw-r----- 1 syslog adm 48213 Dec  8 09:12 /var/log/auth.log
chmod 640 report.txt        # owner rw-, group r--, others ---
sudo chown alice:finance report.txt
```

`640` = propriétaire 6 (4+2, lecture et écriture), groupe 4 (lecture), autres 0 (rien). Le bit **setuid** fait s'exécuter un programme avec les droits de son propriétaire (par exemple `passwd` s'exécute en root) : un programme setuid appartenant à root et modifiable par les utilisateurs est un chemin d'élévation de privilèges.

Appliquez le **privilège minimum** : les utilisateurs ne reçoivent que les droits dont leur travail a besoin, l'accès en écriture aux données sensibles est limité à un groupe, et personne ne navigue sur le web ni ne lit ses e-mails avec un compte administrateur.

> **Piège d'examen.** Donner « Tout le monde : Contrôle total » ou faire `chmod 777` fait disparaître un problème en supprimant toute protection. La bonne correction accorde le droit précis (lecture, modification) au groupe précis qui en a besoin.

<!-- section: privilege-escalation | objectives: 3.1.5 -->
## Élévation de privilèges

L'**élévation de privilèges** consiste à obtenir des droits au-delà de ceux attribués à un compte. L'élévation **verticale** monte d'un niveau (un utilisateur standard devient administrateur ou root) ; l'élévation **horizontale** atteint un autre compte de même niveau (un utilisateur lit la boîte aux lettres d'un autre).

| Cause courante | Défense |
| --- | --- |
| Faille non corrigée du système d'exploitation ou d'un pilote | Appliquer rapidement les correctifs, garder une version prise en charge |
| Utilisateurs qui travaillent en administrateurs locaux | Comptes standard pour le travail quotidien ; comptes d'administration séparés ; UAC laissé actif |
| Autorisations faibles (programme de service ou script modifiable par les utilisateurs, binaire setuid, règle `sudo` trop large) | Privilège minimum sur les fichiers, les services et les règles `sudo` ; revue périodique |
| Même mot de passe d'administrateur local, réutilisé ou partagé, sur tous les ordinateurs | Un mot de passe unique et renouvelé par ordinateur (Windows LAPS) |
| Identifiants stockés ou mis en cache trouvés sur l'hôte | Hygiène des identifiants, MFA pour les accès d'administration |

Le **Contrôle de compte d'utilisateur (UAC)** exécute même les administrateurs avec des droits standard jusqu'à ce qu'une tâche demande une élévation : un administrateur voit une demande de consentement, un utilisateur standard doit saisir les identifiants d'un administrateur. Sous Linux, `sudo` exécute une commande en root et la journalise (dans `/var/log/auth.log` sur Debian et Ubuntu, `/var/log/secure` sur la famille Red Hat) ; `sudo -l` liste ce que l'utilisateur courant peut exécuter.

Signes d'élévation dans les journaux : un compte ajouté au groupe Administrateurs (événement de sécurité Windows 4732), des privilèges spéciaux attribués à l'ouverture de session d'un compte inattendu (4672), des échecs de `sudo` ou un utilisateur qui lance un shell root.

> **Piège d'examen.** L'élévation de privilèges suppose un point d'appui existant : l'attaquant a déjà un compte ou exécute du code sur l'hôte. Désactiver l'UAC ou donner les droits d'administration aux utilisateurs « pour réduire les tickets » supprime une barrière contre elle.

<!-- section: netstat | objectives: 3.2.1 -->
## netstat

`netstat` affiche les **connexions TCP** de l'ordinateur, les **ports sur lesquels il écoute** et des statistiques. Un technicien s'en sert pour repérer un port en écoute inattendu (une porte dérobée) ou une connexion établie vers une adresse inconnue (un logiciel malveillant qui contacte son serveur).

| Option Windows | Affiche |
| --- | --- |
| `-a` | Toutes les connexions et les ports TCP et UDP en écoute |
| `-n` | Adresses et ports sous forme numérique (pas de résolution de noms, plus rapide) |
| `-o` | L'identifiant de processus (PID) propriétaire de chaque connexion |
| `-b` | Le nom de l'exécutable (échoue sans droits suffisants : lancer en mode élevé) |
| `-r` | La table de routage (comme `route print`) |
| `-s` | Les statistiques par protocole |

```text
C:\>netstat -ano
Active Connections

  Proto  Local Address          Foreign Address        State           PID
  TCP    0.0.0.0:135            0.0.0.0:0              LISTENING       1040
  TCP    0.0.0.0:3389           0.0.0.0:0              LISTENING       1288
  TCP    192.168.1.25:49832     203.0.113.66:4444      ESTABLISHED     6120
  UDP    0.0.0.0:5353           *:*                                    2216
```

Lecture : `LISTENING` sur `0.0.0.0:3389` signifie que le Bureau à distance accepte des connexions sur toutes les interfaces ; la connexion `ESTABLISHED` du port local 49832 vers 203.0.113.66 port 4444 est suspecte (port distant inhabituel) ; son PID 6120 mène au programme dans le Gestionnaire des tâches ou avec `tasklist /FI "PID eq 6120"`. Autres états : `SYN_SENT` (connexion en cours d'ouverture), `TIME_WAIT` et `CLOSE_WAIT` (fermeture).

Sous Linux, `netstat` (net-tools) est souvent remplacé par `ss` : `ss -tulpn` liste les sockets TCP et UDP en écoute avec leur processus. PowerShell propose `Get-NetTCPConnection`.

> **Conseil d'examen.** Pour savoir **quel programme** possède une connexion suspecte sous Windows, ajoutez `-o` (PID) ou `-b` (exécutable). `-n` seul ne fait que supprimer la résolution de noms.

<!-- section: nslookup | objectives: 3.2.2 -->
## nslookup

`nslookup` interroge des serveurs DNS. Il confirme l'adresse vers laquelle un nom est résolu, le serveur DNS qu'utilise l'ordinateur, et si un domaine suspect est résolu.

```text
C:\>nslookup www.example.com
Server:  dns1.corp.example.com
Address:  10.0.0.53

Non-authoritative answer:
Name:    www.example.com
Address:  198.51.100.10
```

Les deux premières lignes nomment le serveur DNS qui a répondu : si un portable y affiche un serveur inconnu, ses paramètres DNS ont pu être modifiés par un logiciel malveillant ou par un serveur DHCP pirate. **Non-authoritative answer** (réponse ne faisant pas autorité) signifie que la réponse vient du cache d'un résolveur, pas du serveur responsable de la zone.

| Besoin | Commande |
| --- | --- |
| Interroger un serveur DNS précis (comparer les réponses) | `nslookup www.example.com 198.51.100.53` |
| Demander un type d'enregistrement | `nslookup -type=MX example.com` (serveurs de messagerie), `-type=AAAA` (IPv6), `-type=TXT` |
| Recherche inverse d'une adresse | `nslookup 198.51.100.10` |
| Mode interactif | `nslookup`, puis `server 198.51.100.53`, `set type=MX`, des noms, `exit` |

Erreurs courantes : **Nonexistent domain** (le nom n'existe pas), **timed out** ou **No response from server** (le serveur DNS est injoignable). Si un même nom donne une adresse différente selon le résolveur de l'entreprise et un résolveur public de confiance, soupçonnez un empoisonnement DNS ou un résolveur falsifié. `nslookup` envoie ses requêtes à un serveur DNS : il ne montre donc pas les entrées du fichier `hosts` local, que le client DNS de Windows charge dans son cache (`ipconfig /displaydns` les affiche). Si `ping` ou le navigateur joint une adresse que `nslookup` ne renvoie pas, soupçonnez un fichier `hosts` modifié.

> **Piège d'examen.** `nslookup` ne teste que le DNS. Il ne vérifie pas que le serveur web répond : une réponse correcte avec un site injoignable oriente vers le routage, le pare-feu ou le serveur, pas vers le DNS.

<!-- section: tcpdump | objectives: 3.2.3 -->
## tcpdump

`tcpdump` est un outil de **capture de paquets** en ligne de commande pour Linux et macOS (Wireshark en est l'équivalent graphique et lit les mêmes fichiers). La capture demande les droits root et, sur un réseau commuté, une position par laquelle le trafic passe (l'hôte lui-même, un port SPAN ou un tap).

| Option ou filtre | Effet |
| --- | --- |
| `-i eth0` | Capturer sur cette interface (`-D` liste les interfaces) |
| `-n` | Ne pas résoudre les adresses et les ports en noms |
| `-c 100` | S'arrêter après 100 paquets |
| `-w file.pcap` | Écrire les paquets bruts dans un fichier pour une analyse ultérieure (Wireshark) |
| `-r file.pcap` | Lire une capture enregistrée |
| `host 192.168.1.25`, `port 53`, `tcp`, `udp` | Filtres de capture, combinés avec `and`, `or`, `not` |

```bash
sudo tcpdump -i eth0 -n -c 20 port 53
```

```text
10:15:02.123456 IP 192.168.1.25.53211 > 10.0.0.53.53: 4521+ A? www.example.com. (33)
10:15:02.130211 IP 10.0.0.53.53 > 192.168.1.25.53211: 4521 1/0/0 A 198.51.100.10 (49)
```

Chaque ligne indique l'heure, l'adresse et le port source, `>`, l'adresse et le port de destination, puis le détail du protocole : ici une requête DNS pour l'enregistrement A de `www.example.com` et sa réponse. Pour TCP, `Flags [S]` est un SYN, `[S.]` un SYN-ACK, `[R]` une réinitialisation et `[P.]` des données poussées.

Une capture contient tout ce qui traverse l'interface, y compris d'éventuels mots de passe et données personnelles : ne capturez qu'avec une autorisation, filtrez sur ce dont vous avez besoin et protégez le fichier.

> **Conseil d'examen.** `netstat` montre **quelles connexions existent** sur cet hôte ; `tcpdump` montre **les paquets eux-mêmes** ; `nslookup` montre **vers quoi un nom est résolu**. Associez l'outil à la question posée.

<!-- section: key-points -->
## Points clés

- Windows : UAC, Microsoft Defender Antivirus, Windows Firewall, BitLocker, Observateur d'événements. macOS : Gatekeeper, XProtect, pare-feu applicatif, FileVault. Linux : `sudo`, Netfilter (`nftables`, `ufw`, `firewalld`), LUKS, `/var/log`.
- Un système qui n'est plus pris en charge (Windows 10 depuis le 14 octobre 2025) ne reçoit plus de correctifs : le mettre à niveau ou l'isoler.
- Windows Firewall : activé par défaut, entrant bloqué sauf sollicité ou autorisé, sortant autorisé ; profils Domaine, Privé, Public.
- Les cmdlets PowerShell suivent le modèle Verbe-Nom et se scriptent ; la stratégie d'exécution n'est pas une frontière de sécurité.
- NTFS : héritage, le Refuser explicite l'emporte, les autorisations de partage et NTFS s'appliquent toutes les deux sur le réseau. Linux : propriétaire/groupe/autres, r=4 w=2 x=1, `chmod 640`. Privilège minimum, jamais « Tout le monde : Contrôle total » ni 777.
- Élévation de privilèges : verticale (vers administrateur) ou horizontale (vers un pair) ; défenses : correctifs, comptes standard, UAC, privilège minimum, mots de passe d'administrateur local uniques.
- `netstat -ano` liste les connexions avec leur PID ; `nslookup` teste les réponses et les serveurs DNS ; `tcpdump -i -n -c -w -r` capture des paquets avec des filtres comme `host` et `port`.
