# Task R-cisco-19 — role RESEARCH, inventory of the Cisco exams not yet in the catalogue

Read `factory/BRIEF-CISCO.md` (method, sources) and section 0 of `factory/reports/R-cisco-15.md` (format of the version evidence). Today is 2026-12-22.

## Goal

Give the orchestrator what it needs to order the next waves of Cisco certifications. Certidrill already has: CCST IT Support, CCST Networking, CCST Cybersecurity, CCNA (200-301), CCNA Automation (200-901), CCNA Cybersecurity (200-201), ENCOR (350-401), ENARSI (300-410), ENSDWI (300-415), ENSLD (300-420), ENAUTO (300-435), SCOR (350-701), SISE (300-715), SNCF (300-710), DCCOR (350-601), DCACI (300-620), AUTOCOR (350-901). `R-cisco-17` and `R-cisco-18` handle 350-201 CBRCOR, 300-215 CBRFIR and 300-220 CBRTHD: leave these out.

## Steps

1. From the Cisco exam list (https://www.cisco.com/site/us/en/learn/training-certifications/exams/list.html) and the Learning Network certification roadmaps, list **every** other Cisco certification exam that a candidate can sit on 2026-12-22 (associate, specialist, CCNP core and concentration for each track, CCDE and CCIE written part if separate).
2. For each one, one table row: code and number, official title, certification it counts for, core or concentration, duration, languages, current version and its first test date, new version or retirement announced (with its date), exam-topics PDF address, number of domains. Say "not found" rather than guess. One short verbatim quote and its URL for each announced change or retirement.
3. Order proposal, with one sentence of reason per exam: first the exams that complete a certification whose core is already in the catalogue, then the core exams that open a new certification with their most useful concentration. Put last, with the reason, the exams that will be retired or replaced by a major version within nine months.
4. For the first eight exams of your order, save the exam-topics text unchanged with `pdftotext -layout` as `factory/sources/cisco/<number>-v<version>.txt`.

Write only `factory/reports/R-cisco-19.md` and files under `factory/sources/cisco/`; use the private scratch folder /tmp/claude-0/s/941968283309/scratchpad/R-cisco-19. Fetch www.cisco.com one page at a time. If a page or a site refuses access, don't work around it: note it. No git, no sub-agents, no model identifier in any file.

Final answer: ONE or TWO lines — number of exams found, the first six of the proposed order, anything retired soon.
