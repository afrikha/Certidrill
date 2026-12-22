# Cisco wave 12 — 300-445 ENNA (CCNP Enterprise) and 300-745 SDSI (CCNP Security)

Set up on 2026-12-22, during the correction passes of wave 11, on the owner's instruction "continue avec la vague suivante, ne t'arrête plus, ne fais plus attention aux crédits". Choice: numbers 5 and 6 of the order in `factory/reports/R-cisco-19.md`, section 4.

## Decisions
- Same choices as the previous waves (owner, 2026-12-07): realistic mock exams (bank ≈ questionCount max × 10 × 1.05), pass threshold 80 % (Cisco publishes pass/fail only), all or nothing, types single/multi/dragdrop/ordering, English only.
- Version: the one confirmed by R-cisco-24 (ENNA) and R-cisco-25 (SDSI). If one of the exams is being retired, replace it before the architect step.
- No commercial AI model name in the content.
- An answer never rests on a deduction about a product: the deciding fact is on an official page, or in the stem.
- At most 10 agents at once, wave 11 included. A pull request is opened only when the owner asks for it.

## Runs
| Run | Result |
|---|---|
| Orchestrator | wave 12 set up |
| R-cisco-24 (ENNA) | version v1.0 confirmée, aucune nouvelle version annoncée ; anglais seulement ; 23 sujets, 4 sous-sujets ; hôtes ajoutés à lib/vendors.ts |
| R-cisco-25 (SDSI) | version v1.0 confirmée, aucune nouvelle version annoncée (révision possible en 2027) ; anglais ; 16 sujets, 7 sous-sujets ; hôtes ajoutés à lib/vendors.ts |
| A-enna | 4 domaines, 35 objectifs, 31 chapitres (28 et 33 coupés en deux après relecture) ; 23 tâches de rédaction créées |
| A-sdsi | 4 domaines, 36 objectifs, 30 chapitres ; tâches de rédaction créées |
| C-enna-1 | chapitres 00, 11, 12, 13 (au plus 2 164 mots) ; la correspondance des types d'agents de 1.1 est notre lecture, dite dans le chapitre 11 |
| C-enna-4 | chapitres 26 à 29 (au plus 2 164 mots) ; les pages ThousandEyes divergent sur le certificat client dans les transactions |
| C-enna-5 | chapitres 31 à 34 (au plus 2 178 mots) ; une lecture de www.cisco.com faite à côté d'une commande locale ; llms.txt téléchargé puis supprimé, non utilisé |
| C-enna-6 | chapitres 35 à 38 (au plus 2 132 mots) ; cinq lectures de www.cisco.com faites à côté d'une commande locale |
| C-enna-8 | chapitres 45 à 47 (au plus 2 158 mots) ; les pages ThousandEyes divergent sur la fin d'une alerte à plusieurs agents |
| C-enna-3 | chapitres 22 à 25 (au plus 2 179 mots) ; deux définitions de Response Time chez ThousandEyes, le cours prend le premier octet |
| C-sdsi-1 | chapitres 00, 11, 12, 13 (au plus 2 174 mots) ; une lecture de www.cisco.com faite à côté de commandes locales |
| C-enna-7 | chapitres 41 à 44 (au plus 2 175 mots) ; aucune métrique d'alerte documentée pour le type de connexion ni le VPN |
| C-enna-2 | chapitres 14, 15, 16, 21 (au plus 2 179 mots) ; cours ENNA complet, check-cert 0 problème ; une lecture de www.cisco.com faite à côté d'une commande sans effet |
| C-sdsi-2 | chapitres 14 à 17 (au plus 2 148 mots) ; un git status en lecture seule fait par l'agent avant d'avoir lu la règle |
| C-sdsi-8 | chapitres 43 et 44 (au plus 2 154 mots) ; la séparation entre supervision, télémétrie et alerte est notre lecture |

