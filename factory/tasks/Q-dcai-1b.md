# Task Q-dcai-1b — role QUESTIONS, certification DCAI, domain `fundamentals`

Read `factory/BRIEF.md`, then `factory/BRIEF-CISCO.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role QUESTIONS) and `factory/profiles/dcai.md`.

Write **52 standalone questions** (no case study, no series) in `content/dcai/questions/fundamentals/`, id prefix **`dcai-1b-`**:

- `1.3.1`: 14 questions
- `1.4.1`: 6 questions
- `1.4.2`: 6 questions
- `1.4.3`: 6 questions
- `1.4.4`: 6 questions
- `1.5.1`: 7 questions
- `1.5.2`: 7 questions

Type mix for the batch (approximate): single 38, multi 9, dragdrop 4, ordering 2.
Difficulty mix: easy 25 %, medium 50 %, hard 25 %.
Other batches of this domain, written at the same time: `dcai-1a-`, `dcai-1c-` (other objectives).
Check: `CERT=dcai npx tsx factory/validate.ts --prefix dcai-1b-` → `0 problem(s)`.

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Types: `single` (4 options), `multi` ("Choose two."/"Choose three.", 5 options for two answers, 6 for three), `dragdrop` (matching) and `ordering`, all scored all or nothing: no per-element scoring NOTE. Model files for `dragdrop` and `ordering`: grep `type: dragdrop` / `type: ordering` in `content/aif-c01/questions/` (format only). Use exhibits (```` ```text ```` blocks: `show` output, configuration, logs, command or tool output, code) in about a third of the questions where the topic allows, as BRIEF-CISCO rule 5–6 says.

Read `factory/reports/A-dcai.md` first (facts checked, pages that disagree, points for the writers) and the names and versions of `factory/reports/R-cisco-21.md`. DCCOR already teaches the basics of AI networking, UCS and Intersight (grep `RoCE`, `Intersight` in `content/dccor/`): go further, and do not copy its text or its questions. Recompute every throughput, capacity, power and PUE figure with a short script (bits and bytes, decimal and binary units), and give in the stem or exhibit every figure that decides. The Intersight Help Center only renders with JavaScript, in the shadow DOM: read it with the pre-installed Chromium (Playwright). If a site refuses access, don't work around it: use another accepted source and note it.

Current names and retired products: last bullet of `factory/profiles/dcai.md`. Verify facts on the Cisco documentation and the standards named in factory/BRIEF-CISCO.md rule 2 (www.cisco.com, developer.cisco.com, documentation.meraki.com, RFCs, IEEE, docs.ansible.com) and the additional sources of its section "Other Cisco certifications" (hosts accepted by `lib/vendors.ts`, cisco entry) with WebFetch (today is 2026-12-22); before writing questions, grep the stems already in `content/dcai/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).
