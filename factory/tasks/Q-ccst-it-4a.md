# Task Q-ccst-it-4a — role QUESTIONS, certification CCST-IT, domain `software`

Read `factory/BRIEF.md`, then `factory/BRIEF-CISCO.md` (they override the Microsoft-specific rules) (rules + role QUESTIONS) and `factory/profiles/ccst-it.md`.

Write **52 standalone questions** (no case study, no series) in `content/ccst-it/questions/software/`, id prefix **`ccstit-4a-`**:

- `4.1.1`: 4 questions
- `4.1.2`: 4 questions
- `4.1.3`: 4 questions
- `4.1.4`: 4 questions
- `4.1.5`: 4 questions
- `4.1.6`: 4 questions
- `4.1.7`: 4 questions
- `4.1.8`: 3 questions
- `4.1.9`: 3 questions
- `4.2.1`: 3 questions
- `4.2.2`: 3 questions
- `4.2.3`: 3 questions
- `4.2.4`: 3 questions
- `4.2.5`: 3 questions
- `4.2.6`: 3 questions

Type mix for the batch (approximate): single 38, multi 9, dragdrop 4, ordering 2.
Difficulty mix: easy 35 %, medium 50 %, hard 15 %.
Other batches of this domain, written at the same time: `ccstit-4b-`, `ccstit-4c-` (other objectives).
Check: `CERT=ccst-it npx tsx factory/validate.ts --prefix ccstit-4a-` → `0 problem(s)`.

Types: `single` (4 options), `multi` ("Choose two."/"Choose three.", 5 options for two answers, 6 for three), `dragdrop` (matching) and `ordering`, all scored all or nothing: no per-element scoring NOTE. Model files for `dragdrop` and `ordering`: grep `type: dragdrop` / `type: ordering` in `content/aif-c01/questions/` (format only). Use exhibits (```` ```text ```` blocks: `show` output, configuration, logs, command or tool output, code) in about a third of the questions where the topic allows, as BRIEF-CISCO rule 5–6 says.

Current names and retired products: last bullet of `factory/profiles/ccst-it.md`. Verify facts on the Cisco documentation and the standards named in factory/BRIEF-CISCO.md rule 2 (www.cisco.com, developer.cisco.com, documentation.meraki.com, RFCs, IEEE, docs.ansible.com) and the additional sources of its section "Other Cisco certifications" (hosts accepted by `lib/vendors.ts`, cisco entry) with WebFetch (today is 2026-12-08); before writing questions, grep the stems already in `content/ccst-it/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).
