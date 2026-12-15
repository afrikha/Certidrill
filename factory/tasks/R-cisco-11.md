# Task R-cisco-11 — role RESEARCH, Cisco exam 350-901 (CCNP Automation core, formerly DevNet Professional DEVCOR)

Read `factory/BRIEF-CISCO.md` and `factory/reports/R-cisco-8.md` (format to copy, method notes). Today is 2026-12-15.

## Goal

Official facts for the exam **350-901** (formerly "Developing Applications Using Cisco Core Platforms and APIs", DEVCOR), the core exam of the Cisco professional automation certification (DevNet Professional, renamed CCNP Automation in the 2026 program change if Cisco pages confirm it), as `factory/reports/R-cisco-11.md`, and its exam-topics text saved unchanged. Also propose the Certidrill code for it (`autocor` if Cisco now calls the exam AUTOCOR, `devcor` otherwise) with the Cisco quote that justifies it.

## Steps

1. **Versions and names.** Find the current name, acronym and version of exam 350-901 and any announced new version (number, first test date, last date of the current one), and the current name of the certification it belongs to, on Cisco pages only: the exam page (www.cisco.com/site/us/en/learn/training-certifications/exams/…), the Cisco exam list, the Learning Network exam-topics page and its release notes, the Cisco learning blog (blogs.cisco.com/learning), Cisco Press "Cisco Certification Program Updates". Quote each source verbatim with its URL. Say clearly which version a candidate sits on 2026-12-15 and which one from early 2027, if a new one is announced.
2. **Exam topics.** Download the official exam-topics PDF of each version found in step 1 (learningcontent.cisco.com) and save its text with `pdftotext -layout`, unchanged, as `factory/sources/cisco/350-901-v<version>.txt`. Learning Network pages only render with JavaScript: render them with Playwright's chromium (pre-installed, `require('playwright')`) to read their text and PDF links, as R-cisco-8 did.
3. **Facts** for each version (table like R-cisco-8, with verbatim quotes): name, description, duration, languages (is French offered?), price, question formats, number of questions and passing score (published or not), domains and their weights, number of topics and lettered sub-topics, first/last test dates, what the exam earns, prerequisites, delivery (Pearson VUE).
4. **Differences** between the current and the new version if both exist: topics added, removed, reworded (list them). Also list the topics the current version shares with 200-901 (`factory/sources/cisco/200-901-v1.1.txt`, the CCNA Automation exam already in Certidrill as `ccna-auto`), if any.
5. **Names checked**: current product and platform names the topics use (for example Cisco DevNet / Cisco Developer, Catalyst Center (formerly DNA Center), Meraki Dashboard API, Webex APIs, Intersight, Cisco Secure Firewall / FMC APIs, Catalyst SD-WAN Manager (formerly vManage), NSO, pyATS, YANG Suite, Ansible and Terraform collections) with the Cisco page that shows the current name, and any product retired or renamed since the topics were written.
6. **Documentation hosts**: list the documentation hosts a writer will need for this exam (API references, SDKs, standards such as RFCs for HTTP, OAuth, NETCONF/RESTCONF, OpenAPI, and docs of tools the topics name), with one example URL each that answers, and say whether `lib/vendors.ts` (cisco entry) already accepts it (read the file; do not edit it). developer.cisco.com doc pages redirected on 2026-12-15 in earlier waves: say what is readable now.

Fetch sparingly (shared hourly web-fetch budget). Write only `factory/reports/R-cisco-11.md` and files under `factory/sources/cisco/`; use the private scratch folder /tmp/claude-0/s/941968283309/scratchpad/R-cisco-11. No git, no sub-agents, no model identifier in any file.

Final answer: ONE line — exam name and acronym, versions found, which one is current on 2026-12-15, languages, proposed code, and the saved file names.
