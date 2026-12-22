# Task Q-sdsi-1d — role QUESTIONS, certification SDSI, domain `infrastructure`

Read `factory/BRIEF.md`, then `factory/BRIEF-CISCO.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role QUESTIONS) and `factory/profiles/sdsi.md`.

Write **61 standalone questions** (no case study, no series) in `content/sdsi/questions/infrastructure/`, id prefix **`sdsi-1d-`**:

- `1.4.1`: 22 questions
- `1.5.1`: 16 questions
- `1.5.2`: 10 questions
- `1.5.3`: 13 questions

Type mix for the batch (approximate): single 44, multi 10, dragdrop 4, ordering 2.
Difficulty mix: easy 25 %, medium 50 %, hard 25 %.
Other batches of this domain, written at the same time: `sdsi-1a-`, `sdsi-1b-`, `sdsi-1c-` (other objectives).
Check: `CERT=sdsi npx tsx factory/validate.ts --prefix sdsi-1d-` → `0 problem(s)`.

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Types: `single` (4 options), `multi` ("Choose two."/"Choose three.", 5 options for two answers, 6 for three), `dragdrop` (matching) and `ordering`, all scored all or nothing: no per-element scoring NOTE. Model files for `dragdrop` and `ordering`: grep `type: dragdrop` / `type: ordering` in `content/aif-c01/questions/` (format only). Use exhibits (```` ```text ```` blocks: `show` output, configuration, logs, command or tool output, code) in about a third of the questions where the topic allows, as BRIEF-CISCO rule 5–6 says.

Read `factory/reports/A-sdsi.md` first (facts checked, doubts, which chapter owns a shared subject) and the names, versions, standards and retired products of `factory/reports/R-cisco-25.md` (quotes marked [WF] or [WS]: check them on the page). SCOR, SISE, SNCF, SSCA and CBRCOR teach how the functions work and how to configure them, ENSLD how to design a network (grep `content/{scor,sise,sncf,ssca,cbrcor,ensld}/`): stay on the choice, the change and the next step in a design, and do not copy their text or their questions. A stem states the business and technical requirements; the right answer meets all of them, and each wrong one fails a requirement that the stem states, not a preference. Technologies first: name a Cisco product only as the means that meets a need, without a version, a licence or a price. Compliance: which text applies to which situation, never a date, an article number or a fine. Defensive content only: no working exploit, prompt injection or phishing material. If a site refuses access, don't work around it: use another accepted source and note it.

Current names and retired products: last bullet of `factory/profiles/sdsi.md`. Verify facts on the Cisco documentation and the standards named in factory/BRIEF-CISCO.md rule 2 (www.cisco.com, developer.cisco.com, documentation.meraki.com, RFCs, IEEE, docs.ansible.com) and the additional sources of its section "Other Cisco certifications" (hosts accepted by `lib/vendors.ts`, cisco entry) with WebFetch (today is 2026-12-22); before writing questions, grep the stems already in `content/sdsi/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).
