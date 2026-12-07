# Task Q-ccna-1d — role QUESTIONS, certification CCNA, domain `infrastructure`

Read `factory/BRIEF.md`, then `factory/BRIEF-CISCO.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role QUESTIONS) and `factory/profiles/ccna.md`.

Write **69 standalone questions** (no case study, no series) in `content/ccna/questions/infrastructure/`, id prefix **`ccna-1d-`**:

- `1.5.2`: 12 questions
- `1.5.3`: 12 questions
- `1.5.4`: 12 questions
- `1.6.1`: 33 questions

Type mix for the batch (approximate): single 50, multi 12, dragdrop 5, ordering 2.
Difficulty mix: easy 30 %, medium 50 %, hard 20 %.
Other batches of this domain, written at the same time: `ccna-1a-`, `ccna-1b-`, `ccna-1c-`, `ccna-1e-` (other objectives).
Check: `CERT=ccna npx tsx factory/validate.ts --prefix ccna-1d-` → `0 problem(s)`.

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Types: `single` (4 options), `multi` ("Choose two."/"Choose three.", 5 options for two answers, 6 for three), `dragdrop` (matching) and `ordering`, all scored all or nothing: no per-element scoring NOTE. Model files for `dragdrop` and `ordering`: grep `type: dragdrop` / `type: ordering` in `content/aif-c01/questions/` (format only). Use exhibits (```` ```text ```` blocks with `show` output or configuration) in about a third of the questions, as BRIEF-CISCO rule 5–6 says.

Current names and retired products: last bullet of `factory/profiles/ccna.md`. Verify facts on the Cisco documentation and the standards named in factory/BRIEF-CISCO.md rule 2 (www.cisco.com, developer.cisco.com, documentation.meraki.com, RFCs, IEEE, docs.ansible.com) with WebFetch (today is 2026-12-07); before writing questions, grep the stems already in `content/ccna/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).
