# Task QZ-ccna-cyber-55-profiling-protected-data — end-of-chapter quiz, Cisco Certified Network Associate Cybersecurity (CCNA Cybersecurity), chapter `55-profiling-protected-data`

Read `factory/BRIEF.md` (role QUESTIONS), `factory/BRIEF-CISCO.md` and `factory/BRIEF-EN-ONLY.md`, `factory/BRIEF-QUIZ.md`, `tools/questions/WRITING_GUIDE.md`, `lib/questions/schema.ts`, the profile `factory/profiles/ccna-cyber.md` (level, formats, traps, current names), the chapter `content/ccna-cyber/course/chapters/55-profiling-protected-data.en.md` (Network and server profiling, and protected data) and `content/ccna-cyber/objectives.yaml`. Model of a finished quiz: `content/gcp-ace/quizzes/41-iam.yaml` (format only); `dragdrop`/`ordering` format: grep them in `content/aif-c01/questions/`.

Write `content/ccna-cyber/quizzes/55-profiling-protected-data.yaml`: 10 questions, ids `ccnacyber-qz-55-01` to `ccnacyber-qz-55-10`, English only, localized fields `{ en: … }`, no `fr` key.

- Chapter objectives (each tested at least once): 5.7.1, 5.7.2, 5.7.3, 5.7.4, 5.8.1, 5.8.2, 5.8.3, 5.8.4, 5.8.5, 5.9.1, 5.9.2, 5.9.3, 5.9.4.
- Read first and do NOT repeat the mock-exam questions of these objectives (grep the codes in `content/ccna-cyber/questions/`, all subfolders): a different decision, a different trap, different wording.
- Types: `single` (4 options), `multi` ("Choose two."/"Choose three.", 5 options for two answers, 6 for three), `dragdrop` (matching) and `ordering`, all scored all or nothing: no per-element scoring NOTE. Positions 6–10 use at least two formats among multi, dragdrop, ordering.
- Positions 1–5: difficulty 1→2, consolidation of what the chapter teaches. Positions 6–10: difficulty 3, as hard as the hardest real Cisco Certified Network Associate Cybersecurity (CCNA Cybersecurity) questions (exhibits welcome), 10 = hardest.
- Facts current on 2026-12-08, verified with WebFetch on the Cisco documentation and the standards named in factory/BRIEF-CISCO.md rule 2 (www.cisco.com, developer.cisco.com, documentation.meraki.com, RFCs, IEEE, docs.ansible.com) and the additional sources of its section "Other Cisco certifications" (hosts accepted by `lib/vendors.ts`, cisco entry); references only to pages you fetched; never a retired product as the correct answer.

Check: `npx tsx factory/check-quiz.ts ccna-cyber 55-profiling-protected-data` → 0 problem(s), no warning. Then reread as a candidate (increasing difficulty, giveaways, ambiguity, subnetting arithmetic) and re-run the check.

Write only the quiz file and `factory/reports/QZ-ccna-cyber-55-profiling-protected-data.md` (doubts, unverified facts, any place where the chapter or a mock-exam question is wrong or out of date). Do not edit chapters or mock-exam questions.
- The disk is nearly full: no large download, no clone of a documentation repository, no node_modules copy. Delete your downloaded files at the end.
