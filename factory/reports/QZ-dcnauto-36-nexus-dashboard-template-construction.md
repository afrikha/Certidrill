# QZ-dcnauto-36-nexus-dashboard-template-construction — end-of-chapter quiz, 300-635 DCNAUTO v2.0, objective 3.5.1

Date: 2026-12-22. File: `content/dcnauto/quizzes/36-nexus-dashboard-template-construction.yaml`, 10 questions: single 6, multi 2, dragdrop 1, ordering 1. Difficulty 1, 1, 2, 2, 2, then 3 for the five others.

- Check: `npx tsx factory/check-quiz.ts dcnauto 36-nexus-dashboard-template-construction` → 0 problem(s), 0 warning(s).
- The correct option is never strictly the longest in the 6 `single` questions.

## Source

Nexus Dashboard 4.3.1 article on the template library, read three times with WebFetch, which answers with summaries and short quotes. No access refused.

The generated configurations (questions 6, 9 and 10) were worked out by hand from the documented syntax. No template was validated or launched in Nexus Dashboard.

## Doubts

1. Question 3: that a misspelled NX-OS keyword passes the validation comes from chapter 36. The article describes errors and warnings, but does not say that the commands are not checked.
2. Question 6: `evalscript` with a variable assigned earlier in the same loop combines two documented forms (assignment from a loop variable, `evalscript` with a template variable); the article has no example of both together.
3. Question 7: the summary marks the mapping between meta properties and types as partly inferred, because the table is garbled in the extraction. It agrees with chapter 36 (`maxPort` and `maxSlot` for interfaces, `decimalLength` for `float`).
4. Question 8: `@p` outside its loop is a fault according to chapter 36; the article only shows it inside `foreach`.
5. Question 9: the order of the commands follows the place of the `<substitute …>` tags, as in the article's example, which has one base template. Two base templates in reverse order of `imports` is a deduction.
6. Question 10: the article says that a value of the wrong type is not assigned. That the variable then keeps the value entered is a deduction. The mock-exam question `dcnauto-3d-nt-assign-wrong-type` tests the same rule; the quiz question tests its result after a choice between branches.

Avoided: annotations, Python template code, default state of template creation, position of the Template In-Use Override check box, `else` after a simple `if`, member access in a loop on an array of structures.

## Chapter to complete / correct

- `36-nexus-dashboard-template-construction`, section structure: the first template has `if($$EDGE_PORT$$ == "true"){` without an `else`. Already reported by Q-dcnauto-3d and still present; adding an empty `else` is the safe form. Source: https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/managing-template-library-lan.html
- Same chapter, section reuse-python: "The base template is named in `imports`, and `substitute` marks the place of its content". It could say that the order of the names in `imports` does not decide the order of the commands. Same source, with the reservation of doubt 5.
- Mock-exam questions of 3.5.1: no error found.
