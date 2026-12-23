# QZ-cbrcor-43-data-formats-bash: quiz of chapter 43 (objectives 4.4.1, 4.10.1)

10 questions: 6 single (1-6), 2 multi (7, 10), 1 dragdrop (8), 1 ordering (9). Difficulty 1, 1, 2, 2, 2, then 3. Objective 4.4.1: 1, 3, 4, 8, 10. Objective 4.10.1: 2, 5, 6, 7, 9. The correct answer is the longest option in 0 of 6 single questions.
Check: `npx tsx factory/check-quiz.ts cbrcor 43-data-formats-bash`: 0 problem(s), 0 warning(s).

## Overlap with the mock exam

The 14 questions `cbrcor-4b-fmt-*` and the 17 questions `cbrcor-4d-sh-*` were read first. Nearest pairs, with the difference:

- 03 and `fmt-formula-in-export`: here a value read as HTML by a browser, not a formula in a spreadsheet, and the value must stay visible.
- 04 and `fmt-json-types`: here the absent field against `null` in a Python condition.
- 05 and `sh-variable-one-command`: here the choice is who receives a token, not the value displayed.
- 06 and `sh-hash-still-valid`: here a hash recorded too late, on a file already emptied by `>`.
- 08 and `fmt-shifted-record`, `fmt-rows-are-not-incidents`: here the step responsible for each loss in a chain of conversions.
- 10 and `fmt-shifted-record`: here the effect of a quoted comma on `awk` totals. The file itself is correct.

## Commands run

Scripts and commands of 1, 2, 4, 5, 6, 7, 9 and 10 were extracted from the YAML file and run (Bash 5.2, jq 1.7, curl 8.5, Python 3.13, mawk), distractors included. Paths of 6 were changed to a scratch folder.

- 07: run with a closed local port for the failure and a local file for the normal case. In the exhibit, the host name and the delay of the curl message were changed.
- 08: XML to JSON to CSV run in Python with the same two faults. CSV opened in LibreOffice: `91` and scientific notation. The form `1.00002E+16` follows the Microsoft page on Excel; it was not displayed by Excel itself.
- 09: all the orders that start with the file were tried on seven data sets. Only the expected order is always right.
- 03: only `html.escape` was run. The display in a browser was not tested.

## Sources read

All opened with WebFetch: RFC 4180, RFC 8259, Python 3.15 (csv, html, built-in types), OWASP XSS prevention, Microsoft Support (leading zeros and large numbers), man7.org (bash, uniq, sort, cut, sha256sum, awk). The answers are summaries of the pages, some parts of `bash(1)` were not reached: `set -u` was checked by running it.

## Doubts

- `www.gnu.org/software/bash/manual/` answered 429 (too many requests) at each try: `bash(1)` on man7.org is cited instead.
- 04: the meanings of `null`, `""` and no field are defined in the exhibit. They come from no standard.
- 10: `$NF` is not in the chapter. The option explains it ("the last field").
- 07: `[ -s file ]` is not in the chapter either. Its meaning is given only in the explanation. See the proposal below.
- `AGENTS.md`, imported by `CLAUDE.md`, is not in the repository folder: it could not be read.

## Chapter to complete / correct

Chapter `43-data-formats-bash`. No contradiction with the quiz. Proposed additions:

- Section `bash-pipelines`, sentence "So `grep` can find nothing, or fail, while `grep ... | sort` still returns 0.": add "`set -e` doesn't see this failure either. Before a script replaces a file, use `set -o pipefail` or test that the new file isn't empty with `[ -s new.txt ]`." Source: https://man7.org/linux/man-pages/man1/bash.1.html (question 7)
- Section `bash-pipelines`, sentence "`uniq` only merges **adjacent** lines, which is why `sort` comes first.": add "To count different hosts per destination, make the pairs unique with `sort -u` first, then keep the destination and sort again." Source: https://man7.org/linux/man-pages/man1/uniq.1.html (question 9)
- Section `choose-convert`, sentence "CSV also loses types, so `007` may become `7` in a spreadsheet and a long identifier may be rounded.": add "Excel keeps 15 significant digits." Source: https://support.microsoft.com/en-us/office/keeping-leading-zeros-and-large-numbers-1bf7b935-36e1-4985-842f-5dfa51f85fe7 (question 8)

No error found in the mock-exam questions of these two objectives.
