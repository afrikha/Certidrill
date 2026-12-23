# Task Q-cbrfir-3d — role QUESTIONS, certification CBRFIR, domain `response`

Read `factory/BRIEF.md`, then `factory/BRIEF-CISCO.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role QUESTIONS) and `factory/profiles/cbrfir.md`.

Write **54 standalone questions** (no case study, no series) in `content/cbrfir/questions/response/`, id prefix **`cbrfir-3d-`**:

- `3.9.1`: 18 questions
- `3.10.1`: 18 questions
- `3.11.1`: 18 questions

Type mix for the batch (approximate): single 39, multi 9, dragdrop 4, ordering 2.
Difficulty mix: easy 25 %, medium 50 %, hard 25 %.
Other batches of this domain, written at the same time: `cbrfir-3a-`, `cbrfir-3b-`, `cbrfir-3c-` (other objectives).
Check: `CERT=cbrfir npx tsx factory/validate.ts --prefix cbrfir-3d-` → `0 problem(s)`.

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Types: `single` (4 options), `multi` ("Choose two."/"Choose three.", 5 options for two answers, 6 for three), `dragdrop` (matching) and `ordering`, all scored all or nothing: no per-element scoring NOTE. Model files for `dragdrop` and `ordering`: grep `type: dragdrop` / `type: ordering` in `content/aif-c01/questions/` (format only). Use exhibits (```` ```text ```` blocks: `show` output, configuration, logs, command or tool output, code) in about a third of the questions where the topic allows, as BRIEF-CISCO rule 5–6 says.

**Defensive content only** (see the profile): recognize, investigate, preserve, contain, harden, automate, report. No working malicious code or complete payload, no method to attack, evade detection or destroy evidence, no way to exploit a named vulnerability, no real sample or live malicious address; invented hosts, users and hashes, documentation address ranges, `example.com` / `.net` / `.org`.

Current names and retired products: last bullet of `factory/profiles/cbrfir.md`. Verify facts on the Cisco documentation and the standards named in factory/BRIEF-CISCO.md rule 2 (www.cisco.com, developer.cisco.com, documentation.meraki.com, RFCs, IEEE, docs.ansible.com) and the additional sources of its section "Other Cisco certifications" (hosts accepted by `lib/vendors.ts`, cisco entry) with WebFetch (today is 2026-12-22); before writing questions, grep the stems already in `content/cbrfir/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).
