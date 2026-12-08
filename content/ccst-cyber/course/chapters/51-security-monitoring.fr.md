La plupart des attaques laissent des traces dans les journaux et le trafic réseau bien avant que quelqu'un remarque les dégâts. La surveillance de la sécurité collecte ces traces, les transforme en alertes et permet à un analyste de décider vite si quelque chose ne va pas et qui doit être prévenu. L'examen demande ce que font un SIEM et un SOAR, quelle source de données montre quoi, comment reconnaître un événement suspect dans un journal ou une capture, et quand un technicien de support doit procéder à une escalade.

<!-- section: siem-soar | objectives: 5.1.1 -->
## Rôle du SIEM et du SOAR

Un système **SIEM** (security information and event management, gestion des informations et des événements de sécurité) centralise les données de sécurité et les transforme en alertes :

| Fonction du SIEM | Ce qu'elle fait |
| --- | --- |
| Collecte | Reçoit les journaux des pare-feu, serveurs, terminaux, applications et services cloud (syslog, agents, API) |
| Normalisation | Analyse chaque format pour en extraire des champs communs (heure, source, utilisateur, action) |
| Corrélation | Relie des événements de sources différentes par des règles : « 10 échecs d'ouverture de session, puis une réussite, depuis la même adresse » |
| Alertes et tableaux de bord | Déclenche une alerte quand une règle correspond ; affiche les tendances dans une interface unique |
| Conservation et recherche | Garde les événements pour l'investigation et la conformité ; permet à l'analyste de chercher dans le passé |
| Rapports | Produit des rapports de conformité et d'activité |

Une plateforme **SOAR** (security orchestration, automation and response, orchestration, automatisation et réponse de sécurité) agit sur les alertes :

| Fonction du SOAR | Ce qu'elle fait |
| --- | --- |
| Orchestration | Relie les outils de sécurité (SIEM, pare-feu, protection des terminaux, messagerie, gestion des tickets, renseignement sur les menaces) par des intégrations |
| Automatisation | Exécute des **playbooks** : des enchaînements d'actions prédéfinis qui démarrent sur une alerte |
| Réponse et gestion des dossiers | Suit chaque incident comme un dossier, avec ses preuves, ses actions et les notes de l'analyste |

Exemple de playbook d'hameçonnage : le SOAR reçoit un e-mail signalé, en extrait les liens et les pièces jointes, les compare au renseignement sur les menaces, cherche quelles autres boîtes aux lettres ont reçu le même message, le supprime, bloque le domaine de l'expéditeur et n'ouvre un ticket pour un analyste que si un élément malveillant a été trouvé.

> **Piège d'examen.** Le SIEM **collecte et corrèle** pour détecter ; le SOAR **automatise la réponse**. « Corréler des événements de nombreuses sources en une seule alerte », c'est un SIEM ; « bloquer automatiquement l'adresse et ouvrir un ticket quand l'alerte se déclenche », c'est un SOAR. Aucun des deux ne remplace le jugement de l'analyste sur les cas inhabituels.

Le portefeuille de sécurité de Cisco comprend Splunk, un SIEM très répandu, depuis que Cisco a racheté l'entreprise en 2024.

<!-- section: network-data | objectives: 5.1.2 -->
## Surveiller les données réseau

Chaque source de données répond à des questions différentes :

