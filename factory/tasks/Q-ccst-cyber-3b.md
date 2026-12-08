# Task Q-ccst-cyber-3b — role QUESTIONS, certification CCST-CYBER, domain `endpoint`

Read `factory/BRIEF.md`, then `factory/BRIEF-CISCO.md` (they override the Microsoft-specific rules) (rules + role QUESTIONS) and `factory/profiles/ccst-cyber.md`.

Write **54 standalone questions** (no case study, no series) in `content/ccst-cyber/questions/endpoint/`, id prefix **`ccstcyber-3b-`**:

- `3.3.1`: 5 questions
- `3.3.2`: 5 questions
- `3.3.3`: 5 questions
- `3.3.4`: 5 questions
- `3.3.5`: 5 questions
- `3.3.6`: 4 questions
- `3.4.1`: 5 questions
- `3.4.2`: 5 questions
- `3.4.3`: 5 questions
- `3.4.4`: 5 questions
- `3.4.5`: 5 questions

Type mix for the batch (approximate): single 39, multi 9, dragdrop 4, ordering 2.
Difficulty mix: easy 35 %, medium 50 %, hard 15 %.
Other batches of this domain, written at the same time: `ccstcyber-3a-`, `ccstcyber-3c-` (other objectives).
Check: `CERT=ccst-cyber npx tsx factory/validate.ts --prefix ccstcyber-3b-` → `0 problem(s)`.

Types: `single` (4 options), `multi` ("Choose two."/"Choose three.", 5 options for two answers, 6 for three), `dragdrop` (matching) and `ordering`, all scored all or nothing: no per-element scoring NOTE. Model files for `dragdrop` and `ordering`: grep `type: dragdrop` / `type: ordering` in `content/aif-c01/questions/` (format only). Use exhibits (```` ```text ```` blocks: `show` output, configuration, logs, command or tool output, code) in about a third of the questions where the topic allows, as BRIEF-CISCO rule 5–6 says.

Current names and retired products: last bullet of `factory/profiles/ccst-cyber.md`. Verify facts on the Cisco documentation and the standards named in factory/BRIEF-CISCO.md rule 2 (www.cisco.com, developer.cisco.com, documentation.meraki.com, RFCs, IEEE, docs.ansible.com) and the additional sources of its section "Other Cisco certifications" (hosts accepted by `lib/vendors.ts`, cisco entry) with WebFetch (today is 2026-12-08); before writing questions, grep the stems already in `content/ccst-cyber/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).
