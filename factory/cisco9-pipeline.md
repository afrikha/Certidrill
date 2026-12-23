# Cisco wave 9 — CCNP Cybersecurity: core exam (350-201 CBRCOR) and one concentration exam (300-215 CBRFIR, to confirm)

Started 2026-12-22, while PR #62 (wave 8) was waiting for CI, on the owner's instruction "continue avec la vague suivante, ne t'arrête plus, ne fais plus attention aux crédits". Choice delegated as before ("Agis en autonomie et prends les décisions qui te semblent pertinentes"). Reason: the catalogue already has CCST Cybersecurity and CCNA Cybersecurity; the core exam and one concentration exam give a complete CCNP Cybersecurity.

## Decisions
- Same choices as the previous waves (owner, 2026-12-07): realistic mock exams (bank ≈ questionCount max × 10 × 1.05), pass threshold 80 % (Cisco publishes pass/fail only), all or nothing, types single/multi/dragdrop/ordering.
- Defensive content only: detection, investigation, containment, recovery. No working attack code, no evasion technique.
- Version: the newest version announced by Cisco, once R-cisco-17 (CBRCOR) and R-cisco-18 (CBRFIR, with a comparison to 300-220 CBRTHD) have confirmed it. If one of the exams is being retired, replace it before the architect step.
- R-cisco-19 lists the remaining Cisco exams, to order the next waves.
- Nothing of this wave is committed or pushed before PR #62 is merged (same working branch).
- The weekly credit limit is lifted (owner, 2026-12-22). At most 10 agents at once.
- Waves follow one another without waiting. A pull request is opened only when the owner asks for it.

