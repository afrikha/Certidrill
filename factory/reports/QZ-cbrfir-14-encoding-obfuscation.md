# QZ-cbrfir-14-encoding-obfuscation — quiz of chapter 14 (objective 1.4.1)

File: `content/cbrfir/quizzes/14-encoding-obfuscation.yaml`. 10 questions: 6 single, 2 multi, 1 dragdrop, 1 ordering; difficulty 1, 1, 2, 2, 2, then 3 five times. `npx tsx factory/check-quiz.ts cbrfir 14-encoding-obfuscation`: 0 problem(s), 0 warning(s). The correct answer is the longest option in 0 of 6 single questions.

## Checks

- Base64 values, hex dumps, XOR keys, sizes and entropy values are computed by script and decoded back from the finished file. They decode to harmless text (`whoami /groups`, `https://files.example.net/up`, `http://192.0.2.44/inv`).
- Pages read: RFC 4648, RFC 1952, ATT&CK T1027.002, T1027.013, T1027.014 and T1140, about_PowerShell_exe, Sysmon, PE Format, NIST SP 800-83 (2005) and SP 800-86 (text extracted from the PDF files returned by WebFetch). No page of www.cisco.com was needed.
- The 19 mock-exam questions of 1.4.1 and the XOR, UPX and UTF-16 questions of 1.6.2, 1.6.3, 1.6.4, 2.4.1 and 4.5.1 were read to avoid the same decisions.

## Doubts

- **q05**: "about 6 bits per byte" is a calculation (64 symbols = 6 bits, confirmed on random data), not a sentence of a cited page. The 7.2 threshold belongs to the scenario and is not a published limit.
- **q06**: the comparison table is invented. Polymorphic and metamorphic are separated only by the withdrawn 2005 edition of SP 800-83, so the options describe the mechanism and the words appear only in the explanation.
- **q07**: the order of the four decoding steps is forced by the build script. The first step (hash, working copy) rests on SP 800-86.
- **q10**: no page read says that an AES key stays in the memory of a process; the question says that the image "must be searched", not that the key is there. It is near `cbrfir-1c-xor-tool-against-aes` (key read in memory during a laboratory run), but here the laboratory run cannot work and the evidence is the memory image of the host.

## Chapter to complete / correct

No error found in chapter `14-encoding-obfuscation` or in the mock-exam questions of 1.4.1. Optional additions:

- Section `xor`, sentence "The pattern `4b 37 91 2e` repeats every four bytes: a four-byte key.": add that a line of the dump starts with the first byte of the key only if its offset is a multiple of the key length (tested by q09; calculation). Source for XOR and keys in general: https://attack.mitre.org/techniques/T1027/013/
- Section `xor`, sentence "A byte equal to zero becomes the key itself (`00 XOR k = k`).": add that UTF-16LE text encoded with a one-byte key shows the key in every second byte (tested by q08; calculation). Source for UTF-16LE in PowerShell: https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_powershell_exe?view=powershell-5.1
