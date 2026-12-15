# R-cisco-10 — Official facts and exam topics for 350-601 DCCOR (CCNP Data Center core exam)

Research date: 2026-12-15. All pages and PDFs below were downloaded on that date, except where a section says otherwise; quotes are verbatim.
Learning Network pages (`learningnetwork.cisco.com/s/...`) only render with JavaScript: they were rendered with a headless browser (Playwright chromium) to read their text and PDF links. Rule 7 of `factory/BRIEF-CISCO.md` still applies: they are not usable as course references.

Saved exam-topics text (`pdftotext -layout`, unchanged, page footers and form feeds included):

| Exam | File | Source PDF |
|---|---|---|
| 350-601 DCCOR v1.2 | `factory/sources/cisco/350-601-v1.2.txt` | https://learningcontent.cisco.com/documents/marketing/exam-topics/350-601-DCCOR-v1.2.pdf |

It is the link labelled "Download Complete List of DCCOR Exam Topics in PDF Format" on the Learning Network page. PDF metadata: created 2025-01-13 (Microsoft Word), 3 pages; footer "2024 Cisco Systems, Inc. This document is Cisco Public." (the footer year is 2024 although the file was created in January 2025).

The retired v1.1 PDF was also downloaded for the comparison in §2 (not saved under `factory/sources/`, since no one can sit v1.1 any more): https://learningcontent.cisco.com/documents/marketing/exam-topics/350-601-DCCOR-v1.1.pdf (created 2022-12-20, modified 2023-01-06, 3 pages, footer "2023 Cisco Systems, Inc. This document is Cisco Public."). The same URL pattern for v1.0, v1.3 and v2.0 returns HTTP 403 (no such file).

## 0. Versions (step 1)

