# Task Q-encc-1b — role QUESTIONS, certification ENCC, domain `architecture`

Read `factory/BRIEF.md`, then `factory/BRIEF-CISCO.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role QUESTIONS) and `factory/profiles/encc.md`.

Write **48 standalone questions** (no case study, no series) in `content/encc/questions/architecture/`, id prefix **`encc-1b-`**:

- `1.2.3`: 12 questions
- `1.3.1`: 9 questions
- `1.3.2`: 9 questions
- `1.3.3`: 9 questions
- `1.3.4`: 9 questions

Type mix for the batch (approximate): single 35, multi 8, dragdrop 3, ordering 2.
Difficulty mix: easy 25 %, medium 50 %, hard 25 %.
Other batches of this domain, written at the same time: `encc-1a-` (other objectives).
Check: `CERT=encc npx tsx factory/validate.ts --prefix encc-1b-` → `0 problem(s)`.

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Types: `single` (4 options), `multi` ("Choose two."/"Choose three.", 5 options for two answers, 6 for three), `dragdrop` (matching) and `ordering`, all scored all or nothing: no per-element scoring NOTE. Model files for `dragdrop` and `ordering`: grep `type: dragdrop` / `type: ordering` in `content/aif-c01/questions/` (format only). Use exhibits (```` ```text ```` blocks: `show` output, configuration, logs, command or tool output, code) in about a third of the questions where the topic allows, as BRIEF-CISCO rule 5–6 says.

Read `factory/reports/A-encc.md` first (facts checked, doubts, points for the writers) and the names and versions of `factory/reports/R-cisco-23.md`. ENSDWI teaches SD-WAN, ENCOR and ENARSI teach BGP, OSPF and IPsec, ENSLD the private connections to the cloud (grep `content/{ensdwi,encor,enarsi,ensld}/`): stay on the connection to a cloud, a SaaS or a secure internet gateway, and do not copy their text or their questions. Take the tunnel parameters, limits and behavior of the cloud side from the provider's page, the IOS XE syntax from the 17.x guides, with strong algorithms only (no 3DES, MD5 or DH group 2). Give in the stem or exhibit every provider value that decides. A configuration that spans the two ends must agree on both (addresses, ASN, keys, proposals). If a site refuses access, don't work around it: use another accepted source and note it.

Current names and retired products: last bullet of `factory/profiles/encc.md`. Verify facts on the Cisco documentation and the standards named in factory/BRIEF-CISCO.md rule 2 (www.cisco.com, developer.cisco.com, documentation.meraki.com, RFCs, IEEE, docs.ansible.com) and the additional sources of its section "Other Cisco certifications" (hosts accepted by `lib/vendors.ts`, cisco entry) with WebFetch (today is 2026-12-22); before writing questions, grep the stems already in `content/encc/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).
