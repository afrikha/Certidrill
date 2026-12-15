# Task Q-scor-1c — role QUESTIONS, certification SCOR, domain `concepts`

Read `factory/BRIEF.md`, then `factory/BRIEF-CISCO.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role QUESTIONS) and `factory/profiles/scor.md`.

Write **66 standalone questions** (no case study, no series) in `content/scor/questions/concepts/`, id prefix **`scor-1c-`**:

- `1.6.1`: 22 questions
- `1.7.1`: 22 questions
- `1.8.1`: 22 questions

Type mix for the batch (approximate): single 48, multi 11, dragdrop 5, ordering 2.
Difficulty mix: easy 25 %, medium 50 %, hard 25 %.
Other batches of this domain, written at the same time: `scor-1a-`, `scor-1b-`, `scor-1d-` (other objectives).
Check: `CERT=scor npx tsx factory/validate.ts --prefix scor-1c-` → `0 problem(s)`.

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Types: `single` (4 options), `multi` ("Choose two."/"Choose three.", 5 options for two answers, 6 for three), `dragdrop` (matching) and `ordering`, all scored all or nothing: no per-element scoring NOTE. Model files for `dragdrop` and `ordering`: grep `type: dragdrop` / `type: ordering` in `content/aif-c01/questions/` (format only). Use exhibits (```` ```text ```` blocks: `show` output, configuration, logs, command or tool output, code) in about a third of the questions where the topic allows, as BRIEF-CISCO rule 5–6 says.

Current names and retired products: last bullet of `factory/profiles/scor.md`. Verify facts on the Cisco documentation and the standards named in factory/BRIEF-CISCO.md rule 2 (www.cisco.com, developer.cisco.com, documentation.meraki.com, RFCs, IEEE, docs.ansible.com) and the additional sources of its section "Other Cisco certifications" (hosts accepted by `lib/vendors.ts`, cisco entry) with WebFetch (today is 2026-12-15); before writing questions, grep the stems already in `content/scor/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

**Defensive content only** (factory/BRIEF-CISCO.md, CCNA Cybersecurity rule, applied to SCOR): attacks, exploits and exfiltration techniques are explained so they can be recognized and stopped; no exploit code, working payloads or evasion instructions. Python, API and Splunk exhibits stay short and use documented calls only.
