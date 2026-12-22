# QZ-cbrfir-16-analysis-tools

10 questions: 7 `single`, 1 `dragdrop`, 1 `ordering`, 1 `multi` (three answers). Objectives: 1.6.1 (2, 8), 1.6.2 (1, 5, 6), 1.6.3 (4, 7, 9), 1.6.4 (3, 10). The correct answer is the longest option in 2 of 7 `single` (1, tied; 8, all equal).

## Checks made

- Question 4: the first bytes for each key were computed from one plain header. The counts and offsets of `4d 5a` are invented but possible in 94 KB.
- Question 5: the layout and the conditional jump were compared with real radare2 5.5.0 and objdump output on a harmless function. The addresses and the wrong C-like line are invented. No tool was seen making this precise error.
- Question 7: the message "not packed by UPX" was seen with UPX 4.2.2.
- Question 8: section headers, sizes and the four offsets computed by script. Field layout read on the PE format page.
- Question 9: the function was assembled (addresses and jump verified), and the block was encoded by script. The first five bytes give `relay`.
- Question 10: Volatility 3 was not run. Column names, the hyphen for an unreadable value and the N/A note come from the documented source code of the plugins. The extracts are condensed.

## Doubts and unverified facts

- HxD, Ghidra, edb-debugger, xortool and XORBruteForcer: no readable accepted page (known point of the pipeline). Only their general role is used. Questions 4 and 9 speak of "a script" for the one-byte key search.
- Question 5: the radare2 book describes `pdc` as an approximate view, but does not say that a decompiler can be wrong. This rests on the chapter ("can be wrong") and on the exhibit.
- Question 7: no page describes the whole procedure (run, save from memory, register, disassemble). The stem gives the facts that fix the order.
- SP 800-86 was read as text extracted from the PDF returned by WebFetch.
- Question 10 is near `cbrfir-2c-vol-add-page-file` (unreadable memory) and `cbrfir-2a-fl-malfind-priority` (executable regions). The decision is different: which sentences the evidence supports.

## Chapter to complete / correct

No error found in `16-analysis-tools`. Suggested additions:

- Section `deobfuscation-tools`, "If nothing makes sense, try another frequent byte, a longer maximum key length, or accept that the data is encrypted by something else": add the case of a key that changes at each byte (rolling key). The one-byte and repeating-key tools fail, and the series is read in the decoding function. Source: https://attack.mitre.org/techniques/T1027/013/ (rolling and rotating XOR keys in the procedure examples).
- Section `deobfuscation-tools`, table row "XORBruteForcer ... can search the results for a word": add that a very short search word gives matches by chance, so the candidate is checked at offset 0 and on readable text. Source for the expected structure: https://learn.microsoft.com/en-us/windows/win32/debug/pe-format
- Section `hex-editors`, "Find data added after the normal end of a file": add how to find the end of an unsigned Windows executable (PointerToRawData plus SizeOfRawData of the last section, not VirtualSize). Same source. Question 8 gives the fields in an exhibit, so it does not depend on this addition.
- Section `memory-forensics-tools`, "A memory image is captured while the system keeps running, so parts of it may be inconsistent": add that a matching hash proves the copy is identical to the image, not that the image shows one instant. Source: https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-86.pdf (sections 4.2 and 5.2.1).
