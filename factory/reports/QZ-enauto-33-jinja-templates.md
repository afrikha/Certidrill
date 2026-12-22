# QZ-enauto-33-jinja-templates — report (2026-12-22)

10 questions, objective 3.3.1, all `draft`. Positions 1–5: `single`. Positions 6–10: dragdrop, ordering, single, multi (two), multi (three). `check-quiz.ts enauto 33-jinja-templates`: 0 problem(s), 0 warning(s).

## Checks

- Sources: Template Designer Documentation and API of Jinja (stable, 3.1.x). Both pages were downloaded with curl and searched for the passages used (`dictsort`, `int`, `sort`, `loop.changed`, `DebugUndefined`); the first was also queried with WebFetch.
- Questions 5 to 10: the templates, data and results were extracted from the quiz file and rendered with Jinja2 3.1.6. Questions 2 to 4 were rendered from the same expressions, typed separately.
- Wrong options were rendered too for questions 2, 3, 4, 5, 7, 9 and 10. For question 10, only the combination b, d, f meets the three requirements among the combinations with one change per fault.
- No generated configuration was sent to a device.

## Points for the reviewer

- Question 4: the documentation says that `int` returns 0 when the conversion fails. That spaces and leading zeros are accepted was seen by running the filter, not read.
- Question 9: that an undefined argument doesn't trigger the default value of a macro parameter was seen by running the template, not read in the documentation. The rejection of ` ip access-group  in` by the switch is given in the stem.
- Closest mock-exam questions: `enauto-3c-import-context` (question 9: also an empty value printed by a macro, but another cause and other corrections), `enauto-3c-order-namespace-flag` (question 8: result of an incomplete correction), `enauto-3c-loop-changed-unsorted` (question 7: building the correct template), `enauto-3c-joined-commands` and `enauto-3c-voice-vlan-arithmetic` (question 10: two of its three faults).

## Left out on purpose

The Catalyst Center editor and template API sections of the chapter have no question: the mock exam already tests them in several questions, and the objective is about Jinja constructs. System variables and `include` paths of the editor (doubt 2 of `C-enauto-4.md`) aren't used.

## Chapter 33

- No error found in the parts used.
- Table of `undefined=`, `StrictUndefined`, "only the `defined` test and `default` are allowed": the Jinja API page says almost the same, but with Jinja2 3.1.6 the test `is none` doesn't raise an error either (it returns false). No question depends on it.
- Optional addition, section `reuse`: the default value of a macro parameter applies only when the argument is omitted. With the chapter's `access_port` macro, passing an undefined `p.voice` prints ` switchport voice vlan` without a number.
- Optional addition, section `filters`: `sort(attribute="...")` for a list of dictionaries, used by question 7. The chapter shows `sort` on simple values only.
- No mock-exam question of 3.3.1 was found wrong; they were read, not all rendered again.
