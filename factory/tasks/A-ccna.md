# Task A-ccna — role ARCHITECT, Cisco CCNA (200-301 CCNA v2.0) (`ccna`)

Read `factory/BRIEF.md`, `factory/BRIEF-CISCO.md`, `factory/BRIEF-EN-ONLY.md`. Models to copy (structure, comments, conventions): `content/gcp-ace/` (blueprint, objectives, course.yaml), `factory/plans/gcp-ace.json`, `factory/profiles/gcp-ace.md`; for a blueprint with `ordering` and `dragdrop` in `typeMix`, `content/aif-c01/blueprint.yaml`. Today is 2026-12-07.

## Facts already checked by the orchestrator (2026-12-07)

- Certification page https://www.cisco.com/site/us/en/learn/training-certifications/certifications/enterprise/ccna/exams-and-training.html : v1.1 "Last date to test: February 2, 2027"; v2.0 "First date to test: February 3, 2027"; v2.0 "Duration: 120 minutes", "Languages: English, Japanese"; "Expect a variety of formats, including performance-based questions, multiple choice, and drag-and-drop."; "Grading is pass/fail and results are available online within 48 hours."; $US300; no prerequisite; valid 3 years. Number of questions and passing score not published.
- Official exam topics: https://learningcontent.cisco.com/documents/marketing/exam-topics/200-301_CCNA_v2.0_Exam_Topics_PDF.pdf (© 2026). Its full text, extracted by the orchestrator, is below: **use it verbatim**, do not refetch it.

