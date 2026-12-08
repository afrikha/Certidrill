# R-cisco-6 — Official facts and exam topics for 350-401 ENCOR (CCNP Enterprise core exam)

Research date: 2026-12-08. All pages and PDFs were downloaded on that date; quotes are verbatim.
Learning Network pages (`learningnetwork.cisco.com/s/...`) only render with JavaScript: they were rendered with a headless browser (Playwright chromium) to read their text and PDF links. Rule 7 of `factory/BRIEF-CISCO.md` still applies: they are not usable as course references.
The Cisco exam list and the Cisco Press "Cisco Certification Program Updates" page were read from the copies downloaded earlier the same day for R-cisco-5.

Saved exam-topics text (`pdftotext -layout`, unchanged, page footers and form feeds included):

| Exam | File | Source PDF |
|---|---|---|
| 350-401 ENCOR v1.2 | `factory/sources/cisco/350-401-v1.2.txt` | https://learningcontent.cisco.com/documents/marketing/exam-topics/350-401-ENCORE-v1.2.pdf |

The PDF file name really is `ENCORE` (with an E). It is the link labelled "Download the ENCOR exam topics PDF" on the Learning Network page. PDF metadata: created 2025-08-06, 3 pages; footer "2025 Cisco Systems, Inc. This document is Cisco Public."

## 0. Versions (step 1)

**Current version: v1.2, first test date 2026-03-19. No new version is announced.** A candidate sits v1.2 on 2026-12-08, and still v1.2 in early 2027 unless Cisco announces a change (none found).

| Source | Quote |
|---|---|
| Learning Network certification roadmaps, Enterprise tab: https://learningnetwork.cisco.com/s/cisco-certification-roadmaps?tabset-f5f24=1 | "CCNP/CCIE Core Exam Updates … 350-401 ENCOR v1.2 / Updated March 19, 2026 / ENCOR v1.2 Release Notes / Exam Topics / ENCOR v1.2 Learning Matrix". No later ENCOR entry. |
| Release notes PDF (linked as "ENCOR v1.2 Release Notes", created 2026-03-18): https://learningcontent.cisco.com/documents/marketing/exam-topics/CCNP_Enterprise_v1.1_and_1.2_Release_Notes.pdf | "Below is a summary of the changes for the CCNP Enterprise Core that will go live on March 19, 2026." |
| Learning Network exam-topics page: https://learningnetwork.cisco.com/s/encor-exam-topics | "Prepare for the Implementing Cisco Enterprise Network Core Technologies (350-401 ENCOR) v1.2 exam with the official exam topics." |
| Exam topics PDF (above) | "Implementing Cisco Enterprise Network Core Technologies v1.2 (350-401)" |
| Cisco learning blog, 2025-08-26, "A Dedicated Cisco Wireless Certification Track Is on the Horizon": https://blogs.cisco.com/learning/a-dedicated-wireless-certification-track-is-on-the-horizon | "In tandem, the CCNP Enterprise core exam will no longer cover wireless concepts, making the path to a CCNP Enterprise certification more straightforward for those who don’t need to validate their skills in wireless networking or who want to complement their CCNP Wireless Certification with CCNP Enterprise." and "The first date to test for the new wireless exams is March 19, 2026." |
| Learning Network "New! Cisco Wireless Certifications": https://learningnetwork.cisco.com/s/new-wireless-certifications | "Key updates taking effect March 19, 2026: … Wireless topics currently covered in the CCNP Enterprise Core (ENCOR) exam will be incorporated into a new exam: Implementing and Operating Cisco Wireless Core Technologies (350-101 WLCOR) v1.0." |
| Exam page: https://www.cisco.com/site/us/en/learn/training-certifications/exams/encor.html | No version number, no date. |
| Cisco exam list: https://www.cisco.com/site/us/en/learn/training-certifications/exams/list.html | "350-401 ENCOR / Implementing Cisco Enterprise Network Core Technologies / English, Japanese". No version, no new exam. |
| Cisco Press: https://www.ciscopress.com/promotions/new-cisco-certifications-142035 | Only CCNA news ("The first testing date for the Implementing and Administering Cisco Solutions (200-301 CCNA) v2.0 exam is February 3, 2027."). For ENCOR, the book grid says: "CCNP and CCIE Enterprise Core ENCOR 350-401 Official Cert Guide, Second Edition / Minor revision. Use companion website chapter updates with". Nothing on a new ENCOR version. |