## Review / FIX notes
- A-sdsi, for the writers: no question on the difference between incident handling and incident response tools, on whether FedRAMP or CMMC is a regulatory or an industry document, or on signatures that could wait (NIST IR 8547 calls their migration urgent too: the stem gives the deciding fact). HIPAA, CMMC, ISO/IEC 27001 and the GDPR text have no page that can be read from here: scope only, given in the stem, or a distractor. A stem on Duo Push says which push (standard, or with proximity verification).
- A-enna, for the writers: no metric exists for 'wired to wireless' or for syslog in the ThousandEyes alert reference; CPU Utilization and Memory Load concern Windows Endpoint Agents only. State in the stem the meaning of 'DOM load time' and of BGP 'Reachability' (two definitions each). A leak question gives both the origin AS and the path.
- C-enna-1, no question on: the tiers of the networks where Cloud Agents sit; the active or passive class of real user tests and SNMP polling; whether a dynamic baseline is computed per agent; the reaction time of application-aware routing; the number of applications or tenants WAN Insights includes. Chapter 41 gives the standard deviation window of a dynamic baseline (last three hours) against the 24 hours of the mean.
- C-enna-4, no question on: a client certificate in a transaction or SSO test; NTLM; Kerberos or IPv6 on Endpoint Agents; the probe protocol of real user tests; a complete list of dynamic test applications; the default or licensed number of agents or tests; how the experience score is computed; the definition of transaction completion. Say which timeout is meant (HTTP server or page load).
- C-enna-5, no question on: the unit of output drops on Catalyst 9000; a loop symbol alone (show the repeated hops and the loss); retransmission rate, SNR or RSSI conversion by platform; VPN underlay visibility with a full tunnel; DNS resolution by the proxy on Endpoint Agents. State which BGP reachability is meant (one monitor or all monitors), and that a resolver ignores ICMP when it matters.
- C-enna-6, no question on: RTP stream latency as a round trip (the chapter uses one way; sources disagree); the protocol of dynamic tests; Control Hub values between good (300 ms, 3 %) and poor (400 ms, 5 %); six connections per origin without the number in the stem; what a router does with an Invalid route unless the stem gives its policy. NotFound follows RFC 6811 (no ROA covers the prefix). State the QoS policy before asking about EF against DSCP 0.
- C-enna-8, no question on: whether an alert clears when fewer agents than the condition still fail (only the case of no agent is certain); whether a clear notification is sent, without the setting; sets of agents that overlap only partly under the same agents; WAN Insights alerts in dashboards; default severities and default WAN Insights thresholds without the value in the stem. For the metrics of an audience, state its need in the stem. Priority: chapter 46, clearing.
- C-enna-3, no question on: versions or reboot rules of Npcap and of the Secure Client module; the update check frequency; HTTP Response Time without its definition or phases in the stem (the course uses time to first byte); the definition of transaction completion; which agent pairs an agent-to-agent test allows; the starting point of a DNS Trace; the number of path traces outside network tests. Priority: chapter 25, Response Time.
- C-sdsi-1, rules for the questions: never use on-network, off-network or remote alone (describe the connection); attribute to Duo that proximity-verified push resists phishing (NIST says out-of-band does not); state the need instead of the label continuous trust; put the SPF, DKIM and DMARC results in the exhibit for a stolen mailbox; reject is not the best DMARC policy unless the stem settles it; say in the stem that an API product sees internal mail. Priority: chapters 11 (three situations) and 12 (Duo and NIST).
- C-enna-7, no question on: the persistence of BGP rules counted in rounds; the choice between any of and the same for Endpoint rules; an alert on the type of connection, VPN loss or VPN latency as if a metric existed; a value of signal quality between the two documented ends; the operator of the MPLS label rules; the IKEv2 coverage of the ISAKMP SNMP traps. For a more-specific hijack, quote in the stem that only the Covered Prefix condition compares covered prefixes. Priority: chapters 42 (covered prefix) and 43 (MPLS).
- C-enna-2, no question on: the minimum IOS XE release for BrowserBot on Catalyst switches (only the SSD is certain); BrowserBot on Ubuntu; the color thresholds of Control Hub; VPN 0 against a service VPN for one underlay link (service VPN for application monitoring is certain); NTP in the SD-WAN Manager template; the history kept by SD-WAN Analytics. Give the API limit in the stem, and describe the situation instead of the phrase application communication. Priority: chapters 14 (service VPN), 16 (application communication) and 21 (BrowserBot by platform).
- C-sdsi-2, no question on: policy-based against route-based IPsec as a general preference; client-to-client traffic in ZTNA; what happens to existing direct DMVPN tunnels when the hub is lost; how long SD-WAN forwards without its controllers; the number or names of the IEC 62443 security levels; the Purdue level of a historian or operator screen without the stem giving it. Put the protocols of a browser access product in the stem. Priority: chapters 14 (ZTNA limits), 15 (zones and conduits) and 17 (IPsec).
