# QZ-cbrfir-44-file-triage-binaries

10 questions: 6 `single` (1-5, 8), 2 `multi` (6 with two answers, 10 with three), 1 `ordering` (7), 1 `dragdrop` (9). Objectives: 4.4.1 (1, 5, 6), 4.5.1 (2, 3, 4, 7, 8, 9, 10). The correct answer is strictly the longest option in 0 of 6 `single` (question 2: four equal lengths).

## Checks made on harmless programs written for this quiz

Tools: binutils 2.42, UPX 4.2.2, `file`, Python 3, GCC 13.3.

- Question 2: `strings` and `strings -n 3` run on a file that contains `cmd` between non-printable bytes.
- Question 3: the bytes were composed by hand from the PE format page and printed with `od`. It is not a working program.
- Question 4: the script was run; a Bash script named `budget.pdf` gives `ok`.
- Question 5: `file` and `strings` run on a ZIP container with the same member names. Dates and sizes in the exhibit are invented.
- Question 7: the whole sequence was performed. On the packed file, `-d` and `-D` both show nothing. After `upx -d`, the loop, the address of the input and the encoded bytes are found. The exhibit leaves out the UPX banner.
- Question 8: real disassembly, without the instruction bytes and with some instructions left out; the comments after `#` are rewritten. The program was run with six combinations of argument and file: only `sync` with the file present reaches the name lookup.
- Question 9: the four loops come from compiled C functions; only the page of the addresses is changed.
- Question 10: both files were built, and they differ in one byte only. Hashes are real and shortened. Sizes and the offset are real.

## Doubts and unverified facts

- Question 6: the table is invented. The entropy of `sync.exe` (1.01) agrees with 92 % of zeros and about 7.6 bits per byte for the rest. The ATT&CK page describes packing, but does not mention section names, imports or legitimate use. These signs rest on chapter 44 and on the exhibit.
- Question 8: the strcmp page refers to memcmp(3) for its return value, which was read there. The stem gives the meaning of both return values.
- Question 9: the objdump page names the AT&T and Intel modes, but does not describe the order of the operands. This rests on the chapter and on the compiled functions.
- Question 5: no accepted page describes the extraction of a VBA project with a tool, so no tool is named.
- SP 800-86 was read as text extracted from the PDF returned by WebFetch.
- Nearest mock-exam questions, with a different decision: `cbrfir-4b-bin-time-check` (question 8), `cbrfir-4b-bin-no-section-headers` (question 7), `cbrfir-1b-packed-section-table` (question 6).

## Chapter to complete / correct

No error found in `44-file-triage-binaries`, and none in the mock-exam questions of 4.4.1 and 4.5.1. Suggested additions:

- `44-file-triage-binaries`, section `triage-script`, "High entropy means compressed **or** encrypted: normal for a JPEG or a ZIP, unusual for the whole of an executable.": add that the entropy of a whole executable can mislead in both directions (compressed resources raise it, added zeros lower it), so it is measured on the sections marked as executable. Sources: https://attack.mitre.org/techniques/T1027/001/ (binary padding, page cited by the bank, not opened again for this quiz) and https://learn.microsoft.com/en-us/windows/win32/debug/pe-format (section flags).
- `44-file-triage-binaries`, section `packed-binaries`, "it has no section headers, `objdump -h` prints an empty list and `objdump -d` shows **nothing**.": add that `-D` shows nothing either, because it also works with sections. Tested with binutils 2.42; option text: https://man7.org/linux/man-pages/man1/objdump.1.html
- `44-file-triage-binaries`, section `magic-numbers`, "`plan.docm` matches its type, and `file` says nothing about macros.": add that the members of the container are normally compressed, so `strings` on the whole document does not show the macro code. Source: https://docs.python.org/3/library/zipfile.html
- `44-file-triage-binaries`, section `strings`, "`strings` prints sequences of at least **4** printable characters by default.": add that shorter texts need `-n 3`. Source: https://man7.org/linux/man-pages/man1/strings.1.html
