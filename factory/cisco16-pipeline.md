# Cisco wave 16 — 350-501 SPCOR and 300-510 SPRI (CCNP Service Provider)

Set up on 2026-12-23, during the correction passes of wave 15, on the owner's instruction "continue avec la vague suivante, ne t'arrête plus, ne fais plus attention aux crédits". Choice: the next two exams of the order in `factory/reports/R-cisco-19.md`, section 4. SPCOR is the core exam of CCNP Service Provider and SPRI its routing concentration: together they give the whole certification.

## Decisions
- Same choices as the previous waves (owner, 2026-12-07): realistic mock exams (bank ≈ questionCount max × 10 × 1.05), pass threshold 80 % (Cisco publishes pass/fail only), all or nothing, types single/multi/dragdrop/ordering, English only.
- Version: the one confirmed by R-cisco-32 (SPCOR) and R-cisco-33 (SPRI). Both exams are at v1.1 since 2024-09-20 and Cisco reviews the track each year: if a new version or a retirement is announced, change the choice before the architect step.
- No commercial AI model name in the content.
- An answer never rests on a deduction about a product: the deciding fact is on an official page, or in the stem.
- At most 10 agents at once, wave 15 included. A pull request is opened only when the owner asks for it.

## Runs
| Run | Result |
|---|---|
| Orchestrator | wave 16 set up |
| Orchestrator (tâches R) | tâches R-cisco-32 et R-cisco-33 écrites |
| R-cisco-33 (SPRI) | v1.1 seule version (depuis le 20/09/2024), 90 min, anglais seulement, 77 objectifs ; IOS XR 26.4.1 actuel ; phantom RP sans page Cisco ; un écart de lecture sur www.cisco.com ; à revérifier avant publication (trimestre de publication de la filière) |
| R-cisco-32 (SPCOR) | v1.1 seule version (depuis le 20/09/2024), 120 min, anglais seulement ; « BGP prefix suppression » et « Traceback » non définis par Cisco ; PBB et Telnet retirés d'IOS XR ; chemins ETSI, IEEE, O-RAN et 3GPP ajoutés ; deux écarts de lecture sur www.cisco.com |
| A-spri | 4 domaines, 77 objectifs, 36 chapitres (dont 00 ; deux chapitres scindés par l'orchestrateur), banque de 683 prévue ; RPKI : comportement par défaut différent entre IOS XR et IOS XE ; plusieurs pages IOS XR à ouvrir avant d'écrire |
| A-spcor | 5 domaines, 99 objectifs, 44 chapitres (dont 00), banque de 1 103 prévue ; LPTS actif sans configuration mais débits réglables ; une lecture www.cisco.com non isolée |
| C-spri-9 (46 à 49) | 4 chapitres ; plusieurs couleurs sur IOS XR non documentées : le nommer d'après la RFC 9256 ou IOS XE ; une lecture www.cisco.com non isolée |
| C-spcor-1 (00, 11 à 13) | 4 chapitres (vocabulaire, IOS XR, accès, 5G, optique) ; une lecture www.cisco.com non isolée |
| C-spri-1 (00, 11 à 13) | 4 chapitres (OSPF, IS-IS) ; une lecture www.cisco.com non isolée |
| C-spri-3 (18, 19, 110, 111) | 4 chapitres (FlowSpec, transition IPv6) ; une lecture www.cisco.com non isolée |
| C-spri-6 (31 à 34) | 4 chapitres (RPL) ; deux lectures www.cisco.com non isolées |
| C-spri-8 (42 à 45) | 4 chapitres (unified MPLS, RSVP-TE, segment routing, TI-LFA) ; aucun écart |
| C-spri-5 (22 à 25) | 4 chapitres (multicast) ; une lecture www.cisco.com non isolée |
| C-spri-2 (14 à 17) | 4 chapitres (réflecteurs, annonces BGP, communautés, sécurité BGP) ; deux lectures www.cisco.com non isolées |
| C-spri-4 (112 à 114, 21) | 4 chapitres (BFD, NSF, LFA, BGP PIC, IGMP et MLD) ; une lecture www.cisco.com non isolée |
| C-spri-7 (35 à 37, 41) | 4 chapitres (expressions régulières, manipulation IGP et BGP, LDP) ; une correction reportée au chapitre 32 ; deux lectures www.cisco.com non isolées ; cours SPRI complet (36 chapitres) |
| C-spcor-7 (32 à 35) | 4 chapitres (unified MPLS et OAM, TE et FRR, segment routing, politiques SR et PCE) ; aucun écart |
| C-spcor-4 (23 à 26) | 4 chapitres (OSPF, sessions BGP, politiques) ; une lecture www.cisco.com non isolée |

## Review / FIX notes
- spri 46 à 49 (rapport C-spri-9, « Doubts ») : aucune question sur le choix entre plusieurs couleurs sur IOS XR seul (RFC 9256 ou IOS XE à nommer), sur le mot `name` d'une affinité, sur la commande de disjonction stricte, sur l'annonce des SRLG par IS-IS pour SR-TE ni sur la limite de saut par défaut de l'en-tête SRv6 ; donner la preuve dans l'énoncé pour Tree SID et pour les pannes SRv6 ; H.Insert.Red est propre à l'implémentation, pas à la RFC 8986.
- spcor 11 à 13 (rapport C-spcor-1, « Doubts ») : aucune question sur le type de VPN (EVPN ou L3VPN) d'un segment xHaul, un délai de fronthaul, le délai par défaut de `commit confirmed`, l'en-tête de `show configuration failed`, le stockage de la configuration au redémarrage ou les plateformes qui gardent le plan d'administration.
- spri 11 à 13 (rapport C-spri-1, « Doubts ») : aucune question sur la route de rejet d'un `range` OSPF sur IOS XR, sur le coût par défaut d'un `area range` sur IOS XE (donner `cost`), sur `set-attached-bit` contre `attached-bit send always-set`, sur le mode de topologie IPv6 par défaut d'IOS XE (montrer la configuration) ni sur le nombre d'aires d'un routeur IS-IS.
- spri 18, 19, 110, 111 (rapport C-spri-3, « Doubts ») : FlowSpec selon les RFC 8955 et 9117 (à citer), `local-install` donné dans l'énoncé ; aucune question sur le décompte de maximum-prefix avant ou après la politique, la commande `clear` de l'amortissement, l'étiquette 6PE choisie par IOS XR, le NAT64 (ICMP, VRF, FTP), l'ACL-based forwarding quand aucun prochain saut n'est actif ; permissions implicites de Neighbor Discovery écrites dans l'énoncé ; exemple MAP-T en /56 : IOS XE seulement.
- spri 31 à 34 (rapport C-spri-6, « Doubts ») : donner le sens des valeurs de `route-type is` dans l'énoncé ; aucune question sur les ensembles de tags, les entrées `ge` inférieures à la longueur du masque, les masques génériques dans un prefix-set, `ospf cost` contre `ospf-metric`, ni le moment exact (ligne ou commit) où l'attachement est refusé.
- spri 42 à 45 (rapport C-spri-8, « Doubts ») : BGP-free core sans page Cisco (RFC 4364 et 3032 ; demander la perte du trafic, pas le traitement exact du paquet par le routeur sans étiquette) ; aucune question sur l'indice des départages LFA et TI-LFA, le gagnant entre deux préfixes de même indice, l'étape où MaxFlow fait échouer un tunnel ; protection du trafic LDP par TI-LFA : nommer IOS XE et OSPF.
- spri 22 à 25 (rapport C-spri-5, « Doubts ») : table RPF multicast séparée d'IOS XR sans routes BGP unicast : déduit, donc règle à mettre dans l'énoncé ; priorité par défaut d'un RP candidat différente selon les systèmes : valeur dans l'énoncé ; aucune question sur `ssm range` (ajout ou remplacement), PIM anycast RP en IPv4, les arbres pris par mLDP in-band, BIDIR avec anycast RP ; phantom RP : deux questions au plus.
- spri 14 à 17 (rapport C-spri-2, « Doubts » et « Notes for the question writers ») : validation d'origine sur IOS XR : la configuration (`validation enable`, `use validity`) toujours donnée dans l'énoncé, les pages Cisco divergent sur le défaut ; aucune question sur l'absence de politique entre membres d'une confédération, sur `Not advertised to any peer` comme seule preuve, sur les rôles BGP d'IOS XE ou un nom d'algorithme TCP-AO ; les `set community` et communautés bien connues sur IOS XR : règle dans l'énoncé.
- spri 112 à 114 et 21 (rapport C-spri-4, « Doubts ») : intervalle BFD dans l'énoncé ; pas de temps de détection echo sur un agrégat ; LFA et départages : un candidat gagnant sur tous les critères, ou l'ordre donné, jamais une priorité ; PIC core : comportement ou IOS XE, jamais une commande IOS XR ; version MLD et intervalles IGMP dans l'énoncé ; aucune question sur best external avec un réflecteur IOS XE ni sur une plateforme.
- spri 35 à 37 et 41 (rapport C-spri-7, « Doubts ») : ne pas tester `route-policy` contre `policy` dans `propagate`, un tag à l'attachement de fuite IS-IS sur IOS XR, l'orthographe de l'option exacte de `match community`, l'expression régulière sur un chemin de confédération ; niveau IS-IS dans l'énoncé pour une redistribution ; `mpls oam` désactivé par défaut : dans l'énoncé ; `set community` sans `additive` garde les communautés bien connues sur IOS XR (corrigé au chapitre 32).
- spcor 32 à 35 (rapport C-spcor-7, « Doubts ») : `mpls oam` : interroger seulement sur le routeur qui lance le test ; donner la légende des codes de LSP ping et nommer le système ; RSVP : étiquettes portées par Resv, pas « quel message réserve » ; réservation sans limitation du trafic réel : dans l'énoncé ; aucune question sur les 50 ms, `next-hop-self all` contre `enforce-modifications` sur IOS XE, le gagnant entre deux préfixes de même indice, le port PCEP ou les temporisations de panne du PCE.
- spcor 23 à 26 (rapport C-spcor-4, « Doubts ») : aucune question sur les types OSPF redistribués par défaut dans IS-IS sur IOS XE, `set tag` vers IS-IS sur IOS XR, `set ospf-metric` contre `set ospf cost`, `mtu-ignore` par défaut, la valeur implicite d'`ebgp-multihop`, le choix de la loopback pour le router ID BGP, les routes IPv6 sur une session IPv4 sur IOS XR ; pas de `max-metric` avec `nsr` ou `nsf` dans un énoncé.
