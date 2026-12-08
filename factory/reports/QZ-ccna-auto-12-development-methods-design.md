# QZ-ccna-auto-12-development-methods-design — report

File: `content/ccna-auto/quizzes/12-development-methods-design.yaml`, 10 questions, English only.
`npx tsx factory/check-quiz.ts ccna-auto 12-development-methods-design` → 0 problem(s), 0 warning(s) (run before and after the candidate reread).

## Content

| # | Objective | Diff. | Type | Decision tested |
|---|---|---|---|---|
| 1 | 1.6.1 | 1 | single | MVC view produces HTML and CSV outputs |
| 2 | 1.3.1 | 1 | single | Tests as living documentation (TDD benefit) |
| 3 | 1.5.1 | 2 | single | Modules: separate files for parallel work and separate namespaces (`parse()` clash) |
| 4 | 1.4.1 | 2 | ordering | Order of the Scrum events in a sprint (review before retrospective) |
| 5 | 1.3.1 | 2 | single | Green step wrote more than the failing test needed |
| 6 | 1.4.1 | 3 | dragdrop | Descriptions matched to waterfall / agile / lean (value stream, reuse allowed) |
| 7 | 1.3.1 | 3 | single | `assertTrue(x, expected)` passes in the red step: `msg` argument trap |
| 8 | 1.5.1 | 3 | multi (2 of 5) | Encapsulation of an API client class; underscore is not privacy; one token per instance |
| 9 | 1.6.1 | 3 | single | Slow observer delays the next one: the subject notifies in sequence |
| 10 | 1.6.1 | 3 | multi (3 of 6) | MVC + Observer code: rule in the model, model does not import the view, one-to-many refresh |

## Checks

- Python behaviour of Q7 run locally: the exhibit's test passes with `assertTrue` (output `Ran 1 test` / `OK` as shown) and fails with `assertEqual`.
- Pages fetched on 2026-12-08: docs.python.org `unittest` (signature `assertTrue(expr, msg=None)`), `9. Classes` (no private instance variables, underscore convention), `6. Modules` (separate namespaces, reuse); learn.microsoft.com `What is Scrum?`, `What is Kanban?`, `Observer design pattern` (order of notification not defined), `Overview of ASP.NET Core MVC` (view and controller depend on the model, not the other way round); the Cisco white paper "Agile Product Development at Cisco" (waterfall described as sequential, late testing; text extracted locally because WebFetch could not read the PDF); dora.dev "Visibility of work in the value stream" (value stream mapping, lean product management).

## Doubts and points for the reviewer

- **Lean source.** No page on the accepted hosts states the seven lean principles named in the chapter (Poppendieck). Q6 relies only on value stream mapping and waiting as waste, supported by the DORA page. The Cisco white paper does not mention lean.
- **Scrum event order.** The Microsoft "What is Scrum?" page lists the review and then the retrospective "at the end of the sprint" without saying "in this order"; the chapter and the Scrum Guide put the review first. The Scrum Guide (scrumguides.org) is not an accepted host.
- **Sprint length.** The Microsoft page says sprints are "typically one-to-four weeks"; the chapter says "one month or less" (Scrum Guide wording). They agree, but a reference to the Scrum Guide cannot be given.
- **TDD references.** No accepted-host page describes TDD itself (red, green, refactor); Q2 and Q5 cite the `unittest` page, as the mock-exam questions do. The TDD rules come from the chapter.
- **Fictional service (Q8).** The `/api/login` and `/api/devices` paths and the `X-Auth-Token` header belong to an explicitly in-house, fictional inventory service, not to a Cisco API; only the `requests` calls (`post`, `get`, `auth=`, `headers=`, `timeout=`, `raise_for_status()`, `json()`) are real.
- **Overlap with the mock exam.** Q10 options a and e touch decisions that also appear in the mock (`ccnaauto-1b-mvc-rule-placement`, `ccnaauto-1b-obs-add-observer`), but they are tested here through code reading and combined with new traps (option b, the model importing the view). Q6 target t2 is close to the situation of `ccnaauto-1b-wf-late-defect`, in a matching format. The similarity check passes.
- No error found in the chapter or in the mock-exam questions read for 1.3.1–1.6.1.
