# R-cisco-5 — Official facts and exam topics for five Cisco exams

Research date: 2026-12-08. All pages and PDFs were downloaded on that date; quotes are verbatim.
Learning Network pages (`learningnetwork.cisco.com/s/...`) only render with JavaScript: they were rendered with a headless browser to read their text and find their PDF links. Rule 7 of `factory/BRIEF-CISCO.md` still applies: they are not usable as course references.

Saved exam-topics texts (`pdftotext -layout`, unchanged, page footers and form feeds included):

| Exam | File | Source PDF |
|---|---|---|
| 100-140 CCST IT Support | `factory/sources/cisco/100-140-v2024-04-05.txt` | https://learningcontent.cisco.com/documents/100-140+CCST+IT+Support+BP+04052024-FINAL_dm.pdf |
| 100-150 CCST Networking | `factory/sources/cisco/100-150-v2023-01-23.txt` | https://learningcontent.cisco.com/documents/CCST+Networking+Objective+Domain_Cisco_Final_wCiscoLogo.pdf |
| 100-160 CCST Cybersecurity | `factory/sources/cisco/100-160-v2023-01-23.txt` | https://learningcontent.cisco.com/documents/CCST+Cybersecurity+Objecitve+Domain_Cisco_Final_wCiscoLogo.pdf |
| 200-901 CCNAAUTO v1.1 | `factory/sources/cisco/200-901-v1.1.txt` | https://learningcontent.cisco.com/documents/marketing/exam-topics/200-901-CCNAAUTO_v.1.1_101226.pdf |
| 200-201 CCNACBR v1.2 | `factory/sources/cisco/200-201-v1.2.txt` | https://learningcontent.cisco.com/documents/marketing/exam-topics/200-201-CCNACBR-v1.2_02July2025.pdf |

Cisco gives **no version number** for the three CCST blueprints. Their file names use the document date instead: the date in the PDF file name for 100-140 (`04052024`, i.e. 2024-04-05), and the PDF creation date for 100-150 and 100-160 (2023-01-23).

## Facts common to several exams

