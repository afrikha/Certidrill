# Task Q-encor-3f — role QUESTIONS, certification ENCOR, domain `infrastructure`

Read `factory/BRIEF.md`, then `factory/BRIEF-CISCO.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role QUESTIONS) and `factory/profiles/encor.md`.

Write **81 standalone questions** (no case study, no series) in `content/encor/questions/infrastructure/`, id prefix **`encor-3f-`**:

- `3.3.2`: 27 questions
- `3.3.3`: 27 questions
- `3.3.4`: 27 questions

Type mix for the batch (approximate): single 59, multi 14, dragdrop 6, ordering 3.
Difficulty mix: easy 25 %, medium 50 %, hard 25 %.
Other batches of this domain, written at the same time: `encor-3a-`, `encor-3b-`, `encor-3c-`, `encor-3d-`, `encor-3e-` (other objectives).
Check: `CERT=encor npx tsx factory/validate.ts --prefix encor-3f-` → `0 problem(s)`.

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Types: `single` (4 options), `multi` ("Choose two."/"Choose three.", 5 options for two answers, 6 for three), `dragdrop` (matching) and `ordering`, all scored all or nothing: no per-element scoring NOTE. Model files for `dragdrop` and `ordering`: grep `type: dragdrop` / `type: ordering` in `content/aif-c01/questions/` (format only). Use exhibits (```` ```text ```` blocks: `show` output, configuration, logs, command or tool output, code) in about a third of the questions where the topic allows, as BRIEF-CISCO rule 5–6 says.

Current names and retired products: last bullet of `factory/profiles/encor.md`. Verify facts on the Cisco documentation and the standards named in factory/BRIEF-CISCO.md rule 2 (www.cisco.com, developer.cisco.com, documentation.meraki.com, RFCs, IEEE, docs.ansible.com) and the additional sources of its section "Other Cisco certifications" (hosts accepted by `lib/vendors.ts`, cisco entry) with WebFetch (today is 2026-12-08); before writing questions, grep the stems already in `content/encor/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).
