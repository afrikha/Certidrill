# QZ-cbrfir-15-yara-rules — 10 questions, objective 1.5.1

Types: 5 single (1 to 5), 1 dragdrop (6), 3 multi (7, 8, 10), 1 ordering (9). Difficulty: 1, 1, 2, 2, 2, then 3. `npx tsx factory/check-quiz.ts cbrfir 15-yara-rules`: 0 problem(s), 0 warning(s). The correct answer is the longest option in 0 of 5 single questions.

## Checks

- The rules, strings and conditions of questions 2, 3, 6, 7, 8, 9 and 10 were run on harmless test data with yara-python 4.5.4; the answer keys are the results obtained. YARA-X gave the same results for questions 6 to 10 (not run for 2 and 3). The hex dumps are computed by script.
- Pages read: YARA documentation (writing rules, command line, PE module, first page), about_PowerShell_exe on Microsoft Learn, ATT&CK T1027.002. No page of www.cisco.com was needed.
- The command output of question 5 was not run: its layout is the one of the chapter and of Q-cbrfir-1b. The two hashes are invented and shortened.

## Doubts

- No fact left unverified. No question depends on a point listed as unsettled in `factory/cisco9-pipeline.md`.
- The "stable" pages of the YARA documentation show version 4.4.0 according to the reports C-cbrfir-2 and Q-cbrfir-1b; the titles are cited without the version.
- Question 10 (choose a condition from a table of files) uses the same kind of exhibit as the mock-exam question `cbrfir-1b-evaluate-of-expression`. The decision is different: compare five conditions, with the precedence of `and` over `or`.

## Chapter to complete / correct

Chapter `15-yara-rules`: nothing wrong found. One optional addition, used by question 8:

- Section `modifiers`, after the sentence "**`xor` handles one-byte keys only.** A four-byte key gives no match. `xor(0x01-0xff)` leaves out key `00`, hence the unencoded text.": say that `xor` is applied after every other modifier, so with `wide` the zero bytes are combined with the key too and show it after each character. Source: https://yara.readthedocs.io/en/stable/writingrules.html
