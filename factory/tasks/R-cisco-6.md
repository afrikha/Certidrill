# Task R-cisco-6 — role RESEARCH, Cisco CCNP Enterprise core exam ENCOR (350-401)

Read `factory/BRIEF-CISCO.md` and `factory/reports/R-cisco-5.md` (format to copy, method notes). Today is 2026-12-08.

## Goal

Official facts for the exam **350-401 ENCOR** (Implementing and Operating Cisco Enterprise Network Core Technologies), the core exam of CCNP Enterprise, as `factory/reports/R-cisco-6.md`, and its exam-topics text saved unchanged.

## Steps

1. **Versions.** Find the current version of 350-401 ENCOR and any announced new version (number, first test date, last date of the current one), on Cisco pages only: the exam page (www.cisco.com/site/us/en/learn/training-certifications/exams/…), the Cisco exam list, the Learning Network exam-topics page and its release notes, the Cisco learning blog (blogs.cisco.com/learning), Cisco Press "Cisco Certification Program Updates". Quote each source verbatim with its URL. Say clearly which version a candidate sits on 2026-12-08 and which one from early 2027, if a new one is announced.
2. **Exam topics.** Download the official exam-topics PDF of each version found in step 1 (learningcontent.cisco.com) and save its text with `pdftotext -layout`, unchanged, as `factory/sources/cisco/350-401-v<version>.txt`. Learning Network pages only render with JavaScript: render them with Playwright's chromium (pre-installed, `require('playwright')`) to read their text and PDF links, as R-cisco-5 did.
3. **Facts** for each version (table like R-cisco-5 §1, with verbatim quotes): name, description, duration, languages (is French offered?), price, question formats, number of questions and passing score (published or not), domains and their weights, number of topics, first/last test dates, what the exam earns (CCNP Enterprise with a concentration, Cisco Certified Specialist – Enterprise Core, CCIE Enterprise qualifying exam), prerequisites, delivery (Pearson VUE).
4. **Differences** between the current and the new version if both exist: topics added, removed, reworded (list them).
5. **Names checked**: current product names the topics use (for example Catalyst Center vs DNA Center, SD-WAN Manager vs vManage, Catalyst SD-WAN, Meraki, Cisco Spaces, ISE, ThousandEyes, Splunk) with the Cisco page that shows the current name.

Fetch sparingly (shared hourly web-fetch budget). Write only `factory/reports/R-cisco-6.md` and files under `factory/sources/cisco/`; use the private scratch folder /tmp/claude-0/s/941968283309/scratchpad/R-cisco-6. No git, no sub-agents, no model identifier in any file.

Final answer: ONE line — versions found, which one is current on 2026-12-08, languages, and the saved file names.
