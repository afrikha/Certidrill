# Task R-cisco-16 — role RESEARCH, Cisco exam 300-420 ENSLD (`ensld`)

Read `factory/BRIEF-CISCO.md` and `factory/reports/R-cisco-8.md` (format to copy, method notes; `R-cisco-13.md` and `R-cisco-14.md` are the most recent examples). Today is 2026-12-22.

## Goal

Official facts for the exam **300-420 ENSLD** (Designing Cisco Enterprise Networks; confirm the current title), a concentration exam of CCNP Enterprise (with 350-401 ENCOR); check whether a new version or a retirement is announced, as `factory/reports/R-cisco-16.md`, and its exam-topics text saved unchanged.

## Steps

1. **Versions.** Find the current version of 300-420 ENSLD and any announced new version (number, first test date, last date of the current one), on Cisco pages only: the exam page (www.cisco.com/site/us/en/learn/training-certifications/exams/…), the Cisco exam list, the Learning Network exam-topics page and its release notes, the Cisco learning blog (blogs.cisco.com/learning), Cisco Press "Cisco Certification Program Updates". Quote each source verbatim with its URL. Say clearly which version a candidate sits on 2026-12-22 and which one from early 2027, if a new one is announced.
2. **Exam topics.** Download the official exam-topics PDF of each version found in step 1 (learningcontent.cisco.com) and save its text with `pdftotext -layout`, unchanged, as `factory/sources/cisco/300-420-v<version>.txt`. Learning Network pages only render with JavaScript: render them with Playwright's chromium (pre-installed, `require('playwright')`) to read their text and PDF links, as R-cisco-8 did.
3. **Facts** for each version (table like R-cisco-8, with verbatim quotes): name, description, duration, languages (is French offered?), price, question formats, number of questions and passing score (published or not), domains and their weights, number of topics and lettered sub-topics, first/last test dates, what the exam earns, prerequisites, delivery (Pearson VUE).
4. **Differences** between the current and the new version if both exist: topics added, removed, reworded (list them). Also list the topics the current version shares with 350-401 ENCOR (newest version, look for the file in `factory/sources/cisco/`), if any.
5. **Names checked**: current product and tool names the topics use (for example Cisco SD-Access and Catalyst Center (formerly DNA Center), Catalyst SD-WAN components (Validator, Controller, Manager), Catalyst 9000 switches, StackWise Virtual, IPv6 migration techniques, multicast, QoS, telemetry, wireless topics if any). Give the Cisco page (or the project's own page) that shows each current name, and any product retired or renamed since the topics were written.
6. **Documentation hosts**: list the documentation hosts a writer will need for this exam (product guides, configuration guides, API references), with one example URL each that answers, and say whether `lib/vendors.ts` (cisco entry) already accepts it (read the file; do not edit it).

Fetch sparingly (shared hourly web-fetch budget). Write only `factory/reports/R-cisco-16.md` and files under `factory/sources/cisco/`; use the private scratch folder /tmp/claude-0/s/941968283309/scratchpad/R-cisco-16. No git, no sub-agents, no model identifier in any file.

Final answer: ONE line — versions found, which one is current on 2026-12-22, languages, and the saved file names.
