# QZ-dcnauto-22-jinja2-templates — quiz of chapter 22 (2.2.1), 2026-12-22

`content/dcnauto/quizzes/22-jinja2-templates.yaml`: 10 questions (5 single, 3 multi, 1 dragdrop, 1 ordering). `npx tsx factory/check-quiz.ts dcnauto 22-jinja2-templates`: 0 problem(s), 0 warning(s). The correct answer is the longest option in 0 of the 5 `single` questions.

## Run and read

- Jinja 3.1.6: every template of the quiz was rendered with the data of its question, with the right and the wrong options that can be run. The ordering question was checked over all the permutations of the filters: only one gives `90,310,1000`.
- Question 08 (`nxos_config`): run with ansible-core and `cisco.nxos` 14.1.0 against a simulated NX-API server. The indentation part is confirmed: `changed` with the wrong indentation, `ok` with `lstrip_blocks: true` and `description`. The simulated server stores the abbreviation as sent, so the `desc` part rests on the module page ("Abbreviated commands are NOT idempotent"), not on a run.
- Read with WebFetch: the references of the quiz. The Jinja page was read to character 100,000 of 127,005 through a page summariser.

## Doubts

- Question 05: the guide says that a list without a keyword replaces the current list. The three commands were not sent to a switch.
- Question 08: `trim_blocks: false` in the template task would also correct the indentation, with empty lines in the file. It is therefore not among the options.

## Chapter to complete / correct

No error found in chapter 22 or in the mock-exam questions of 2.2.1. Points used by the quiz and only implied in the chapter `22-jinja2-templates`; source for all: https://jinja.palletsprojects.com/en/stable/templates/

- Section `filters`, after "A filter takes the value on its left. Several filters run from left to right.": add `map("int")`, which applies a filter to each item, and say that `sort` on text sorts character by character (the ordering question explains `map("int")` in its stem).
- Section `conditionals`, table row "The key exists | `s.vpc is defined`": add that a key with a null value is defined and prints `None`, and that `length` on a text counts its characters.
- Section `loops-nx-os`, sentence "A variable changed with `set` inside a loop loses its value when the iteration ends.": add that an `if` block has no scope of its own.

## Access

No site refused access.
