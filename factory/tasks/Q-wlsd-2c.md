# Task Q-wlsd-2c — role QUESTIONS, certification WLSD, domain `infrastructure`

Read `factory/BRIEF.md`, then `factory/BRIEF-CISCO.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role QUESTIONS) and `factory/profiles/wlsd.md`.

Write **40 standalone questions** (no case study, no series) in `content/wlsd/questions/infrastructure/`, id prefix **`wlsd-2c-`**:

- `2.3.2`: 16 questions
- `2.3.3`: 12 questions
- `2.4.1`: 12 questions

Type mix for the batch (approximate): single 29, multi 7, dragdrop 3, ordering 1.
Difficulty mix: easy 25 %, medium 50 %, hard 25 %.
Other batches of this domain, written at the same time: `wlsd-2a-`, `wlsd-2b-`, `wlsd-2d-`, `wlsd-2e-` (other objectives).
Check: `CERT=wlsd npx tsx factory/validate.ts --prefix wlsd-2c-` → `0 problem(s)`.

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Types: `single` (4 options), `multi` ("Choose two."/"Choose three.", 5 options for two answers, 6 for three), `dragdrop` (matching) and `ordering`, all scored all or nothing: no per-element scoring NOTE. Model files for `dragdrop` and `ordering`: grep `type: dragdrop` / `type: ordering` in `content/aif-c01/questions/` (format only). Use exhibits (```` ```text ```` blocks: `show` output, configuration, logs, command or tool output, code) in about a third of the questions where the topic allows, as BRIEF-CISCO rule 5–6 says.

Read `factory/reports/A-wlsd.md` first (facts checked, doubts; the header of `content/wlsd/course/course.yaml` says which chapter owns a shared subject) and, in `factory/reports/R-cisco-35.md`, the features by topic (§3.2), power (§3.3), licences (§3.4), regulation (§3.5), the values on which pages disagree (§3.6), the embedded controller (§3.7), the tools (§3.8), the coverage (§3.9) and the doubts (quotes marked [WF], [WS], [LM] or [TOC]: check them on the page). WLCOR teaches RF, antennas, the 9800 configuration model, roaming, guest anchor and RRM basics; WLSI teaches location with Cisco Spaces, QoS and FlexConnect (`content/{wlcor,wlsi}/`): start where they stop, and do not copy their text or their questions. This is a design exam: a site with its requirements and constraints, then the choice that meets all of them, the missing information, the flaw of a design or the meaning of a survey result. Each wrong option breaks a requirement or a fact stated in the case, and the explanation says which. A command, an output or a heat map described as a table is evidence, never the subject. Recompute every link budget, attenuation, power budget, cell or client count, cable length and controller capacity. A value that decides is in the stem (consumption of an access point, wall loss, capacity of a model, threshold of a phone) or belongs to a named kind of network and to the current guide; never oppose two values of one row of §3.6. Catalyst 9800 and IOS XE 17.18.x only: no AireOS command, no Prime Infrastructure, no AirMagnet. Survey tools: what they are for and how to read a metric, never a menu, a price or an owner. No price or part number of a licence. Anchor priority by name (primary, secondary, tertiary), no keepalive range, "under a second" for SSO and "about a minute" for N+1. The embedded controller on access points is end of sale and never the answer for a new site. For 6 GHz, the region is in the stem. If a site refuses access, don't work around it: use another accepted source and note it. 

Current names and retired products: last bullet of `factory/profiles/wlsd.md`. Verify facts on the Cisco documentation and the standards named in factory/BRIEF-CISCO.md rule 2 (www.cisco.com, developer.cisco.com, documentation.meraki.com, RFCs, IEEE, docs.ansible.com) and the additional sources of its section "Other Cisco certifications" (hosts accepted by `lib/vendors.ts`, cisco entry) with WebFetch (today is 2026-12-23); before writing questions, grep the stems already in `content/wlsd/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).
