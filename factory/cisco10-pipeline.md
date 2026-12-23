# Cisco wave 10 — 300-635 DCNAUTO (CCNP Data Center and CCNP Automation) and 300-640 DCAI (CCNP Data Center)

Set up on 2026-12-22, while the CBRCOR bank of wave 9 was being written, on the owner's instruction "continue avec la vague suivante, ne t'arrête plus, ne fais plus attention aux crédits". Choice: the first two exams of the order in `factory/reports/R-cisco-19.md`, section 4.

## Decisions
- Same choices as the previous waves (owner, 2026-12-07): realistic mock exams (bank ≈ questionCount max × 10 × 1.05), pass threshold 80 % (Cisco publishes pass/fail only), all or nothing, types single/multi/dragdrop/ordering, English only.
- Version: the one confirmed by R-cisco-20 (DCNAUTO v2.0) and R-cisco-21 (DCAI v1.0). If one of the exams is being retired, replace it before the architect step.
- AI topics are vendor-neutral where the topics are; no commercial model name in the content.
- At most 10 agents at once, wave 9 included. A pull request is opened only when the owner asks for it.

## Runs
| Run | Result |
|---|---|
| Orchestrator | wave 10 set up ; R-cisco-20 et R-cisco-21 lancés |
| R-cisco-20 | OK : DCNAUTO v2.0 (03/02/2026) en vigueur, rien d’annoncé ; anglais et japonais ; 5 domaines 15/25/25/25/10 %, 26 sujets ; anciennes API NDFC et Insights dépréciées ; hôtes gRPC, protobuf, OpenGitOps, noyau Linux et dépôts pyang, gNMI, gNOI ajoutés |
| Orchestrator | tâche A-dcnauto écrite, lancée |
| R-cisco-21 | OK : DCAI v1.0 (février 2026), première version, rien d’annoncé ; anglais seulement ; 4 domaines 20/30/30/20 %, 18 sujets et 35 sous-sujets ; hôtes NVIDIA, MLCommons, fio, Slurm, OpenShift, IEEE DCB, NVMe, Energy Star et chemins Kubernetes ajoutés |
| Orchestrator | tâche A-dcai écrite, en file |
| A-dcnauto | OK : 5 domaines, 29 objectifs, 28 chapitres ; 2.3 et 2.4 coupés en équipements / contrôleurs ; poids par sujet et consignes propres dans cisco_tasks.py ; 7 tâches de cours et 15 lots de questions écrits (683 questions) |
| A-dcai | OK : 4 domaines, 48 objectifs, 29 chapitres ; 2.1, 2.2 et 2.3 coupés en deux ; page Energy Star acceptée pour le PUE ; deux pages Cisco se contredisent sur l’émetteur du CNP (enseigner : le destinataire) ; poids et consignes propres dans cisco_tasks.py ; tâches de cours et lots de questions écrits (683 questions) |
| C-dcnauto-5 | OK : chapitres 34 à 37 (1 873 à 2 053 mots), 0 problème ; NX-API REST en partie appuyé sur des extraits de recherche (pages DevNet inaccessibles), à rouvrir avant d’écrire des questions dessus |
| C-dcnauto-2 | OK : chapitres 14, 15, 21 et 22 (2 153 à 2 311 mots), 0 problème ; charges gNMI testées sur un serveur local, pas sur un commutateur ; ordre des champs de Set : la page Cisco et la spécification diffèrent |
| C-dcnauto-1 | OK : chapitres 00, 11, 12 et 13, 0 problème ; modules YANG 10.6(4) lus avec pyang ; aucun essai sur un commutateur ni sur un APIC |
| C-dcnauto-4 | OK : chapitres 27, 31, 32 et 33, 0 problème ; scripts essayés sur des serveurs locaux de remplacement, jamais sur un commutateur ; plusieurs détails POAP viennent du script publié par Cisco |
| C-dcnauto-3 | OK : chapitres 23 à 26, 0 problème ; playbooks et plans réels exécutés sur des API simulées ; chapitre 27 aligné sur parent_dn |
| C-dcai-1 | OK : chapitres 00, 11, 12 et 13, 0 problème ; cycle de vie tiré du NIST faute de page Cisco ; calculs refaits par script |
| C-dcnauto-6 | OK : chapitres 41 à 44, 0 problème ; pyATS, Ansible et NetBox exécutés sur des données simulées, télémétrie non essayée sur un équipement |
| C-dcai-2 | OK : chapitres 14, 15, 16 et 21, 0 problème ; disponibilité d’AI Canvas formulée avec prudence ; deux sites refusés, non contournés |
| C-dcnauto-7 | OK : chapitres 45, 46, 51 et 52, 0 problème ; scripts exécutés sur des serveurs simulés, aucun équipement Cisco |
| C-dcai-3 | OK : chapitres 22 à 25, 0 problème ; désaccords entre sources listés ; docs.redhat.com refusé, non contourné |
| C-dcai-4 | OK : chapitres 26, 27, 31 et 32, 0 problème ; hôte networking-docs.nvidia.com accepté (redirection officielle) |
| C-dcai-8 | OK : chapitre 45, 0 problème, environ 2 400 mots |
| C-dcai-6 | OK : chapitres 37, 38, 39 et 310, 0 problème ; chapitre 16 aligné (niveau Premier d’Hyperfabric) |
| C-dcai-7 | OK : chapitres 41 à 44, 0 problème ; quelques vues non confirmées sur une page récente, listées |
| C-dcai-5 | OK : chapitres 33 à 36, 0 problème ; aucune configuration essayée sur un équipement ; cours DCAI complet (29 chapitres) |
| Q-dcnauto-1a | 45 questions, 0 problème |
| Q-dcnauto-2a | 53 questions, 0 problème |
| Q-dcnauto-2b | 22 questions, 0 problème |
| Q-dcnauto-3b | 22 questions, 0 problème |
| Q-dcnauto-2c | 44 questions, 0 problème |
| Q-dcnauto-3c | 42 questions, 0 problème |
| Q-dcnauto-1b | 57 questions, 0 problème |
| Q-dcnauto-3a | 54 questions, 0 problème |
| Q-dcnauto-3d | 53 questions, 0 problème |
| Q-dcnauto-2d | 52 questions, 0 problème |
| Q-dcnauto-5a | 23 questions, 0 problème |
| Q-dcnauto-4a | 61 questions, 0 problème |
| Q-dcai-1a | 42 questions, 0 problème |
| Q-dcnauto-5b | 45 questions, 0 problème |
| Q-dcnauto-4b | 51 questions, 0 problème |
| Q-dcai-1c | 43 questions, 0 problème |
| Q-dcai-2a | 50 questions, 0 problème |
| Q-dcai-1b | 52 questions, 0 problème |
| Q-dcnauto-4c | 59 questions, 0 problème |
| Q-dcai-2b | 49 questions, 0 problème |
| Q-dcai-2c | 46 questions, 0 problème |
| Q-dcai-2d | 60 questions, 0 problème |
| Q-dcai-3a | 48 questions, 0 problème |
| Q-dcai-3c | 41 questions, 0 problème |
| Q-dcai-4b | 28 questions, 0 problème |
| Q-dcai-3b | 60 questions, 0 problème |
| Q-dcai-4c | 50 questions, 0 problème |
| Q-dcai-4a | 59 questions, 0 problème |
| Q-dcai-3d | 56 questions, 0 problème |
| QZ-dcnauto-34 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-dcnauto-35 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-dcnauto-36 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-dcnauto-14 | 10 (dragdrop 2, multi 2, ordering 1, single 5), 0 problème |
| QZ-dcnauto-15 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-dcnauto-21 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-dcnauto-11 | 10 (dragdrop 1, multi 3, ordering 1, single 5), 0 problème |
| QZ-dcnauto-12 | 10 (dragdrop 1, multi 3, ordering 1, single 5), 0 problème |
| QZ-dcnauto-13 | 10 (dragdrop 1, multi 3, ordering 1, single 5), 0 problème |
| QZ-dcnauto-22 | 10 (dragdrop 1, multi 3, ordering 1, single 5), 0 problème |
| QZ-dcnauto-23 | 10 (dragdrop 1, multi 3, ordering 1, single 5), 0 problème |
| QZ-dcnauto-24 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-dcnauto-31 | 10 (dragdrop 2, multi 1, ordering 1, single 6), 0 problème |
| QZ-dcnauto-32 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-dcnauto-33 | 10 (dragdrop 2, multi 1, ordering 1, single 6), 0 problème |
| QZ-dcai-11 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-dcai-12 | 10 (dragdrop 1, multi 2, single 7), 0 problème |
| QZ-dcai-13 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-dcnauto-25 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-dcnauto-26 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-dcnauto-27 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-dcnauto-46 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-dcnauto-51 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-dcnauto-52 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-dcnauto-37 | 10 (dragdrop 2, multi 2, ordering 1, single 5), 0 problème |
| QZ-dcnauto-41 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-dcnauto-42 | 10 (dragdrop 3, multi 2, single 5), 0 problème |
| QZ-dcnauto-43 | 10 (dragdrop 1, multi 3, ordering 1, single 5), 0 problème |
| QZ-dcnauto-44 | 10 (dragdrop 2, multi 1, ordering 1, single 6), 0 problème |
| QZ-dcnauto-45 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-dcai-14 | 10 (dragdrop 2, multi 1, ordering 1, single 6), 0 problème |
| QZ-dcai-15 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-dcai-16 | 10 (dragdrop 2, multi 1, ordering 1, single 6), 0 problème |
| QZ-dcai-24 | 10 (dragdrop 2, multi 1, single 7), 0 problème |
| QZ-dcai-25 | 10 (dragdrop 1, multi 2, single 7), 0 problème |
| QZ-dcai-26 | 10 (dragdrop 1, multi 2, single 7), 0 problème |
| QZ-dcai-21 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-dcai-22 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-dcai-23 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-dcai-33 | 10 (dragdrop 1, multi 2, single 7), 0 problème |
| QZ-dcai-34 | 10 (dragdrop 1, multi 2, single 7), 0 problème |
| QZ-dcai-35 | 10 (dragdrop 1, multi 2, single 7), 0 problème |
| QZ-dcai-27 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-dcai-31 | 10 (dragdrop 1, multi 3, single 6), 0 problème |
| QZ-dcai-32 | 10 (dragdrop 1, multi 2, single 7), 0 problème |
| FIX-dcnauto-bank-iac | 37 questions corrigées (dont 14 titres de références), aucune réponse changée ; relu |
| QZ-dcai-36 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-dcai-37 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-dcai-38 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| FIX-dcnauto-bank-foundation, FIX-dcnauto-bank-ai | 25 et 12 questions corrigées (surtout titres de références), aucune erreur de validation ; relu |
| QZ-dcai-39 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-dcai-310 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-dcai-41 | 10 (dragdrop 1, multi 2, single 7), 0 problème |
| FIX-dcnauto-bank-programmability, FIX-dcnauto-bank-operations | 84 et 8 questions corrigées (71 titres seuls), dont 1 réponse fausse (native mac-all) réécrite ; relu |
| QZ-dcai-42 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-dcai-43 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-dcai-44 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-dcai-45 | 10 (dragdrop 2, multi 2, ordering 1, single 5), 0 problème |
| FIX-dcai-bank-fundamentals | 137 questions lues, 12 corrigées et titres de références mis à jour ; relu |
| FIX-dcai-bank-operations | 137 questions lues, 24 fichiers modifiés (16 sur le fond) ; relu |
| FIX-dcai-bank-architecture | 205 questions lues, 14 corrigées, titres de références complétés dans 43 fichiers ; relu |
| FIX-dcai-bank-deployment | 205 questions lues, 13 corrigées sur le fond (dont une quasi-doublon réécrite), 40 titres de références ; relu |
| FIX-dcnauto-course (11–27) | 12 chapitres et 19 questions de quiz corrigés, aucune réponse changée ; relu |
| FIX-dcai-course (00, 11–16) | 6 chapitres et 10 questions de quiz corrigés (16-10 était fausse sur les firmwares) ; relu |
| FIX-dcnauto-course-2 (31–52) | 15 chapitres et 11 quiz corrigés, aucune question de banque changée ; relu |
| FIX-dcai-course-4 (41–45) | 5 chapitres et 2 quiz corrigés, aucune réponse changée ; chapitre 45 à 3 100 mots ; relu |
| FIX-dcai-course-2 (21–27) | 7 chapitres et 5 quiz corrigés (règles de mémoire hôte par serveur en 23) ; relu |
| FIX-dcai-course-3 (31–310) | 10 chapitres et 9 questions de quiz corrigés (RoCEv2 par système, QoS sur nve1, dérive IMM) ; relu |
| Clôture | contrôles globaux verts ; double import sans modification au second passage ; docs/SPECS-CISCO-10.md écrit |

