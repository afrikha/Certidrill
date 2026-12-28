# Task QZ-cbrcor-21-ai-analytics-threat-intelligence — end-of-chapter quiz, Cisco CCNP Cybersecurity Core (CBRCOR), chapter `21-ai-analytics-threat-intelligence`

Read `factory/BRIEF.md` (role QUESTIONS), `factory/BRIEF-CISCO.md` and `factory/BRIEF-EN-ONLY.md`, `factory/BRIEF-QUIZ.md`, `tools/questions/WRITING_GUIDE.md`, `lib/questions/schema.ts`, the profile `factory/profiles/cbrcor.md` (level, formats, traps, current names), the chapter `content/cbrcor/course/chapters/21-ai-analytics-threat-intelligence.en.md` (AI-powered data analytics, threat intelligence platforms and AI-driven threat intelligence) and `content/cbrcor/objectives.yaml`. Model of a finished quiz: `content/gcp-ace/quizzes/41-iam.yaml` (format only); `dragdrop`/`ordering` format: grep them in `content/aif-c01/questions/`.

Write `content/cbrcor/quizzes/21-ai-analytics-threat-intelligence.yaml`: 10 questions, ids `cbrcor-qz-21-01` to `cbrcor-qz-21-10`, English only, localized fields `{ en: … }`, no `fr` key.

- Chapter objectives (each tested at least once): 2.1.1, 2.11.1, 2.12.1.
- Read first and do NOT repeat the mock-exam questions of these objectives (grep the codes in `content/cbrcor/questions/`, all subfolders): a different decision, a different trap, different wording.
- Types: `single` (4 options), `multi` ("Choose two."/"Choose three.", 5 options for two answers, 6 for three), `dragdrop` (matching) and `ordering`, all scored all or nothing: no per-element scoring NOTE. Positions 6–10 use at least two formats among multi, dragdrop, ordering.
- Positions 1–5: difficulty 1→2, consolidation of what the chapter teaches. Positions 6–10: difficulty 3, as hard as the hardest real Cisco CCNP Cybersecurity Core (CBRCOR) questions (exhibits welcome), 10 = hardest.
- Facts current on 2026-12-22, verified with WebFetch on the Cisco documentation and the standards named in factory/BRIEF-CISCO.md rule 2 (www.cisco.com, developer.cisco.com, documentation.meraki.com, RFCs, IEEE, docs.ansible.com) and the additional sources of its section "Other Cisco certifications" (hosts accepted by `lib/vendors.ts`, cisco entry); references only to pages you fetched; never a retired product as the correct answer.
- **Defensive content only** (see the profile): recognize, investigate, preserve, contain, harden, automate, report. No working malicious code or complete payload, no method to attack, evade detection or destroy evidence, no way to exploit a named vulnerability, no real sample or live malicious address; invented hosts, users and hashes, documentation address ranges, `example.com` / `.net` / `.org`.

Check: `npx tsx factory/check-quiz.ts cbrcor 21-ai-analytics-threat-intelligence` → 0 problem(s), no warning. Then reread as a candidate (increasing difficulty, giveaways, ambiguity, subnetting arithmetic) and re-run the check.

Write only the quiz file and `factory/reports/QZ-cbrcor-21-ai-analytics-threat-intelligence.md` (doubts, unverified facts, any place where the chapter or a mock-exam question is wrong or out of date). Do not edit chapters or mock-exam questions.
- The disk is nearly full: no large download, no clone of a documentation repository, no node_modules copy. Delete your downloaded files at the end.