- **New versions:** no new version (and no first test date in 2027) is announced for any of the five exams. I checked the five exam pages, the five Learning Network exam-topics pages, the Cisco exam list (https://www.cisco.com/site/us/en/learn/training-certifications/exams/list.html), Cisco Press "Cisco Certification Program Updates" (https://www.ciscopress.com/promotions/new-cisco-certifications-142035, which only announces CCNA 200-301 v2.0 on 2027-02-03) and the Cisco blog https://blogs.cisco.com/learning/ai-updates-ccna-ccie-automation (same CCNA announcement only). Cisco Press also says: "Cisco announces blueprint changes 3-6 months in advance along with revised exam topics and release notes." So an exam taking effect before roughly March 2027 would normally be announced already.
- **Number of questions and passing score:** not published for any of the five. The CCST Learning Network pages say: "Cisco’s performance-based testing gives you an experience that best replicates a true lab environment. As a result, the number of questions on your exam may vary."
- **2026 renames** (Cisco Live 2025 session PSOCRT-1026, https://www.ciscolive.com/c/dam/r/ciscolive/global-event/docs/2025/pdf/PSOCRT-1026.pdf):
  - "DevNet Associate rebranded to CCNA Automation"; "200-901 DEVASC → 200-901 CCNAAUTO"; "All current DevNet associate certified candidates will be migrated to CCNA Automation on Feb. 3, 2026."
  - "Cybersecurity Associate will be re-branded to CCNA Cybersecurity"; "No changes to existing exams / training"; "200-201 CBROPS → 200-201 CCNACBR"; "All current Cybersecurity associate certified candidates will be migrated to CCNA Cybersecurity on Feb. 3, 2026."
- **Exam delivery** (Learning Network page links): the CCST pages link to Certiport (`https://certiport.pearsonvue.com/Certifications/Cisco/Certified-Support-Technician/Buy/Schedule`); the CCNAAUTO and CCNACBR pages link to Pearson VUE (`https://home.pearsonvue.com/cisco`).
- **CCST certifications** (https://www.cisco.com/site/us/en/learn/training-certifications/certifications/support-technician/index.html):
  - Prerequisites: "There are no formal prerequisites to earn these certifications, but you should have an understanding of the exam topics before taking any of the exams."
  - Validity: "Starting July 15, 2025, a US State Legislature Law mandates that our CCST certifications will now be valid for 5 years. If you’ve earned a CCST certification prior to July 15, 2025 your certification will remain valid for a lifetime. If you earn a CCST certification on July 15, 2025 or later, you can only recertify by passing any CCST, associate, professional, or expert Cisco certification exam. A CCST recertification doesn’t qualify for the Continuing Education program."

---

## 1. CCST IT Support (100-140)

Exam page: https://www.cisco.com/site/us/en/learn/training-certifications/exams/ccst-it-support.html. Topics page: https://learningnetwork.cisco.com/s/ccst-it-support-exam-topics.

| Fact | Value | Source quote |
|---|---|---|
| Name | Cisco Certified Support Technician (CCST) IT Support, exam 100-140 | exam page: "100-140 CCST IT Support / Cisco Certified Support Technician (CCST) IT Support" |
| Description | "The Cisco Certified Support Technician IT Support (100-140) exam tests an entry-level candidate's foundational knowledge and skills related to IT support tasks, including queue and time management, documentation, troubleshooting, assisting end users, managing computer components, and identifying security threats." | exam page |
| Duration | 50 minutes | exam page: "Duration 50 minutes"; PDF: "is a 50-minute exam" |
| Languages | English, Arabic, Chinese, Spanish, French, Japanese, Portuguese | exam page "Languages"; same on the exam list page |
| Price | US$125 | exam page: "Price $US125" |
| Question formats | not listed; the page mentions performance-based items (see the common facts above) | LN topics page |
| Questions / passing score | not published | — |
| Version | none published; blueprint PDF dated 2024-04-05 (file name), created 2024-04-08 | PDF |
| First / last test date | not published; the LN page shows "Now Available"; no retirement announced | LN page |
| Prerequisites / validity | none formal; 5 years (see the common facts above) | CCST certification page |

Domains (no weights published; 6 domains, 21 objectives, x.y.):
1. IT Support Job Tasks and Responsibilities (1.1–1.3)
2. Hardware Issues (2.1–2.5)
3. Connectivity and Resource Access Issues (3.1–3.3)
4. Operating System and Application Issues (4.1–4.5)
5. Common Threats and Preventions (5.1–5.3)
6. Job Tools (6.1–6.2)

Note: the PDF begins with an "Interpersonal skills" block: "Although not specifically tested as discrete objectives, this certification expects candidates to perform their jobs using the following interpersonal best practices: … Some scenarios on the test require understanding these best practices." The LN page objectives match the PDF; only line wrapping differs.

## 2. CCST Networking (100-150)

Exam page: https://www.cisco.com/site/us/en/learn/training-certifications/exams/ccst-networking.html. Topics page: https://learningnetwork.cisco.com/s/ccst-networking-exam-topics.

| Fact | Value | Source quote |
|---|---|---|
| Description | "The Cisco Certified Support Technician Networking (100-150) exam validates an individual’s skills and knowledge of entry-level networking concepts and topics. … The Cisco Certified Support Technician Networking (100-150) exam is also a first step toward CCNA certification." | exam page |
| Duration | 50 minutes | exam page: "Duration 50 minutes"; LN: "This 50-minute exam tests your knowledge of" |
| Languages | English, Arabic, Chinese, Spanish, French, Japanese, Portuguese | exam page |
| Price | US$125 | exam page: "Price $US125" |
| Question formats / questions / passing score | not published (performance-based items mentioned) | LN page |
| Version | none published; PDF created 2023-01-23 | PDF metadata |
| First / last test date | not published; no change announced | — |
| Prerequisites / validity | none formal; 5 years | CCST certification page |

Domains (no weights; 6 domains, 25 objectives): 1. Standards and Concepts (1.1–1.5); 2. Addressing and Subnet Formats (2.1–2.3); 3. Endpoints and Media Types (3.1–3.4); 4. Infrastructure (4.1–4.5); 5. Diagnosing Problems (5.1–5.5); 6. Security (6.1–6.3).

Doubt: the LN page links two slightly different PDFs. The one I saved is labelled "Download Complete List of CCST Networking Exam Topics in PDF Format" (`…Objective+Domain…`, created 2023-01-23), and its text matches the LN page text. The other one, labelled (wrongly) "Download CCNA Exam Topics Study Plan" (`…Objecitve+Domain…`, created 2023-04-10, internal title "CCST Cybersecurity…"), differs in four places, for example 2.2 "CIDR (slash notation)" instead of "slash notation", and 5.2 "filtering a capture" added to the packet-analyzer bullet. I followed the labelled link and the page text. The other PDF is in the scratch folder only.

## 3. CCST Cybersecurity (100-160)

Exam page: https://www.cisco.com/site/us/en/learn/training-certifications/exams/ccst-cybersecurity.html. Topics page: https://learningnetwork.cisco.com/s/ccst-cybersecurity-exam-topics.

| Fact | Value | Source quote |
|---|---|---|
| Description | "The Cisco Certified Support Technician Cybersecurity (100-160) exam validates a candidate's skills and knowledge of entry-level cybersecurity concepts and topics, including security principles, network security and endpoint security concepts, vulnerability assessment and risk management, and incident handling." | exam page |
| Duration | 50 minutes | exam page |
| Languages | English, Arabic, Chinese, Spanish, French, Japanese, Portuguese | exam page |
| Price | US$125 | exam page |
| Question formats / questions / passing score | not published (performance-based items mentioned) | LN page |
| Version | none published; PDF created 2023-01-23 | PDF metadata |
| First / last test date | not published; no change announced | — |
| Prerequisites / validity | none formal; 5 years | CCST certification page |

Domains (no weights; 5 domains, 23 objectives): 1. Essential Security Principles (1.1–1.4); 2. Basic Network Security Concepts (2.1–2.5); 3. Endpoint Security Concepts (3.1–3.6); 4. Vulnerability Assessment and Risk Management (4.1–4.4); 5. Incident Handling (5.1–5.4).

Doubt: the pages use old naming. The exam page says "also a first step toward CyberOps Associate certification", and the PDF says "The next certification in the pathway is Cisco’s CyberOps". The current name is CCNA Cybersecurity. The LN page objectives match the PDF.

## 4. CCNA Automation (200-901 CCNAAUTO), formerly DevNet Associate (DEVASC)

Exam page: https://www.cisco.com/site/us/en/learn/training-certifications/exams/ccnaauto.html. Certification page: https://www.cisco.com/site/us/en/learn/training-certifications/certifications/automation/ccna-automation/index.html. Topics page: https://learningnetwork.cisco.com/s/ccnaauto-exam-topics.

| Fact | Value | Source quote |
|---|---|---|
| Name / version | Automating Networks Using Cisco Platforms v1.1 (200-901 CCNAAUTO) | PDF title; LN: "Automating Networks Using Cisco Platforms (200-901 CCNAAUTO) v1.1 is a 120-minute certification exam" |
| Description | "Automating Networks Using Cisco Platforms (200-901 CCNAAUTO) is a 120-minute exam that tests a candidate's knowledge of software development and design including understanding and using APIs, application deployment and security, and infrastructure and automation on Cisco platforms." | exam page |
| Duration | 120 minutes | exam page, certification page, PDF |
| Languages | English, Japanese | exam page "Languages English, Japanese"; LN "Languages: English, Japanese."; exam list page. **But** the certification page says "Languages: English" |
| Price | US$300 or Cisco Learning Credits | exam page: "$US300, or use Cisco Learning Credits" |
| Question formats | "Expect a variety of formats, including performance-based questions, multiple choice, and drag-and-drop. An exam tutorial is available for guidance." | LN page |
| Results | "Grading is pass/fail and results are available online within 48 hours" | certification page |
| Questions / passing score | not published | — |
| First / last test date | v1.1 first test date not given on the pages fetched. The CCNAAUTO name dates from 2026-02-03 (PSOCRT-1026). No v2.0 announced | — |
| Prerequisites | "Prerequisites: None" | certification page |
| Validity | "Valid for: 3 years"; "You can renew with Continuing Education credits or retake exams before they expire." | certification page |

Domains (weights from the PDF, which match the LN page; 61 objectives, 13 lettered sub-items):
| Domain | Weight | Objectives |
|---|---|---|
| 1.0 Software Development and Design | 15% | 1.1–1.8 |
| 2.0 Understanding and Using APIs | 20% | 2.1–2.9 |
| 3.0 Cisco Platforms and Development | 15% | 3.1–3.9 |
| 4.0 Application Deployment and Security | 15% | 4.1–4.12 |
| 5.0 Infrastructure and Automation | 20% | 5.1–5.14 |
| 6.0 Network Fundamentals | 15% | 6.1–6.9 |

Notes:
- Two v1.1 PDFs exist: `200-901-CCNAAUTO_v.1.1.pdf` (search result) and `200-901-CCNAAUTO_v.1.1_101226.pdf` (linked from the LN page, created 2026-10-12). Their words are identical; only the layout differs. I saved the LN-linked one.
- Its footer still reads "2025 Cisco Systems, Inc.".
- 3.7 still says "Describe the appropriate DevNet resource for a given scenario (Sandbox, Code Exchange, support, forums, Learning Labs, and API documentation)". The DevNet name stays in the official text.

## 5. CCNA Cybersecurity (200-201 CCNACBR), formerly CyberOps Associate (CBROPS)

Exam page: https://www.cisco.com/site/us/en/learn/training-certifications/exams/ccnacbr.html. Certification page: https://www.cisco.com/site/us/en/learn/training-certifications/certifications/cybersecurity/ccna-cybersecurity/index.html. Topics page: https://learningnetwork.cisco.com/s/ccnacbr-exam-topics.

| Fact | Value | Source quote |
|---|---|---|
| Name / version | Understanding Cisco Cybersecurity Operations Fundamentals v1.2 (200-201 CCNACBR) | PDF title; LN: "(200-201 CCNACBR) v1.2 is a 120-minute exam" |
| Description | "Understanding Cisco Cybersecurity Operations Fundamentals (200-201 CCNACBR) is a 120-minute exam that certifies a candidate’s knowledge and skills related to security concepts, security monitoring, hostbased analysis, network intrusion analysis, and security policies and procedures." | exam page |
| Duration | 120 minutes | exam page, certification page, PDF |
| Languages | English | exam page, certification page, LN page, exam list page |
| Price | US$300 or Cisco Learning Credits | exam page |
| Question formats | "Expect a variety of formats, including performance-based questions, multiple choice, and drag-and-drop." | LN page |
| Results | "Grading is pass/fail and results are available online within 48 hours" | certification page |
| Questions / passing score | not published | — |
| First / last test date | v1.2 first test date not found. The PDF is dated 2025-07-02 (file name and metadata); the CCNACBR name dates from 2026-02-03. No v2.0 announced | — |
| Prerequisites | "Prerequisites: None" | certification page |
| Validity | "Valid for: 3 years" | certification page |

Domains (weights from the PDF, which match the LN page; 49 objectives, 132 lettered sub-items):
| Domain | Weight | Objectives |
|---|---|---|
| 1.0 Security Concepts | 20% | 1.1–1.11 |
| 2.0 Security Monitoring | 25% | 2.1–2.11 |
| 3.0 Host-Based Analysis | 20% | 3.1–3.6 |
| 4.0 Network Intrusion Analysis | 20% | 4.1–4.10 |
| 5.0 Security Policies and Procedures | 15% | 5.1–5.11 |

Note: the LN page has a typo ("1.0 Describe the CIA triad" for 1.1). Use the PDF.

## Remaining doubts

- CCST blueprints carry no version number and no publication date on the pages. The CCST Networking and Cybersecurity PDFs date from January 2023. The Learning Network page text matches them, so they are current as of 2026-12-08.
- CCNAAUTO languages conflict: the exam page and LN page say English and Japanese; the certification page says English only.
- First test dates of the current versions (CCNAAUTO v1.1, CCNACBR v1.2) are not on the pages fetched. A release-notes PDF for CBROPS/CCNACBR v1.2 was not found. The DevNet v1.1 release notes (https://learningcontent.cisco.com/documents/marketing/exam-topics/DevNet_v1.1_Release_Notes_update.pdf) give no date for 200-901 v1.1.
- The Learning Network index page https://learningnetwork.cisco.com/s/certification-exam-topics is stale: it still lists "200-201 CBROPS" and "200-901 DEVASC".
