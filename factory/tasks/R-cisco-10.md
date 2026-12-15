# Task R-cisco-10 — role RESEARCH, Cisco exam 350-601 DCCOR (`dccor`)

Read `factory/BRIEF-CISCO.md` and `factory/reports/R-cisco-8.md` (format to copy, method notes). Today is 2026-12-15.

## Goal

Official facts for the exam **350-601 DCCOR** (Implementing and Operating Cisco Data Center Core Technologies), the core exam of CCNP Data Center (it alone earns Cisco Certified Specialist – Data Center Core and is the CCIE Data Center qualifying exam), as `factory/reports/R-cisco-10.md`, and its exam-topics text saved unchanged.

## Steps

1. **Versions.** Find the current version of 350-601 DCCOR and any announced new version (number, first test date, last date of the current one), on Cisco pages only: the exam page (www.cisco.com/site/us/en/learn/training-certifications/exams/…), the Cisco exam list, the Learning Network exam-topics page and its release notes, the Cisco learning blog (blogs.cisco.com/learning), Cisco Press "Cisco Certification Program Updates". Quote each source verbatim with its URL. Say clearly which version a candidate sits on 2026-12-15 and which one from early 2027, if a new one is announced.
2. **Exam topics.** Download the official exam-topics PDF of each version found in step 1 (learningcontent.cisco.com) and save its text with `pdftotext -layout`, unchanged, as `factory/sources/cisco/350-601-v<version>.txt`. Learning Network pages only render with JavaScript: render them with Playwright's chromium (pre-installed, `require('playwright')`) to read their text and PDF links, as R-cisco-8 did.
3. **Facts** for each version (table like R-cisco-8, with verbatim quotes): name, description, duration, languages (is French offered?), price, question formats, number of questions and passing score (published or not), domains and their weights, number of topics and lettered sub-topics, first/last test dates, what the exam earns, prerequisites, delivery (Pearson VUE).
4. **Differences** between the current and the new version if both exist: topics added, removed, reworded (list them). Also list the topics the current version shares with 350-401 ENCOR v1.2 (`factory/sources/cisco/350-401-v1.2.txt`), if any.
5. **Names checked**: current product names the topics use (for example Nexus 9000 / NX-OS and its current release, ACI (Application Centric Infrastructure) and APIC, Nexus Dashboard (Fabric Controller, Insights, Orchestrator), UCS and Intersight, MDS 9000, HyperFlex (or its successor), Cisco Nexus Dashboard Fabric Controller (formerly DCNM)) with the Cisco page that shows the current name, and any product retired or renamed since the topics were written.
6. **Documentation hosts**: list the documentation hosts a writer will need for this exam (product guides, API references), with one example URL each that answers, and say whether `lib/vendors.ts` (cisco entry) already accepts it (read the file; do not edit it).

Fetch sparingly (shared hourly web-fetch budget). Write only `factory/reports/R-cisco-10.md` and files under `factory/sources/cisco/`; use the private scratch folder /tmp/claude-0/s/941968283309/scratchpad/R-cisco-10. No git, no sub-agents, no model identifier in any file.

Final answer: ONE line — versions found, which one is current on 2026-12-15, languages, and the saved file names.
