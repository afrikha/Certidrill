# Task QZ-dcai-32-rocev2 — end-of-chapter quiz, Cisco CCNP Data Center AI Infrastructure (DCAI), chapter `32-rocev2`

Read `factory/BRIEF.md` (role QUESTIONS), `factory/BRIEF-CISCO.md` and `factory/BRIEF-EN-ONLY.md`, `factory/BRIEF-QUIZ.md`, `tools/questions/WRITING_GUIDE.md`, `lib/questions/schema.ts`, the profile `factory/profiles/dcai.md` (level, formats, traps, current names), the chapter `content/dcai/course/chapters/32-rocev2.en.md` (RoCE and RoCEv2: transport, traffic marking and requirements from the host to the fabric) and `content/dcai/objectives.yaml`. Model of a finished quiz: `content/gcp-ace/quizzes/41-iam.yaml` (format only); `dragdrop`/`ordering` format: grep them in `content/aif-c01/questions/`.

Write `content/dcai/quizzes/32-rocev2.yaml`: 10 questions, ids `dcai-qz-32-01` to `dcai-qz-32-10`, English only, localized fields `{ en: … }`, no `fr` key.

- Chapter objectives (each tested at least once): 3.1.2.
- Read first and do NOT repeat the mock-exam questions of these objectives (grep the codes in `content/dcai/questions/`, all subfolders): a different decision, a different trap, different wording.
- Types: `single` (4 options), `multi` ("Choose two."/"Choose three.", 5 options for two answers, 6 for three), `dragdrop` (matching) and `ordering`, all scored all or nothing: no per-element scoring NOTE. Positions 6–10 use at least two formats among multi, dragdrop, ordering.
- Positions 1–5: difficulty 1→2, consolidation of what the chapter teaches. Positions 6–10: difficulty 3, as hard as the hardest real Cisco CCNP Data Center AI Infrastructure (DCAI) questions (exhibits welcome), 10 = hardest.
- Facts current on 2026-12-22, verified with WebFetch on the Cisco documentation and the standards named in factory/BRIEF-CISCO.md rule 2 (www.cisco.com, developer.cisco.com, documentation.meraki.com, RFCs, IEEE, docs.ansible.com) and the additional sources of its section "Other Cisco certifications" (hosts accepted by `lib/vendors.ts`, cisco entry); references only to pages you fetched; never a retired product as the correct answer.
- Read `factory/reports/A-dcai.md` first (facts checked, pages that disagree, points for the writers) and the names and versions of `factory/reports/R-cisco-21.md`. DCCOR already teaches the basics of AI networking, UCS and Intersight (grep `RoCE`, `Intersight` in `content/dccor/`): go further, and do not copy its text or its questions. Recompute every throughput, capacity, power and PUE figure with a short script (bits and bytes, decimal and binary units), and give in the stem or exhibit every figure that decides. The Intersight Help Center only renders with JavaScript, in the shadow DOM: read it with the pre-installed Chromium (Playwright). If a site refuses access, don't work around it: use another accepted source and note it.

Check: `npx tsx factory/check-quiz.ts dcai 32-rocev2` → 0 problem(s), no warning. Then reread as a candidate (increasing difficulty, giveaways, ambiguity, subnetting arithmetic) and re-run the check.

Write only the quiz file and `factory/reports/QZ-dcai-32-rocev2.md` (doubts, unverified facts, any place where the chapter or a mock-exam question is wrong or out of date). Do not edit chapters or mock-exam questions.
- The disk is nearly full: no large download, no clone of a documentation repository, no node_modules copy. Delete your downloaded files at the end.
