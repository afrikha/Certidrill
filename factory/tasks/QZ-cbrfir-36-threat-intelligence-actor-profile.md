# Task QZ-cbrfir-36-threat-intelligence-actor-profile — end-of-chapter quiz, Cisco CCNP Cybersecurity Forensics and Incident Response (CBRFIR), chapter `36-threat-intelligence-actor-profile`

Read `factory/BRIEF.md` (role QUESTIONS), `factory/BRIEF-CISCO.md` and `factory/BRIEF-EN-ONLY.md`, `factory/BRIEF-QUIZ.md`, `tools/questions/WRITING_GUIDE.md`, `lib/questions/schema.ts`, the profile `factory/profiles/cbrfir.md` (level, formats, traps, current names), the chapter `content/cbrfir/course/chapters/36-threat-intelligence-actor-profile.en.md` (Threat intelligence artifacts and feeds, IOCs and IOAs, and the threat actor profile) and `content/cbrfir/objectives.yaml`. Model of a finished quiz: `content/gcp-ace/quizzes/41-iam.yaml` (format only); `dragdrop`/`ordering` format: grep them in `content/aif-c01/questions/`.

Write `content/cbrfir/quizzes/36-threat-intelligence-actor-profile.yaml`: 10 questions, ids `cbrfir-qz-36-01` to `cbrfir-qz-36-10`, English only, localized fields `{ en: … }`, no `fr` key.

- Chapter objectives (each tested at least once): 3.7.1, 3.9.1, 3.10.1.
- Read first and do NOT repeat the mock-exam questions of these objectives (grep the codes in `content/cbrfir/questions/`, all subfolders): a different decision, a different trap, different wording.
- Types: `single` (4 options), `multi` ("Choose two."/"Choose three.", 5 options for two answers, 6 for three), `dragdrop` (matching) and `ordering`, all scored all or nothing: no per-element scoring NOTE. Positions 6–10 use at least two formats among multi, dragdrop, ordering.
- Positions 1–5: difficulty 1→2, consolidation of what the chapter teaches. Positions 6–10: difficulty 3, as hard as the hardest real Cisco CCNP Cybersecurity Forensics and Incident Response (CBRFIR) questions (exhibits welcome), 10 = hardest.
- Facts current on 2026-12-22, verified with WebFetch on the Cisco documentation and the standards named in factory/BRIEF-CISCO.md rule 2 (www.cisco.com, developer.cisco.com, documentation.meraki.com, RFCs, IEEE, docs.ansible.com) and the additional sources of its section "Other Cisco certifications" (hosts accepted by `lib/vendors.ts`, cisco entry); references only to pages you fetched; never a retired product as the correct answer.
- **Defensive content only** (see the profile): recognize, investigate, preserve, contain, harden, automate, report. No working malicious code or complete payload, no method to attack, evade detection or destroy evidence, no way to exploit a named vulnerability, no real sample or live malicious address; invented hosts, users and hashes, documentation address ranges, `example.com` / `.net` / `.org`.

Check: `npx tsx factory/check-quiz.ts cbrfir 36-threat-intelligence-actor-profile` → 0 problem(s), no warning. Then reread as a candidate (increasing difficulty, giveaways, ambiguity, subnetting arithmetic) and re-run the check.

Write only the quiz file and `factory/reports/QZ-cbrfir-36-threat-intelligence-actor-profile.md` (doubts, unverified facts, any place where the chapter or a mock-exam question is wrong or out of date). Do not edit chapters or mock-exam questions.
- The disk is nearly full: no large download, no clone of a documentation repository, no node_modules copy. Delete your downloaded files at the end.
