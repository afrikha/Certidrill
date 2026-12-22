# Task R-cisco-21 — role RESEARCH, Cisco exam 300-640 DCAI (`dcai`)

Read `factory/BRIEF-CISCO.md` and `factory/reports/R-cisco-8.md` (format to copy, method notes; `R-cisco-15.md` and `R-cisco-16.md` are the most recent examples). Today is 2026-12-22.

## Goal

Official facts for the exam **300-640 DCAI** (Implementing Cisco Data Center AI Infrastructure v1.0; confirm the current title, code and version). It is a concentration exam of CCNP Data Center (core DCCOR). R-cisco-19 note a: two Cisco pages give two first test dates (3 and 9 February 2026). Check whether a new version, a renaming or a retirement is announced. R-cisco-19 (2026-12-22) already found the version and first test date, and saved the topics as `factory/sources/cisco/300-640-v1.0.txt`: verify them, don't repeat the inventory. Write `factory/reports/R-cisco-21.md`.

## Steps

1. **Versions.** Find the current version of 300-640 DCAI and any announced new version (number, first test date, last date of the current one), on Cisco pages only: the exam page (www.cisco.com/site/us/en/learn/training-certifications/exams/…), the Cisco exam list, the Learning Network exam-topics page and its release notes, the Cisco learning blog (blogs.cisco.com/learning), Cisco Press "Cisco Certification Program Updates". Quote each source verbatim with its URL. Say clearly which version a candidate sits on 2026-12-22 and which one from early 2027, if a new one is announced.
2. **Exam topics.** Download the official exam-topics PDF of each version found in step 1 (learningcontent.cisco.com) and save its text with `pdftotext -layout`, unchanged, as `factory/sources/cisco/300-640-v<version>.txt`. Learning Network pages only render with JavaScript: render them with Playwright's chromium (pre-installed, `require('playwright')`) to read their text and PDF links, as R-cisco-8 did.
3. **Facts** for each version (table like R-cisco-8, with verbatim quotes): name, description, duration, languages (is French offered?), price, question formats, number of questions and passing score (published or not), domains and their weights, number of topics and lettered sub-topics, first/last test dates, what the exam earns, prerequisites, delivery (Pearson VUE).
4. **Differences** between the current and the new version if both exist: topics added, removed, reworded (list them). Also list the topics it shares with DCCOR (`factory/sources/cisco/350-601-v1.2.txt`), already in the catalogue.
5. **Names and versions checked**: current product names and releases for the topics: Cisco AI PODs, AI Canvas, Hyperfabric AI, Nexus Dashboard (unified release 4.x) and its AI features, APIC, Intersight, UCS X-Series and C-Series GPU servers (current models), Nexus 9000 and Silicon One switches used for AI fabrics, NX-OS release and its commands for PFC, ECN, WRED, ETS, PFC watchdog, dynamic load balancing; RoCEv2; NVLink, NVSwitch, InfiniBand vs Ethernet; NVMe, NVMe-oF, Fibre Channel (MDS); benchmark names a source confirms (MLPerf, NCCL tests, fio, ib_write_bw); PUE; Kubernetes and OpenShift, Run:ai or other partners named on Cisco pages; the validated design guides (CVD) for AI. Give the page that shows each name, and any product retired or renamed since the topics were written.
6. **Documentation hosts**: list the documentation hosts a writer will need for this exam (product guides, configuration guides, API references), with one example URL each that answers, and say whether `lib/vendors.ts` (cisco entry) already accepts it (read the file; do not edit it).

Fetch sparingly (shared hourly web-fetch budget). Write only `factory/reports/R-cisco-21.md` and files under `factory/sources/cisco/`; use the private scratch folder /tmp/claude-0/s/941968283309/scratchpad/R-cisco-21. No git, no sub-agents, no model identifier in any file.

Final answer: ONE line — versions found, which one is current on 2026-12-22, languages, and the saved file names.