**Current version: v1.2, live since 2025-05-21. No newer version is announced.** A candidate sits v1.2 on 2026-12-15, and still v1.2 in early 2027 (a new blueprint would need at least 3 months' notice, see below, and none is published).

| Source | Quote |
|---|---|
| Learning Network certification roadmaps, Data Center tab: https://learningnetwork.cisco.com/s/cisco-certification-roadmaps?tabset-f5f24=3 | Table "Data Center exam updates": "CCNP/CCIE Core Exam Updates / 350-601 DCCOR v1.2 / Updated May 21, 2025 / DCCOR v1.2 Release Notes / Exam Topics / DCCOR v1.2 Learning Matrix". No later DCCOR entry. Same table: "300-635 DCNAUTO v2.0 / Updated February 3, 2026", "300-640 DCAI v1.0 / Introduced February 3, 2026". Banner: "Major updates coming to CCIE Data Center / First date to test using v4.0 exam topics is June 1, 2027." and "The CCIE Data Center practical exam is being updated from v3.1 to v4.0. Last date to test for v3.1 is May 31, 2027. First date to test for v4.0 is June 1, 2027." (this is the CCIE lab, not DCCOR). |
| Release notes PDF (linked as "DCCOR v1.2 Release Notes", created 2025-01-22): https://learningcontent.cisco.com/documents/marketing/exam-topics/New_CCNP_DC_v1.2_Minor_Update_Notes.pdf | "The CCNP Data Center exam portfolio just completed the 1.2 minor update to keep the domains closely aligned with today’s commonly adopted technologies and solutions, and to recognize high-performance network enabling technologies for AI in data center infrastructure." / "Below is a summary of the blueprint changes that will go live on May 21, 2025." / "350-601 Implementing and Operating Cisco Data Center Core Technologies / v1.1 to v1.2" followed by the changed topics (see §2). Also: "300-630 Implementing Cisco Application Centric Infrastructure - Advanced / v1.1 / This exam will end on May 21, 2025." |
| Learning Network exam-topics page: https://learningnetwork.cisco.com/s/dccor-exam-topics | Title "350-601 DCCOR v1.2 Exam Topics and Study Guide"; "Implementing Cisco Data Center Core Technologies v1.2 (DCCOR 350-601) is a 120-minute exam associated with the CCNP and CCIE Data Center Certifications." |
| Exam topics PDF (above) | "Implementing Cisco Data Center Core Technologies v1.2 (350-601)" |
| Cisco learning blog, 2025-05-30, "Learn with Cisco at Cisco Live 2025 in San Diego": https://blogs.cisco.com/learning/learn-with-cisco-at-cisco-live-2025-in-san-diego | "Now available: CCNP Data Center 1.2 exams / The CCNP Data Center exam portfolio has just undergone a minor update to ensure the domains stay aligned with today’s widely adopted technologies and solutions." |
| Cisco learning blog, 2025-11-20, "Build the Future of AI with DCAI Certification": https://blogs.cisco.com/learning/build-the-future-of-ai-with-dcai-certification | Only about the new concentration exam: "Testing for the 300-640 DCAI certification exam begins February 9, 2026." (the roadmap says "Introduced February 3, 2026"). Nothing on a DCCOR change. |
| Exam page: https://www.cisco.com/site/us/en/learn/training-certifications/exams/dccor.html | No version number, no date. Its "View DCCOR exam topics" link goes to `https://learningnetwork.cisco.com/s/dccor-exam-topics`. |
| CCNP Data Center certification page: https://www.cisco.com/site/us/en/learn/training-certifications/certifications/datacenter/ccnp-data-center/index.html | No version number; "Explore DCCOR exam topics" also links to `dccor-exam-topics`. |
| CCIE Data Center certification page: https://www.cisco.com/site/us/en/learn/training-certifications/certifications/datacenter/ccie-data-center/index.html | "Core exam: 350-601 DCCOR"; lab still "CCIE Data Center Lab Exam v3.1". No DCCOR version. |
| Cisco exam list: https://www.cisco.com/site/us/en/learn/training-certifications/exams/list.html (copy downloaded 2026-12-15 for R-cisco-7) | "Data Center / CCNP Data Center / CCIE Data Center / 350-601 DCCOR / Implementing and Operating Cisco Data Center Core Technologies / English". No version, no new exam. |
| Cisco Press: https://www.ciscopress.com/promotions/new-cisco-certifications-142035 (copy downloaded 2026-12-15 for R-cisco-8) | CCNP Data Center grid: "CCNP and CCIE Data Center Core DCCOR 350-601 Official Cert Guide, Second Edition", with no status note (DCACI has "Minor exam revision. Use Cisco Exam Topics with …"). Nothing on a DCCOR v1.3 or v2.0. |
| Learning Network blog "CCIE Data Center v4.0: What You Need to Know" (Mubasher Nawaz, linked from the roadmap banner): https://learningnetwork.cisco.com/s/blogs/a0DQO000008tW972AE/ccie-data-center-v40-what-you-need-to-know | About the lab only. A reader comment asks "Will this also impact the DC CORE exam?"; no answer is shown. |

- **Last date of v1.1:** not stated in a quote; v1.2 went live on 2025-05-21 (release notes, roadmap), so v1.1 ended the day before, 2025-05-20 (inference from the go-live date).
- **Last date of v1.2:** not announced.
- **New version (v1.3 / v2.0):** not found. Where I looked: exam page, CCNP and CCIE Data Center certification pages, exam list, Learning Network exam-topics page, Learning Network roadmaps (Data Center tab), release notes, Cisco learning blog (web search restricted to blogs.cisco.com, learningnetwork.cisco.com, cisco.com, ciscopress.com and learningcontent.cisco.com returned only v1.2 material), Cisco Press updates page, the learningcontent.cisco.com URL pattern for v1.3 and v2.0 (403).
- **Notice period:** roadmaps FAQ: "Associate, Professional & Specialist certifications: For minor updates, we’ll provide a 3-month notice, and for major updates we’ll provide a 6-month notice." The roadmap at-a-glance PDF (https://learningcontent.cisco.com/documents/marketing/exam-topics/26CS6389-6-Certification-Roadmap-vert-070826.pdf, read from the R-cisco-6 copy) gives as "an example of a typical yearly cycle": "Data Center, Wireless, & Collaboration / Q1: Job task review/analysis / Q2: New blueprints published / Q3: Updated exam go live". The 2026 cycle brought DCNAUTO v2.0 and DCAI v1.0 (February 3, 2026) but no DCCOR change. Even if a DCCOR blueprint were published today, it could not go live before about mid-March 2027; on the yearly cycle, a 2027 change would be published in Q2 2027 and go live in Q3 2027. This is an inference, not a Cisco statement.

## 1. Facts (v1.2)

Exam page: https://www.cisco.com/site/us/en/learn/training-certifications/exams/dccor.html. Certification pages: CCNP Data Center (link above), CCIE Data Center (link above). Topics page: https://learningnetwork.cisco.com/s/dccor-exam-topics.

| Fact | Value | Source quote |
|---|---|---|
| Name / version | Implementing and Operating Cisco Data Center Core Technologies (350-601 DCCOR) v1.2 | Exam page heading "350-601 DCCOR / Implementing and Operating Cisco Data Center Core Technologies"; exam list and certification pages use the same name. **The PDF, the LN page and the exam page's own description drop "and Operating"**: PDF title "Implementing Cisco Data Center Core Technologies v1.2 (350-601)"; exam page: "Implementing Cisco Data Center Core Technologies (350-601 DCCOR) is a 120-minute …". Use the long name (exam list, certification pages, release notes "350-601 Implementing and Operating Cisco Data Center Core Technologies"). |
| Description (PDF) | "Implementing Cisco Data Center Core Technologies v1.2 (DCCOR 350-601) is a 120-minute exam associated with the CCNP and CCIE Data Center Certifications. This exam certifies a candidate's knowledge of implementing core data center technologies including network, compute, storage network, automation, and security. The course, Implementing Cisco Data Center Core Technologies, helps candidates to prepare for this exam." | PDF; the LN page has the same text. Note that the description still says "automation", although domain 4.0 is now "Automation and Artificial Intelligence". |
| Description (exam page) | "Implementing Cisco Data Center Core Technologies (350-601 DCCOR) is a 120-minute that certifies a candidate's knowledge of implementing core data center technologies, including network, compute, storage network, automation, and security." ("120-minute that", word missing in the original) | exam page |
| Duration | 120 minutes | exam page: "Duration 120 minutes"; certification pages: "Duration: 120 minutes"; PDF and LN: "120-minute exam" |
| Languages | English (and Japanese per the exam page only). **Not offered in French.** | exam page: "Languages English, Japanese"; CCNP Data Center page and CCIE Data Center page: "Languages: English"; exam list: "English". Conflict between Cisco pages on Japanese; none lists French. |
| Price | US$400 or Cisco Learning Credits | exam page: "Price $US400, or use Cisco Learning Credits"; certification pages: "Cost: $US400, or use Cisco Learning Credits" |
| Question formats | Not listed as such for DCCOR. LN page: "Cisco’s performance-based testing gives you an experience that best replicates a true lab environment. As a result, the number of questions on your exam may vary." | LN page (section "Practical skills in the exam"). Unlike the SCOR LN page, the DCCOR page has no "Question Types" line. |
| Results | "Grading is pass/fail and results are available online within 48 hours" | CCNP and CCIE Data Center pages |
| Questions / passing score | **not published** (checked: exam page, both certification pages, LN page, PDF, release notes). The LN page only says "the number of questions on your exam may vary". | — |
| Domains / weights | 1.0 Network 25%; 2.0 Compute 25%; 3.0 Storage Network 20%; 4.0 Automation and Artificial Intelligence 15%; 5.0 Security 15% | PDF; the LN page shows the same domains and weights |
| Topics | **27 topics x.y and 45 lettered sub-topics** (table below) | PDF (my count) |
| First / last test date | first: 2025-05-21; last: not announced | roadmap ("Updated May 21, 2025"), release notes ("will go live on May 21, 2025") |
| What it earns | Cisco Certified Specialist – Data Center Core; core exam of CCNP Data Center (plus one concentration exam); core (qualifying) exam of CCIE Data Center | exam page: "Passing this exam earns you the Cisco Certified Specialist - Data Center Core certification, and can also be used to meet the core exam requirements for the Cisco Certified Networking Professional (CCNP) Data Center and Cisco Certified Internetwork Expert (CCIE) Data Center certifications. Passing this exam also can be used towards recertification." ("Networking Professional" as in the original; the "Certifications" list on the same page reads "Cisco Certified Network Professional (CCNP) Data Center / Cisco Certified Internetwork Expert (CCIE) Data Center / Cisco Certified Specialist - Data Center Core"). CCNP page: "To earn your certification, you’ll take a core exam and a concentration exam of your choice. You’ll also earn a Specialist certification for every exam you pass" and "Passing this core exam automatically earns you the Cisco Certified Specialist - Data Center Core certification." CCIE page: "To earn your certification, you’ll take a core exam and a lab exam." / "Core exam: 350-601 DCCOR". LN roadmaps "All" view (R-cisco copy, 2026-12-08): "CCIE Data Center / Step 1: Take the qualifying exam / 350-601 DCCOR / Step 2: Take the lab exam". |
| Prerequisites | None | certification pages: "Prerequisites: None" |
| Validity | 3 years | certification pages: "Valid for: 3 years" |
| Recertification | counts | certification pages: "This exam can be used toward recertification" |
| Delivery | Pearson VUE | LN menu link "Schedule an exam" → `https://home.pearsonvue.com/cisco`. (The "Schedule exam" buttons of the exam and certification pages go to `https://cp.certmetrics.com/cisco/en/login`, Cisco's certification tracking login.) |

CCNP Data Center concentration exams listed on the certification page (for context, all "Languages: English", 90 minutes, US$300): 300-610 DCID, 300-615 DCIT, 300-620 DCACI, 300-635 DCNAUTO, 300-640 DCAI. 300-630 DCACIA ended on May 21, 2025 (release notes).

Domains (weights from the PDF, which match the LN page):

| Domain | Weight | Topics | Lettered sub-topics |
|---|---|---|---|
| 1.0 Network | 25% | 1.1–1.11 (11) | 1.1.a–d, 1.4.a–c, 1.7.a–c (10) |
| 2.0 Compute | 25% | 2.1–2.6 (6) | 2.2.a–e (5) |
| 3.0 Storage Network | 20% | 3.1–3.4 (4) | 3.1.a–i (9) |
| 4.0 Automation and Artificial Intelligence | 15% | 4.1–4.3 (3) | 4.1.a–e, 4.2.a–g (12) |
| 5.0 Security | 15% | 5.1–5.3 (3) | 5.1.a–e, 5.2.a, 5.3.a–c (9) |

Notes on the v1.2 text:
- 1.2 reads "RSTP+" (Cisco's NX-OS feature is Rapid PVST+); keep the exam wording in topic quotes.
- 2.1 and 2.2 read "Cisco Unified Compute System" (the product is "Unified Computing System", see §3); keep it in topic quotes.
- 1.11 is printed at the top of page 2 after the page-1 footer (it belongs to 1.0 Network); 3.1.i has two spaces before "VSAN" in the layout text.
- AI appears in 1.9 and 3.4 ("traditional and AI-powered tools"), 4.0's title and 4.3 ("high-performance network enabling technologies for AI in data center infrastructure").
- Products named: Cisco Nexus Dashboard (1.9, 1.11, 3.4, 4.2.d), ACI (1.4, 5.1.b), NX-OS (4.1.c), UCS rack and blade servers (2.1, 2.2), UCS-X and Intersight Managed Mode (2.3), Cisco Intersight (2.6, 4.2.g). MDS is not named (Fibre Channel topics 3.1 are vendor-neutral wording).

## 2. Differences between versions (step 4)

No newer version is announced, so there is no current/new comparison. For context, the change from v1.1 (retired, last day 2025-05-20) to v1.2 (current). Weights and domain names are unchanged except the title of 4.0. The release notes list the changed topics but print additions and removals in the same text (the old wording followed by the new one, e.g. "2.3 Explain HyperFlex Infrastructure Concepts and benefits (Edge and Hybrid Architecture vs all-flash) Explain UCS-X in Intersight Managed Mode"), so the list below is **my comparison of the two PDFs** (a `diff` of the two texts), checked against the release notes. v1.1 had 27 topics x.y and 43 lettered sub-topics; v1.2 has 27 and 45.

**Domain:** 4.0 "Automation" 15% → "Automation and Artificial Intelligence" 15%.

**Added in v1.2:**
- 2.3 Explain UCS-X in Intersight Managed Mode
- 4.2.g Intersight
- 4.3 Describe high-performance network enabling technologies for AI in data center infrastructure
- 5.1.e MACsec

**Removed in v1.2:**
- 2.3 Explain HyperFlex Infrastructure Concepts and benefits (Edge and Hybrid Architecture vs all-flash)
- 3.2 Implement FCoE Unified Fabric

**Reworded or renumbered (v1.1 → v1.2):**
- 1.9 "Implement infrastructure monitoring such as NetFlow and SPAN" → "Implement infrastructure monitoring using traditional and AI-powered tools such as NetFlow, SPAN, and Cisco Nexus Dashboard"
- 2.4 "… their impacts on B-Series and C-Series servers" → "… their impacts on Blade and Rack servers" (not in the release notes)
- 3.3 "Describe NFS and NAS concepts" → 3.2 "Describe network storage systems and concepts such as NFS and iSCSI"
- 3.4 → 3.3 (same text)
- 3.5 "Implement infrastructure monitoring" → 3.4 "Implement infrastructure monitoring using traditional and AI-powered tools such as SPAN and Cisco Nexus Dashboard"
- 4.2.d "Cisco Nexus Dashboard Fabric Controller" → "Cisco Nexus Dashboard" (not in the release notes)
- 4.2.f "Terraform" → "Terraform CLI"
- Description: only the version number changed.

### Topics shared with 350-401 ENCOR v1.2 (`factory/sources/cisco/350-401-v1.2.txt`)

No DCCOR v1.2 topic has the same wording as an ENCOR v1.2 topic. Subject overlaps (my reading; DCCOR is about NX-OS, ACI, UCS and MDS, ENCOR about IOS XE):

| DCCOR v1.2 | ENCOR v1.2 |
|---|---|
| 1.1.a OSPFv2 and OSPFv3 | 3.2.a Compare routing concepts of EIGRP and OSPF …; 3.2.b Configure simple OSPFv2/v3 environments … |
| 1.1.b MP-BGP | 3.2.c Configure and verify eBGP between directly connected neighbors … |
| 1.1.c PIM | 3.3.d Describe multicast protocols, such as RPF check, PIM SM, IGMP v2/v3, SSM, bidir, and MSDP |
| 1.1.d FHRP | 3.3.c Configure first hop redundancy protocols, such as HSRP, VRRP; 1.1.b High availability techniques such as redundancy, FHRP, and SSO |
| 1.2 Apply switching protocols such as RSTP+, LACP and vPC | 3.1.b Troubleshoot static and dynamic EtherChannels; 3.1.c Configure and verify common Spanning Tree Protocols (RSTP, MST) … |
| 1.3 Apply overlay protocols such as VXLAN EVPN | 2.3.b VXLAN |
| 1.9 infrastructure monitoring … NetFlow, SPAN … | 4.2 Configure and verify Flexible NetFlow; 4.3 Configure SPAN/RSPAN/ERSPAN |
| 1.10 Explain network assurance concepts such as streaming telemetry | domain 4.0 Network Assurance (no telemetry topic as such) |
| 4.1.a EEM | 6.6 Construct an EEM applet to automate configuration, troubleshooting, or data collection |
| 4.1.d REST API (NX-API, JSON and XML encodings) | 6.2 Construct valid JSON-encoded files; 6.5 Interpret REST API response codes and results in payload … |
| 4.1.e On-box Python; 4.2.b Python | 6.1 Interpret basic Python components and scripts |
| 4.2.a Ansible | 6.7 Compare agent vs. agentless orchestration tools |
| 5.1.a / 5.2.a / 5.3.a AAA and RBAC | 5.1.b Authentication and authorization using AAA |
| 5.1.e MACsec | 5.4.d TrustSec and MACsec |
| 1.4.c VMM (ACI virtual machine manager integration) | 2.1 Describe device virtualization technologies (hypervisor, virtual machine, virtual switching) |

## 3. Names checked (step 5)

Product names used in the v1.2 topics, with a Cisco page showing the current name (all fetched 2026-12-15):

| Name in topics | Current name confirmed | Cisco page |
|---|---|---|
| NX-OS (4.1.c "Bash Shell and Guest Shell for NX-OS"); Nexus 9000 not named in the topics | Cisco NX-OS; current Nexus 9000 release train **10.6(x)**, latest maintenance release **10.6(4)M** (release notes dated 17/Aug/2026; 10.6(3s)F dated 21/Oct/2026). **The product page now says "Cisco N9000 Series"** (title "Cisco N9000 Series \| Data Center Switches - Cisco", heading "Cisco N9000 Series switches"); support pages and guides still say "Cisco Nexus 9000 Series". | https://www.cisco.com/site/us/en/products/networking/cloud-networking-switches/nexus-9000-switches/index.html; release notes list: https://www.cisco.com/c/en/us/support/switches/nexus-9000-series-switches/products-release-notes-list.html ("Cisco Nexus 9000 Series NX-OS Release Notes, Release 10.6(4)M   17/Aug/2026"); https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/release-notes/cisco-nexus-9000-nxos-release-notes-1064M.html ("This document describes the features, issues, and limitations of Cisco NX-OS software Release 10.6(4)M for use on the Cisco Nexus 9000 Series switches.") |
| ACI (1.4 "Apply ACI concepts", 5.1.b "ACI contracts and microsegmentation"); APIC not named | Cisco Application Centric Infrastructure (Cisco ACI), now presented "as an integral part of Cisco Nexus One"; controller "Cisco Application Policy Infrastructure Controller (APIC)" (support page status "Active"). Latest ACI-mode switch release listed: 16.2(3), 11/Dec/2026. | https://www.cisco.com/site/us/en/products/networking/cloud-networking/application-centric-infrastructure/index.html (heading "Cisco Application Centric Infrastructure (Cisco ACI)"; "Modern, software-defined networking for Cisco Nexus One"; "Cisco ACI delivers an agile, secure network architecture as an integral part of Cisco Nexus One."); https://www.cisco.com/c/en/us/support/cloud-systems-management/application-policy-infrastructure-controller-apic/tsd-products-support-series-home.html (title "Cisco Application Policy Infrastructure Controller (APIC) - Cisco") |
| "Cisco Nexus Dashboard" (1.9, 1.11, 3.4, 4.2.d); v1.1 4.2.d "Cisco Nexus Dashboard Fabric Controller" | **Cisco Nexus Dashboard, now one unified product (release 4.x, latest 4.3.1x)**; Fabric Controller, Insights and Orchestrator are no longer separate services to deploy. Cisco pages still name them as capabilities ("Cisco Nexus Dashboard Fabric Controller", "Cisco Nexus Dashboard Insights", "Cisco Nexus Dashboard Orchestrator" in the product page FAQ). | https://www.cisco.com/site/us/en/products/networking/cloud-networking/nexus-platform/index.html (title "Cisco Nexus Dashboard – Cloud Network Dashboard - Cisco"; "Configure, operate, and analyze your network from one place across data center networks with Cisco Nexus Dashboard."); N9000 page FAQ: "Cisco Nexus Fabric Controller, Insights and Orchestrator are services available on Cisco Nexus Dashboard."; ND 4.3.1x release notes https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/release-notes/cisco-nexus-dashboard-release-notes-431.html: "The platform and its individual services have now been unified into a single product. As a result, you no longer need to deploy, configure, or upgrade services individually-all management is handled collectively through the unified platform." Release notes list (https://www.cisco.com/c/en/us/support/data-center-analytics/nexus-dashboard/products-release-notes-list.html): "Nexus Dashboard Release Notes, Release 4.3.1x   10/Dec/2026", last separate "Nexus Dashboard Fabric Controller Release Notes, Release 12.2.1   07/Mar/2024". |
| DCNM (not in v1.2; v1.1 4.2.d named NDFC) | **Cisco Nexus Dashboard Fabric Controller (formerly DCNM)**; "Data Center Network Manager 11 / Status: End of Support / End-of-Support Date: 30-Apr-2026" | https://www.cisco.com/c/en/us/support/cloud-systems-management/prime-data-center-network-manager/series.html (title "Cisco Nexus Dashboard Fabric Controller - Cisco", heading "Cisco Nexus Dashboard Fabric Controller (Formerly DCNM)"; "Nexus Dashboard Fabric Controller 12 / Status: Available"). The old DCNM product URL https://www.cisco.com/c/en/us/products/cloud-systems-management/prime-data-center-network-manager/index.html now redirects to the Nexus Dashboard product page. |
| "Cisco Nexus One" (not in the topics) | New umbrella name on Cisco pages for the data center networking offer (ACI, Nexus Dashboard, N9000) | ACI and Nexus Dashboard pages above ("On-premises managed - Cisco Nexus One"; "Cisco Nexus One delivers a unified operating model with advanced intelligence, observability, security, breakthrough silicon and systems for seamless and secure AI workload deployment."). Not in DCCOR v1.2; the CCIE Data Center v4.0 blog names "Cisco Nexus Hyperfabric, N9300 Smart Switches" and "Cisco Cloud Control" for the lab. |
| "Cisco Unified Compute System Rack Servers / Blade Chassis" (2.1, 2.2), "Blade and Rack servers" (2.4) | **Cisco Unified Computing System (UCS)**: UCS C-Series Rack Servers, UCS X-Series Modular System. **UCS B-Series blade servers are end of sale** ("Status / End of Sale"; "End-of-Sale Date 31-DEC-2025"; "End-of-Support Date 31-DEC-2030"; "End-of-Sale and End-of-Life Announcement for the Cisco UCS B200 M6 Blade Server and UCS 5108 Blade Server Chassis 12-Oct-2025"). UCS Manager current guides: release 6.0. | https://www.cisco.com/site/us/en/products/computing/servers-unified-computing-systems/index.html (title "Cisco Servers - Unified Computing System (UCS) - Cisco"; product tiles "UCS X-Series Modular System", "UCS C-Series Rack Servers"); https://www.cisco.com/c/en/us/support/servers-unified-computing/ucs-b-series-blade-servers/series.html; UCS Manager guides list https://www.cisco.com/c/en/us/support/servers-unified-computing/ucs-manager/products-installation-and-configuration-guides-list.html |
| "UCS-X in Intersight Managed Mode" (2.3) | Cisco UCS X-Series Modular System; Intersight Managed Mode | https://www.cisco.com/site/us/en/products/computing/servers-unified-computing-systems/ucs-x-series-modular-systems/index.html (title "Cisco UCS X-Series Modular System - Cisco"); https://www.cisco.com/c/en/us/td/docs/unified_computing/Intersight/b_Intersight_Managed_Mode_Configuration_Guide.html (title "Intersight Managed Mode Configuration Guide - Cisco") |
| "Cisco Intersight" (2.6), "Intersight" (4.2.g) | Cisco Intersight | https://www.cisco.com/site/us/en/products/computing/hybrid-cloud-operations/intersight-platform/index.html (title "Cisco Intersight - IT Operations Management - Cisco"; "Unified, intelligent management for Cisco UCS compute across data centers and edge locations."). The older URL `…/intersight-infrastructure-service/index.html` redirects there. |
| HyperFlex (v1.1 2.3 only; removed in v1.2) | **Cisco HyperFlex HX Data Platform: "Not Orderable"**, "End-of-Sale Date 11-SEP-2024", "End-of-Support Date 28-FEB-2029", "This product is supported by Cisco, but is no longer being sold." Successor offer: **Cisco Compute Hyperconverged with Nutanix** (the old hyperconverged product URL redirects there). | https://www.cisco.com/c/en/us/support/hyperconverged-systems/hyperflex-hx-data-platform-software/series.html (title "Cisco HyperFlex HX Data Platform - Cisco"); https://www.cisco.com/c/en/us/products/hyperconverged-infrastructure/index.html → https://www.cisco.com/site/us/en/products/computing/hyperconverged/nutanix/index.html (title "Cisco Compute Hyperconverged with Nutanix - Cisco") |
| MDS 9000 (not named; Fibre Channel, VSAN, zoning, NPV/NPIV, CFS, device alias in 3.1; port security and fabric binding in 5.3) | Cisco MDS 9000 Series Multilayer Switches; NX-OS for MDS, guides release 9.x | https://www.cisco.com/site/us/en/products/networking/cloud-networking-switches/storage-area-networking/mds-9000-series-multilayer-switches/index.html (title "Cisco MDS 9000 Series Multilayer Switches - Cisco"; product lines "Cisco MDS 9700 Series Multilayer Directors", "Cisco MDS 9300 Series Multilayer Fabric Switches", "Cisco MDS 9200 Series Multiservice Switches", "Cisco MDS 9100 Series Multilayer Fabric Switches", "Cisco NX-OS Software for MDS 9000") |
| FCoE (v1.1 3.2 "Implement FCoE Unified Fabric"; removed in v1.2) | Still documented (NX-OS 10.6x "FC NPV and FCoE NPV" guide; MDS 9.x FCoE guide), but no longer an exam topic. | N9000 configuration guides list: https://www.cisco.com/c/en/us/support/switches/nexus-9000-series-switches/products-installation-and-configuration-guides-list.html |

Retired or renamed since the topics were written (January 2025): DCNM 11 reached end of support on 2026-04-30 (its successor NDFC is now part of unified Nexus Dashboard 4.x); HyperFlex is end of sale (already removed in v1.2); UCS B-Series (B200 M6, 5108 chassis) reached end of sale on 2025-12-31, while 2.2 still says "Blade Chassis" (UCS X-Series is also a blade/modular system, so keep the exam wording); the Nexus 9000 product page now reads "Cisco N9000 Series". No topic name is wrong today.

## 4. Documentation hosts (step 6)

Status checked on 2026-12-15 with `curl -L` (HTTP status and page title), and with headless Chromium where curl was refused. "Accepted" = host listed in `docsHosts` of the cisco entry of `lib/vendors.ts` (and, for a shared host, the path is in its `docsPaths`); the file was read, not edited.

| Host | What for (topics) | Example URL that answers | Accepted? |
|---|---|---|---|
| `www.cisco.com` | NX-OS configuration guides (1.1–1.3, 1.7–1.9, 4.1, 5.1), ACI/APIC guides (1.4, 5.1.b), Nexus Dashboard (1.9, 1.11, 3.4, 4.2.d), UCS Manager (2.1–2.6), Intersight Managed Mode (2.3), MDS (3.1, 5.3), AI networking white paper (4.3) | https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/vxlan/cisco-nexus-9000-series-nx-os-vxlan-configuration-guide-release-106x.html ("Cisco Nexus 9000 Series NX-OS VXLAN Configuration Guide, Release 10.6(x) - Cisco"). Also 200: NX-OS Programmability Guide 10.6(x) `…/nexus9000/106x/programmability/cisco-nexus-9000-series-nx-os-programmability-guide-106x.html`; `…/dcn/aci/apic/6x/basic-configuration/cisco-apic-basic-configuration-guide-61x.html` ("Cisco APIC Basic Configuration Guide, Release 6.1(x)"); `…/dcn/aci/apic/all/apic-rest-api-configuration-guide/cisco-apic-rest-api-configuration-guide-42x-and-later.html`; `…/unified_computing/ucs/ucs-manager/GUI-User-Guides/Network-Mgmt/6-0/b_UCSM_Network_Mgmt_Guide_6_0.html`; `…/dcn/mds9000/sw/9x/configuration/fabric/cisco-mds-9000-nx-os-fabric-configuration-guide-9x.html`; `…/dcn/nd/4x/deployment/43x/cisco-nexus-dashboard-deployment-guide-43x.html`; `…/dcn/whitepapers/cisco-data-center-networking-blueprint-for-ai-ml-applications.html` (all under `https://www.cisco.com/c/en/us/td/docs/`) | yes |
| `developer.cisco.com` | NX-API REST reference, Nexus Dashboard API, ACI/APIC API (4.1.d, 4.2) | **None answered on 2026-12-15**: `https://developer.cisco.com/docs/nexus-dashboard/latest/`, `…/docs/nexus-dashboard/latest/getting-started/`, `…/docs/aci/`, `…/docs/nx-os/`, `…/site/cisco-nexus-nx-api-references/`, `…/docs/cisco-nexus-3000-and-9000-series-nx-api-rest-sdk-user-guide-and-api-reference-release-103x/`, `…/docs/intersight/` (and even `…/docs/sdwan/authentication/`, already cited in content) all redirect to the DevNet home page, with curl and with headless Chromium (R-cisco-9 saw the same for the ISE API pages). Use the cisco.com programmability guide and APIC REST API guide above until DevNet docs answer again. | yes (host), but not usable today |
| `intersight.com` | Intersight API and help (2.3, 2.6, 4.2.g) | https://intersight.com/apidocs/introduction/overview/ ("Cisco Intersight API Docs"); https://intersight.com/help/saas ("Cisco Intersight Help Center") | yes (paths `/apidocs/` and `/help/`) |
| `docs.ansible.com` | Ansible collections cisco.nxos, cisco.aci, cisco.intersight, cisco.ucs (4.2.a) | https://docs.ansible.com/ansible/latest/collections/cisco/nxos/index.html → redirects to `https://docs.ansible.com/projects/ansible/latest/collections/cisco/nxos/index.html` ("Cisco.Nxos — Ansible Community Documentation"); same for `cisco/aci`, `cisco/intersight`, `cisco/ucs` | yes (use the `/projects/ansible/` URL, where the old one redirects) |
| `developer.hashicorp.com` | Terraform CLI (4.2.f) | https://developer.hashicorp.com/terraform/cli ("Terraform CLI Documentation \| Terraform \| HashiCorp Developer" in Chromium; curl gets 403 "Vercel Security Checkpoint") | yes |
| `registry.terraform.io` | Cisco Terraform providers (CiscoDevNet/aci, nxos, intersight) | https://registry.terraform.io/providers/CiscoDevNet/aci/latest/docs (200, "Terraform Registry"; content renders with JavaScript) | **no** (listed for another vendor in `lib/vendors.ts`, not for cisco) |
| `github.com` | Provider and SDK repositories under CiscoDevNet | https://github.com/CiscoDevNet/terraform-provider-aci (200 in Chromium, "GitHub - CiscoDevNet/terraform-provider-aci: Terraform Cisco ACI provider"; curl got 403) | yes (path `/ciscodevnet/`, matched case-insensitively) |
| `www.rfc-editor.org` | VXLAN (RFC 7348), EVPN (RFC 7432, RFC 8365), iSCSI (RFC 7143) for 1.3 and 3.2 | https://www.rfc-editor.org/rfc/rfc7348 → `https://www.rfc-editor.org/info/rfc7348/` ("RFC 7348: Virtual eXtensible Local Area Network (VXLAN) …"); rfc7432, rfc8365, rfc7143 also answer | yes |
| `nvlpubs.nist.gov` | NIST SP 800-145 cloud definitions (1.6) | https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-145.pdf (200, PDF) | yes |
| `standards.ieee.org` | IEEE 802.1AE MACsec (5.1.e) | https://standards.ieee.org/ieee/802.1AE/7154/ ("IEEE SA - IEEE 802.1AE-2018") | yes |
| `1.ieee802.org` | IEEE 802.1 project page for 802.1AE | `https://www.ieee802.org/1/pages/802.1ae.html` redirects to `https://1.ieee802.org/security/802-1ae/` | **no** (`www.ieee802.org` is accepted, but its pages now redirect to `1.ieee802.org`); use standards.ieee.org instead |
| `learn.microsoft.com` | PowerShell (4.2.e) | path `/en-us/powershell/scripting/` (accepted path; not fetched for this report) | yes, only under the listed paths. Cisco's own PowerShell tooling (UCS PowerTool) is documented on www.cisco.com. |
| `docs.python.org` | Python (4.1.e, 4.2.b) | not fetched (already used by CCNA Automation) | yes |
| `infinibandta.org` | InfiniBand / RoCE specifications (4.3) | https://www.infinibandta.org/ibta-specification/ → `https://infinibandta.org/ibta-specification/` ("InfiniBand Specification Frequently Asked Questions") | **no**; for 4.3, the Cisco white paper on www.cisco.com (above) covers RoCEv2, PFC/ECN and lossless Ethernet. |

Hosts the orchestrator may want to add for this exam: none is required (www.cisco.com, intersight.com, docs.ansible.com, developer.hashicorp.com, the RFC and NIST hosts cover the topics). Optional: `registry.terraform.io` (Cisco provider docs, JavaScript-rendered) and `1.ieee802.org`.

## Remaining doubts

- Languages: the exam page says "English, Japanese"; the CCNP and CCIE Data Center pages and the exam list say "English". French is offered nowhere, so English only either way.
- Name: the PDF, LN page and exam-page description say "Implementing Cisco Data Center Core Technologies"; the exam list, the certification pages, the exam page heading and the release notes say "Implementing and Operating Cisco Data Center Core Technologies".
- The PDF description still lists "automation" while domain 4.0 is "Automation and Artificial Intelligence"; the PDF footer year is 2024 for a file created 2025-01-13.
- Last day of v1.1 (2025-05-20) is inferred from the v1.2 go-live date; no page states it.
- Next DCCOR version: none announced on 2026-12-15. The CCIE Data Center lab moves to v4.0 on 2027-06-01; Cisco says nothing on the pages fetched about DCCOR changing with it (an LN reader asked, with no answer shown). On the Data Center yearly cycle (Q2 blueprint, Q3 go-live) and the 3-/6-month notice rule, a DCCOR change could not go live before about mid-March 2027 and would more likely come in Q3 2027; this is an inference, not a Cisco statement.
- The v1.1 → v1.2 list in §2 is my comparison of the two PDFs; two changes (2.4 "Blade and Rack", 4.2.d "Cisco Nexus Dashboard") are not in Cisco's release notes.
- developer.cisco.com documentation pages all redirected to the DevNet home page on 2026-12-15; recheck before citing any of them.
