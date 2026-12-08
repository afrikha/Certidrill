# Task Q-ccna-auto-5d — role QUESTIONS, certification CCNA-AUTO, domain `automation`

Read `factory/BRIEF.md`, then `factory/BRIEF-CISCO.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role QUESTIONS) and `factory/profiles/ccna-auto.md`.

Write **77 standalone questions** (no case study, no series) in `content/ccna-auto/questions/automation/`, id prefix **`ccnaauto-5d-`**:

- `5.10.1`: 16 questions
- `5.11.1`: 16 questions
- `5.12.1`: 15 questions
- `5.13.1`: 15 questions
- `5.14.1`: 15 questions

Type mix for the batch (approximate): single 56, multi 13, dragdrop 5, ordering 3.
Difficulty mix: easy 30 %, medium 50 %, hard 20 %.
Other batches of this domain, written at the same time: `ccnaauto-5a-`, `ccnaauto-5b-`, `ccnaauto-5c-` (other objectives).
Check: `CERT=ccna-auto npx tsx factory/validate.ts --prefix ccnaauto-5d-` → `0 problem(s)`.

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Types: `single` (4 options), `multi` ("Choose two."/"Choose three.", 5 options for two answers, 6 for three), `dragdrop` (matching) and `ordering`, all scored all or nothing: no per-element scoring NOTE. Model files for `dragdrop` and `ordering`: grep `type: dragdrop` / `type: ordering` in `content/aif-c01/questions/` (format only). Use exhibits (```` ```text ```` blocks: `show` output, configuration, logs, command or tool output, code) in about a third of the questions where the topic allows, as BRIEF-CISCO rule 5–6 says.

Current names and retired products: last bullet of `factory/profiles/ccna-auto.md`. Verify facts on the Cisco documentation and the standards named in factory/BRIEF-CISCO.md rule 2 (www.cisco.com, developer.cisco.com, documentation.meraki.com, RFCs, IEEE, docs.ansible.com) and the additional sources of its section "Other Cisco certifications" (hosts accepted by `lib/vendors.ts`, cisco entry) with WebFetch (today is 2026-12-08); before writing questions, grep the stems already in `content/ccna-auto/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).