```text
         Implementing and Administering Cisco Solutions (200-301 CCNA) v2.0
Exam Description: Implementing and Administering Cisco Solutions (200-301 CCNA) v2.0 is a 120-
minute exam that validates your expertise of IP routing, switching and network access, network services
and security, network infrastructure and connectivity, AI, and network operations and management. As
part of the exam, you may be required to evaluate output and recommendations from agentic AI and
digital network assistants to support network operations and troubleshooting activities. Passing this
exam earns you the CCNA certification.
The following topics serve as a general guide for the exam. Please note that additional related topics
may be included in any given exam version. These guidelines are subject to change at any time without
notice to ensure they remain accurate and relevant.
25%        1.0        Network Infrastructure and Connectivity
           1.1        Diagnose interface and cable (copper and fiber) issues such as collisions, errors,
                      mismatched duplex, speed, distance, interface, signal levels, pin out, and cable types
           1.2        Describe the role and function of hypervisors, virtual machines, and containers
           1.3        Troubleshoot IPv4 address configuration, assignment, and subnetting (public and
                      private)
           1.4        Troubleshoot IPv6 address configuration, assignment, and prefix sizing (unicast and
                      modified EUI 64)
           1.5        Describe wireless principles
                      1.5.a Band and channel selection
                      1.5.b RF characteristics
                      1.5.c Security protocols
                      1.5.d Cause of interference
           1.6        Troubleshoot wired and wireless client connectivity (IP configuration, network
                      reachability, and wireless security parameters on Windows, MacOS, and Linux)
           1.7        Troubleshoot DHCPv4 client, server, and relay on IOS devices
25%        2.0        Switching and Network Access
           2.1        Configure network infrastructure connectivity (switch-to-switch and switch-to-router)
                      2.1.a Layer 2/Layer 3 physical interfaces
                      2.1.b Layer 2 802.1Q trunk interfaces
                      2.1.c Layer 2/Layer 3 LACP port-channel/EtherChannel
                      2.1.d Switch virtual interface (SVI)
           2.2        Configure Layer 2 switch port attributes for edge-host connectivity (VLAN, PoE, port
                      channel, and LACP)
                      2.2.a Desktop, printer, and IOT appliances
                      2.2.b Wireless access points (standalone and controller based)
                      2.2.c Voice over IP phone
                      2.2.d Virtualized hosts
                      2.2.e Network appliances
           2.3        Validate the accuracy of network documentation using CDP and LLDP
           2.4        Troubleshoot basic Layer 2/Layer 3 connectivity and device operations using show
                      commands (including show logs), ping, extended ping, trace route, and packet capture
                      output
           2.5        Configure operations of the Rapid Per VLAN Spanning Tree Protocol (Rapid PVST+)
                      2.5.a Root port, root bridge (primary/secondary), and other port names
                      2.5.b Port states and roles
                      2.5.c PortFast
                      2.5.d Root guard, loop guard, and BPDU guard
20%        3.0        IP Routing
           3.1        Interpret a routing table to identify the next hop for a packet (routing protocol,
                      prefix/mask, administrative distance, metric, and default route)
           3.2        Troubleshoot IPv4 and IPv6 static routing
                      3.2.a Default route
                      3.2.b Network route
                      3.2.c Host route
                      3.2.d Floating static
           3.3        Configure single area OSPFv2 for IPv4 and OSPFv3 for IPv6
                      3.3.a Neighbor adjacencies (excluding authentication)
                      3.3.b Point-to-point
                      3.3.c Broadcast (DR/BDR selection)
                      3.3.d Router ID
           3.4        Interpret the operational status of First Hop Redundancy Protocols (HSRP and VRRP)
20%        4.0        Network Services and Security
           4.1        Configure network devices with local usernames and as an AAA client (TACACS+ and
                      RADIUS) for management
           4.2        Manage device configuration and software files using secure file transfer operations
                      with SFTP/SCP
           4.3        Configure NAT/PAT on IOS XE routers
           4.4        Diagnose issues with DNS records (A, AAAA, CNAME, MX, NS, and PTR) to support host,
                      web application, and mail server access by name
           4.5        Describe IPsec remote access and site-to-site VPNs (protocols and transport modes)
           4.6        Configure IPv4 access control lists (standard, extended, numbered, and named ACLs)
           4.7        Configure Layer 2 security features
                      4.7.a DHCP snooping
                      4.7.b Dynamic ARP inspection
                      4.7.c Storm control
                      4.7.d RA guard
                      4.7.e Port security
10%        5.0        AI, and Network Operations and Management
           5.1        Describe the role of agentic AI in network operations
           5.2        Select a prompt to send to a generative AI system to support network operations
                      considering prompt components such as data classification, output format, persona, and
                      instructions
           5.3        Describe network management approaches (device-based, cloud-based, controller-
                      based, automation-based, and infrastructure as code)
           5.4        Describe the function of SNMP in network operations
           5.5        Use configuration management mechanisms such as Ansible to execute commands
           5.6        Interpret syslog message content, severity levels, and facilities
```

## Steps

