# Task Q-dcaci-1b — role QUESTIONS, certification DCACI, domain `infrastructure`

Read `factory/BRIEF.md`, then `factory/BRIEF-CISCO.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role QUESTIONS) and `factory/profiles/dcaci.md`.

Write **53 standalone questions** (no case study, no series) in `content/dcaci/questions/infrastructure/`, id prefix **`dcaci-1b-`**:

- `1.4.1`: 13 questions
- `1.5.1`: 12 questions
- `1.5.2`: 12 questions
- `1.6.1`: 5 questions
- `1.6.2`: 4 questions
- `1.6.3`: 7 questions

Type mix for the batch (approximate): single 38, multi 9, dragdrop 4, ordering 2.
Difficulty mix: easy 25 %, medium 50 %, hard 25 %.
Other batches of this domain, written at the same time: `dcaci-1a-`, `dcaci-1c-` (other objectives).
Check: `CERT=dcaci npx tsx factory/validate.ts --prefix dcaci-1b-` → `0 problem(s)`.

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Types: `single` (4 options), `multi` ("Choose two."/"Choose three.", 5 options for two answers, 6 for three), `dragdrop` (matching) and `ordering`, all scored all or nothing: no per-element scoring NOTE. Model files for `dragdrop` and `ordering`: grep `type: dragdrop` / `type: ordering` in `content/aif-c01/questions/` (format only). Use exhibits (```` ```text ```` blocks: `show` output, configuration, logs, command or tool output, code) in about a third of the questions where the topic allows, as BRIEF-CISCO rule 5–6 says.

Current names and retired products: last bullet of `factory/profiles/dcaci.md`. Verify facts on the Cisco documentation and the standards named in factory/BRIEF-CISCO.md rule 2 (www.cisco.com, developer.cisco.com, documentation.meraki.com, RFCs, IEEE, docs.ansible.com) and the additional sources of its section "Other Cisco certifications" (hosts accepted by `lib/vendors.ts`, cisco entry) with WebFetch (today is 2026-12-22); before writing questions, grep the stems already in `content/dcaci/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

Your private scratch folder: `/tmp/claude-0/s/941968283309/scratchpad/<task id>`. The 6.2(x) guides are split into one page per procedure: fetch and cite the sub-page. Read the "Points for the writers" of `factory/reports/A-dcaci.md` first. No git, no sub-agents, no model identifier in any file.

**Exhibit format.** Put every fenced block (`show` output, configuration, payload, code, log, table of settings) in the `exhibits:` field, never inside `stem`, as every other Cisco certification does: `exhibits:` after `stem`, a list of `{ id, title: { en: … }, body: | }` whose body holds the fenced block (model: `content/ensdwi/questions/`, grep `^exhibits:`). The stem refers to it ("The exhibit shows…"). Multi stems end with "(Choose two.)" or "(Choose three.)" in parentheses.