## Runs
| Run | Result |
|---|---|
| Orchestrator | wave 9 set up. R-cisco-17, R-cisco-18 and R-cisco-19 launched |
| R-cisco-18 | OK : CBRFIR v1.2 (21/01/2025) en vigueur, rien d’annoncé ; anglais seulement ; 5 domaines 20/20/30/15/15 % ; retenu plutôt que CBRTHD (v1.0 de 2022, sans produit Cisco) ; hôtes YARA, Volatility 3, radare2, SIFT, Apache, NGINX, OASIS et Orbital ajoutés à lib/vendors.ts ; dépôts GitHub des outils non consultables, non cités |
| Orchestrator | A-cbrfir lancé |
| R-cisco-17 | OK : CBRCOR v1.2 (21/01/2025) en vigueur, rien d’annoncé (une nouvelle version au premier trimestre 2027 reste possible : relire la page des feuilles de route avant publication) ; anglais seulement ; 4 domaines 20/30/30/20 %, 58 sujets, 10 sous-sujets ; aucun produit Cisco nommé ; hôtes FedRAMP, AICPA, NIST CSF, Sigma et CACAO ajoutés ; iso.org et sec.gov refusés, non contournés |
| Orchestrator | A-cbrcor lancé |
| A-cbrfir | OK : 5 domaines, 39 objectifs, 28 chapitres, banque 683 ; hôtes ajoutés (Hex Fiend, UPX, PowerShell Utility, EBS et VPC, journal d’activité Azure, Google Cloud Logging) |
| R-cisco-19 | OK : 27 examens restants, aucun retrait annoncé ; ordre proposé : DCNAUTO, DCAI, SSCA, ENCC, ENNA, SDSI, DCIT, DCID, puis Wireless, Collaboration, Service Provider |
| Orchestrator | tâches CBRFIR générées (7 C, 14 Q) ; C-cbrfir-1..7, Q-cbrfir-1a et 1b lancés, le reste en file |
| A-cbrcor | OK : 4 domaines, 66 objectifs, 32 chapitres, banque 1 103 |
| Orchestrator | tâches CBRCOR générées (8 C, 22 Q) ; C-cbrcor-1 lancé, le reste en file |
| Orchestrator | PR #62 (vague 8) fusionnée le 22/12/2026, branche remise sur main ; la vague 9 est poussée à partir d’ici |
| C-cbrfir-1 | 4 chapitres, 0 problème |
| Q-cbrfir-1b | 41 questions, 0 problème |
| C-cbrfir-2 | 4 chapitres, 0 problème ; règle YARA, XOR et Base64 vérifiés par exécution |
| C-cbrfir-7 | 4 chapitres, 0 problème ; aucun seuil publié pour le score de Secure Malware Analytics |
| C-cbrfir-6 | 4 chapitres, 0 problème |
| C-cbrfir-5 | 4 chapitres, 0 problème |
| C-cbrcor-1 | 4 chapitres, 0 problème ; hôtes ajoutés pour la conformité et la cyberassurance |
| Q-cbrfir-1a | 49 questions, 0 problème |
| C-cbrfir-3 | 4 chapitres, 0 problème ; extraits de code relus : incomplets et inoffensifs |
| C-cbrcor-2 | 4 chapitres, 0 problème |
| C-cbrcor-4 | 4 chapitres, 0 problème |
| C-cbrcor-3 | 4 chapitres, 0 problème |
| C-cbrcor-5 | 4 chapitres, 0 problème |
| C-cbrcor-8 | 4 chapitres, 0 problème |
| C-cbrcor-7 | 4 chapitres, 0 problème |
| Q-cbrfir-1c | 47 questions, 0 problème |
| Q-cbrfir-2a | 49 questions, 0 problème |
| C-cbrfir-4 | 4 chapitres, 0 problème ; les 28 chapitres de CBRFIR sont écrits |
| C-cbrcor-6 | 4 chapitres, 0 problème ; les 32 chapitres de CBRCOR sont écrits |
| Q-cbrfir-2b | 45 questions, 0 problème |
| Q-cbrfir-3b | 38 questions, 0 problème |
| Q-cbrfir-2c | 43 questions, 0 problème |
| Q-cbrfir-4a | 42 questions, 0 problème |
| Q-cbrfir-3a | 57 questions, 0 problème |
| Q-cbrfir-5a | 42 questions, 0 problème |
| Q-cbrfir-3d | 54 questions, 0 problème |
| Q-cbrfir-3c | 56 questions, 0 problème |
| Q-cbrfir-5b | 60 questions, 0 problème |
| QZ-cbrfir-11 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| Q-cbrfir-4b | 60 questions, 0 problème |
| QZ-cbrfir-15 | 10 (dragdrop 1, multi 3, ordering 1, single 5), 0 problème |
| QZ-cbrfir-12 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-cbrfir-17 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-cbrfir-14 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-cbrfir-16 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-cbrfir-13 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| Q-cbrcor-1b | 50 questions, 0 problème |
| Q-cbrcor-1c | 39 questions, 0 problème |
| Q-cbrcor-1a | 44 questions, 0 problème |
| FIX-cbrfir-bank-playbook | 102 questions relues, 16 modifiées (7 quasi-doublons réécrits, 6 références AWS mises à jour) ; 0 problème |
| FIX-cbrfir-bank-fundamentals | 137 questions relues, 17 modifiées sur le fond (7 quasi-doublons réécrits, SDelete corrigé), 60 titres de références complétés ; 0 problème |
| Q-cbrcor-1d | 51 questions, 0 problème |
| Q-cbrcor-1e | 37 questions, 0 problème |
| FIX-cbrfir-bank-techniques | 137 questions relues, 5 quasi-doublons réécrits, 5 faits ou formulations corrigés, références revues dans 38 fichiers ; 0 problème |
| QZ-cbrfir-21 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| FIX-cbrfir-bank-processes | 102 questions relues, 5 quasi-doublons réécrits, 2 options changées, 47 titres de références complétés ; 0 problème |
| QZ-cbrfir-24 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-cbrfir-23 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-cbrfir-22 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-cbrfir-25 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| FIX-cbrfir-bank-response | 205 questions relues, 20 modifiées sur le fond (longueurs rééquilibrées, 1 quasi-doublon réécrit), 105 références revues ; 0 problème |
| QZ-cbrfir-26 | 10 (dragdrop 1, multi 1, ordering 1, single 7), 0 problème |
| QZ-cbrfir-31 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-cbrfir-32 | 10 (dragdrop 1, multi 3, ordering 1, single 5), 0 problème |
| QZ-cbrfir-33 | 10 (dragdrop 1, multi 3, ordering 1, single 5), 0 problème |
| QZ-cbrfir-34 | 10 (dragdrop 1, multi 3, ordering 1, single 5), 0 problème |
| QZ-cbrfir-35 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-cbrfir-36 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-cbrfir-42 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-cbrfir-41 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| FIX-cbrfir-course-1 | chapitres 11 à 17 corrigés et complétés, quiz relus sans changement ; 0 problème |
| QZ-cbrfir-43 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-cbrfir-44 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-cbrfir-37 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-cbrfir-53 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| FIX-cbrfir-course-2 | chapitres 21 à 26 corrigés (3 affirmations fausses ou non confirmées) et complétés ; 0 problème |
| QZ-cbrfir-52 | 10 (dragdrop 1, multi 3, ordering 1, single 5), 0 problème |
| QZ-cbrfir-51 | 10 (dragdrop 1, multi 3, ordering 1, single 5), 0 problème |
| QZ-cbrcor-11 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-cbrcor-12 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-cbrcor-13 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-cbrcor-14 | 10 (dragdrop 1, multi 3, ordering 1, single 5), 0 problème |
| QZ-cbrcor-15 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| FIX-cbrfir-course-3 | chapitres 31 à 37 corrigés et complétés, ordre des colonnes Umbrella retiré faute de source ; 0 problème |
| Q-cbrcor-2a | 59 questions, 0 problème |
| FIX-cbrfir-course-4 | chapitres 41 à 53 corrigés et complétés (règles STIX AND/WITHIN, isolement et Orbital) ; 0 problème |
| Q-cbrcor-2b | 51 questions, 0 problème |
| Q-cbrcor-2c | 56 questions, 0 problème |
| Q-cbrcor-3a | 56 questions, 0 problème |
| Q-cbrcor-2e | 53 questions, 0 problème |
| Q-cbrcor-2d | 53 questions, 0 problème |
| QZ-cbrcor-21 | 10 (dragdrop 2, multi 2, ordering 1, single 5), 0 problème |
| Q-cbrcor-3b | 52 questions, 0 problème |
| QZ-cbrcor-23 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| Q-cbrcor-3e | 56 questions, 0 problème |
| Q-cbrcor-3c | 48 questions, 0 problème |
| QZ-cbrcor-22 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| Q-cbrcor-3f | 61 questions, 0 problème |
| QZ-cbrcor-24 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-cbrcor-25 | 10 (dragdrop 2, multi 2, ordering 1, single 5), 0 problème |
| Q-cbrcor-3d | 58 questions, 0 problème |
| Q-cbrcor-2f | 59 questions, 0 problème |
| QZ-cbrcor-29 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-cbrcor-28 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-cbrcor-27 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-cbrcor-26 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-cbrcor-210 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| Q-cbrcor-4a | 38 questions, 0 problème |
| Q-cbrcor-4c | 50 questions, 0 problème |
| QZ-cbrcor-211 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| Q-cbrcor-4b | 52 questions, 0 problème |
| Q-cbrcor-4d | 34 questions, 0 problème |
| QZ-cbrcor-212 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| Q-cbrcor-4e | 47 questions, 0 problème |
| QZ-cbrcor-31 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-cbrcor-33 | 10 (dragdrop 2, multi 1, ordering 1, single 6), 0 problème |
| QZ-cbrcor-32 | 10 (dragdrop 1, multi 3, ordering 1, single 5), 0 problème |
| QZ-cbrcor-34 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-cbrcor-35 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-cbrcor-36 | 10 (dragdrop 2, multi 2, ordering 1, single 5), 0 problème |
| QZ-cbrcor-37 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| FIX-cbrcor-bank-fundamentals | OK : 221 questions relues, 24 modifiées (7 quasi-doublons réécrits, 3 références PDF remplacées, ordre d’une question rendu déductible) ; ids qui ne décrivent plus leur question : 1b-pe-image-before-rebuild, 1d-wf-backup-choice, 1d-wf-clean-or-rebuild ; ajouts à reporter dans les chapitres 11, 13, 14, 15 |
| QZ-cbrcor-38 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-cbrcor-39 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| FIX-cbrcor-bank-techniques-1 | OK : lots 2a à 2c, 166 questions relues, 118 modifiées (6 quasi-doublons réécrits, 4 points de fond ou de formulation, 108 titres de référence seulement) ; ids qui ne décrivent plus leur question : 2a-ga-plan-missing-fields, 2a-ga-rule-order, 2c-dso-earliest-check, 2c-dst-usb-for-home, 2c-tip-platform-roles ; ajouts à reporter dans les chapitres 21, 22, 25, 26 |
| QZ-cbrcor-41 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-cbrcor-42 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| FIX-cbrcor-bank-techniques-2 | OK : lots 2d à 2f, 165 questions relues, 24 modifiées (12 quasi-doublons réécrits, 6 corrections de fond, 6 références) ; pulvérisation de mots de passe alignée sur la note ; 33 pages Microsoft « previous-versions » en 404, citées 150 fois dans 6 certifications ; ajouts à reporter dans les chapitres 29, 210, 211, 212, 32 |
| QZ-cbrcor-43 | 10 (dragdrop 1, multi 2, ordering 1, single 6), 0 problème |
| QZ-cbrcor-44 | 10 (dragdrop 1, multi 3, ordering 1, single 5), 0 problème |
| FIX-cbrcor-bank-processes-1 | OK : lots 3a à 3c, 156 questions relues, 100 modifiées (11 quasi-doublons réécrits, 1 reprise, 6 petites corrections, 82 titres de référence) ; ids qui ne décrivent plus leur question : 3a-ic-acct-app-consent, 3a-ic-acct-mfa-stopped, 3a-ic-acct-second-priority, 3b-ext-short-snapshot, 3b-ext-lost-segments, 3b-dyn-compare-clean-run, 3c-sq-clock-offset, 3c-sq-camera-group, 3c-st-import-claim, 3c-sh-board-sentence ; ajouts à reporter dans les chapitres 31 à 35 |
| QZ-cbrcor-45 | 10 (dragdrop 2, multi 1, ordering 1, single 6), 0 problème |
| FIX-cbrcor-bank-automation | OK : 221 questions relues, 24 modifiées (2 quasi-doublons réécrits, 5 corrections de fond, dont les compteurs Ansible, 17 références) ; ajouts à reporter dans les chapitres 41 et 42 |
| FIX-cbrcor-course-3 | OK : chapitres 28, 29, 210, 211, 212 corrigés (syslog sur TLS, pulvérisation de mots de passe, délais d’approbation sans source retirés, captures et flux) ; 2 211 à 2 600 mots (wc -w) |
| FIX-cbrcor-course-2 | OK : chapitres 22 à 27 corrigés (score XCCDF, detection_filter, protection des secrets à l’envoi, DLP) ; quiz 26 cite SharePoint et Purview ; 2 362 à 2 722 mots (wc -w), au-dessus de la cible de 2 200 ; quelques phrases sont des déductions, marquées dans le rapport |
| FIX-cbrcor-course-1 | OK : chapitres 11 à 15 et 21 corrigés ; chapitre 11 raccourci (2 474 mots sans la syntaxe, 2 857 par wc -w) et ligne on_completion rectifiée ; à vérifier par une personne : franchise et plafond d’assurance (aucune source acceptée), ordre des preuves AWS tiré de l’ancien guide PDF |
| FIX-cbrcor-course-4 | OK : chapitres 31 à 35 corrigés (pulvérisation, règle YARA et mémoire, chemins indirects) ; deux explications de questions adoucies sur la pulvérisation ; 2 258 à 2 556 mots (wc -w) |
| FIX-cbrcor-course-6 | OK : chapitres 36 à 39 corrigés (flux de la caméra rectifié, journaux AWS, CVSS et EPSS) ; 2 377 à 2 574 mots (wc -w) ; lots 3d à 3f lus en partie, non modifiés, leur passe reste en attente du propriétaire |
| FIX-cbrcor-course-5 | OK : chapitres 41 à 45 corrigés, scripts exécutés (plages IPv6 et confiance invalide au chapitre 42, gather_facts au chapitre 45) ; 2 276 à 2 780 mots (wc -w) |
| FIX-cbrcor-bank-processes-2 | OK : 175 questions relues, 72 fichiers modifiés, chapitres 35 et 38 complétés ; contrôles finaux 0 problème |
| Orchestrator | vague 9 terminée : content:check 0 erreur, 561 tests réussis, seed deux fois sans changement ; rapport docs/SPECS-CISCO-9.md ; pas de PR sans demande |

