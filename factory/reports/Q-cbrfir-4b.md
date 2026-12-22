# Q-cbrfir-4b — 60 questions, objectives 4.3.1 (20), 4.4.1 (20), 4.5.1 (20)

Types: 44 single, 10 multi, 4 dragdrop, 2 ordering. Difficulty: 15 easy, 30 medium, 15 hard (5 / 10 / 5 per objective). 31 questions have an exhibit.
`CERT=cbrfir npx tsx factory/validate.ts --prefix cbrfir-4b-`: 60 files, 0 problem(s). `content:validate` with the same prefix: 0 problem(s), 0 warning(s).
Correct option strictly the longest: 12 of 44 single questions. Position of the correct option: 11 / 11 / 11 / 11.

## Checks

- **Run on harmless programs written for this task** (binutils 2.42, UPX 4.2.2, `file` 5.45, Python 3): disassembly extracts, constants, addresses and section headers of the `bin-` questions, empty `objdump -h` and `-d` on an ELF packed with UPX, `format not recognized` on raw bytes, `od -x` word order, extraction with `dd skip=79`, `objdump -p` of a DLL, JAR and ISO detection, member names visible in an encrypted ZIP. Extracts are shortened and file names changed.
- **Display filters run in TShark 4.2.2** on a synthetic capture: conversation filters, precedence of `and` / `or`, exclusion, DNS reply codes, ICMP data length, refusal of `host …`. The filters on SMB2, TXT queries and `http.content_length` were only checked for syntax; the behavior of `!=` before 3.6 comes from the Wireshark guide.
- **Composed by hand**: all flow records (generic columns), the beacon and ICMP tables, the relationship file of `file-remote-template`, the triage lists, the HTTP response, `readelf -h` of the ARM program (field names from a real output).
- `www.cisco.com`: one page (Flexible NetFlow guide 17.x), no refusal.
- SP 800-86 was read in the text copy already downloaded by C-cbrfir-7, not fetched again.

## Near-duplicates avoided

Five first drafts were replaced after comparison with `cbrfir-2b-` and `cbrfir-2c-`, written at the same time (SSH on 443, NAT lookup, Sigcheck without upload, flow patterns matching, port states), and one after comparison with `cbrfir-3a-cor-spoofed-flood`. Still close, with a different decision: `net-nxdomain-then-answer` (next step) and `cbrfir-2b-net-dga-names` (recognition).

## Doubts

- WebFetch returned summaries of long pages. The Flexible NetFlow guide shows 15 s and 1,800 s in an example output; the questions state the timeout in the stem and do not call it a default.
- Flag values: the questions use only the sum of the flag bits. The conclusion "an 88 MB upload needs answers" (`net-one-direction-only`) is a deduction from TCP, not a sentence of a source.
- `file-signature-hash-mismatch`: the page of `Get-AuthenticodeSignature` does not list its status values, so the stem describes the result in words and names no value.
- `file-encrypted-archive`: names are visible in the classic ZIP encryption tested here. The explanation says "of this archive", because other formats can hide names.
- The manifest `Main-Class` and decompiling (`file-java-archive`) have no accepted Oracle page; the references cover the format only.
- `file-dll-not-started` names `rundll32.exe` as one possible host process, for the analysis side only; no command is given.

## Chapter to complete / correct

No contradiction with chapters 43 and 44. Points tested here that are missing:

- `44-file-triage-binaries`, section `objdump-options`, row "Format-specific headers: PE imports and time stamp, ELF needed libraries": add that `ldd` must not be used on an untrusted file and that `objdump -p file | grep NEEDED` replaces it (https://man7.org/linux/man-pages/man1/ldd.1.html).
- `44`, section `magic-numbers`, sentence "`od` or `hexdump` shows the bytes.": add that `od -x` prints two-byte numbers in the byte order of the station, so `4d 5a` appears as `5a4d` (https://man7.org/linux/man-pages/man1/od.1.html).
- `44`, section `next-step`, row "Archive, encrypted with a password … the content cannot be judged from outside": the member names can still be visible in a ZIP archive.
- `44`, section `next-step`: add rows for a DLL (cannot be run directly, https://learn.microsoft.com/en-us/windows/win32/debug/pe-format), binary padding (https://attack.mitre.org/techniques/T1027/001/), an external template in a document without macros (https://attack.mitre.org/techniques/T1221/), a disk image or shortcut (https://attack.mitre.org/techniques/T1553/005/, https://learn.microsoft.com/en-us/windows/win32/shell/links) and the right-to-left override (https://attack.mitre.org/techniques/T1036/002/).
- `44`, section `read-disassembly`: add that constants are stored with the lowest byte first (addresses, ports and text built from constants) and how to convert a file offset to an address with `objdump -h`.
- `43-netflow-wireshark`, section `reading-flow-records`, "One direction per record.": add that the return path can pass a device that does not export, and that two exporters on the path report the same session twice (https://www.rfc-editor.org/rfc/rfc3954.html).
- `43`, section `malicious-flow-patterns`: add ICMP used as a channel, with replies that do not return the data of the request (https://www.rfc-editor.org/rfc/rfc792.html, https://attack.mitre.org/techniques/T1095/).
