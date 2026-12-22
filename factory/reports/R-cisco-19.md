# R-cisco-19 — Cisco exams not yet in the catalogue: inventory and order proposal

Research date: 2026-12-22. All pages and PDFs below were downloaded on that date. Quotes are verbatim.
Method: `www.cisco.com` pages were read with plain `curl`, one at a time. Learning Network (LN) pages only render with JavaScript: they were rendered with headless Chromium (Playwright), including the 11 tabs of the certification roadmaps. As before, LN pages are not usable as course references (rule 7 of `factory/BRIEF-CISCO.md`).
**Access refused:** four exam-topics PDFs of partner exams (500-210, 500-470, 500-560, 500-710) did not return a PDF; for the last three the request ends on the Cisco login page (`id.cisco.com`), 500-210 returned a non-PDF page that I did not analyse further. I did not work around it. None of them is proposed below.

## 0. Result

- **27 certification exams** outside the catalogue can be sat on 2026-12-22 (§1): 4 core exams (CLCOR, SPCOR, WLCOR, and the CCDE written), 16 CCNP concentration exams, 7 stand-alone exams.
- **23 partner, sales and channel exams** are also on the Cisco list (§2). They give partner specializations, not a public certification: not proposed.
- **1 announced exam cannot be sat yet**: 810-115 OTSEC, first test date 2027-02-03 (§3).
- **No retirement, last test date or replacement version is announced for any of the 27 exams** (§3).
- **None of the 27 is offered in French** on any page read.
- CCIE has no separate written exam: the core exam is the qualifying exam. The CCIE and CCDE practical (lab) exams are not Pearson VUE question exams and are left out. LN roadmaps "CCIE Practical Exam Updates".
- Left out as asked: 350-201, 300-215, 300-220 (R-cisco-17 and R-cisco-18). Not exams with a Cisco exam number: Cisco AI Business Practitioner (training badge) and Cisco Certificate in Ethical Hacking (course plus a Capture the Flag challenge).

## 1. Certification exams that can be sat on 2026-12-22

Sources of every row: exam list https://www.cisco.com/site/us/en/learn/training-certifications/exams/list.html ; exam page `https://www.cisco.com/site/us/en/learn/training-certifications/exams/<acronym>.html`; the roadmap tab of the track https://learningnetwork.cisco.com/s/cisco-certification-roadmaps ; the exam-topics PDF. "EN" = English, "JA" = Japanese. `LC/` = `https://learningcontent.cisco.com/documents/marketing/exam-topics/`. "None" in the "Announced" column = no change or retirement found on the list, the exam page, the roadmap, the exam-topics page or the retired-exams page.

### 1a. CCNP concentration exams whose core exam is already in the catalogue

| Exam | Official title | Counts for | Type | Duration | Languages | Current version, first test date | Announced | Exam topics PDF | Domains |
|---|---|---|---|---|---|---|---|---|---|
| 300-635 DCNAUTO | Automating Cisco Data Center Networking Solutions | CCNP Automation **and** CCNP Data Center | concentration | 90 min | EN, JA (exam page, LN); EN (list) | v2.0, 2026-02-03 | None | `LC/300-635-DCNAUTO-v2.0-7-9-2025.pdf` | 5 |
| 300-640 DCAI | Implementing Cisco Data Center AI Infrastructure | CCNP Data Center | concentration | 90 min | EN | v1.0, 2026-02-03 (note a) | None | `LC/300-640-DCAI-v1.0_2025Nov5.pdf` | 4 |
| 300-610 DCID | Designing Cisco Data Center Infrastructure (PDF: "… for Traditional and AI Workloads") | CCNP Data Center | concentration | 90 min | EN | v1.2, 2025-05-21 | None | `LC/300-610-DCID-v1.2.pdf` | 4 |
| 300-615 DCIT | Troubleshooting Cisco Data Center Infrastructure | CCNP Data Center | concentration | 90 min | EN | v1.2, 2025-05-21 | None | `LC/300-615-DCIT-v1.2.pdf` | 5 |
| 300-440 ENCC | Designing and Implementing Secure Cloud Connectivity | CCNP Enterprise | concentration | 90 min | EN, JA | v1.0, 2023-09-20; topics reworded since, same version number (note b) | None | `LC/300-440-ENCC-v1.0-7-2025.pdf` | 5 |
| 300-445 ENNA | Designing and Implementing Enterprise Network Assurance | CCNP Enterprise | concentration | 90 min | EN | v1.0, 2024-05-20 | None | `LC/300-445-ENNA-v1.0-041524.pdf` | 4 |
| 300-740 SSCA (SCAZT until 2026-08-26) | Designing and Implementing Secure Cloud Access for Users and Endpoints | CCNP Security | concentration | 90 min | EN | v2.0, 2026-08-27 | None | `LC/300-740-SSCA-v2.0-1.pdf` | 5 |
| 300-745 SDSI | Designing Cisco Security Infrastructure | CCNP Security | concentration | 90 min | EN (list, exam page); EN, JA (certification page) | v1.0, first date not found (note c) | None | `LC/300-745-SDSI-v1.0-Public.pdf` | 4 |