## Review / FIX notes

- Containment "short-term" vs "long-term": no citable page found (A-cbrfir). No question depends on it.
- ATT&CK v20.1: technique IDs moved with the split of Defense Evasion (clearing Windows event logs is now under T1685): open the technique page before writing any ID, prefer names.
- Volatility 3: `windows.malfind`, `ldrmodules`, `psxview`, `hollowprocesses` are now under `windows.malware.*`.
- Polymorphic / metamorphic: ATT&CK merges the two words; a question describes the mechanism.
- GitHub repositories of Ghidra, edb-debugger and xortool are refused by the network: not cited, not worked around.
- CBRCOR: MTTD, MTTA, MTTC and MTTR have no single definition: the stem gives the one used. Pyramid of Pain has no accepted source page: no question depends on it. "ISO 27101" (topic 1.4) is a typo for ISO/IEC 27001: said once in the course, never tested.
- Staged containment is documented by AWS Security Incident Response (https://docs.aws.amazon.com/security-ir/latest/userguide/contain.html) for that service only. HxD, Ghidra and edb-debugger: general role only (pages refused), no finer detail in a question. When to revoke cloud credentials depends on the case: no ordering question on that step.
- Secure Malware Analytics threat score: no range or verdict band on a page read; no question rests on a threshold (C-cbrfir-7). The 0-100 bands of A-cbrfir belong to the firewall.
- CISA BOD 22-01 is revoked and replaced by BOD 26-04 (C-cbrfir-5): a question on the KEV catalog does not depend on a directive or its deadlines.
- Isolate or power off during an active wipe: no source settles it; no question on it. Product "blind to" readings, mean packet size and flag combinations (ch. 37, 43) are deductions: a question gives the data that decides.
- CBRCOR ch. 11 is long (about 2,400 words without table marks): shorten it in the course correction pass. Sources accepted for 1.1, 1.4, 1.5: AWS Well-Architected (playbook, runbook), learn.microsoft.com/en-us/compliance/ (GDPR, SOX, ISO/IEC 27001, SOC), www.ftc.gov/business-guidance/ (cyber insurance).
- Amcache, Prefetch retention and the session name of an EC2 role: no accepted page defines them precisely; no question rests on the detail. Sysmon 19 to 21 and event 4104: exhibits describe the documented content, their label layout is condensed.
- BOD 26-04 (10 June 2026) revokes BOD 22-01 and BOD 19-02; its deadlines are an image: no question on deadlines. SP 800-70 is at Rev. 5; SSDF 1.2 is a draft (SP 800-218 v1.1 stays the reference). "Data loss" and "data leakage" vary between vendors: the stem gives the facts (intention, exposure) or names SP 800-137.
- CBRCOR 3.2: Cisco lists no "common cases" and no order of steps; the course uses six cases (phishing, compromised account, malware, web attack, denial of service, insider). An ordering question states in the stem what makes each step depend on the previous one.
- "Complex indicator" (CBRCOR 3.7) has no Cisco definition: the stem describes the indicator, it does not ask for the word. HTTP: Splunk HEC answers 403 for an invalid token, so 401 / 403 questions stay on the RFC meaning. HTTP retry habits (jitter, idempotency keys): the behavior is in the stem.
- Q-cbrfir-1c: the correct answer is the longest option in 17 of 34 single questions (random would be about 9): rebalance lengths in the correction pass.
- Umbrella DNS log, column order (ch. 37): C-cbrfir-6 gives it, C-cbrfir-4 and -5 could not read the page: the course correction pass confirms it on a source or removes the order. PowerShell, Sysinternals and Plaso commands of ch. 25 and 26 were not run: check them on the documentation.
- IOC / IOA: only one Cisco page separates them (NIST says "indicator"): test clear cases only (trace left by a compromise against behavior in progress).
- CBRFIR ch. 25: Secure Network Analytics record limits and the Secure Endpoint AND/OR filter rule could not be confirmed by Q-cbrfir-2c: confirm on a source or remove.
- Q-cbrfir-3a: the correct answer is the longest option in 20 of 41 single questions: rebalance in the correction pass. AWS Well-Architected pages on playbooks and runbooks carry a "historical reference only" banner: cite another page (AWS Security Incident Response, NIST, CACAO) where possible, for CBRCOR 1.1 to 1.3 too.
- `cbrfir-1a-anti-sdelete-remains`: SDelete renames a file it deletes 26 times, so the original name comes from another record (change journal, process events); the documented limit concerns names in free space. Correct the explanation (key unaffected), and ch. 13. Source: https://learn.microsoft.com/en-us/sysinternals/downloads/sdelete
- CBRCOR course and bank: cite the current AWS pages `wellarchitected/latest/framework/sec10-bp02.html` (plans), `sec10-bp03.html` (playbooks), `ops05-bp02.html`; never the old Security Incident Response playbook pages (they redirect). `12-compliance-cyber-insurance`: SP 800-39 says that a transfer can shift responsibility or liability (wording in Q-cbrcor-1c). Ch. 11: CACAO `on_completion` is not "whatever the result" (Q-cbrcor-1a). IR 8286A (2021) is withdrawn: cite IR 8286A Rev. 1.
- CBRCOR 1e: `ops-iaas-preserve`, `ops-instance-sequence` and `ops-scaling-detach` cite the PDF of the AWS Security Incident Response Guide. The French localization of docs.aws.amazon.com breaks this address (404): replace it with a current HTML page that supports the answer (AWS, or NIST SP 800-201 / SP 800-86), and adapt the stem of `ops-instance-sequence` if its order rests on the PDF alone. Do not cite this PDF.
- Before publication, recheck the Microsoft pages of events 4697, 4726 and 4732 (being moved: opened with WebFetch, 404 for a command-line client).
- Ch. 43 (course part 4): the timeouts are settled: `cache (Flexible NetFlow)` gives 1,800 s active and 15 s inactive as defaults (https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/fnetflow/command/fnf-cr-book/fnf-c1.html): keep the sentence and cite this page. To check or reword: the sentence on uppercase/lowercase NetFlow fields.
- Settled by course part 3: Umbrella IP Layer Enforcement ended on 31 July 2022 (https://www.cisco.com/c/en/us/support/docs/security/umbrella/224726-end-of-life-for-ip-layer-enforcement.html): no CBRCOR chapter or question may present it as available. The Umbrella log column order has no readable source: do not print one. Pyramid of Pain levels confirmed on two Cisco blogs (hosts not accepted: no link).
- CBRCOR bank, for the correction passes: (1) processes: recalculate every CVSS v4.0 or v3.1 score printed in a stem or exhibit with the official FIRST calculator code or lookup, above all cbrcor-3f-tri-*; (2) techniques: check cbrcor-2b-seg-pci-out-of-scope and cbrcor-2d-dm-pci-tiers against PCI DSS v4.0.1 or a PCI SSC page, or make the stem name the document; (3) option lengths: counted strictly (correct answer longer than every other option), every batch is at 30 % or less; the higher figures of the batch checks (3a 51 %, 3f 49 %, 4b 62 %) count ties. No general rebalancing: correct only an option whose length really gives the answer away.
- Password spraying (CBRCOR, techniques and course): cbrcor-2f-tt-brute-force-level answers Brute Force because the log does not record the passwords, while other questions and ch. 32 call one attempt per account spraying. Decision: the bank must have one line. Many accounts with one or two attempts each are described as "consistent with password spraying"; credential stuffing only when the stem says that the pairs come from another breach. Rewrite 2f-tt-brute-force-level so that the stem excludes the doubt (for example several passwords on one account = Password Guessing, or a stem that gives the origin of the passwords), and align ch. 212 and ch. 32.
- `/en-us/purview/` and `/en-us/sharepoint/` are accepted since 2026-12-22. CBRCOR quiz 26 can now cite its best sources: question 5 https://learn.microsoft.com/en-us/sharepoint/control-access-from-unmanaged-devices , question 7 https://learn.microsoft.com/en-us/purview/dlp-overview-plan-for-dlp (to replace or add in the course correction pass, two references at most).
- automation: cbrcor-4a-py-regex-dots uses 110.1.1.5, a real public address, outside the documentation ranges. Replace it, for example by 10.121.5.9, which the pattern 10.1.1.5 with unescaped dots also matches (check by running it), and adapt the explanation.
- FIX-cbrcor-bank-processes-2 (batches 3d, 3e, 3f, with the recalculation of the CVSS scores) was not started: the permission system refused to launch it on 2026-12-22. It waits for the decision of the owner. Until then, these 175 questions have had no correction pass.
- Microsoft pages of the Windows security events (checked with curl on 2026-12-22): all 19 event pages cited by CBRCOR, CBRFIR, CCNA Cybersecurity and CCST Cybersecurity (`…/windows-10/security/threat-protection/auditing/event-NNNN`, about 130 references) answer 404, or redirect (1102, 4688) to a page that answers 404. They answered earlier in this wave: Microsoft is moving them. Do not replace them now and do not write new questions that depend on them; test them again at the end of the wave, then replace the address in one pass if the new one is known. Chapter 34: its YARA rule contains `filesize`, so it cannot match process memory (course pass).
- Disclosure, FIX-cbrcor-course-6: while it corrected chapters 36 to 39, this agent also read the questions of 3d-ep, 3e and 3f and recalculated the CVSS vectors of 3f with a Python package. That overlaps with FIX-cbrcor-bank-processes-2, whose launch was refused and which waits for the owner. No question of these batches was edited. It does not replace the pass: 3d-ia was not read, and most explanations of wrong options were not read.
- 2026-12-22: the owner approved FIX-cbrcor-bank-processes-2 (175 questions of 3d, 3e and 3f, CVSS scores recalculated with a library downloaded into the scratch folder). It starts as soon as an agent slot is free (limit of 10).
- FIX-cbrcor-bank-processes-2 (approved by the owner): 175 questions of batches 3d to 3f read, 72 files changed (4 questions rewritten, 1 exhibit corrected, 67 reference titles). CVSS scores recalculated with two libraries, official FIRST calculator not run. Chapters 35 and 38 completed with four sentences. Id that no longer describes its question: `cbrcor-3d-ia-stable-value`. `ccnacyber-3d-url-defanged` cites RFC 3986, which does not cover defanging: to correct in the next pass on ccna-cyber.