## Review / FIX notes
- DCNAUTO, chapter 37 (NX-API REST): the login, the query options, the `sys/bd` payload and DELETE rest on search extracts, because developer.cisco.com answers its documentation pages with the DevNet home page. Questions of 3.6.1: only on what the NX-OS Programmability Guide 10.6(x) states (chapters NX-API CLI, NX-API REST, Developer Sandbox), or reopen the DevNet pages first. No question on the default state of NX-API, on the format of chunked output, on template annotations or with Python template code. DCNAUTO, reports C-dcnauto-*: read their "Doubts" before writing questions.
- DCNAUTO: no question on the order of the fields of a gNMI Set (the Cisco page and the gNMI specification differ), on gNMI Get with several paths or wildcards, or on the exact spelling of max-concurrent-call(s). The effect of `replace` on `accEncap` is deduced from the specification: say "by the gNMI specification".
- DCNAUTO, 1.1.1: no Cisco page says that NX-OS "does not support" IETF data models; word questions on what the switch announces in its `hello`. DCNAUTO, 1.3.1: no question on the command of the DPU pinning mode.
- DCNAUTO, 3.2 (POAP): no question on the USB script name, the replay file name, HTTPS in classic POAP or the spelling of the YAML image key; details that come only from the published `poap.py` must say "the reference script". 2.5: no question that needs `terraform validate` to miss a misspelled key in an `nxos` map. 3.3.1: the VRF = namespace link is shown by examples only.
- DCNAUTO, 2.3 and 2.4: no question on the arguments of `nxos_vpc`, `nxos_vpc_interface` or `nxos_igmp_snooping` (rewritten in release 14.0.0 of the collection). Terraform `aci`: use `parent_dn`, not the deprecated `tenant_dn`. Command lists and plans come from simulated APIs. Rule for all agents: stop your own processes by their id, never by name (the agent of C-dcnauto-3 used `pkill -x terraform` once).
- DCAI, points of C-dcai-1 for the question writers: the NIST lifecycle stage names appear in an ordering question only if the options give them; the cloud / on-premises / hybrid comparison and the "dominant requirement" of a use case are reasoning, so the stem gives the constraint that decides; give in the stem the value of the storage bandwidth per GPU (12.5 Gb/s, NVIDIA) and of the frontend oversubscription; no question on the GPU share per RAG service without its exhibit; FC-NVMe zoning: no source.
- DCNAUTO, domain 4 (C-dcnauto-6): no question on depth for YANG telemetry paths (the guide contradicts itself), on `feature nxapi` as a requirement of the NX-API source, on the exact meaning of depth 1 to 32, on the exit code of `pyats diff`, on the CML throughput figure, or on the certificate checked by dial-out.
- DCAI, points of C-dcai-2 for the question writers: for latency, the stem says "switches crossed", never "hops"; NVLink figures are bidirectional, so never use the vendor claim "36 times faster than 400 Gbps Ethernet"; no question on Hyperfabric switch models, on the H200 NVL bridge options without the exhibit, on DCGM metric names, on the general availability of AI Canvas, or on Kubernetes gang scheduling as a default.
- DCNAUTO, points of C-dcnauto-7: no question on the default state of NX-API, on the exact name of the Nexus Dashboard MCP summary tool or the `type` value of the client entry, or on "Cisco supports no MCP server for APIC or NX-OS" (dated statement, to recheck). NX-API JSON keys come from the 9.3(x) reference: show them in an exhibit, never ask them from memory. An archive of a public CiscoDevNet repository was downloaded once through codeload before the refusal of github.com was read; deleted, not used. READMEs of the community MCP servers were read on raw.githubusercontent.com, and chapter 52 compares them.
- DCAI, points of C-dcai-3: host memory rules disagree (Cisco FlashStack AI POD: three times the GPU memory; NVIDIA HGX: at least 1.5 TB), so the stem states the rule; SuperPOD storage levels only with the table in the exhibit; no question on the availability of Hypershield Layer 4 segmentation, on the maximum memory of the C845A, on the X580p GPU count per chassis, or on "VAST is shared-nothing"; GPU memory of a method (LoRA, QLoRA, full) only with the table in the exhibit.
- DCAI, points of C-dcai-4: no question on the default state of the PFC watchdog, on the number of no-drop classes supported, on "never enable WRED on a no-drop class" alone, on ECN threshold values without the exhibit, on a universal RoCE DSCP, or on Nexus Dashboard Energy Management details. The receiver sends the CNP. networking-docs.nvidia.com (NVIDIA networking documentation, target of the redirects of docs.nvidia.com/doca) is accepted since this part.
- DCAI, points of C-dcai-8: no invented mnemonic for the PFC watchdog syslog; stomped CRC and `show pie` questions name a Cloud Scale switch; an Xid, gdsio or NCCL question gives the evidence in its exhibit; no question on which Intersight alarms a C885A M8 raises.
- DCAI, points of C-dcai-6: no question on the default RoCEv2 DSCP of Nexus Dashboard (24-31 or 26 according to the page), on the "AI monitored" fabric type, on GENEVE with RoCEv2 on one adapter, on the accepted ranges of ACI ECN buffer tuning, or on what Intersight does for the C885A without a date in the exhibit; the Hyperfabric Premier tier belongs to the full-stack option (chapter 16 corrected).
- DCAI, points of C-dcai-7: benchmark figures (391 Gb/s, 295 GB/s, DLB gains, MLPerf limits) only with their conditions in the exhibit; no question on the meaning of the `-F` option of ib_write_bw, on the thresholds of mild, moderate and severe congestion, on DTS or Fluent Bit ports, on the exact duration of a DCGM diagnostic, on GPU utilization of a C885A in Intersight, or on the text of a PFC watchdog or BGP syslog; Nexus Dashboard AI job facts name release 4.3.1.
- DCAI, points of C-dcai-5: no question on the default redundancy of the X9508, on Power Priority of a C-Series server, on Power Profiling of M8 nodes, on `match-all` in a `type qos` class map, on the number of no-drop classes, on combining `set qos-group` and `set dlb mode` in one class, or on a reload for a DLB mode change on Silicon One without the exhibit; System QoS weights in percent only with the total given.
- DCNAUTO bank, for the correction pass: an explanation states the documented behavior, never "in a test against simulated switches" or how we checked it (`dcnauto-2c-tn-selected-overrides-managed`); that fact belongs in the report. Chapter additions asked by the question batches are listed under "Chapter to complete / correct" in each Q-dcnauto-* report.
- `shuffle: false` belongs at the level of the question; inside `body` it has no effect. Corrected in cbrcor (3), dcnauto (3) and dcai; 58 older questions of 25 other certifications have the same defect (separate task proposed to the owner).
- To mention in SPECS-CISCO-10 (other certification, not edited): `dccor-2c-endpoint-drift` expects the profile to become Inconsistent after a change of the Syslog policy on a node in Intersight Managed Mode; the Help Center excludes BIOS, Boot Order, Storage, Virtual Media and Syslog from drift detection in this mode (https://intersight.com/help/saas/configure/servers). Its answer c looks wrong.
- DCNAUTO quizzes, for the course correction pass: 36-09 (order of two base templates) and 36-10 (variable keeps the entered value after a refused assignment) rest on deductions: give the rule in the stem. Same treatment for every quiz question that a QZ-* report lists as deduced.
- DCAI operations bank, from the quiz agents: `dcai-4b-tel-exporter-ecc-missing` (the DCGM exporter reloads its counters CSV automatically: reword the restart) and `dcai-4c-nccl-wrong-interface` (NCCL skips docker interfaces unless no others are available: use another interface in the exhibit).