| Source | Montre | Limite |
| --- | --- | --- |
| Capture de paquets (tcpdump, Wireshark) | Le contenu complet du trafic : en-têtes et charge utile | Volume énorme ; les charges utiles chiffrées sont illisibles |
| Flux réseau (NetFlow, IPFIX) | Qui a communiqué avec qui, quand, sur quels ports, combien d'octets | Aucune charge utile |
| Journaux de pare-feu | Les connexions autorisées et bloquées | Peu de détails sur ce qui a été fait |
| Journaux du proxy et du DNS | Les sites web et domaines demandés par chaque hôte | Seulement le trafic qui passe par eux |
| Journaux d'authentification | Ouvertures de session, échecs, verrouillages, utilisation de privilèges | Il faut les corréler pour repérer des schémas |
| Alertes d'IDS et d'IPS | Le trafic qui correspond à des signatures d'attaque ou à des anomalies | Faux positifs ; à valider |
| Journaux des terminaux (journaux d'événements Windows, syslog, antivirus) | Processus, services, ouvertures de session, détections de logiciels malveillants sur un hôte | Un hôte à la fois, sauf s'ils sont centralisés |

Les messages syslog portent une gravité de 0 à 7 (RFC 5424) : 0 Emergency, 1 Alert, 2 Critical, 3 Error, 4 Warning, 5 Notice, 6 Informational, 7 Debug. Plus le nombre est bas, plus l'événement est grave.

Le journal d'authentification d'un serveur Linux montre une attaque par devinette de mots de passe qui finit par réussir :

```text
Dec  8 02:14:07 web01 sshd[2114]: Failed password for invalid user admin from 203.0.113.45 port 51544 ssh2
Dec  8 02:14:09 web01 sshd[2114]: Failed password for invalid user admin from 203.0.113.45 port 51544 ssh2
Dec  8 02:14:12 web01 sshd[2117]: Failed password for root from 203.0.113.45 port 51550 ssh2
Dec  8 02:15:40 web01 sshd[2131]: Accepted password for deploy from 203.0.113.45 port 51562 ssh2
```

La même adresse externe essaie plusieurs noms de compte en pleine nuit, puis ouvre une session sous `deploy` : la dernière ligne transforme une tentative bruyante en compromission probable.

Une capture du trafic DNS d'un poste de travail :

```bash
sudo tcpdump -n -i eth0 udp port 53
```

```text
10:02:11.204511 IP 10.10.5.23.53012 > 10.10.0.2.53: 31211+ A? a9f3kq2x7v.example.com. (40)
10:02:11.731044 IP 10.10.5.23.53013 > 10.10.0.2.53: 4417+ A? m2p8zt5w1c.example.com. (40)
10:02:12.250918 IP 10.10.5.23.53014 > 10.10.0.2.53: 52930+ A? x7r4bn9e3h.example.com. (40)
```

Un hôte demande toutes les demi-secondes des noms d'apparence aléatoire sous le même domaine : c'est le comportement d'un logiciel malveillant qui cherche son serveur de commande et de contrôle, ou de données cachées dans des requêtes DNS. L'option `-n` garde les adresses sous forme numérique, pour que tcpdump n'envoie pas lui-même de requêtes DNS.

<!-- section: suspicious-events | objectives: 5.1.3 -->
## Identifier les événements suspects et procéder à l'escalade

Suspect signifie **différent de la référence** (baseline) : ce qui est normal pour cet utilisateur, cet hôte et ce moment. Signes typiques :

| Événement | Pourquoi il est suspect |
| --- | --- |
| Nombreux échecs d'ouverture de session, puis une réussite (événement Windows 4625, puis 4624) | Une devinette de mot de passe qui a fonctionné |
| Échecs de connexion (4625) répartis sur de nombreux comptes depuis une même source, chaque compte restant sous le seuil de verrouillage | Pulvérisation de mots de passe (password spraying), qui évite volontairement les verrouillages |
| Nouveau compte administrateur, ou compte ajouté au groupe Administrateurs (événements 4720, 4732) | Persistance ou élévation de privilèges |
| Journal de sécurité effacé (événement 1102) | Effacement des traces |
| Ouverture de session à 3 h du matin depuis un autre pays pour un employé de bureau | Identifiants volés |
| Un poste de travail qui envoie des gigaoctets vers une adresse externe inconnue | Exfiltration de données |
| Antivirus désactivé, service inconnu installé | Logiciel malveillant qui s'installe |

Chaque alerte est triée :

| Verdict | Signification |
| --- | --- |
| Vrai positif | Une alerte, et l'activité est réellement malveillante |
| Faux positif | Une alerte, mais l'activité est légitime |
| Vrai négatif | Aucune alerte, et rien de malveillant ne s'est produit |
| Faux négatif | Aucune alerte, mais une attaque a eu lieu : le cas le plus dangereux |

**Quand procéder à l'escalade.** Un technicien de support ou un analyste de premier niveau suit le playbook et transmet à l'équipe de réponse aux incidents (ou au niveau suivant) quand un incident est confirmé ou probable, quand un serveur critique ou un compte à privilèges est concerné, quand plusieurs hôtes sont touchés, quand des données ont pu quitter l'organisation, ou quand la réponse exige plus d'autorité qu'il n'en a. La publication NIST SP 800-61 Rev. 2 propose de prioriser les incidents selon l'impact fonctionnel (de nul à élevé), l'impact sur l'information (aucun ; atteinte à la vie privée ou atteinte aux informations propriétaires quand des informations personnelles ou propriétaires ont été consultées ou exfiltrées ; perte d'intégrité quand des informations sensibles ont été modifiées ou supprimées) et l'effort de récupération (de courant à irrécupérable). Si personne ne répond, la procédure d'escalade indique combien de temps attendre (la SP 800-61 donne environ 15 minutes en exemple) avant d'appeler le niveau supérieur.

Lors de l'escalade, notez dans le ticket ce qui a été vu, quand, sur quels hôtes, et ce qui a déjà été fait.

> **Piège d'examen.** Le rôle du technicien de premier niveau est de **détecter, documenter et transmettre**, pas d'enquêter seul ni de « nettoyer ». Réinstaller, supprimer des fichiers ou éteindre la machine avant la décision de l'équipe de réponse détruit des preuves. L'isolement de l'hôte ne se fait que si le playbook le permet.

<!-- section: key-points -->
## Points clés

- SIEM : collecte, normalise, corrèle, alerte, conserve les journaux pour la recherche et la conformité. SOAR : orchestre les outils et automatise la réponse avec des playbooks et la gestion des dossiers.
- Les captures de paquets montrent le contenu ; les flux montrent qui a communiqué avec qui et combien ; les journaux montrent les actions sur les pare-feu, proxys, DNS, serveurs et terminaux.
- Les gravités syslog vont de 0 (Emergency) à 7 (Debug).
- Suspect = écart par rapport à la référence : échecs puis réussite, verrouillages, nouveaux administrateurs, journaux effacés, horaires inhabituels, gros transferts sortants, noms DNS aléatoires.
- Les faux négatifs sont les plus dangereux ; les faux positifs font perdre du temps.
- Transmettre les incidents confirmés ou probables, les actifs critiques, les comptes à privilèges, les hôtes multiples ou les pertes de données possibles ; tout documenter et ne pas détruire de preuves.
