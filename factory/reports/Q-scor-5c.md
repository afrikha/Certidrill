# Q-scor-5c — questions report (2026-12-15)

69 standalone questions in `content/scor/questions/endpoint/`, prefix `scor-5c-`, English only, all `status: draft`.

| Objective | Count | single | multi | dragdrop | ordering |
| --- | --- | --- | --- | --- | --- |
| 5.5.1 (`scor-5c-se-*`) | 23 | 17 | 4 | 1 | 1 |
| 5.6.1 (`scor-5c-ev-*`) | 23 | 16 | 4 | 2 | 1 |
| 5.7.1 (`scor-5c-etd-*`) | 23 | 17 | 4 | 2 | 0 |

Difficulty 17 / 35 / 17 (1 / 2 / 3). Correct single answers spread a 12, b 13, c 13, d 12. 22 questions have exhibits.

Checks: `CERT=scor npx tsx factory/validate.ts --prefix scor-5c-` gives 69 files, 0 problem(s). `npm run content:validate -- --cert scor --prefix scor-5c-` gives 0 problem(s), 0 warning(s). Every reference URL answered 200 on 2026-12-15.

## Sources (fetched 2026-12-15)

- Secure Endpoint User Guide (PDF, docs.amp.cisco.com, dated 2026-09-07, 4.9 MB, converted to text). All 5.5.1 and 5.6.1 facts come from it, and all 46 of those questions cite it.
- Cisco Secure Email Threat Defense User Guide (docs.cmd.cisco.com, all 128 pages from the TOC, build 2026-12-01). Each 5.7.1 question cites the specific pages it relies on, titled as the page `<title>`.

## Choices and doubts

- **Exhibits.** No exhibit copies a console or command-output layout. They are policy-setting summaries, analyst notes, IP lists, URL lists, message headers and requirement lists. Two follow layouts the guides show: the IP list follows the guide's IP list example (one entry per line, `address:port`), and the headers follow the guide's `header: value` form for `X-CSE-Verdict` / `X-CSE-Confidence`. Secure Endpoint event fields are described in prose notes, not as console output.
- **Files conviction mode.** The guide only names Audit; the other value is not stated (C-scor-6 doubt). No exhibit or option shows a value for it.
- **Device flow correlation names.** The PDF spacing of names such as "CnC.Host.MediumRisk" is doubtful. Only `DFC.CustomIPList` is quoted; the medium-risk command-and-control detection is described in prose.
- **IP list example.** Cisco's `192.168.1.0/23` example is not on a /23 boundary. The question uses `10.20.0.0/23` (10.20.0.0–10.20.1.255) instead; the arithmetic was checked.
- **ETHOS.** The guide says it is not supported from Windows connector 8.6.0. It appears only as a wrong option.
- **Legitimate application that triggers an IOC.** Both Allowed Applications (guide, Threat Descriptions) and an IOC exclusion (guide, Exclusions) are documented. The stem says the IOC must stay active for other applications, which makes Allowed Applications the only answer.
- **ETD Read mode and EML download.** The guide contradicts itself on this (C-scor-6 doubt). No question tests it. The roles question uses only the User Roles table, where EML download belongs to super-admin and admin.
- **ETD SEG header in Gateway Mode.** The Gateway Mail Flow page mentions adjusting a "SEG header", while the Secondary Gateway page requires `X-CSE-ClientIP`. So that the answer stays unambiguous, the Secondary Gateway question does not offer `X-IronPort-RemoteIP` as an option.
- **ETD Suspect verdict.** The guide says it applies "when Suspect verdict is enabled for your business". Questions describe only the documented behaviour (medium confidence, delivered to the inbox in Gateway Mode, no action in Supplemental, not recommended for automatic quarantine).
- **Overlap with the chapter.** Chapter 53 says "clean 1 week". The guide says 7 days in three places and 1 week in the Cache section. These agree; questions use the Cache section wording.
- No fact listed as contradictory or retired in `factory/cisco4-pipeline.md` is used by a correct answer.
