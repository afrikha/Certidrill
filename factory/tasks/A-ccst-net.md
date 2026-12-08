# Task A-ccst-net — role ARCHITECT, Cisco Certified Support Technician (CCST) Networking (100-150 CCST Networking) (`ccst-net`)

Read `factory/BRIEF.md`, `factory/BRIEF-CISCO.md` (including the section "Other Cisco certifications"). Models to copy (structure, comments, conventions): content/gcp-cdl/ (bilingual en+fr model: blueprint, objectives, course.yaml), factory/plans/gcp-cdl.json, factory/profiles/gcp-cdl.md; for a blueprint with `ordering` and `dragdrop` in `typeMix`, `content/ccna/blueprint.yaml`. Today is 2026-12-08.

## Facts already checked by the orchestrator (2026-12-08)

All facts, with their sources, are in `factory/reports/R-cisco-5.md` §2 (and "Facts common to several exams"). The official exam topics text is saved, unchanged, in `factory/sources/cisco/100-150-v2023-01-23.txt`: **use it verbatim** (do not refetch it; ignore page footers). Two PDFs exist (see R-cisco-5 §2 doubt): use the saved one verbatim.

Languages: **English and French** (`languages: [en, fr]`): the exam is offered in French (R-cisco-5). All titles in `objectives.yaml`, `blueprint.yaml` and `course.yaml` get `en` and `fr` (official French titles are not published: translate faithfully, keep the English text verbatim).

## Steps

1. **Objectives.** `content/ccst-net/objectives.yaml` like the model: domains = the numbered sections (short lowercase codes of your choice, one word each), groups = numbered topics (group title = the topic text verbatim), objectives = the lettered or bulleted sub-items verbatim; a topic without sub-items is a group with one objective whose text is the topic text verbatim. Codes `<section>.<topic>.<n>`. If a topic lists more than six short sub-items that are just terms (e.g. a list of attack names), keep them as ONE objective (the topic text with its list) and say so in the header comment. Header comment: source (PDF URL from R-cisco-5), date read, version.
2. **Blueprint.** `content/ccst-net/blueprint.yaml` like `content/ccna/blueprint.yaml`, header comment with the facts and the hypotheses below:
   - `certification`: code `ccst-net`, title `Cisco Certified Support Technician (CCST) Networking`, vendor `Cisco`, `languages: [en, fr]`, `active: false`; `blueprint.version: '100-150 (blueprint 2023-01-23)'`.
   - `durationMin: 50`; `questionCount: {min: 40, max: 50}` (not published by Cisco: Certidrill's hypothesis, say so).
   - `passScore: 80`, `maxScore: 100` (Cisco publishes pass/fail only; 80 % is Certidrill's practice threshold, decided by the owner for the CCNA). Readiness/progression values: copy those of `content/ccna/blueprint.yaml` (same threshold). Rewrite the 10 level titles for this audience (short, English and French).
   - `scoring: {multi: all_or_nothing, dragdrop: all_or_nothing}`.
   - `typeMix`: single 0.68–0.78, multi 0.14–0.20, dragdrop 0.05–0.09, ordering 0.02–0.05 (Certidrill's estimate, comment it).
   - `difficultyMix`: easy 0.35, medium 0.5, hard 0.15. No case study, no series. `maxPerObjective`: at least `ceil(50 × largest domain weight / objectives in that domain) + 1`.
   - `domains`: weights not published: use weights proportional to the number of objectives per domain, rounded to 0.05, and say it is Certidrill's hypothesis; titles verbatim.
3. **Course.** `content/ccst-net/course/course.yaml` like the model: modules `intro` + one per domain; chapters `00-getting-started` (free) + one chapter per topic, merging short descriptive topics of the same section when each is light, splitting a topic only if it cannot fit 2,200 words; aim for 12–16 chapters; ids `<section><n>-<slug>`, first real chapter free, `minutes` 15–25, status draft, `references: []`. Do not write chapters. `factory/plans/ccst-net.json`: `{"level": "entry", "bankTotal": <n>, "chapters": [...]}` with bankTotal = ceil(50 × 10 × 1.05), every objective in exactly one chapter, `00-getting-started` with an empty list.
4. **Profile.** `factory/profiles/ccst-net.md` (250–450 words, English) like `factory/profiles/ccna.md`: format and formats, level, stem style and exhibits (BRIEF-CISCO "Other Cisco certifications"), core topics per domain, classic traps (for example: OSI/TCP-IP layers and PDUs; TCP vs UDP and well-known ports; IPv4 classes, private ranges, slash notation and simple subnetting, IPv6 address types; cable types (UTP categories, fiber single/multi-mode, connectors), Wi-Fi standards; switch vs router vs AP roles, MAC table, ARP; ping/tracert/ipconfig/netstat/nslookup and show commands named in the topics; packet analyzer basics; device hardening basics, wireless security protocols), out of scope, difficulty mix, and a last bullet "Names checked on 2026-12-08" (current product and certification names, retired names never a correct answer).
5. **Check:** `npx tsx factory/check-cert.ts ccst-net` must print `referential OK` (missing chapters are expected) and `npm run -s content:validate -- --cert ccst-net` must show no problem in blueprint/objectives (missing chapters and questions are expected). The validator may say that vendor Cisco or a host is unknown for this code: report it, do not edit `lib/`.

Write only under `content/ccst-net/`, `factory/plans/ccst-net.json`, `factory/profiles/ccst-net.md` and `factory/reports/A-ccst-net.md`. No git, no sub-agents, no model identifier in any file.

Final answer: ONE line — `ccst-net: <n> domains, <n> objectives, <n> chapters, unusual points` — details and doubts in `factory/reports/A-ccst-net.md` (including any documentation host you will need that `lib/vendors.ts` (cisco) does not list).
