# Task A-ccna-auto — role ARCHITECT, Cisco Certified Network Associate Automation (CCNA Automation) (200-901 CCNAAUTO v1.1) (`ccna-auto`)

Read `factory/BRIEF.md`, `factory/BRIEF-CISCO.md` (including the section "Other Cisco certifications"), `factory/BRIEF-EN-ONLY.md`. Models to copy (structure, comments, conventions): content/gcp-ace/ (English-only associate model: blueprint, objectives, course.yaml), factory/plans/gcp-ace.json, factory/profiles/gcp-ace.md; content/ccna/ for Cisco conventions; for a blueprint with `ordering` and `dragdrop` in `typeMix`, `content/ccna/blueprint.yaml`. Today is 2026-12-08.

## Facts already checked by the orchestrator (2026-12-08)

All facts, with their sources, are in `factory/reports/R-cisco-5.md` §4 (and "Facts common to several exams"). The official exam topics text is saved, unchanged, in `factory/sources/cisco/200-901-v1.1.txt`: **use it verbatim** (do not refetch it; ignore page footers). Languages: the exam page says English and Japanese, the certification page English only (R-cisco-5 doubt): no French either way, English only in Certidrill.

Languages: English only (`languages: [en]`, read `factory/BRIEF-EN-ONLY.md`): the exam is not offered in French.

## Steps

1. **Objectives.** `content/ccna-auto/objectives.yaml` like the model: domains = the numbered sections (short lowercase codes of your choice, one word each), groups = numbered topics (group title = the topic text verbatim), objectives = the lettered or bulleted sub-items verbatim; a topic without sub-items is a group with one objective whose text is the topic text verbatim. Codes `<section>.<topic>.<n>`. If a topic lists more than six short sub-items that are just terms (e.g. a list of attack names), keep them as ONE objective (the topic text with its list) and say so in the header comment. Header comment: source (PDF URL from R-cisco-5), date read, version.
2. **Blueprint.** `content/ccna-auto/blueprint.yaml` like `content/ccna/blueprint.yaml`, header comment with the facts and the hypotheses below:
   - `certification`: code `ccna-auto`, title `Cisco Certified Network Associate Automation (CCNA Automation)`, vendor `Cisco`, `languages: [en]`, `active: false`; `blueprint.version: '200-901 CCNAAUTO v1.1'`.
   - `durationMin: 120`; `questionCount: {min: 95, max: 105}` (not published by Cisco: Certidrill's hypothesis, say so).
   - `passScore: 80`, `maxScore: 100` (Cisco publishes pass/fail only; 80 % is Certidrill's practice threshold, decided by the owner for the CCNA). Readiness/progression values: copy those of `content/ccna/blueprint.yaml` (same threshold). Rewrite the 10 level titles for this audience (short, English).
   - `scoring: {multi: all_or_nothing, dragdrop: all_or_nothing}`.
   - `typeMix`: single 0.68–0.78, multi 0.14–0.20, dragdrop 0.05–0.09, ordering 0.02–0.05 (Certidrill's estimate, comment it).
   - `difficultyMix`: easy 0.3, medium 0.5, hard 0.2. No case study, no series. `maxPerObjective`: at least `ceil(105 × largest domain weight / objectives in that domain) + 1`.
   - `domains`: weights from the official topics: 0.15 / 0.20 / 0.15 / 0.15 / 0.20 / 0.15; titles verbatim.
3. **Course.** `content/ccna-auto/course/course.yaml` like the model: modules `intro` + one per domain; chapters `00-getting-started` (free) + one chapter per topic, merging short descriptive topics of the same section when each is light, splitting a topic only if it cannot fit 2,200 words; aim for 20–26 chapters; ids `<section><n>-<slug>`, first real chapter free, `minutes` 15–25, status draft, `references: []`. Do not write chapters. `factory/plans/ccna-auto.json`: `{"level": "associate", "bankTotal": <n>, "chapters": [...]}` with bankTotal = ceil(105 × 10 × 1.05), every objective in exactly one chapter, `00-getting-started` with an empty list.
4. **Profile.** `factory/profiles/ccna-auto.md` (250–450 words, English) like `factory/profiles/ccna.md`: format and formats, level, stem style and exhibits (BRIEF-CISCO "Other Cisco certifications"), core topics per domain, classic traps (for example: HTTP methods and status codes, REST constraints, idempotence; auth (basic, API key, OAuth, tokens); JSON/XML/YAML parsing in Python; Git branching and merge conflicts; unit tests, TDD, design patterns (MVC, observer); Docker images vs containers, CI/CD; NETCONF vs RESTCONF, YANG models; Ansible vs Terraform vs Python; Cisco APIs (Catalyst Center intent API, Meraki Dashboard, Webex, IOS XE programmability); OWASP top threats; network fundamentals (ports, NAT, DNS, DHCP) in automation context), out of scope, difficulty mix, and a last bullet "Names checked on 2026-12-08" (current product and certification names, retired names never a correct answer).
5. **Check:** `npx tsx factory/check-cert.ts ccna-auto` must print `referential OK` (missing chapters are expected) and `npm run -s content:validate -- --cert ccna-auto` must show no problem in blueprint/objectives (missing chapters and questions are expected). The validator may say that vendor Cisco or a host is unknown for this code: report it, do not edit `lib/`.

Write only under `content/ccna-auto/`, `factory/plans/ccna-auto.json`, `factory/profiles/ccna-auto.md` and `factory/reports/A-ccna-auto.md`. No git, no sub-agents, no model identifier in any file.

Final answer: ONE line — `ccna-auto: <n> domains, <n> objectives, <n> chapters, unusual points` — details and doubts in `factory/reports/A-ccna-auto.md` (including any documentation host you will need that `lib/vendors.ts` (cisco) does not list).
