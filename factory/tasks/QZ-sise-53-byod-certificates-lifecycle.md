# Task QZ-sise-53-byod-certificates-lifecycle — end-of-chapter quiz, Cisco CCNP Security Identity Services Engine (SISE), chapter `53-byod-certificates-lifecycle`

Read `factory/BRIEF.md` (role QUESTIONS), `factory/BRIEF-CISCO.md` and `factory/BRIEF-EN-ONLY.md`, `factory/BRIEF-QUIZ.md`, `tools/questions/WRITING_GUIDE.md`, `lib/questions/schema.ts`, the profile `factory/profiles/sise.md` (level, formats, traps, current names), the chapter `content/sise/course/chapters/53-byod-certificates-lifecycle.en.md` (BYOD certificates and device lifecycle: templates, SCEP, My Devices, lost and stolen devices, revocation) and `content/sise/objectives.yaml`. Model of a finished quiz: `content/gcp-ace/quizzes/41-iam.yaml` (format only); `dragdrop`/`ordering` format: grep them in `content/aif-c01/questions/`.

Write `content/sise/quizzes/53-byod-certificates-lifecycle.yaml`: 10 questions, ids `sise-qz-53-01` to `sise-qz-53-10`, English only, localized fields `{ en: … }`, no `fr` key.

- Chapter objectives (each tested at least once): 5.3.1, 5.4.1.
- Read first and do NOT repeat the mock-exam questions of these objectives (grep the codes in `content/sise/questions/`, all subfolders): a different decision, a different trap, different wording.
- Types: `single` (4 options), `multi` ("Choose two."/"Choose three.", 5 options for two answers, 6 for three), `dragdrop` (matching) and `ordering`, all scored all or nothing: no per-element scoring NOTE. Positions 6–10 use at least two formats among multi, dragdrop, ordering.
- Positions 1–5: difficulty 1→2, consolidation of what the chapter teaches. Positions 6–10: difficulty 3, as hard as the hardest real Cisco CCNP Security Identity Services Engine (SISE) questions (exhibits welcome), 10 = hardest.
- Facts current on 2026-12-15, verified with WebFetch on the Cisco documentation and the standards named in factory/BRIEF-CISCO.md rule 2 (www.cisco.com, developer.cisco.com, documentation.meraki.com, RFCs, IEEE, docs.ansible.com) and the additional sources of its section "Other Cisco certifications" (hosts accepted by `lib/vendors.ts`, cisco entry); references only to pages you fetched; never a retired product as the correct answer.

Check: `npx tsx factory/check-quiz.ts sise 53-byod-certificates-lifecycle` → 0 problem(s), no warning. Then reread as a candidate (increasing difficulty, giveaways, ambiguity, subnetting arithmetic) and re-run the check.

Write only the quiz file and `factory/reports/QZ-sise-53-byod-certificates-lifecycle.md` (doubts, unverified facts, any place where the chapter or a mock-exam question is wrong or out of date). Do not edit chapters or mock-exam questions.
- The disk is nearly full: no large download, no clone of a documentation repository, no node_modules copy. Delete your downloaded files at the end.
