# Task C-sdsi-1 — role COURSE, certification SDSI (professional)

Read `factory/BRIEF.md`, then `factory/BRIEF-CISCO.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role COURSE), `factory/profiles/sdsi.md`, `content/sdsi/objectives.yaml` and `content/sdsi/course/course.yaml` (chapter titles).

Write these chapters, **in English only** (`content/sdsi/course/chapters/<id>.en.md`, no `.fr.md`):

- `00-getting-started` — objectives: (none: exam format, how to read questions, confusing pairs, study plan — model: content/az-900/course/chapters/00-getting-started.*, adapted to this exam using factory/profiles/sdsi.md)
- `11-design-method-endpoints` — objectives: 1.1.1
- `12-identity-continuous-trust` — objectives: 1.1.2
- `13-email-threats` — objectives: 1.1.3

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts sdsi 00-getting-started 11-design-method-endpoints 12-identity-continuous-trust 13-email-threats`

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

This is a security design course: for each approach say which requirement it meets, what it doesn't protect, its limits and its failure modes, with a decision table and one worked example (requirements, options, choice, why the others fail a stated requirement). No device configuration and no command line; a short policy or pipeline extract only when it can be read without knowing a product.

Read `factory/reports/A-sdsi.md` first (facts checked, doubts, which chapter owns a shared subject) and the names, versions, standards and retired products of `factory/reports/R-cisco-25.md` (quotes marked [WF] or [WS]: check them on the page). SCOR, SISE, SNCF, SSCA and CBRCOR teach how the functions work and how to configure them, ENSLD how to design a network (grep `content/{scor,sise,sncf,ssca,cbrcor,ensld}/`): stay on the choice, the change and the next step in a design, and do not copy their text or their questions. A stem states the business and technical requirements; the right answer meets all of them, and each wrong one fails a requirement that the stem states, not a preference. Technologies first: name a Cisco product only as the means that meets a need, without a version, a licence or a price. Compliance: which text applies to which situation, never a date, an article number or a fine. Defensive content only: no working exploit, prompt injection or phishing material. If a site refuses access, don't work around it: use another accepted source and note it.

Current names and retired products: last bullet of `factory/profiles/sdsi.md`. Verify facts on the Cisco documentation and the standards named in factory/BRIEF-CISCO.md rule 2 (www.cisco.com, developer.cisco.com, documentation.meraki.com, RFCs, IEEE, docs.ansible.com) and the additional sources of its section "Other Cisco certifications" (hosts accepted by `lib/vendors.ts`, cisco entry) with WebFetch (today is 2026-12-22); before writing questions, grep the stems already in `content/sdsi/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).