### 1b. Tracks whose core exam is not in the catalogue

| Exam | Official title | Counts for | Type | Duration | Languages | Current version, first test date | Announced | Exam topics PDF | Domains |
|---|---|---|---|---|---|---|---|---|---|
| 350-101 WLCOR | Implementing and Operating Cisco Wireless Core Technologies | CCNP Wireless, CCIE Wireless | **core** | 120 min | EN, JA (exam page, certification page); EN (list, LN) | v1.0, 2026-03-19 | None | `LC/350-101-WLCOR-v1.0.pdf` | 7 |
| 300-110 WLSD | Designing Cisco Wireless Networks | CCNP Wireless | concentration | 90 min (PDF, LN, certification page); 120 min (exam page) | EN, JA (exam page, LN); EN (list, certification page) | v1.2, 2026-03-19 (replaces 300-425) | None | `LC/300-110-WLSD-v1.2-1.pdf` | 4 |
| 300-120 WLSI | Implementing Cisco Wireless Advanced Solutions | CCNP Wireless | concentration | 90 min (PDF, LN, certification page); 120 min (exam page) | EN, JA (exam page, LN); EN (list, certification page) | v1.2, 2026-03-19 (replaces 300-430) | None | `LC/300-120-WLSI-v1.2-1.pdf` | 8 |
| 350-801 CLCOR | Implementing and Operating Cisco Collaboration Core Technologies | CCNP Collaboration, CCIE Collaboration | **core** | 120 min | EN | v2.0, 2026-02-03 | None | `LC/350-801-CLCOR-v2.0-new.pdf` | 6 |
| 300-815 CLACC | Implementing Cisco Advanced Call Control On-Premises | CCNP Collaboration | concentration | 90 min | EN | v2.0, 2026-02-03 | None | `LC/300-815-CLACC-v2.0-new.pdf` | 5 |
| 300-820 CLHCT | Implementing Cisco Collaboration Hybrid and Cloud Technologies | CCNP Collaboration | concentration | 90 min | EN | v2.0, 2026-02-03 | None | `LC/300-820-CLHCT-v2.0.pdf` | 7 |
| 300-830 CLCCE | Implementing Cisco Collaboration Cloud Customer Experience | CCNP Collaboration | concentration | 90 min | EN | v1.0, 2026-02-03 | None | `LC/300-830-CLCCE-v1.0.pdf` | 4 |
| 350-501 SPCOR | Implementing and Operating Cisco Service Provider Network Core Technologies | CCNP Service Provider, CCIE Service Provider | **core** | 120 min | EN | v1.1, 2024-09-20 | None (but see §3, yearly cycle) | `LC/350-501_SPCOR_v.1.1.pdf` | 5 |
| 300-510 SPRI | Implementing Cisco Service Provider Advanced Routing Solutions | CCNP Service Provider | concentration | 90 min | EN | v1.1, 2024-09-20 | None (idem) | `LC/300-510_SPRI_v1.1.pdf` | 4 |
| 300-515 SPVI | Implementing Cisco Service Provider VPN Services | CCNP Service Provider | concentration | 90 min | EN | v1.1, 2024-09-20 | None (idem) | `LC/300-515_SPVI_v1.1.pdf` | 4 |
| 300-540 SPCNI | Designing and Implementing Cisco Service Provider Cloud Network Infrastructure | CCNP Service Provider | concentration | 90 min | EN (list, exam page); EN, JA (certification page) | v1.0, 2024-01-20 | None (idem) | `LC/300-540-SPCNI-v1.0.pdf` | 5 |
| 400-007 CCDE | Cisco Certified Design Expert (CCDE written exam) | CCDE; qualifies for the CCDE practical exam | **core** (written) | 120 min, 90–110 questions | EN | v3.1, date unclear (note d) | None | `LC/CCDE_v3.1_Unified_Exam_Topics_12132024.pdf` | 5 |

