# Task Q-ensdwi-5b — role QUESTIONS, certification ENSDWI, domain `security`

Read `factory/BRIEF.md`, then `factory/BRIEF-CISCO.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role QUESTIONS) and `factory/profiles/ensdwi.md`.

Write **48 standalone questions** (no case study, no series) in `content/ensdwi/questions/security/`, id prefix **`ensdwi-5b-`**:

- `5.3.2`: 10 questions
- `5.4.1`: 4 questions
- `5.4.2`: 4 questions
- `5.4.3`: 3 questions
- `5.4.4`: 3 questions
- `5.4.5`: 3 questions
- `5.4.6`: 3 questions
- `5.5.1`: 3 questions
- `5.5.2`: 3 questions
- `5.5.3`: 3 questions
- `5.5.4`: 3 questions
- `5.5.5`: 3 questions
- `5.5.6`: 3 questions

Type mix for the batch (approximate): single 35, multi 8, dragdrop 3, ordering 2.
Difficulty mix: easy 25 %, medium 50 %, hard 25 %.
Other batches of this domain, written at the same time: `ensdwi-5a-` (other objectives).
Check: `CERT=ensdwi npx tsx factory/validate.ts --prefix ensdwi-5b-` → `0 problem(s)`.

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Types: `single` (4 options), `multi` ("Choose two."/"Choose three.", 5 options for two answers, 6 for three), `dragdrop` (matching) and `ordering`, all scored all or nothing: no per-element scoring NOTE. Model files for `dragdrop` and `ordering`: grep `type: dragdrop` / `type: ordering` in `content/aif-c01/questions/` (format only). Use exhibits (```` ```text ```` blocks: `show` output, configuration, logs, command or tool output, code) in about a third of the questions where the topic allows, as BRIEF-CISCO rule 5–6 says.

Current names and retired products: last bullet of `factory/profiles/ensdwi.md`. Verify facts on the Cisco documentation and the standards named in factory/BRIEF-CISCO.md rule 2 (www.cisco.com, developer.cisco.com, documentation.meraki.com, RFCs, IEEE, docs.ansible.com) and the additional sources of its section "Other Cisco certifications" (hosts accepted by `lib/vendors.ts`, cisco entry) with WebFetch (today is 2026-12-15); before writing questions, grep the stems already in `content/ensdwi/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).
