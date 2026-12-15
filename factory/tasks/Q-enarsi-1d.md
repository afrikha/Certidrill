# Task Q-enarsi-1d — role QUESTIONS, certification ENARSI, domain `layer3`

Read `factory/BRIEF.md`, then `factory/BRIEF-CISCO.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role QUESTIONS) and `factory/profiles/enarsi.md`.

Write **47 standalone questions** (no case study, no series) in `content/enarsi/questions/layer3/`, id prefix **`enarsi-1d-`**:

- `1.9.5`: 4 questions
- `1.9.6`: 3 questions
- `1.10.1`: 5 questions
- `1.10.2`: 5 questions
- `1.10.3`: 5 questions
- `1.10.4`: 5 questions
- `1.11.1`: 4 questions
- `1.11.2`: 4 questions
- `1.11.3`: 4 questions
- `1.11.4`: 4 questions
- `1.11.5`: 4 questions

Type mix for the batch (approximate): single 34, multi 8, dragdrop 3, ordering 2.
Difficulty mix: easy 25 %, medium 50 %, hard 25 %.
Other batches of this domain, written at the same time: `enarsi-1a-`, `enarsi-1b-`, `enarsi-1c-` (other objectives).
Check: `CERT=enarsi npx tsx factory/validate.ts --prefix enarsi-1d-` → `0 problem(s)`.

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Types: `single` (4 options), `multi` ("Choose two."/"Choose three.", 5 options for two answers, 6 for three), `dragdrop` (matching) and `ordering`, all scored all or nothing: no per-element scoring NOTE. Model files for `dragdrop` and `ordering`: grep `type: dragdrop` / `type: ordering` in `content/aif-c01/questions/` (format only). Use exhibits (```` ```text ```` blocks: `show` output, configuration, logs, command or tool output, code) in about a third of the questions where the topic allows, as BRIEF-CISCO rule 5–6 says.

Current names and retired products: last bullet of `factory/profiles/enarsi.md`. Verify facts on the Cisco documentation and the standards named in factory/BRIEF-CISCO.md rule 2 (www.cisco.com, developer.cisco.com, documentation.meraki.com, RFCs, IEEE, docs.ansible.com) and the additional sources of its section "Other Cisco certifications" (hosts accepted by `lib/vendors.ts`, cisco entry) with WebFetch (today is 2026-12-15); before writing questions, grep the stems already in `content/enarsi/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).