Each concentration and core exam above also gives its own "Cisco Certified Specialist" title (exam pages).

### 1c. Stand-alone certifications (one exam, no core or concentration)

| Exam | Official title | Counts for | Duration | Languages | Current version, first test date | Announced | Exam topics PDF | Domains |
|---|---|---|---|---|---|---|---|---|
| 810-110 AITECH | Cisco AI Technical Practitioner | Cisco AI Technical Practitioner | 60 min | EN | v1.0, 2025-12-18 | None | `LC/810-110-AITECH-v1.0.pdf` | 6 |
| 800-150 FLDTEC | Supporting Cisco Devices for Field Technicians | Cisco Certified Technician (CCT) Field Technician | 120 min | EN, JA | v1.0, 2025-02-10 (LN page of the change; a 2024 Cisco blog said 2024-12-12) | None | `LC/800-150_FLDTEC_v1.0.pdf` | 6 |
| 500-220 ECMS | Engineering Cisco Meraki Solutions | Cisco Meraki Solutions Specialist | 90 min | EN | v1.0, first date not found (PDF created 2020-10-02) | None | https://www.cisco.com/c/dam/en_us/training-events/exams/topics/500-220-ecms.pdf | 4 |
| 820-605 CSM (DTCSM in the list) | Cisco Customer Success Manager | Cisco Customer Success Manager Specialist | 90 min | EN | v3.0 on the topics page and PDF (created 2026-06-18), first date not found | None | `LC/820-605-CSM-v3.0.pdf` | 5 |
| 500-420 CAAPA | Cisco AppDynamics Associate Performance Analyst | same name | 90 min | EN, JA | v1.0, first date not found (PDF created 2023-05-03) | None | https://www.cisco.com/c/dam/en_us/training-events/exams/caapa.pdf | 5 |
| 500-425 CAAA | Cisco AppDynamics Associate Administrator | same name | 90 min | EN, JA | v1.0, first date not found (PDF created 2023-05-03) | None | https://www.cisco.com/c/dam/en_us/training-events/exams/caaa.pdf | 6 |
| 500-430 CAPI | Cisco AppDynamics Professional Implementer | same name | 90 min | EN (certification page); EN, JA (list) | v1.0, first date not found (PDF created 2023-05-03) | None | https://www.cisco.com/c/dam/en_us/training-events/exams/capi.pdf | 5 |

### Notes: evidence for versions and dates

- **Roadmap entries** (tab of the track): "300-635 DCNAUTO v2.0 / Updated February 3, 2026"; "300-640 DCAI v1.0 / Introduced February 3, 2026"; "300-610 DCID v1.2 / Updated May 21, 2025"; "300-615 DCIT v1.2 / Updated May 21, 2025"; "300-740 SSCA v2.0 / Updated August 27, 2026 and acronym changed from SCAZT to SSCA."; "350-101 WLCOR v1.0 / Introduced March 19, 2026"; "300-110 WLSD v1.2 / Introduced March 19, 2026"; "300-120 WLSI v1.2 / Introduced March 19, 2026"; "350-801 CLCOR v2.0 / Updated February 3, 2026" (same date for CLACC v2.0 and CLHCT v2.0; "Introduced" for CLCCE v1.0); "350-501 SPCOR v1.1 / Updated September 20th, 2024" (same for SPRI v1.1, SPVI v1.1); "810-110 AITECH v1.0 / Introduced December 18, 2025". No date for ENCC v1.0, ENNA v1.0, SDSI v1.0, SPCNI v1.0.
- **a. DCAI**: the roadmap and the topics page say 2026-02-03 ("First date to test is February 3, 2026"); https://learningnetwork.cisco.com/s/cisco-aibiz-aitech says "February 9, 2026 – First date to test". The exam is open either way.
- **b. ENCC**: https://learningnetwork.cisco.com/s/certification-exam-topics : "First date to test: September 20, 2023". The Enterprise release notes (`LC/CCNP_Enterprise_v1.1_and_1.2_Release_Notes.pdf`) list reworded topics 1.1, 2.4, 3.1, 4.1, 5.1 and 5.3 under "300-440 … v1.0", and for ENNA "No changes were made." Use only the July 2025 PDF for ENCC.
- **ENNA**: https://blogs.cisco.com/learning/embrace-the-multicloud-era-with-cisco-learning-and-certifications-atcisco-live-amsterdam : "(300-445 ENNA) 1.0 will be available for testing on May 20, 2024". **SPCNI**: certification-exam-topics page, "First date to test: January 20, 2024".
- **c. SDSI**: no page gives the first date. The PDF was created on 2024-10-28, the training was announced on 2025-08-15, and a candidate reports a pass on 2026-01-16. Security release notes: "This exams have no blueprint changes" for 300-745.
- **d. CCDE**: Cisco disagrees with itself. Release notes: "Candidates can expect to be tested on the new exam material for CCDE starting November 20, 2024."; roadmap: "Updated February 9th, 2025"; the exam page still says "400-007 CCDE v3.0" and links to the v3.0 topics. The roadmap and the v3.1 topics page both name v3.1 for the written exam.

