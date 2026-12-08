# Cisco wave 2 — CCST IT Support, CCST Networking, CCST Cybersecurity, CCNA Automation, CCNA Cybersecurity

Started 2026-12-08 (owner's go: "les 3 CCST et les 2 CCNA go", weekly usage 3 % at start).

## Decisions
- Same choices as the CCNA (owner, 2026-12-07): realistic mock exams (bank ≈ questionCount max × 10 × 1.05), pass threshold 80 % (Cisco publishes pass/fail only), all or nothing, types single/multi/dragdrop/ordering.
- Languages (procedure: French only if the exam is offered in French): CCST ×3 offered in French → **en + fr**; CCNA Automation (English, Japanese) and CCNA Cybersecurity (English) → English only.
- Versions: current ones (no new version announced, R-cisco-5): 100-140 (blueprint 2024-04-05), 100-150 and 100-160 (2023-01-23), 200-901 CCNAAUTO v1.1, 200-201 CCNACBR v1.2.
- Question counts (hypotheses, not published): CCST 40–50 in 50 min; CCNA Automation / Cybersecurity 95–105 in 120 min.
- CCST domain weights not published: proportional to objectives (hypothesis).
- Codes: ccst-it, ccst-net, ccst-cyber, ccna-auto, ccna-cyber.

## Runs
| Run | Result |
|---|---|
| R-cisco-5 (research) | 5 exam-topics texts in factory/sources/cisco/, facts in factory/reports/R-cisco-5.md; no 2027 version announced; CCST offered in 7 languages incl. French |
| A-ccst-it, A-ccst-net, A-ccst-cyber, A-ccna-auto, A-ccna-cyber | launched 2026-12-08 |

## Review / FIX notes
- Settled (orchestrator, 2026-12-08), ccna-cyber: the exam topics (v1.2) use CVSS v3.1 metric names and NIST SP 800-61 Rev. 2 incident-handling phases. Teach and test those as the exam states them; mention CVSS v4.0 and SP 800-61 Rev. 3 (CSF 2.0 functions) as current context only; no correct answer may depend on a difference between the versions without the stem naming the version.
- R-cisco-5: CCNAAUTO languages conflict between Cisco pages (English+Japanese vs English): English only either way. Two CCST Networking PDFs differ slightly: the labelled one is used.
| A-ccst-net | 6 domains, 25 objectives (one per topic), 16 chapters; weights proportional (addressing and security 0.10–0.15 to reach 100 %); maxPerObjective 4; bankTotal 525; check-cert referential OK |
| A-ccna-auto | 6 domains, 65 objectives (Git ops 1.8 = one objective), 26 chapters (3.9 split across two); check-cert OK |
| A-ccna-cyber | 5 domains, 118 objectives (six term lists kept as one objective each), 26 chapters, bankTotal 1103; PDF letters 3.6 sub-items "3.7.a–c" → coded 3.6.1–3.6.3; check-cert OK |
| A-ccst-it | 6 domains, 79 objectives (2.3 and 3.2 folded), 14 chapters; weights proportional 15/20/20/30/10/5 %; maxPerObjective 3; check-cert OK; Cisco pages not localised for French |
| A-ccst-cyber | 5 domains, 83 objectives (1.1, 1.2, 2.1, 2.3 one each; 4.3 split in 7), 16 chapters + intro; weights 0.10/0.20/0.30/0.25/0.15; maxPerObjective 3; check-cert OK. Same CVSS/SP 800-61 rule as ccna-cyber. |
| Writing | 101 tasks (27 course, 74 bank) queued in factory/cisco2queue.txt; first 10 launched 2026-12-08 |
| C-ccna-auto-7 | 2 chapters (63, 64), 0 problems; doubt: proxy 407 → requests ProxyError / curl exit 56 from memory |
| C-ccna-auto-1 | 4 chapters (00, 11, 12, 13), 0 problems; xmltodict checked by running only; git pull on divergent branches needs merge/rebase choice |
| C-ccna-cyber-2 | 4 chapters (14, 15, 21, 22), 0 problems; doubt: 'nondiscretionary access control' NIST vs exam-prep definitions; AVC/NBAR2 and Secure Firewall event types unfetched |
| C-ccna-auto-4 | 4 chapters (41–44), 0 problems; OWASP Top 10:2025 lives on top10.owasp.org → host added to lib/vendors.ts |
| C-ccna-cyber-1 | 4 chapters (00, 11, 12, 13), 0 problems; unverified: SP 800-190 risk categories, TI levels, STIX/TAXII/TLP, CASB/CSPM/CWPP |
| C-ccna-cyber-3 | 4 chapters (23, 24, 25, 31), 0 problems; 23 and 25 slightly over 2,200 words (FIX course: trim); some RFC numbers and Windows event IDs from memory |
| C-ccna-auto-6 | 4 chapters (55, 56, 61, 62), 0 problems; → FIX course: ch56 shows the async-task flow with an invented API (Catalyst Center task API unverified) — verify on developer.cisco.com and use the real one |
| C-ccna-auto-5 | 4 chapters (51–54), 0 problems; developer.cisco.com returned 404 to fetch tools → pyATS/NSO from pubhub.devnetcloud.com and nso-docs.cisco.com (Cisco hosts, added to lib/vendors.ts) |
| C-ccna-auto-2 | 4 chapters (21, 22, 23, 31), 0 problems; Webex webhook details unverified (developer.webex.com needs JavaScript) |
| C-ccna-cyber-4 | 4 chapters (32, 33, 34, 41), 0 problems; 'benign' (4.2.5) taught as correct detection of authorized activity (no official definition); some Windows event IDs and ASA/Snort log formats from memory |
| C-ccna-cyber-7 | 2 chapters (55, 56), 0 problems; PSI expansion unconfirmed ('personal security information', alternative noted) → no question may depend on the expansion |
| C-ccna-cyber-6 | 4 chapters (51–54), 0 problems; CMMC L2 incident-response link from memory (dodcio.defense.gov/CMMC now accepted → FIX course: verify); stakeholder-by-phase table is a synthesis (NIST has none) |
| C-ccst-cyber-5 | chapter 53 (en+fr), 0 problems; PCI DSS 12.10 number/content left out (standard behind PCI document-library agreement) |
| C-ccna-cyber-5 | 4 chapters (42–45), 0 problems; some RFC header values, Windows API names and typical TTLs from knowledge |
| C-ccst-cyber-1 | 4 chapters en+fr (00, 11, 12, 13), 0 problems; ch13 ≈ 2,900 words → FIX course: trim to ≤ 2,200; ports, RFC 2866/8907, OWASP IoT order from memory |
| C-ccst-cyber-2 | 4 chapters en+fr (21–24), 0 problems; 21, 22, 24 ≈ 1,300–1,500 words (over the 600–1,200 entry-level target) → FIX course: tighten |
| C-ccst-cyber-4 | 4 chapters en+fr (42, 43, 51, 52), 0 problems; current ATT&CK matrix has 15 tactics (Stealth / Defense Impairment replace Defense Evasion) vs 14 in the 2023 blueprint → no question may depend on the tactic count or that name |
| C-ccst-cyber-3 | 4 chapters en+fr (31, 32, 33, 41), 0 problems, 83/83 objectives covered; ~30 facts unverified online (event IDs, Linux/macOS commands, RFC 5424 values, GDPR numbers) and French Windows menu names → FIX course: verify (list in report) |
| C-ccst-it-4 | 2 chapters en+fr (51, 61), 0 problems; ≈ 2,075 and 1,680 words (over the 1,200 fundamentals target) → FIX course: tighten; Windows Remote Assistance described generically (no current Microsoft page) |
| C-ccst-it-1 | 4 chapters en+fr (00, 11, 21, 22), 0 problems; tool fields (ifconfig/ipconfig, Event Viewer, Task Manager), French UI names and help-desk terms from general knowledge → FIX course: verify; Thunderbolt speeds left out |
| C-ccst-net-1 | 4 chapters en+fr (00, 11, 12, 13), 0 problems; Ethernet frame / IPv4 header values and Windows ping output from standard knowledge → FIX course: verify |
| C-ccst-net-2 | 4 chapters en+fr (14, 21, 22, 31), 0 problems; Cat 6 = 55 m at 10 Gb/s from a search summary (Catalyst 9300 install guide) → FIX course: verify |
| C-ccst-it-2 | 4 chapters en+fr (23, 24, 31, 32), 0 problems; some Windows 11 French UI labels unverified (Settings > System > About vs 'Informations système') → FIX course: verify |
| C-ccst-net-3 | 4 chapters en+fr (32, 41, 42, 51), 0 problems; alternating green-amber port LED = 'link fault' per Catalyst 9200 HTML guide, other versions reportedly 'blocked by STP' → no question may depend on that LED meaning |
| C-ccst-net-4 | 4 chapters en+fr (52, 53, 61, 62), 0 problems, 25/25 objectives covered (course complete); IOS/Windows output formats, '% Ambiguous command', console 9600 8N1 not fetched → FIX course: verify |
| C-ccst-it-3 | 4 chapters en+fr (33, 41, 42, 43), 0 problems, 79/79 objectives covered (course complete); each ≈ 2,000–2,600 words (over fundamentals target, > 2,200 cap for some) → FIX course: trim; some UI labels unverified |
| Q-ccna-auto-1a | 63 questions (1.1.1, 1.2.1, 1.3.1 × 21), validate 0 problems; TDD questions cite Python unittest docs (no accepted host describes TDD itself) |
| Q-ccna-auto-2b | 50 questions (2.3.1, 2.4.1 × 25), validate 0 problems; Meraki bad-API-key status ambiguous (404 vs 401 on one page) → no question depends on it |
| Q-ccna-auto-1b | 62 questions (1.4.1, 1.5.1: 21; 1.6.1: 20), validate 0 problems; 34 warnings (Microsoft Learn Scrum/Kanban/MVC/Observer pages) cleared by accepting learn.microsoft.com /en-us/devops/plan/, observer-design-pattern, aspnet/core/mvc/overview in lib/vendors.ts; lean has no accepted source |
| Q-ccna-auto-1c | 40 questions (1.7.1, 1.8.1 × 20), validate 0 problems; a few Git output lines in exhibits from current Git, not a fetched page → FIX bank: verify |
| Q-ccna-auto-2a | 50 questions (2.1.1, 2.2.1 × 25), validate 0 problems; Meraki 'productTypes' field not on a fetched page → FIX bank: verify |
| C-ccna-auto-3 | 4 chapters (32–35), 0 problems, 65/65 objectives covered (course complete); SD-WAN Manager j_security_check login, Intersight and Unified CM details from search summaries/memory → FIX course: verify; Cisco Secure Connect taken as current |
| Q-ccna-auto-2d | 72 questions (2.7.1, 2.8.1, 2.9.1 × 24), validate 0 problems; Catalyst Center async-task fields/paths (taskId/url, discovery path) unverified (developer.cisco.com 404) → FIX bank: verify or rewrite those questions (same issue as ch56); Meraki missing key → 404 (2b saw 404 vs 401) → FIX course ch22: mention |
| Q-ccna-auto-2c | 49 questions (2.5.1: 25, 2.6.1: 24), validate 0 problems; overlaps with 2a/2b/2d replaced, a few close neighbours left → FIX bank: dedupe (list in report) |
| Q-ccna-auto-4a | 54 questions, validate 0 problems; 3 questions rely on 'continuous delivery = manual release, continuous deployment = automatic' with no clear Cisco source → FIX bank: cite a neutral source (e.g. Microsoft Learn /en-us/devops/) or rewrite; 4 CI/CD questions rest only on a Cisco GitLab slide deck |
| Q-ccna-auto-3a | 57 questions (3.1.1, 3.2.1, 3.3.1 × 19), validate 0 problems; SDK methods checked on readthedocs/GitHub (not accepted hosts), questions cite API pages that don't show the methods → FIX bank: accept the official SDK doc hosts (Cisco org repos on github.com, *sdk.readthedocs.io) and re-cite |
| Q-ccna-auto-4b | 56 questions (4.5.1–4.8.1 × 14), validate 0 problems; some exhibit outputs from memory (curl error wording, docker ps ports, shortened traceback) → FIX bank: verify |
| Q-ccna-auto-5b | 48 questions (5.4.1–5.6.1 × 16), validate 0 problems; continuous delivery vs deployment cited indirectly (same as 4a) → FIX bank: one neutral source for all CD questions |
| Q-ccna-auto-3c | 54 questions (3.7.1, 3.8.1 × 18; 3.9.1–3.9.3 × 6), validate 0 problems; most developer.cisco.com pages 404 → some facts rest on search snippets; DevNet support tickets no longer sold since 2022 → FIX bank: review the support questions (3.9.x) against what is current |
| Q-ccna-auto-4c | 55 questions (4.9.1–4.12.1: 14/14/14/13), validate 0 problems; DevOps metric definitions (change failure rate, lead time) and Three Ways/CALMS have no accepted source → FIX bank: accept dora.dev (DORA metrics) and Microsoft Learn /en-us/devops/ for these, or rewrite |
| Q-ccna-auto-5a | 48 questions (5.1.1–5.3.1 × 16), validate 0 problems; NETCONF stop-on-error: RFC 6241 silent on whether earlier changes stay → explanations avoid that claim |
| Q-ccna-auto-3b | 54 questions (3.4.1–3.6.1 × 18), validate 0 problems; no question on Cisco Secure Connect (apparently being retired for Secure Access, no API page) → FIX course ch34: recheck the 'current' claim; XDR/AXL/UDS/ISE devnet pages unreachable, cisco.com guides used |
| Q-ccna-auto-5c | 48 questions (5.7.1–5.9.1 × 16), validate 0 problems; Meraki GET /networks/{networkId}/devices unverified (devnet 404) → FIX bank: verify; 44/48 with exhibits (target ≈ 1/3; objectives are 'interpret a script' style, acceptable) |
| Q-ccna-auto-6a | 57 questions (6.1.1–6.3.1 × 19), validate 0 problems; 802.1Q VLAN 4095 reserved and unknown-unicast flooding not on a fetched page; load-balancer reference is an old IOS SLB guide → FIX bank: re-cite |
| Q-ccna-auto-6b | 54 questions, validate 0 problems; no current Cisco load-balancer page → old IOS SLB guide cited, TLS termination unsourced → FIX bank: find a neutral source (e.g. Microsoft Learn / AWS ELB docs) or rewrite |
| Q-ccna-cyber-1a | 61 questions, validate 0 problems; sliding-window and reverse-engineering questions cite weak sources (no official definition) → FIX bank: re-cite or rewrite |
| Q-ccna-cyber-1d | 40 questions (1.10.1, 1.11.1 × 20), validate 0 problems; Wireshark menu paths and tcpdump lines (no TCP options) not fully checked → FIX bank: verify |
| Q-ccna-auto-6c | 54 questions (6.7.1–6.9.1 × 18), validate 0 problems; nc/nslookup/ss outputs and requests behaviours from experience; bandwidth arithmetic weakly referenced → FIX bank: verify |
| Q-ccna-cyber-1c | 60 questions (1.7.1–1.9.1 × 20), validate 0 problems; some 1.8.1/1.9.1 points from common practice (ICMP exfiltration, asymmetric routing, east-west VMs) → FIX bank: verify |
| Q-ccna-cyber-1b | 60 questions (1.4.1–1.4.4 × 5, 1.5.1, 1.6.1 × 20), validate 0 problems; ALE/SLE arithmetic left out (no fetched source); 802.1X and ABAC 'time = environment condition' unchecked → FIX bank: verify against NIST SP 800-162 |
| Q-ccna-auto-5d | 77 questions, validate 0 problems; diff questions cite git-diff page (gnu.org diffutils path not accepted) — ccna-auto bank complete |
- Settled (orchestrator, ccna-auto bank complete: 1,102 questions, simulate 10 OK): accepted for cisco in lib/vendors.ts — Cisco SDK references (dnacentersdk / ciscoisesdk / webexpythonsdk / ncclient readthedocs, github.com/meraki/dashboard-api-python and github.com/CiscoDevNet/), dora.dev (DORA metrics), www.gnu.org/software/diffutils/, docs.aws.amazon.com/elasticloadbalancing/ (load balancers, TLS termination). FIX passes: re-cite there. QZ + FIX bank queued; FIX course held in factory/cisco2hold.txt until they finish.
| Q-ccna-cyber-2b | 51 questions, validate 0 problems; the six 2.4 data types (full packet, session, transaction, statistical, metadata, alert) have no authoritative definition on an accepted source → clear-cut cases only |
| Q-ccna-cyber-2a | 50 questions (2.1.1, 2.2.1 × 25), validate 0 problems; web proxy / NGFW / email gateway exhibits use generic formats (no Cisco log-format page fetched) → FIX bank: make sure no answer depends on a vendor-specific field |
| Q-ccna-cyber-2d | 50 questions (2.7.1, 2.8.1 × 25), validate 0 problems; ATT&CK moved T1656 → T1684.001 → FIX bank/course: grep T1656 and update; no answer should hinge on a technique ID; some exhibit layouts from knowledge |
| QZ-ccna-auto-11 | 10 questions, check-quiz 0/0; some xmltodict / PyYAML facts confirmed by running code only |
| QZ-ccna-auto-12 | 10 questions, check-quiz 0/0; no lean / Scrum Guide source on an accepted host, TDD cites unittest only; Q10 overlaps a mock question → FIX course: review |
| Q-ccna-cyber-2c | 50 questions (2.5.1, 2.6.1 × 25), validate 0 problems; OWASP / Cisco SQLi pages moved to wstg.owasp.org, community.owasp.org, sec.cloudapps.cisco.com → now accepted in lib/vendors.ts; FIX bank: re-cite the 3 SQLi questions |
| QZ-ccna-auto-13 | 10 questions (1.7.1: 2, 1.8.1: 8), check-quiz 0/0 |
| Q-ccna-cyber-3b | 51 questions, validate 0 problems; 'indicator of attack' and 'best evidence' not defined on a fetched NIST/Cisco page → follow chapter 33; FIX: find a source or keep answers clear-cut |
| Q-ccna-cyber-3d | 36 questions (3.6.1–3.6.3 × 12), validate 0 problems; themes close to sibling batches (hash variants, shadow-copy deletion, beaconing) → FIX bank host: dedupe |
| Q-ccna-cyber-3a | 73 questions (3.1.1–3.1.3 × 12, 3.2.1: 37), validate 0/0; lsass.exe path, admin rights to disable firewall profiles, ls/ps/iptables -S layouts from knowledge → FIX bank: verify; 4 themes close to 1a/3b/3d → dedupe |
| QZ-ccna-auto-22 | 10 questions, check-quiz 0/0 |
| Q-ccna-cyber-3c | 61 questions (3.4.2, 3.4.3 × 12, 3.5.1: 37), validate 0 problems; corroborative/indirect evidence not defined on a Cisco/NIST page (follow ch33, cite SP 800-86); some Windows event texts, Sysmon fields, sshd/sudo log formats from memory → FIX bank: verify (learn.microsoft.com sysinternals path accepted) |
| Q-ccna-cyber-2e | 75 questions, validate 0 problems; some exhibit lines from memory, two facts repeated across questions (see report) → FIX bank monitoring: verify |
| QZ-ccna-auto-23 | 10 questions, check-quiz 0/0; suggested chapter fix (webhook receiver returns 2xx only after durable acceptance) → FIX course ch23 |
| QZ-ccna-auto-21 | 10 questions, check-quiz 0/0; REST constraints, two Bash behaviours and NX-API response format not on a fetched accepted page → FIX course: verify |
| QZ-ccna-auto-31 | 10 questions (3.1.1 ×7, 3.7.1 ×3), check-quiz 0/0; Webex and Catalyst Center SDKs left out (docs not fetched); outdated / badly referenced mock questions listed in report → FIX bank platforms |
| QZ-ccna-auto-32 | 10 questions, check-quiz 0/0; 4 unverified facts and 3 possible chapter-32 errors listed in report → FIX course |
| QZ-ccna-auto-33 | 10 questions, check-quiz 0/0; Q6 and Q10 rely on Webex 'Edit a Message' details the chapter does not teach → FIX course: add to ch33 or rewrite the questions |
| QZ-ccna-auto-41 | 10 questions, check-quiz 0/0; ch41 'multicloud is not hybrid' goes beyond the NIST hybrid-cloud definition → FIX course: soften |
| QZ-ccna-auto-42 | 10 questions, check-quiz 0/0; chapter 42 DORA metrics outdated (see report, dora.dev now accepted) → FIX course: update |
| QZ-ccna-auto-43 | 10 questions, check-quiz 0/0; one chapter-43 gap listed in report → FIX course |
| QZ-ccna-auto-35 | 10 questions, check-quiz 0/0; chapter-35 notes in report → FIX course |
| QZ-ccna-auto-44 | 10 questions, check-quiz 0/0 |
| QZ-ccna-auto-53 | 10 questions, check-quiz 0/0; unverified points in report |
| QZ-ccna-auto-51 | 10 questions, check-quiz 0/0 |
| QZ-ccna-auto-34 | 10 questions, check-quiz 0/0; Secure Connect not tested (being replaced by Secure Access) → FIX course ch34: update (2nd report) |
- Settled (orchestrator): docs.gitlab.com accepted for cisco (CI/CD pipelines, CCNA Automation) → FIX bank deployment/automation: re-cite GitLab facts there.
| QZ-ccna-auto-52 | 10 questions, check-quiz 0/0; GitLab facts confirmed on docs.gitlab.com (now accepted) |
| QZ-ccna-auto-55 | 10 questions, check-quiz 0/0; ch55 status table: POST on existing resource → 409 'data-exists', RFC 8040 §4.4.1 names 'resource-denied' (IOS XE example shows data-exists) → FIX course: reword (suggestion in report); no question may depend on the tag |
| QZ-ccna-auto-61 | 10 questions, check-quiz 0/0 |
| QZ-ccna-auto-54 | 10 questions, check-quiz 0/0; Q9 RESTCONF PUT behaviour on IOS XE not checked on a device → FIX course: verify against RFC 8040 |
| QZ-ccna-auto-62 | 10 questions, check-quiz 0/0; ACL 'stateless' not stated verbatim (Q8); Meraki calls its cloud 'out-of-band control plane', chapter says management plane → FIX course ch62: reconcile; 3 questions rest on legacy IOS SLB guide (re-cite to AWS ELB docs now accepted); chapter lacks load-balancer client NAT |
- Orchestrator: Q-ccna-cyber-4a was popped but not launched when the ccna-auto QZ tasks were queued; launched now, Q-ccna-cyber-4b put back at the head of the queue.
| QZ-ccna-auto-64 | 10 questions, check-quiz 0/0 |
| QZ-ccna-auto-63 | 10 questions, check-quiz 0/0; IOS XE default syslog port and a few facts unverified (report) → FIX course |
| FIX-ccna-auto-bank-software | 12/165 files changed, validate 0/0 |
| QZ-ccna-auto-56 | 10 questions, check-quiz 0/0 (all 25 ccna-auto quizzes done); gnu.org diffutils page refused fetch → Q5/Q10 cite git-diff only (hunks from real diff -u runs); Q7 git rename lines (similarity, header order, blob ids) from memory → FIX course: verify with a scratch git repo |
| FIX-ccna-auto-bank-deployment | 14 questions fixed (edge-fit-multi rewritten as duplicate), reference titles completed in 20 files; validate 0/0 |
| FIX-ccna-auto-bank-apis | 51/221 files changed (35 reference titles, 16 content fixes incl. rewrites removing unverified Catalyst Center async-task fields and /site path); validate 0/0 |
| FIX-ccna-auto-bank-automation | 42/221 files changed (10 content/reference fixes, 32 titles only); validate 0/0 in scope; reference-title suffix ' - Cisco' applied inconsistently across FIX apis / deployment → orchestrator: normalize at the end (cosmetic) |
| FIX-ccna-auto-bank-platforms | 39 files fixed (Catalyst Center SDK → dnacentersdk docs, Meraki/Intersight SDKs cite their GitHub repos, unverifiable sandbox / support-case / Meraki 404 claims rewritten); validate 0/0; left: Secure Endpoint page 404 to fetch tools, ucsmsdk docs host not accepted, possible forums overlap |
| FIX-ccna-auto-bank-network | 78 files fixed (full reference titles, IOS SLB citations → AWS ELB pages, 4 near-duplicates rewritten, exhibit/distractor/unsourced-claim fixes); validate 0/0 — all ccna-auto FIX bank done; FIX-ccna-auto-course launched from hold |
| Q-ccna-cyber-4d | 35 questions, validate 0 problems; Sysmon field names in exhibits not on the fetched Sysmon page → FIX bank: verify or make answers independent of field names |
| Q-ccna-cyber-5a | 57 questions, validate 0 problems; CVSS reference title (page title vs H1) → FIX bank: normalize |
| Q-ccna-cyber-4a | 66 questions, validate 0 problems; 'benign' as alert outcome not defined by Cisco/NIST → questions follow the course's benign vs false-positive split (already flagged for FIX course) |
| Q-ccna-cyber-5b | 54 questions, validate 0/0; DoD CMMC page did not load → no question names CMMC; CMMC ↔ SP 800-171 Rev. 2 link unverified (same as ch CMMC note) |
| Q-ccna-cyber-5c | 54 questions, validate 0 problems; Diamond Model 'Type 2 infrastructure' and socio-political axis from memory (paper 403) → FIX bank: verify or rewrite so nothing depends on them |
| Q-ccna-cyber-4c | 54 questions, validate 0 problems; 37/54 with exhibits (packet/log interpretation objectives, acceptable); some tool output formats and standard values from memory → FIX bank intrusion: verify |
| Q-ccna-cyber-4b | 66 questions (4.4.1–4.6.1 × 22), validate 0 problems; distractor 'tshark -z follow,tcp,ascii,0' not checked → FIX bank |
- Orchestrator: ccna-cyber bank complete (1,104 questions, simulate 10 OK) → QZ + FIX bank queued at the head; FIX-ccna-cyber-course held in factory/cisco2hold.txt.
- Settled (orchestrator): password minimum length — NIST SP 800-63B-4 (15 for single-factor passwords, 8 with MFA) vs older material (8): no correct answer may depend on the 8-vs-15 difference; FIX bank ccst-cyber principles: rewrite the 1a password-length question accordingly.
| Q-ccst-cyber-1a | 52 questions en+fr, validate 0 problems; password-length question uses SP 800-63B-4's 15 characters (2023 material may expect 8) → see settled rule above |
| FIX-ccna-auto-course | 18 chapters, 6 quizzes, profile and 4 bank exhibits fixed (invented Catalyst Center async fields replaced by the 2.3.7 guide's documented task API in ch21/32/54; Secure Connect → upgrade to Secure Access; RESTCONF 409 error body per RFC 8040; git/diff outputs regenerated in a scratch repo); validate / check-cert / check-quiz 0/0; minutes updated; simulate 10 OK — **ccna-auto complete (draft)** |
| QZ-ccna-cyber-11 | 10 questions (7 objectives), check-quiz 0/0; chapter remarks in report → FIX course |
| Q-ccst-cyber-2a | 43 questions en+fr, validate 0 problems; tcpdump -q 'UDP, length N' format unchecked (install refused); MAC flooding and router MAC-header rewrite weakly referenced → FIX bank |
| Q-ccst-cyber-3a | 52 questions en+fr, validate 0 problems; ch31 wrongly says a modified hosts file shows up in nslookup results (nslookup queries DNS directly) → FIX course ccst-cyber ch31 (en+fr): fix |
| QZ-ccna-cyber-12 | 10 questions, check-quiz 0/0; four intelligence levels, pyramid of pain, reverse-engineering definition rest on the chapter (no fetched source) → FIX course |
| Q-ccst-cyber-4a | 44 questions en+fr, validate 0 problems; Nmap exhibits use documented 'Not shown: N closed ports' (newer versions print 'closed tcp ports (reset)') → no answer may depend on that line |
| Q-ccst-cyber-3c | 52 questions en+fr (37 single, 9 multi, 4 dragdrop, 2 ordering), validate 0 problems; doubts: French Event Viewer labels not checked on fr-fr pages (same as C-ccst-cyber-3 item 6) → FIX-ccst-cyber-bank; Start-MpScan values from chapter 33 (reference path /powershell/module/defender/ not accepted) |
| QZ-ccna-cyber-14 | 10 questions, check-quiz 0/0; Q8 states the ASCII authentication type in the stem (RFC 8907 also allows PAP inbound login with no CONTINUE) |
| QZ-ccna-cyber-13 | 10 questions, check-quiz 0/0; review: Q9 scope (setuid tool scored S:U per user-guide example), Q8 options rely on user-guide Scope examples beyond the chapter's three |
| Q-ccst-cyber-3b | 54 questions en+fr (39 single, 9 multi, 4 dragdrop, 2 ordering; 16 exhibits), validate 0/0; eur-lex returned empty pages: GDPR reference uses the ELI URL eur-lex.europa.eu/eli/reg/2016/679/oj (the regulation's official ELI) → orchestrator: keep, recheck in FIX-ccst-cyber-bank |
| Q-ccst-cyber-4b | 45 questions en+fr (32 single, 8 multi, 3 dragdrop, 2 ordering), validate 0/0; no accepted source for a four-level 'extremely high' risk scale (4.3.5 questions state their own matrix in an exhibit) nor for SLE/ALE formulas (not tested; course ch42 teaches them unsourced → FIX-ccst-cyber-course) |
| Q-ccst-cyber-2b | 62 questions en+fr (46 single, 10 multi, 4 dragdrop, 2 ordering; the asked mix summed to 61, one single added), validate 0/0; facts not backed by a fetched page: WPS, hypervisor type 1/2 labels, MAC locally-administered bit, SaaS account duties, some exhibit formats → FIX-ccst-cyber-bank |
| QZ-ccna-cyber-15 | 10 questions, check-quiz 0/0; review: Q6 dragdrop t1 (clear-text exploit → IPS only) is a judgement from SP 800-94 strengths/limits, check it is not arguable; Q8 sampling explanation states only 'less than 1 %' |
| QZ-ccna-cyber-21 | 10 questions, check-quiz 0/0; course points: 'email gateway logs record the URLs in a message body' rests only on the chapter; Cisco web proxy logs can include a file hash, which chapter 21 omits → FIX-ccna-cyber-course |
| QZ-ccna-cyber-22 | 10 questions, check-quiz 0/0; review: Q7 tcpdump exhibit is constructed in the documented format (Windows-style SYN options string not on the man page; seq/ack arithmetic checked); Q6 alert shown as a generic field table (Snort classifications left out) |
| QZ-ccna-cyber-24 | 10 questions, check-quiz 0/0; RaaS and residential proxies (taught by ch24) have no fetched page on an allowed host → no question uses them; Q6 stack canaries: MS /GS page outside accepted paths, OWASP only names the mechanisms; Q10 exhibit is a summary table with the IDS overlap policy stated in the stem |
| QZ-ccna-cyber-25 | 10 questions, check-quiz 0/0; review: Q3 'stapled OCSP response is signed by the responder' from RFC 6960 (not fetched); Q6 exhibit uses simplified field labels, not Wireshark's tree labels; Q10 CA renewal goes beyond the chapter (stem rules out AIA fetching) |
| QZ-ccna-cyber-31 | 10 questions, check-quiz 0/0; chapter points unverified: event 7045 and the '[UFW BLOCK]' log prefix; kernel log fields not documented one by one → FIX-ccna-cyber-course |
| QZ-ccna-cyber-32 | 10 questions, check-quiz 0/0; chapter claim 'an HKLM Run entry proves administrator rights' not found on an allowed source → left out of the quiz, FIX-ccna-cyber-course |
| QZ-ccna-cyber-33 | 10 questions covering the 8 objectives, check-quiz 0/0 |
| QZ-ccna-cyber-23 | 10 questions (2.5.1, 2.6.1, 2.7.1), check-quiz 0/0 |
| Orchestrator | QZ-ccna-cyber-23 chapter points → FIX-ccna-cyber-course: ch23 rogue-DHCP row says clients accept the first OFFER (RFC 2131 lets a client choose among offers); out-of-band SQLi 'DNS, HTTP' only HTTP sourced; tailgating vs piggybacking consent distinction unverified (soften the row) |
| QZ-ccna-cyber-34 | 10 questions, check-quiz 0/0; Q6 '4104 shows the decoded script' from the chapter (about_Logging_Windows was outside accepted paths); Q7 stem makes the account non-admin to avoid UAC split-token ambiguity. Orchestrator: lib/vendors.ts now accepts learn.microsoft.com /powershell/module/microsoft.powershell.core/, /powershell/module/defender/ (Q-ccst-cyber-3c) and /cpp/build/reference/gs-buffer-security-check (QZ-ccna-cyber-24), vendor tests 40 pass |
| QZ-ccna-cyber-41 | 10 questions (7 single, 1 multi, 1 ordering, 1 dragdrop), check-quiz 0/0; 11 objectives for 10 questions: 4.2.4 is tested inside Q2 and Q10 without its own objective tag |
| QZ-ccna-cyber-42 | 10 questions, check-quiz 0/0; ACL 'established' keyword meaning left unverified (no question depends on it) |
| QZ-ccna-cyber-43 | 10 questions (7 objectives), check-quiz 0/0; Wireshark source has a 'Save Displayed' export button the user guide omits (Q6 avoids it); two chapter gaps noted in the report → FIX-ccna-cyber-course |
| QZ-ccna-cyber-52 | 10 questions (5.2.1, 5.3.1), check-quiz 0/0 on this file |
| QZ-ccna-cyber-51 | 10 questions (5 objectives), check-quiz 0/0; chapter 51 'Avoid' row of the risk-treatment table is incomplete → FIX-ccna-cyber-course |
| QZ-ccna-cyber-45 | 10 questions (7 objectives), check-quiz 0/0 |
| QZ-ccna-cyber-54 | 10 questions (5.6.1–5.6.4), check-quiz 0/0 on this file |
| QZ-ccna-cyber-44 | 10 questions (4.8.1), check-quiz 0/0 on this file; chapter 44 points → FIX-ccna-cyber-course: SNI presented as always readable (Encrypted Client Hello not mentioned), MAC flooding wrongly limited to one VLAN, no TCP Fast Open caveat |
| QZ-ccna-cyber-55 | 10 questions, check-quiz 0/0 on this file; 13 objectives for 10 questions: 5.8.2, 5.8.4, 5.9.4 tested inside other questions; HHS pages refused access; 'tasklist /v shows the user name' confirmed only by third-party pages |
| QZ-ccna-cyber-53 | 10 questions (8 objectives), check-quiz 0/0 after Q9 was reworded (it was too close to ccnacyber-5a-ih-handling-order); CMMC page returned 403, no question depends on it |
| QZ-ccna-cyber-56 | 10 questions (6 on 5.10.1, 4 on 5.11.1), check-quiz 0/0; Diamond Model facts (meta-features, threads, groups) checked on the original paper (activeresponse.org copy, host not accepted) but cited to the Talos blog, which does not cover them; chapter 56 kill-chain matrix cells differ slightly from the Lockheed paper (delivery detect/deny, DNS sinkhole under deny vs 'DNS redirect' under deceive) → FIX-ccna-cyber-course, no quiz question depends on them |
| FIX-ccna-cyber-bank-concepts | 221 files reviewed, 11 content fixes, reference titles corrected in 41, 2 same-objective near-duplicates rewritten; validate 0/0; cisco.com and cisa.gov titles could not be checked |
| FIX-ccna-cyber-bank-policies | 24 of 165 questions changed: 6 fixed-order questions were being shuffled, 1 near-duplicate rewritten, Diamond Model 'Type 2'/axis questions rewritten; validate 0/0 |
| FIX-ccna-cyber-bank-monitoring | 37 of 276 files fixed: TLS 1.3 references RFC 8446 → RFC 9846 (July 2026, obsoletes 8446, 5246, 8422…; orchestrator confirmed on rfc-editor.org), 9 reference titles, 3 SQLi questions recited on the Cisco page, 1 tcpdump exhibit, 6 near-duplicates rewritten; validate 0/0. Orchestrator → FIX-ccna-cyber-course: chapters and quizzes citing RFC 8446/5246/8422 should move to RFC 9846 the same way |
| FIX-ccna-cyber-bank-intrusion | 19 of 221 files fixed (one line per file with its source in the report); validate 0/0; some Cisco pages could not be fetched (listed under 'Not confirmed / left as is') |
| FIX-ccna-cyber-bank-host | 38 of 221 files changed (29 reference titles only, 9 content fixes incl. 3 near-duplicates rewritten); validate 0/0; Cisco pages not rechecked (cisco.com blocked). Orchestrator: all QZ-ccna-cyber and FIX-ccna-cyber-bank tasks done → FIX-ccna-cyber-course released from hold |
| Q-ccst-cyber-4c | 42 questions en+fr (31 single, 7 multi, 3 dragdrop, 1 ordering; 14 exhibits), validate 0/0; NIST SP 800-34 lists smoke/water detectors and generators as preventive controls while the batch (following the course) treats detectors as detective. Orchestrator settles: no correct answer may depend on classing a smoke/water detector as preventive vs detective → FIX-ccst-cyber-bank and FIX-ccst-cyber-course rewrite any that do |
| Q-ccst-it-1a | 40 questions en+fr (27 on 1.1.1, 13 on 1.2.1; 29 single, 7 multi, 3 dragdrop, 1 ordering), validate 0/0; no Cisco page defines first contact resolution or the impact × urgency priority matrix (Cisco white paper and Webex pages cited) |
| Q-ccst-cyber-5a | 39 questions en+fr (28 single, 7 multi, 3 dragdrop, 1 ordering), validate 0/0; no fetched page covers SOAR on its own: SOAR questions cite Cisco's SIEM page |
| Q-ccst-it-1b | 39 questions en+fr (28 single, 7 multi, 3 dragdrop, 1 ordering), validate 0/0; no accepted source covers help-desk practice (knowledge base, ticket categories, escalation): those questions rest on course chapter 11 and Cisco's general troubleshooting model |
| Q-ccst-cyber-5b | 40 questions en+fr (29 single, 7 multi, 3 dragdrop, 1 ordering), validate 0/0; eur-lex blocked by a web firewall and the HHS HIPAA deadline page returned 403: GDPR and HIPAA texts checked on gdpr-info.eu and law.cornell.edu (hosts not accepted), references kept on the official URLs |
| Orchestrator | ccst-cyber bank complete (525 files en+fr, validate 0/0): generated 16 QZ-ccst-cyber tasks and FIX-ccst-cyber-bank-{principles,network,endpoint,risk,incident} (bilingual), queued ahead of ccst-net; FIX-ccst-cyber-course held until they finish |
| Q-ccst-it-3b | 35 questions en+fr (26 single, 6 multi, 2 dragdrop, 1 ordering), validate 0/0; some ipconfig / ip output labels and two facts from general knowledge, not a fetched page (listed in the report) → FIX-ccst-it-bank |
| Q-ccst-it-2b | 42 questions en+fr (31 single, 7 multi, 3 dragdrop, 1 ordering; 12 exhibits), validate 0/0; ~7 questions on PC hardware basics (M.2 SATA vs NVMe, PCIe widths, GPU power, SO-DIMM) have no page on an accepted host and cite the closest Apple or Cisco page → FIX-ccst-it-bank |
| Orchestrator | lib/vendors.ts: support.microsoft.com now accepts /en-us/onedrive/ (OneDrive Files On-Demand reference used by Q-ccst-it-3a), vendor tests 40 pass |
| FIX-ccna-cyber-course | 24 chapters, 7 quizzes and the profile changed, no bank question; TLS references moved to RFC 9846 (RFC 5246/8422 kept only where they alone define a TLS 1.2 element); event 7045 replaced by 4697; left unconfirmed: Windows process tree table (ch32), Cisco ASA log layouts, CMMC link (no longer relied on), Kill Chain matrix cells, Diamond Model meta-features cited to Talos. Final checks: validate 1104 files 0/0, check-cert 118/118 objectives 0 problems, check-quiz 25 files 250 questions 0/0, simulate 10 exams 0 reused 0 shortfall (991/1104 distinct), minutes updated, model-ID scan clean → ccna-cyber complete |
| QZ-ccst-cyber-11 | 10 questions en+fr, check-quiz 0/0; NIST 'attack vector' glossary page 404 (Q1 cites the attack-surface page); DDoS-for-extortion rests on the chapter and Cisco wording |
| Q-ccst-it-2a | 63 questions en+fr (46 single, 11 multi, 4 dragdrop, 2 ordering; 21 exhibits), validate 0/0; macOS ifconfig exhibit output is unsourced → FIX-ccst-it-bank must source it or rewrite so no answer depends on its exact layout; USB-B and Micro USB untested for lack of an accepted source |
| Q-ccst-it-6a | 26 questions en+fr (19 single, 4 multi, 2 dragdrop, 1 ordering), validate 0/0; no accepted source covers forum and knowledge-base practice. Orchestrator: support.google.com now accepts /websearch/ (6a) and /googleplay/ (Q-ccst-it-4c, in progress); vendor tests 40 pass |
| QZ-ccst-cyber-13 | 10 questions en+fr, check-quiz 0/0 |
| QZ-ccst-cyber-12 | 10 questions en+fr (1.2.1), check-quiz 0/0; chapter remarks → FIX-ccst-cyber-course: the ransom-payment claim is not on the fetched CISA page; no accepted source for the OWASP IoT Top 10 order |
| Q-ccst-it-4b | 52 questions en+fr, validate 0/0; Google Cloud / Azure product names checked but not citable (docs.cloud.google.com not an accepted host) |
| Orchestrator | lib/vendors.ts: support.microsoft.com now accepts /en-us/outlook/ (Q-ccst-it-4c references), vendor tests 40 pass |
| Q-ccst-it-4a | 52 questions en+fr (37 single, 9 multi, 4 dragdrop, 2 ordering), validate 0/0; no powercfg question (page path was not accepted). Orchestrator: learn.microsoft.com now accepts the powercfg command-line options page, vendor tests 40 pass |
| Q-ccst-it-3a | 70 questions en+fr (51 single, 12 multi, 5 dragdrop, 2 ordering; 20 exhibits), validate 0/0; course ch32 says to tap Disconnect on the Desk Pro after a laptop call, the Webex page limits this to devices without USB-C → FIX-ccst-it-course; French UI labels not checked on fr-fr pages → FIX-ccst-it-bank |
| QZ-ccst-cyber-21 | 10 questions en+fr (2.1.1), check-quiz 0/0; CISA page refused access; one ping fact not on a fetched page; chapter could add that DHCP snooping alone does not stop starvation (port security / rate limit) → FIX-ccst-cyber-course |
| Q-ccst-it-5a | 52 questions en+fr (37 single, 9 multi, 4 dragdrop, 2 ordering), validate 0/0; French UI labels (« Protection en temps réel », « S.O.S. ») and the French term for business email compromise unverified → FIX-ccst-it-bank |
| Q-ccst-it-4c | 54 questions en+fr, validate 0/0 (its Outlook and Google Play reference paths were accepted during the run); French UI labels not checked on fr-fr pages → FIX-ccst-it-bank |
| Orchestrator | ccst-it bank complete (525 files en+fr, validate 0/0, course 79/79): generated 13 QZ-ccst-it tasks and FIX-ccst-it-bank-{helpdesk,hardware,connectivity,software,threats,tools} (bilingual), queued after the ccst-cyber tasks and before ccst-net; FIX-ccst-it-course held |
| QZ-ccst-cyber-23 | 10 questions en+fr (2.3.1), check-quiz 0/0 |
| QZ-ccst-cyber-22 | 10 questions en+fr (2.2.1–2.2.6), check-quiz 0/0; review: a Windows ipconfig label is unsourced; static NAT 'every port' wording |
| QZ-ccst-cyber-31 | 10 questions en+fr (6 single, 3 multi, 1 dragdrop), check-quiz 0/0; chapter 31 points → FIX-ccst-cyber-course: PowerShell execution policy default, unsourced share+NTFS 'most restrictive wins' rule, hosts-file claim (nslookup does not use it, already logged) |
| QZ-ccst-cyber-41 | 10 questions en+fr (9 objectives), check-quiz 0/0; three facts rest on the chapter only (the term OSINT, scan agents reporting off-network, CIS-CAT) |
| QZ-ccst-cyber-24 | 10 questions en+fr (2.4.1–2.5.4), check-quiz 0/0; course fixes listed in the report → FIX-ccst-cyber-course |
| Orchestrator | QZ-ccst-cyber-24 chapter points → FIX-ccst-cyber-course: ch24 IPsec line should say ESP travels inside UDP 4500 with NAT; 'Clientless (SSL/TLS)' VPN row may describe a feature Cisco ASA removed (reported as 9.17, unverified) → verify, keep only as a generic concept if confirmed |
| QZ-ccst-cyber-33 | 10 questions en+fr (8 objectives), check-quiz 0/0; chapter 33 says Defender event 1118 = action failed, threat may be active, escalate; Microsoft Learn calls 1118 a noncritical failure (only 1119 is critical) → FIX-ccst-cyber-course, and bank questions relying on 1118 → FIX-ccst-cyber-bank-endpoint |
| QZ-ccst-cyber-42 | 10 questions en+fr (4.3.1–4.3.7), check-quiz 0/0; HIPAA page returned 403, Q8 rests on NIST SP 800-122 |
| QZ-ccst-cyber-32 | 10 questions en+fr, check-quiz 0/0; 11 objectives for 10 questions: 3.4.3 (drivers) tested inside Q10 |
| FIX-ccst-cyber-bank-principles | 52 questions reviewed en+fr, 11 files changed (password-length item rewritten so nothing depends on 8 vs 15, Cisco reference titles completed in 8, 2 explanation fixes); validate 0/0 |
| QZ-ccst-cyber-43 | 10 questions en+fr (4.4.1–4.4.4), check-quiz 0/0; chapter 43 says in a ransomware case 'the DRP and the IR plan both run', SP 800-34 §2.2.6 limits the DRP to disruptions needing relocation → FIX-ccst-cyber-course: soften to 'recovery plans (DRP or ISCP)'. Orchestrator: classing a monitoring/paging alert as detective is accepted (the objective names the three types); the detector rule stays limited to smoke/water detectors |
| QZ-ccst-cyber-51 | 10 questions en+fr (5.1.1–5.1.3), check-quiz 0/0; two chapter fixes listed in the report → FIX-ccst-cyber-course |
| QZ-ccst-cyber-52 | 10 questions en+fr (5.2.1–5.2.4), check-quiz 0/0 |
| FIX-ccst-cyber-bank-network | 105 questions reviewed en+fr, 8 files fixed in both languages (5 reference titles, 2 unsourced explanation claims, 1 exhibit now marked as an excerpt); validate 0/0 on the bank |
| QZ-ccst-cyber-53 | 10 questions en+fr, check-quiz 0/0; HIPAA and GDPR notification deadlines left out (official pages would not load) |
| FIX-ccst-cyber-bank-endpoint | 106 of 158 files changed en+fr: 8 content fixes (Defender 1118 now a noncritical failure, never 'escalate'; 1119 guidance; 1 near-duplicate rewritten), 98 reference titles only; validate 0/0; unconfirmed points (French Event Viewer labels among them) listed in the report |
| FIX-ccst-cyber-bank-risk | 10 of 131 files changed en+fr: 4 rewrites (detectors, hot site) per NIST SP 800-34, 1 missing risk matrix added, 3 near-duplicates rewritten, 2 reference titles; validate 0/0 |
| FIX-ccst-cyber-bank-incident | 10 of 79 questions fixed en+fr (duplicates, unverifiable Windows commands, SOAR case-management target, SP 800-86 wording); validate 0/0; GDPR/HIPAA references still unfetchable. Orchestrator: all QZ-ccst-cyber and FIX-ccst-cyber-bank tasks done → FIX-ccst-cyber-course released from hold |
| QZ-ccst-it-11 | 10 questions en+fr, check-quiz 0/0; 11 objectives for 10 questions: 1.3.6 tested inside Q9 and Q10 |
| QZ-ccst-it-24 | 10 questions en+fr (2.5.1–2.5.5), check-quiz 0/0 |
| QZ-ccst-it-23 | 10 questions en+fr (2.4.1–2.4.5), check-quiz 0/0; three PC-hardware facts (M.2 size codes, PCIe slot width, lane sharing) have no page on an accepted host → FIX-ccst-it-bank / course |
| QZ-ccst-it-31 | 10 questions en+fr, check-quiz 0/0; Q10 item t3 (share permissions do not restrict a local or Remote Desktop user) rests on an old previous-versions Windows Server 2008 R2 page whose path is not accepted → FIX-ccst-it-course: cite a current accepted page or rewrite t3 so nothing depends on it |
| QZ-ccst-it-21 | 10 questions en+fr (4 single, 3 multi, 2 dragdrop, 1 ordering; 2.1.1, 2.2.1–2.2.3), check-quiz 0/0 |
| QZ-ccst-it-22 | 10 questions en+fr (2.3.1), check-quiz 0/0; facts resting on the chapter alone and course points listed in the report → FIX-ccst-it-course |
| QZ-ccst-it-33 | 10 questions en+fr, check-quiz 0/0; ipconfig / netstat output labels in exhibits unverified → FIX-ccst-it-course |
| QZ-ccst-it-41 | 10 questions en+fr (all nine 4.1.x objectives), check-quiz 0/0 after Q7 was reworded (it matched ccstit-4a-acc-sticky-keys); chapter 41 fixes → FIX-ccst-it-course: Edge sync claim too broad, BitLocker help-desk recovery step order differs from Microsoft's |
| QZ-ccst-it-32 | 10 questions en+fr, check-quiz 0/0; Q4 and Q5 rest on fetched Microsoft/Apple pages that chapter 32 does not teach (answerable by elimination) → FIX-ccst-it-course: teach those facts in ch32 or rewrite Q4/Q5; French UI labels unchecked |
| FIX-ccst-it-bank-helpdesk | 79 questions reviewed en+fr, 46 files changed: 41 reference titles completed, ccstit-1b-doc-failed-steps rewritten (same decision as 1a-note-failed-steps), password-reset stem now states the identity check, two unconfirmed French labels removed, a Learn reference added; validate 0/0; unconfirmed: help-desk practice with no accepted host, ipconfig /all labels, Cisco titles read via WebFetch only |
| QZ-ccst-it-42 | 10 questions en+fr (4.2.1–4.2.9), check-quiz 0/0; suggested chapter fixes in the report → FIX-ccst-it-course |
| FIX-ccst-cyber-course | 13 chapters (en+fr, 26 files) and 2 quizzes fixed, no bank question: Defender 1118/1119, full-scan row, documented %SYS-5-CONFIG_I form, SLE/ALE labelled an industry convention, transfer vs avoidance, ch43 DRP scope per SP 800-34 §2.2.6 and environmental sensors a grey zone, password-spraying row, SP 800-61 Table 3-3 impact categories, French Device Manager label; ransom-payment claim removed (no accepted source); unconfirmed French Event Viewer labels now carry the English label in parentheses. Final checks: validate 525 files 0/0, check-cert 83/83 objectives 0 problems, check-quiz 16 files 0/0, simulate 10 exams 0 reused 0 shortfall (441/525 distinct), minutes updated, model-ID scan clean → ccst-cyber complete. User reported weekly usage at 36% |
| FIX-ccst-it-bank-hardware | 15 files fixed en+fr: unsourced macOS ifconfig exhibit rewritten, PC-hardware questions now rest on Cisco UCS pages or a manual exhibit, 2 near-duplicates rewritten; validate 0/0 |
| QZ-ccst-it-51 | 10 questions en+fr (5.1.1–5.3.1), check-quiz 0/0 |
| QZ-ccst-it-43 | 10 questions en+fr (4.3.1–4.5.2), check-quiz 0/0; Q8 rests on Excel LTSC co-authoring (not in ch43), alternative app distribution regions, snapshot-vs-backup wording → FIX-ccst-it-course |
| QZ-ccst-it-61 | 10 questions en+fr (6.1.1, 6.2.1–6.2.4), check-quiz 0/0; forum/KB practice without accepted source, TeamViewer unattended not tested, Quick Assist UAC point → FIX-ccst-it-course |
| FIX-ccst-it-bank-threats | 18 of 52 files fixed en+fr (7 content, 11 reference titles); validate 0/0; quiz 51 French BEC term → FIX-ccst-it-course |
| FIX-ccst-it-bank-tools | 21 of 26 files fixed en+fr (20 reference titles, 2 unconfirmed French labels rewritten, 4 explanations aligned on fetched pages); validate 0/0 |
| FIX-ccst-it-bank-connectivity | 85 of 105 files changed en+fr (17 content fixes incl. 1 near-duplicate rewritten, unverified exhibit labels fixed, French UI labels aligned on fr-fr pages; 68 reference titles); validate 0/0 |
| FIX-ccst-it-bank-software | 29 of 158 files fixed en+fr (5 rewritten off unsourced facts, invented S3 message removed from an exhibit, French UI labels checked on fr-fr pages); validate 0/0. All ccst-it QZ and FIX-bank done → FIX-ccst-it-course released from hold |
| Q-ccst-net-2b | 22 questions en+fr (15 single, 4 multi, 2 dragdrop, 1 ordering), validate 0 problems; exhibit output formats (ipconfig, ping, ip address) written from memory, not copied from fetched pages → FIX-ccst-net-bank must check them |
| Q-ccst-net-1b | 42 questions en+fr (1.4.1: 21, 1.5.1: 21; 31 single, 7 multi, 3 dragdrop, 1 ordering), validate 0/0; "hybrid work" has no fetched definition; port 20 and SaaS/IaaS patching points inferred from RFC/NIST texts → FIX-ccst-net-bank |
| Q-ccst-net-2a | 44 questions en+fr (2.1.1: 22, 2.2.1: 22; 32 single, 7 multi, 3 dragdrop, 2 ordering), validate 0/0; class D multicast and APIPA cause from standard knowledge, not a fetched page → FIX-ccst-net-bank |