- **Last date of v1.1:** not stated for ENCOR on any Cisco page I fetched. It follows from the v1.2 go-live date (v1.1 last date would be 2026-03-18), and the wireless page gives "Last date to test March 18, 2026" for the CCNP Enterprise wireless concentration exams. Third-party sites seen in search results also give 2026-03-18, but they are not Cisco sources.
- **Last date of v1.2:** not announced.
- **New version (v1.3 / v2.0):** not found. Where I looked: exam page, CCNP Enterprise certification page, exam list, Learning Network exam-topics page, Learning Network roadmaps (Enterprise tab), Cisco blog (wireless announcement; web searches restricted to cisco.com, blogs.cisco.com, learningnetwork.cisco.com, learningcontent.cisco.com and ciscopress.com returned no ENCOR v1.3/v2.0 announcement), Cisco Press updates page.
- **Notice period:** roadmaps FAQ: "Associate, Professional & Specialist certifications: For minor updates, we’ll provide a 3-month notice, and for major updates we’ll provide a 6-month notice." The roadmap at-a-glance PDF (https://learningcontent.cisco.com/documents/marketing/exam-topics/26CS6389-6-Certification-Roadmap-vert-070826.pdf, created 2026-07-09) gives as "an example of a typical yearly cycle": "Enterprise & Automation / Q2: Job task review/analysis / Q3: New blueprints published / Q4: Updated exam go live". No Enterprise blueprint was published in 2026 Q3 for ENCOR (the roadmap still shows v1.2), so an ENCOR change before about March 2027 is unlikely. This is an inference, not a Cisco statement.

## 1. Facts (v1.2)

Exam page: https://www.cisco.com/site/us/en/learn/training-certifications/exams/encor.html. Certification page: https://www.cisco.com/site/us/en/learn/training-certifications/certifications/enterprise/ccnp-enterprise/index.html. Topics page: https://learningnetwork.cisco.com/s/encor-exam-topics.

| Fact | Value | Source quote |
|---|---|---|
| Name / version | Implementing Cisco Enterprise Network Core Technologies v1.2 (350-401 ENCOR) | PDF title: "Implementing Cisco Enterprise Network Core Technologies v1.2 (350-401)". The LN page also writes "The Implementing and Operating Cisco Enterprise Network Core Technologies (350-401 ENCOR) v1.2"; the exam page, exam list and PDF use the shorter name without "and Operating" |
| Description | "Implementing Cisco Enterprise Network Core Technologies (350-401 ENCOR) is a 120-minute exam that tests a candidate's knowledge of implementing core enterprise network technologies, including dual stack (IPv4 and IPv6) architecture, virtualization, infrastructure, network assurance, security, and automation." | exam page |
| Description (PDF) | "Implementing Cisco Enterprise Network Core Technologies v1.2 (ENCOR 350-401) is a 120-minute exam associated with the CCNP and CCIE Enterprise Certifications. This exam tests a candidate's knowledge of implementing core enterprise network technologies, including dual stack (IPv4 and IPv6) architecture, virtualization, infrastructure, network assurance, security, and automation." | PDF |
| Duration | 120 minutes | exam page: "Duration 120 minutes"; certification page: "Duration: 120 minutes"; LN: "Duration: 120 minutes." |
| Languages | English, Japanese. **Not offered in French.** | exam page: "Languages English, Japanese"; certification page: "Languages: English, Japanese"; LN: "Languages: English, Japanese."; exam list: "English, Japanese" |
| Price | US$400 or Cisco Learning Credits | exam page: "Price $US400, or use Cisco Learning Credits"; certification page: "Cost: $US400, or use Cisco Learning Credits"; LN: "Price: $US400, or redeemable with Cisco Learning Credits." |
| Question formats | "Question Types: Expect a variety of formats, including performance-based questions, multiple choice, and drag-and-drop. An exam tutorial is available for guidance." | LN page |
| Results | "Grading is pass/fail and results are available online within 48 hours" | certification page; LN: "Results: Pass/fail results are typically available online within 48 hours." |
| Questions / passing score | **not published** (checked: exam page, certification page, LN page, PDF) | — |
| First / last test date | first: 2026-03-19 (see §0); last: not announced | roadmaps, release notes |
| What it earns | Cisco Certified Specialist – Enterprise Core; core exam of CCNP Enterprise (plus one concentration exam) and of CCIE Enterprise Infrastructure (plus the practical exam) | exam page: "Passing this exam earns you the Cisco Certified Specialist - Enterprise Core certification, and can also be used to meet the core exam requirements for the Cisco Certified Network Professional (CCNP) Enterprise, Cisco Certified Internetwork Expert (CCIE) Enterprise Infrastructure, and CCIE Enterprise Wireless certifications. Passing this exam also can be used towards your recertification goals." Certification page: "To earn your certification, you’ll take a core exam and a concentration exam of your choice. You’ll also earn a Specialist certification for every exam you pass" and "Passing this core exam automatically earns you the Cisco Certified Specialist - Enterprise Core certification." LN: "Passing this exam earns you the Cisco Certified Specialist – Enterprise Core certification and fulfills the core exam requirement for CCNP Enterprise and CCIE Enterprise Infrastructure certifications." |
| Prerequisites | None | certification page: "Prerequisites: None" |
| Validity | 3 years | certification page: "Valid for: 3 years" |
| Recertification | counts | certification page: "This exam can be used toward recertification" |
| Delivery | Pearson VUE | LN menu link "Schedule an exam" → `https://home.pearsonvue.com/cisco`; Cisco Press: "Most Cisco certification exams are delivered in a proctored environment at a Pearson VUE Authorized Test Center." (The LN "Schedule your exam" button goes to `https://cp.certmetrics.com/cisco/en/login/`, Cisco's certification tracking login.) |

CCNP Enterprise concentration exams listed on the certification page (for context): 300-410 ENARSI, 300-415 ENSDWI, 300-420 ENSLD, 300-435 ENAUTO, 300-440 ENCC, 300-445 ENNA (the page continues past ENNA; I did not list further entries).

Domains (weights from the PDF, which match the LN page; 6 domains, 27 objectives x.y, 32 lettered sub-items, 47 leaf topics = objectives without sub-items + sub-items):

| Domain | Weight | Objectives |
|---|---|---|
| 1.0 Architecture | 15% | 1.1–1.4 |
| 2.0 Virtualization | 10% | 2.1–2.3 |
| 3.0 Infrastructure | 30% | 3.1 Layer 2, 3.2 Layer 3, 3.3 IP Services |
| 4.0 Network Assurance | 10% | 4.1–4.6 |
| 5.0 Security | 20% | 5.1–5.4 |
| 6.0 Automation and Artificial Intelligence | 15% | 6.1–6.7 |

Notes on the v1.2 text:
- No wireless topic remains (no WLC, AP, RF, roaming or wireless security objective).
- 4.6 "Configure and verify NETCONF and RESTCONF" sits in domain 4 (Network Assurance), not in domain 6.
- AI appears in 4.5 ("…using traditional and AI-powered workflows") and in the domain 6 title; no 6.x objective names AI.
- 4.1 reads "Diagnose network problems using such as debugs, …" (word missing in Cisco's text; keep it verbatim).

## 2. Differences between versions (step 4)

No new version is announced, so there is no current/new comparison. For context, the change from v1.1 (retired) to v1.2 (current), from the release notes (https://learningcontent.cisco.com/documents/marketing/exam-topics/CCNP_Enterprise_v1.1_and_1.2_Release_Notes.pdf). The text says "The tasks highlighted in red were removed"; I read the red colour from the PDF (text colour (1,0,0)).

**Removed in v1.2** (v1.1 numbering, red in the release notes):
- 1.2 Describe wireless network design principles (1.2.a wireless deployment models, 1.2.b location services in a WLAN design, 1.2.c client density)
- 1.5.a QoS components, 1.5.b QoS policy (the parent 1.5 "Interpret wired and wireless QoS configurations" is not red; v1.2 has 1.4 "Interpret QoS configurations")
- 1.6 Describe hardware and software switching mechanisms such as CEF, CAM, TCAM, FIB, RIB, and adjacency tables
- 3.3 Wireless (3.3.a–3.3.f: Layer 1 RF concepts, AP modes and antennas, AP discovery and join, roaming, WLAN troubleshooting using GUI only, wireless segmentation with groups, profiles, and tags)
- 5.4 Configure and verify wireless security features (5.4.a 802.1X, 5.4.b WebAuth, 5.4.c PSK, 5.4.d EAPOL)
- 5.5.e Network access control with 802.1X, MAB, and WebAuth

**Renamed products** (release notes, "Across all exams"): "Cisco SD-WAN was changed to Cisco Catalyst SD-WAN." "Cisco DNA Center was changed to Cisco Catalyst Center." "Cisco vBond was changed to SD-WAN Validator." "Cisco vManager was changed to SD-WAN Manager." "Cisco vSmart was changed to SD-WAN Controller."

**Renumbered / reworded** (v1.1 wording from the v1.1 column of the CCNP Enterprise v1.1 release notes, https://learningcontent.cisco.com/documents/marketing/exam-topics/CCNP_Enterprise_v1.1_Release_Notes.pdf; only the items that document shows):
- v1.1 1.3 "Explain the working principles of the Cisco SD-WAN solution" / 1.3.b "Benefits and limitations of SD-WAN solutions" → v1.2 1.2 "…the Cisco Catalyst SD-WAN solution" / 1.2.b "Benefits and limitations of Catalyst SD-WAN solution".
- v1.1 1.5 → v1.2 1.4 "Interpret QoS configurations" ("wired and wireless" dropped, sub-items removed).
- v1.1 3.4 IP Services → v1.2 3.3.
- v1.1 3.4.d "Describe multicast protocols, such as RPF check, PIM and IGMP v2/v3" → v1.2 3.3.d "Describe multicast protocols, such as RPF check, PIM SM, IGMP v2/v3, SSM, bidir, and MSDP". The release notes do not list this change.
- v1.1 4.3 "Configure and verify Flexible Netflow" → v1.2 4.2 "Configure and verify Flexible NetFlow".
- v1.1 5.5 → v1.2 5.4 "Describe the components of network security design" (a–d kept, e removed).

Not verified: the full v1.1 exam-topics PDF was not found on learningcontent.cisco.com (`350-401-ENCOR-v1.1.pdf` returned 403/not found), so I cannot say whether other items (for example the domain 6 title "Automation and Artificial Intelligence", 4.5 "AI-powered workflows", 6.4 "SD-WAN Manager", 6.7) were reworded between v1.1 and v1.2.

## 3. Names checked (step 5)

Product names used in the v1.2 topics, with a Cisco page showing the current name:

| Name in topics | Current name confirmed | Cisco page |
|---|---|---|
| "Cisco Catalyst Center (formerly Cisco DNA Center)" (4.5), "Cisco Catalyst Center" (6.4, 6.5) | Cisco Catalyst Center | https://www.cisco.com/site/us/en/products/networking/catalyst-center/index.html (title "Cisco Catalyst Center - Cisco"; "Now available: Cisco Catalyst Center 3.2.3 release") |
| "Cisco Catalyst SD-WAN" (1.2) | Cisco Catalyst SD-WAN; components SD-WAN Manager, SD-WAN Controller, SD-WAN Validator | release notes (renames above); support page https://www.cisco.com/c/en/us/support/routers/sd-wan/series.html lists advisories such as "Cisco Catalyst SD-WAN Manager API Authentication Bypass Vulnerability" and "Cisco Catalyst SD-WAN Controller Authentication Bypass Vulnerability". **Note:** the marketing solution page https://www.cisco.com/site/us/en/solutions/networking/sdwan/index.html is now titled "Cisco SD-WAN for a secure, future-ready workplace" and its heading is "Cisco SD-WAN", while it still links "Explore Cisco Catalyst SD-WAN". Keep "Cisco Catalyst SD-WAN" (exam wording). |
| "SD-WAN Manager" (6.4) | SD-WAN Manager (formerly vManage) | release notes; support page above. The release notes write "Cisco vManager" (sic) for the old name; the old product name was vManage, e.g. the support page's field notice "On-Premises Cisco vManage Embedded SSL Certificate Expires on 2020-08-09" |
| "Cisco SD-Access" (1.3) | Cisco SD-Access (Software-Defined Access) | https://www.cisco.com/site/us/en/solutions/networking/sdaccess/index.html: "With Cisco SD-Access, you can manage and secure Internet of Things (IoT) devices and user network access through zero-trust workplace capabilities."; components listed: "Cisco Catalyst Center", "Cisco Identity Services Engine (ISE)" |
| "TrustSec and MACsec" (5.4.d) | names unchanged; no separate page fetched | — |
| ISE | not named in the v1.2 topics (802.1X/MAB NAC item 5.5.e was removed). Current name "Cisco Identity Services Engine (ISE)" | https://www.cisco.com/site/us/en/products/security/identity-services-engine/index.html (page title "Cisco Identity Services Engine (ISE)  - Cisco", two spaces in the original) |
| Meraki, Cisco Spaces, ThousandEyes, Splunk | **not named** anywhere in the v1.2 topics; no page fetched for them (fetch budget) | — |

Other names in the topics, unchanged IOS XE features: Flexible NetFlow, SPAN/RSPAN/ERSPAN, IPSLA, EEM, CoPP, NETCONF/RESTCONF, YANG.

## Remaining doubts

- The exam page still says ENCOR meets the core requirement for "CCIE Enterprise Wireless". That certification was renamed CCIE Wireless, whose core exam is now 350-101 WLCOR: LN wireless page: "CCIE Enterprise Wireless will be renamed CCIE Wireless." and "*Note: Candidates must complete and pass the Implementing and Operating Cisco Wireless Core Technologies (350-101 WLCOR) 1.0 exam along with their CCIE Wireless practical exam to achieve their CCIE Wireless certification." The exam page's "Certifications" list itself shows only CCNP Enterprise, CCIE Enterprise Infrastructure and Specialist – Enterprise Core. Treat the CCIE Enterprise Wireless mention as stale.
- Exam name: "Implementing Cisco Enterprise Network Core Technologies" (exam page, exam list, PDF) vs "Implementing and Operating Cisco Enterprise Network Core Technologies" (LN page body; the Cisco U. learning path URL is `https://u.cisco.com/paths/implementing-operating-cisco-enterprise-network-core-technologies-170`). Use the PDF title.
- v1.1 last test date for ENCOR is inferred (2026-03-18), not quoted from a Cisco page.
- The v1.2 PDF footer says 2025 and the PDF was created 2025-08-06, consistent with the August 2025 announcement; the release notes were created 2026-03-18.