## 2. Partner, sales and channel exams (listed for completeness, not proposed)

Same list page, table "Channel, partner, and other exams". They serve partner specializations or sales roles, and no version or first date is shown on the exam pages. Domains are given only where I opened the PDF.

| Exam | Title | Duration | Languages (list) | Domains |
|---|---|---|---|---|
| 500-052 UCCXD | Deploying Cisco Unified Contact Center Express (exam page: "version 11.0 deployments") | 60 min | EN | 3 |
| 500-210 CSPOFE | SP Optical Technology Field Engineer Representative | 75 min | EN | PDF not obtained |
| 500-442 CCEA | Administering Cisco Contact Center Enterprise | 90 min | EN | 6 |
| 500-443 CCEAAR | Advanced Administration and Reporting of Contact Center Enterprise | 90 min | EN | 6 |
| 500-444 CCEIT | Cisco Contact Center Enterprise Implementation and Troubleshooting | 90 min | EN | 4 |
| 500-445 CCECE | Implementing Cisco Contact Center Enterprise Chat and Email | 90 min | EN | 5 |
| 500-470 ENSDENG | Cisco Enterprise Networks SDA, SDWAN and ISE Exam for System Engineers | 60 min | EN | PDF not obtained |
| 500-490 ENDESIGN | Designing Cisco Enterprise Networks for Field Engineers | 60 min | EN | 11 |
| 500-560 OCSE | Cisco Networking: On-Premise and Cloud Solutions | 60 or 90 min (the page gives both) | EN, JA | PDF not obtained |
| 500-710 VII | Cisco Video Infrastructure Implementation | 60 min | EN | PDF not obtained |
| 700-150 ICS | Introduction to Cisco Sales | 90 min | EN, JA | not opened |
| 700-242 CESF | Cisco Environmental Sustainability Fundamentals – Stage 1 | 60 min | EN | not opened |
| 700-246 CESPB | Cisco Environmental Sustainability Practice-Building – Stage 2 | 60 min | EN | not opened |
| 700-248 CESS | Cisco Environmental Sustainability – Product Sustainability: Selling with Confidence | 60 min | EN | not opened |
| 700-250 SMBS | Cisco Small and Medium Business Sales | 90 min | EN, JA | not opened |
| 700-550 USFAP | Cisco US Federal Authorized Partner | 60 min | EN | not opened |
| 700-750 SMBE | Cisco Small and Medium Business Engineer | 90 min | EN, JA | not opened |
| 700-805 CRM | Cisco Renewals Manager | 90 min | EN, JA | not opened |
| 700-821 IOTSE | Cisco IoT Essentials for System Engineers | 60 min | EN | not opened |
| 700-826 IOTAM | Cisco IoT Essentials for Account Managers | 60 min | EN | not opened |
| 700-841 IOTASE | Cisco IoT Advantage for System Engineers | 90 min | EN | not opened |
| 700-846 IOTAAM | Cisco IoT Advantage for Account Managers | 90 min | EN | not opened |
| 700-905 CHXSE | Cisco HyperFlex for Systems Engineers | 60 min | EN | not opened |

## 3. Announced changes and retirements

