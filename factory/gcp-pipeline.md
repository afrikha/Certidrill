# Google Cloud pipeline (state file for the main session)
Done: gcp-pca, gcp-ace (branch gcp-pca pushed).
Remaining (13): gcp-cdl gcp-gail gcp-gwa gcp-adp gcp-paa gcp-pdbe gcp-pcd gcp-pde gcp-pcde gcp-pcse gcp-pcne gcp-pmle gcp-psoe
Steps per cert: A (architect agent) -> check-cert -> make_tasks course/questions(/cases) + EN-only patch -> C,Q,K agents -> validate+simulate -> QZ tasks -> quiz agents + FIX agents -> final checks -> spec SPECS-GOOGLE-CLOUD.md -> device tree + user command.
Agents: one-line final answers; max ~20 concurrent.
Scripts: python3 factory/gcp_tasks.py write <cert> (C/Q/K tasks), python3 factory/gcp_tasks.py quiz <cert> (QZ tasks). Agent prompt: "Repository /home/claude/afrikha/certidrill. Execute factory/tasks/<id>.md exactly. No git, no sub-agents, no model identifier. Final answer: one line."
Quiz agents: prompt = factory/QUIZ-AGENT.md + GCP overrides (docs.cloud.google.com, English only, don't edit chapters/bank).
FIX: per cert, model factory/tasks/FIX-gcp-ace.md (course + bank halves), then a second course pass from QZ reports.
Vendor hosts: add any new hosts to lib/vendors.ts google entry + factory/gcp-local.diff + docs/SPECS-GOOGLE-CLOUD.md §3.1.
2026-12-01: all 13 A done (referential OK). gcp-cdl is [en, fr]. Vendor hosts added (gcp-local.diff, spec §3.1). Queue: factory/gcpqueue.txt / gcplaunched.txt via `python3 factory/gcpq.py N` (236 C/Q tasks). pcse C done + Q 1a-c,2a-b done. Weekly usage limit hit once (2026-11-30 night): wave relaunched 2026-12-01 08:15.
2026-12-01 08:40: user asked to stop at 70% of weekly credit; usage not readable by Claude -> launches PAUSED until user gives the % (running: Q-gcp-pdbe-1c, Q-gcp-pdbe-3b). Next in queue: python3 factory/gcpq.py.
Budget: 7% at 08:38 after ~22 agents (~0.35%/agent). Stop launches at est. 65% and ask user. Per cert after writing: quiz agents (2 chapters each) + FIX bank in parallel, then FIX course. Agents launched since 08:38 counter below:
08:45 launched 16 (pcse QZ x7, FIX-pcse-bank, pdbe-4a..4c, cdl C1-4, Q-cdl-1a). Count since 08:38: 16. Ask user for % again at ~60.
WebFetch hourly limit hit with ~18 concurrent agents: keep ~10-12 concurrent. 21 launched since 08:38 before pdbe QZ.
~09:50: pcse+pdbe QZ and FIX-bank done; launching FIX-course x2 + 8 queue. Count since 08:38: 37
~10:00 pcse + pdbe DONE (validated). Count since 08:38: ~42
09:38 user: 16% (from 7% at 08:38, ~35 agents => ~0.27%/agent). Next check at ~40%: after ~80 more agents. Stop at est. 68%.
cdl writing done 10:40. cdl QZ pairs launched: 11+12,21+22,23+31,32+41 + FIX-cdl-bank. TODO: QZ 42+51, 52+61, 62 then FIX-cdl-course. Count ~59.
gail: Imagen retired (date 2026-06-30 vs 08-17 conflicting) — FIX-gail must handle; objective 1.4.3 names Imagen.
~11:30 gail writing done; launching gail QZ x6 + FIX bank + adp Q x3. count ~80
~12:15 cdl+gail DONE. 4 certs done today. Paused, asking user %. adp: C done, Q 1a-1d,2a done.
10:45 user: 23% (~0.2%/agent). Next check after ~100 agents (~45%). Counter reset to 0 at 10:45.
adp writing done; WebFetch budget exhausted often with ~12 agents -> run ~8 concurrent. count since 10:45: 21
adp DONE. pcd writing done; pde course done. count since 10:45: ~44 after this wave
pcd QZ+FIX bank done; FIX-pcd-course running; pde Q 1c,2a-c,3a,3b,4a running (1a,1b done). count since 10:45: ~52
pde QZ+FIX bank done; count since 10:45 ~79 after this wave; ASK USER %
pde DONE. Paused for user %.
13:25 user: 36% (~0.16%/agent). ~160 tasks left -> fits. Next check after ~110 agents (~55%). counter reset 13:25.
- pcde: ch44 says log-based metrics ignore excluded entries; docs: user-defined LBMs count them (4a/4c reports) -> FIX-course
- pcde writing done 630q; QZ pairs: (11,12)(13,14)(15,21)(22,23) launched first; then (31,32)(41,42)(43,44)(51,52); then FIX-course
- pmle FIX notes: prebuilt training images (TF2.17/PT2.4/sklearn/XGB) past availability -> review ch32 (3b); optimized TF runtime stale (4c); ML.EXPLAIN_PREDICT DNN no longer listed (3a); Feature Store SDK historical fetch Preview (2a); Flex PayGo/preference tuning/RLFT stages unverified (1b); traffic-split `0` key (4a)
- pcde QZ 16 done + FIX-bank done -> FIX-course launched. pmle writing done 629q -> QZ (6 agents) + FIX-bank launched
- pcde COMPLETE (bank+16 QZ+FIX). pmle QZ 11 + FIX-bank done -> FIX-course launched
- pmle COMPLETE. paa: 3/? C done, Q 1a 1b 2a 2b 3a 3b done
- paa FIX notes: ADK SequentialAgent/ParallelAgent/LoopAgent deprecated -> graph workflows (ch32, ch42 still teach them); Agent Gateway tracing Preview (ch51); Evals stage (Preview page vs GA blog); semantic governance Preview; ADK tool confirmation not with VertexAiSessionService; 3 bank warnings blog-only refs (4a)
- usage 47% at 15:18 (~62 agents since 13:25, ~0.18%/agent). Next check ~60% after ~70 more agents. Remaining est ~90 agents -> ~63%
- paa QZ 8 + FIX-bank done -> FIX-course launched (also fix bank gcppaa-4b-permission-predict: roles/aiplatform.user to agent advised against)
- psoe FIX notes: YARA-L dashboard examples unverified; scheduled reports Pre-GA (6.1.3); playbook Triage Agent step + custom transformers Pre-GA; SCC security graph Preview (3.1.7); unified Content Hub Pre-GA
- paa COMPLETE (ch32 ~2600 words, over guide)
- psoe FIX notes 2: ch41 composite rule max match window 48h vs docs 14 days; match window 48h vs 72h tumbling (4a); ch51 Vulnerability Assessment also in Standard; quarantine firewall doesn't cut existing connections; ch62 silent-forwarder window+absence must sum to 1h; Gemini rule generation single-event vs match example; SCC graph search Preview; Content Hub Pre-GA (keep with stage stated); Cloud Logging retention 400/30 unverified
- psoe QZ 14 + FIX-bank done -> FIX-course (also bank: gcppsoe-3a-udm-encoded-powershell case-insensitive search; gcppsoe-4a-time-tumbling-daily tumbling windows pre-GA)
- psoe COMPLETE.
- pcne FIX notes: many gcloud flags unverified (policy-based routes, macsec, encrypted VLAN attachments, Cloud Router BGP/ASN/MD5 from memory, DNS routing policy, HA VPN over Interconnect, Cloud NAT, Packet Mirroring); ch14 on-prem range peering FOR_SELF vs docs NOT_SHARED; 130.211.0.0/22 no longer on health-check page (ch22,62,63,65); NGFW tier for geolocation objects/secure tags; chapters 11,12,23,25,31,33(~2980),65 over length
- pcne bank notes: custom learned routes AS path vs MED (4b); multihop BGP 2 vs 4 hops Dedicated/Partner (5a); swp-next-hop-region distractor allowGlobalAccess (6b); container-native LB URL now GKE Ingress page (3a)
- pcne QZ 25 + FIX-bank done -> FIX-course (bank: gcppcne-2b-prio-static-beats-dynamic; ADD_COST_TO_MED spelling in bank vs ch43)
- usage 56% at 17:14 (~50 agents since 47%). +~10 since. gwa needs ~30 agents -> ~64%. Next check after ~20 gwa agents
- pcne COMPLETE (7 chapters over length; PBR-loop answer needs human decision)
- gwa notes: 4.1.2 'security questions' no admin setting -> covered as account recovery + backup codes (ch41)
- gwa notes: Directory Sync public beta but objective 1.1.6 names it (keep with stage stated); 6.3.3 truncated in guide; ch63-65 facts from memory (over-quota, Gmail 25-day restore, Devices path)
- gwa notes: 3.1.6 Vault export location has no standalone setting (region picked per export)
- gwa notes: 2.3.2 booking rules no admin feature -> covered via sharing/free-busy/auto-accept (ch25)
- gwa notes: ch31 Drive retention covers Sites by default vs docs (Sites own rules unless setting changed); ch33 two ethical-wall designs contradict Block-wins rule; Chrome 'Allow install' label + group-over-OU rule unverified
- usage 59% at 17:37. gwa notes: ch51 omits device management rules + hijacking protection under basic mgmt; ch43 app features also with basic mobile mgmt (contradiction); log event names unverified; passkey skip passwords stage
- gwa notes: ch64 Accounts report has no last sign-in column; ch65 outages can raise Apps outage alert in alert center
- gwa QZ 26 + FIX-bank done -> FIX-course (bank: gcpgwa-6b-status-outage-alert vs ch65)
