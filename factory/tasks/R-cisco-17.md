# Task R-cisco-17 — role RESEARCH, Cisco exam 350-201 CBRCOR (`cbrcor`)

Read `factory/BRIEF-CISCO.md` and `factory/reports/R-cisco-8.md` (format to copy, method notes; `R-cisco-15.md` and `R-cisco-16.md` are the most recent examples). Today is 2026-12-22.

## Goal

Official facts for the exam **350-201 CBRCOR** (Performing CyberOps Using Cisco Security Technologies; confirm the current title, code and version), the core exam of CCNP Cybersecurity (formerly Cisco Certified CyberOps Professional; confirm the current name and what the certification requires on 2026-12-22: core exam, list of concentration exams). Check whether a new version, a renaming or a retirement is announced. Write it as `factory/reports/R-cisco-17.md`, with the exam-topics text saved unchanged.

## Steps

1. **Versions.** Find the current version of 350-201 CBRCOR and any announced new version (number, first test date, last date of the current one), on Cisco pages only: the exam page (www.cisco.com/site/us/en/learn/training-certifications/exams/…), the Cisco exam list, the Learning Network exam-topics page and its release notes, the Cisco learning blog (blogs.cisco.com/learning), Cisco Press "Cisco Certification Program Updates". Quote each source verbatim with its URL. Say clearly which version a candidate sits on 2026-12-22 and which one from early 2027, if a new one is announced.
2. **Exam topics.** Download the official exam-topics PDF of each version found in step 1 (learningcontent.cisco.com) and save its text with `pdftotext -layout`, unchanged, as `factory/sources/cisco/350-201-v<version>.txt`. Learning Network pages only render with JavaScript: render them with Playwright's chromium (pre-installed, `require('playwright')`) to read their text and PDF links, as R-cisco-8 did.
3. **Facts** for each version (table like R-cisco-8, with verbatim quotes): name, description, duration, languages (is French offered?), price, question formats, number of questions and passing score (published or not), domains and their weights, number of topics and lettered sub-topics, first/last test dates, what the exam earns, prerequisites, delivery (Pearson VUE).
4. **Differences** between the current and the new version if both exist: topics added, removed, reworded (list them). Also list the topics the current version shares with the CCNA Cybersecurity exam already in the catalogue (`factory/sources/cisco/200-201-v1.2.txt`), if any.
5. **Names checked**: current product and tool names the topics use (for example SOAR, SIEM, Cisco XDR, Secure Malware Analytics, Secure Endpoint, Secure Network Analytics, Umbrella, Splunk products, Talos; frameworks and standards with their current version: NIST SP 800-61, NIST CSF, NIST SP 800-53, ISO/IEC 27001, MITRE ATT&CK, CVSS, STIX/TAXII, PCI DSS; Ansible, Python, OpenAPI, CI/CD tools if the topics name them). Give the Cisco page (or the project's own page) that shows each current name, and any product retired or renamed since the topics were written.
6. **Documentation hosts**: list the documentation hosts a writer will need for this exam (product guides, configuration guides, API references), with one example URL each that answers, and say whether `lib/vendors.ts` (cisco entry) already accepts it (read the file; do not edit it).

Fetch sparingly (shared hourly web-fetch budget). Write only `factory/reports/R-cisco-17.md` and files under `factory/sources/cisco/`; use the private scratch folder /tmp/claude-0/s/941968283309/scratchpad/R-cisco-17. No git, no sub-agents, no model identifier in any file.

Final answer: ONE line — versions found, which one is current on 2026-12-22, languages, and the saved file names.