1. **Objectives.** `content/ccna/objectives.yaml` like `content/gcp-ace/objectives.yaml`: domains = the five sections (codes `infrastructure`, `switching`, `routing`, `services`, `operations`), groups = numbered topics (1.1, 1.2…; group title = the topic text verbatim), objectives = the lettered sub-topics verbatim; a topic without sub-topics is a group with one objective whose text is the topic text verbatim. Codes `<section>.<topic>.<n>` (1.5.a → `1.5.1`, …; a topic without sub-topics → `<s>.<t>.1`). English only. Header comment: source URL, date read, "v2.0", note that a topic's parenthetical lists are part of its single objective.
2. **Blueprint.** `content/ccna/blueprint.yaml` like `content/gcp-ace/blueprint.yaml`, header comment with the facts above and the hypotheses below:
   - `certification`: code `ccna`, title `Cisco Certified Network Associate (CCNA)`, vendor `Cisco`, `languages: [en]`, `active: false`; `blueprint.version: '200-301 v2.0'`.
   - `durationMin: 120`; `questionCount: {min: 100, max: 110}` (not published by Cisco: Certidrill's hypothesis for a 120-minute exam without simulations, say so in the comment).
   - `passScore: 80`, `maxScore: 100` (Cisco publishes pass/fail only; 80 % is Certidrill's practice threshold, decided by the owner). Scale the gcp-ace readiness/progression values to this threshold (gcp-ace uses 70 → minScore 76, scale 55–82, mastery 62/70/82, hatTrick 76: shift every one by +10, capped at 95). Rewrite the 10 level titles for a network engineer's progression (short, English).
   - `scoring: {multi: all_or_nothing, dragdrop: all_or_nothing}`.
   - `typeMix`: single 0.68–0.78, multi 0.14–0.20, dragdrop 0.05–0.09, ordering 0.02–0.05 (Certidrill's estimate, comment it).
   - `difficultyMix`: easy 0.3, medium 0.5, hard 0.2. No case study, no series (count 0). `maxPerObjective`: at least `ceil(110 × largest domain weight / objectives in that domain) + 1`.
   - `domains`: the five sections with their weights 0.25 / 0.25 / 0.2 / 0.2 / 0.1 and verbatim titles.
3. **Course.** `content/ccna/course/course.yaml` like gcp-ace: modules `intro` + one per domain; chapters `00-getting-started` (free) + one chapter per topic, merging two short descriptive topics of the same section when each is light (for example 1.2 with another topic if it fits), splitting none unless a topic is too large for 2,200 words; aim for 18–24 chapters; ids `<section><n>-<slug>`, first real chapter free, `minutes` 15–25, status draft, `references: []`. Do not write chapters. `factory/plans/ccna.json`: `{"level": "associate", "chapters": [...]}`, every objective in exactly one chapter, `00-getting-started` with an empty list. Topics that are heavy on CLI (OSPF, ACLs, NAT, EtherChannel/trunks, STP, static routing, IPv4/IPv6 troubleshooting) keep their own chapter.
4. **Profile.** `factory/profiles/ccna.md` (250–450 words, English) like `factory/profiles/gcp-ace.md`: format and formats, level, stem style with exhibits, how hands-on (IOS XE commands, `show` outputs, subnetting), core topics per domain, classic traps (for example: OSPF neighbor mismatches — area, timers, MTU, network type, passive interface; DR/BDR election and non-preemption; AD and longest prefix match; floating static AD; native VLAN mismatch; DTP; LACP modes; Rapid PVST+ root election and port roles; PortFast/BPDU guard; implicit deny and ACL placement and wildcard masks; PAT overload; DHCP relay `ip helper-address`; DNS record types; SNMP versions; syslog severities 0–7; SFTP/SCP prerequisites; agentic vs generative AI; prompt components), out of scope (v1.1-only topics removed in v2.0: compare the two outlines — the v1.1 PDF is https://learningcontent.cisco.com/documents/marketing/exam-topics/200-301-CCNA-v1.1.pdf, fetch it only if needed — list what disappeared, e.g. QoS PHB, NTP, TFTP/FTP, REST API/JSON details, WLC GUI WPA2-PSK, if confirmed), difficulty mix, and a last bullet "Names checked on 2026-12-07" (Catalyst Center formerly DNA Center, Catalyst 9800 controllers, IOS XE, Meraki, Cisco AI Assistant / AI Canvas / agentic tools if the docs name them, retired products never a correct answer).
5. **Check:** `npx tsx factory/check-cert.ts ccna` must print `referential OK` (missing chapters are expected) and `npm run -s content:validate -- --cert ccna` must show no problem in blueprint/objectives (missing chapters and questions are expected). If the validator warns that `ordering` or `dragdrop` need something, report it.

Write only under `content/ccna/`, `factory/plans/ccna.json`, `factory/profiles/ccna.md` and `factory/reports/A-ccna.md`. No git, no sub-agents, no model identifier in any file.

Final answer: ONE line — `ccna: <n> domains, <n> objectives, <n> chapters, unusual points` — details and doubts in `factory/reports/A-ccna.md` (including the list of v1.1 topics removed in v2.0 and any documentation host you needed that `lib/vendors.ts` (cisco) does not list).