**For the 27 exams of §1: nothing announced.** Checked: the exam list, each exam page, the 11 roadmap tabs, each exam-topics page, the retired-exams page (https://www.cisco.com/site/us/en/learn/training-certifications/exams/retired.html , whose latest entries are 300-720, 300-725 and 300-730, 2026-08-27), the Cisco Press updates page, and web searches restricted to Cisco sites.

Announced changes elsewhere on the roadmaps:

| What | Quote | URL |
|---|---|---|
| 810-115 OTSEC v1.0, "Cisco OT Security" (Cisco OT Security Practitioner, 60 min, EN, 4 domains, PDF `LC/810-115_OTSEC_v1.0_Exam_Topics.pdf`) | "First date to test is February 3, 2027." | roadmaps, Cybersecurity tab; same date on https://learningnetwork.cisco.com/s/otsec-exam-topics |
| 200-301 CCNA v2.0 (already in the catalogue) | "Last date to test for v1.1 is February 2, 2027. First date to test for v2.0 is February 3, 2027." | roadmaps, CCNA tab |
| CCIE Automation practical v1.2 (not a question exam) | "Last date to test for v1.1 is March 22, 2027. First date to test for v1.2 is March 23, 2027." | roadmaps, Automation tab |
| CCIE Data Center practical v4.0 (not a question exam) | "Last date to test for v3.1 is May 31, 2027. First date to test for v4.0 is June 1, 2027." | roadmaps, Data Center tab |

**What may still move within nine months (by 2027-09-22).** The roadmap at-a-glance (`LC/26CS6389-6-Certification-Roadmap-vert-070826.pdf`, the copy read for R-cisco-16) gives "an example of a typical yearly cycle". Roadmaps FAQ on notice: "For minor updates, we’ll provide a 3-month notice, and for major updates we’ll provide a 6-month notice." So a major version not announced today cannot go live before about 2027-06-22. This is an inference, not a Cisco statement.

| Track | Typical cycle | Consequence |
|---|---|---|
| CCNA and Service Provider | "Q4: New blueprints published / Q1: Updated exam go live" | Service Provider is the most exposed: v1.1 dates from 2024-09, and this is its publication quarter. Nothing is published on 2026-12-22. **Check the Service Provider tab again before ordering SPCOR or its concentrations.** |
| Security and Cybersecurity | "Q1: New blueprints published / Q2: Updated exam go live" | SSCA is new (2026-08). SDSI is still v1.0 and was left unchanged in the 2026 update: check again in Q1 2027. |
| Data Center, Wireless, Collaboration | "Q2: New blueprints published / Q3: Updated exam go live" | DCIT and DCID (v1.2, 2025-05) are the oldest of this group. |
| Enterprise and Automation | "Q3: New blueprints published / Q4: Updated exam go live" | ENCC, ENNA and DCNAUTO: the next cycle ends after the nine months. |

## 4. Order proposal

The order inside each group is my judgement: number of certifications served, age of the version, overlap with courses already written. Cisco publishes no candidate numbers per exam.

**First: exams that complete certifications whose core is in the catalogue**

| # | Exam | Reason |
|---|---|---|
| 1 | 300-635 DCNAUTO v2.0 | One exam serves two certifications whose cores we have (AUTOCOR, DCCOR), and it gives CCNP Automation all its concentrations; it can reuse much of the AUTOCOR and ENAUTO work. |
| 2 | 300-640 DCAI v1.0 | New in 2026 on AI infrastructure, a subject no exam in the catalogue covers in depth, and next to DCCOR and DCACI. |
| 3 | 300-740 SSCA v2.0 | The newest version of all (2026-08-27), so the least likely to change soon; it extends SCOR v2.0 and SISE. |
| 4 | 300-440 ENCC v1.0 | Completes CCNP Enterprise on cloud connectivity, reuses the ENSDWI material, and its track is not due to change before Q4 2027. |
| 5 | 300-445 ENNA v1.0 | Last missing CCNP Enterprise concentration, same cycle as ENCC; placed after it because it is centred on assurance tools that the catalogue covers less. |
| 6 | 300-745 SDSI v1.0 | Last missing CCNP Security concentration; after SSCA because its version is older and the Security review comes in early 2027. |
| 7 | 300-615 DCIT v1.2 | Troubleshooting of the same platforms as DCCOR and DCACI, so much of the content is reusable; may be revised in Q3 2027. |
| 8 | 300-610 DCID v1.2 | Last missing CCNP Data Center concentration; design exam, same revision risk as DCIT. |

After these eight, every CCNP concentration of the Enterprise, Security, Data Center and Automation tracks is in the catalogue.

**Then: core exams that open a new certification, each with its most useful concentration**

| # | Exam | Reason |
|---|---|---|
| 9 | 350-101 WLCOR v1.0 | Opens CCNP Wireless, a separate certification since 2026-03-19, close to the CCNA and ENCOR audience. |
| 10 | 300-120 WLSI v1.2 | Implementation exam, closer to daily work than the design exam WLSD: completes CCNP Wireless. |
| 11 | 350-801 CLCOR v2.0 | Opens CCNP Collaboration with a recent major version (2026-02-03). |
| 12 | 300-820 CLHCT v2.0 | Covers the cloud and hybrid side that CLCOR v2.0 weights at 25%: completes CCNP Collaboration. |
| 13 | 350-501 SPCOR v1.1 | Opens CCNP Service Provider; after the other two cores because its version is the oldest and its review quarter is now. |
| 14 | 300-510 SPRI v1.1 | Advanced routing, the closest to ENARSI: completes CCNP Service Provider. |

**Then: the remaining exams**

| # | Exam | Reason |
|---|---|---|
| 15 | 810-110 AITECH v1.0 | Complete certification with one 60-minute exam and a wide audience; can be moved up as a small filler wave, since it depends on no other exam. |
| 16 | 300-110 WLSD v1.2 | Second Wireless concentration. |
| 17 | 300-815 CLACC v2.0 | Second Collaboration concentration, on-premises call control. |
| 18 | 300-830 CLCCE v1.0 | Third Collaboration concentration, limited to Webex Contact Center. |
| 19 | 300-515 SPVI v1.1 | Second Service Provider concentration, to order only after the version check. |
| 20 | 300-540 SPCNI v1.0 | Third Service Provider concentration, oldest version of the track (2024-01). |
| 21 | 800-150 FLDTEC v1.0 | One-exam entry certification, but for on-site hardware replacement, a narrow audience. |
| 22 | 400-007 CCDE v3.1 written | Expert level, and the written exam alone does not give the certification. |
| 23 | 500-220 ECMS v1.0 | One-exam certification, but the topics date from 2020 and may not match the current Meraki products. |
| 24 | 820-605 CSM v3.0 | Customer-success role, not a technical exam; confirm first that v3.0 is live. |
| 25–27 | 500-420 CAAPA, 500-425 CAAA, 500-430 CAPI | Single-product exams, topics from 2023. |

- **Retired or replaced by a major version within nine months:** none of the 27, so nothing is put last for that reason.
- **810-115 OTSEC v1.0** cannot be sat before 2027-02-03. It fits after the CCNP Cybersecurity wave: one 60-minute exam, 4 domains, near CCNA Cybersecurity.

## 5. Saved exam topics (first eight exams)

`pdftotext -layout`, unchanged (footers and form feeds included). Domain weights total 100% in each file.

| Exam | File | Topics x.y | Lettered sub-topics (approximate count) |
|---|---|---|---|
| 300-635 DCNAUTO v2.0 | `factory/sources/cisco/300-635-v2.0.txt` | 26 | 2 |
| 300-640 DCAI v1.0 | `factory/sources/cisco/300-640-v1.0.txt` | 18 | 35 |
| 300-740 SSCA v2.0 | `factory/sources/cisco/300-740-v2.0.txt` | 29 | 21 |
| 300-440 ENCC v1.0 | `factory/sources/cisco/300-440-v1.0.txt` | 17 | 15 |
| 300-445 ENNA v1.0 | `factory/sources/cisco/300-445-v1.0.txt` | 23 | 4 |
| 300-745 SDSI v1.0 | `factory/sources/cisco/300-745-v1.0.txt` | 16 | 7 |
| 300-615 DCIT v1.2 | `factory/sources/cisco/300-615-v1.2.txt` | 19 | 44 |
| 300-610 DCID v1.2 | `factory/sources/cisco/300-610-v1.2.txt` | 21 | 46 |

Traps for the later research tasks: the Data Center certification page now lives under `/certifications/datacenter/ccnp-data-center/`; the SDSI PDF carries the footer "Cisco Confidential" although it is the public download of the topics page.
