Topics 4.4 and 4.5 start from a file whose origin or purpose you don't know. Items show its distinguishing characteristics (extension, first bytes, hash, strings, sections, a few lines of `objdump` output) and ask what the file is, what the output proves and which step comes next. The files in this chapter are harmless demonstration programs, but the output is what `file`, `strings` and `objdump` print.

<!-- section: characteristics | objectives: 4.4.1 -->
## Characteristics that decide the next step

Work on a copy, never on the original evidence, and record the hash before you open anything. Then collect the characteristics from the cheapest to the most expensive:

| Characteristic | Question it answers | What it can't tell you |
| --- | --- | --- |
| Name, extension, path | What the user or the attacker wants you to believe; where it ran from | The real type: anyone can rename a file |
| Hash (SHA-256) | Is it exactly a file already known or already seen here? | Anything about a file nobody has seen; one changed byte gives another hash |
| Header (magic number) | What format the file really has | Whether it is malicious |
| Digital signature | Who signed it and whether it changed since | That the signer or the content is benign |
| Readable strings | Clues: paths, messages, hosts, function names | That the code uses them; nothing if they are encoded |
| Entropy, sections, imports | Is the content compressed or encrypted? Which functions can it call? | What it does at run time |
| Prevalence, age, parent process | Is it normal in this environment? | Intent |

NIST SP 800-86 gives the rule that 4.4 tests most: **rely on file headers, not file extensions**, to identify the content type. Headers can be altered too, but much less commonly.

A practical order: copy and hash, identify the type from the header, look up the hash, read the static clues, then detonate in a sandbox if the question is still open, and disassemble only if the sandbox leaves a gap that matters.

> **Exam trap.** An unknown hash is not a clean verdict. It means that nobody has classified this exact content, so the next step is analysis (static, then sandbox), not closing the case.

<!-- section: magic-numbers | objectives: 4.4.1 -->
## Magic numbers against extensions

| First bytes (hex) | ASCII | Real format |
| --- | --- | --- |
| `4D 5A` | `MZ` | MS-DOS stub: Windows executable or DLL (PE) |
| `7F 45 4C 46` | `.ELF` | ELF: Linux executable, library or object |
| `50 4B 03 04` | `PK..` | ZIP archive, and formats built on it: DOCX, DOCM, XLSX, JAR |
| `D0 CF 11 E0 A1 B1 1A E1` | not readable | Composite Document File: older DOC, XLS, and MSI |
| `25 50 44 46 2D` | `%PDF-` | PDF |
| `FF D8 FF` | not readable | JPEG |
| `23 21` | `#!` | Script with an interpreter line |

`file` compares the content with a magic database and ignores the name; `od` or `hexdump` shows the bytes. `od -x` prints two-byte numbers in the byte order of the station: on an Intel processor, `4d 5a` appears as `5a4d`. Use `od -t x1` as below.

```text
$ file *
invoice_q3.pdf: ELF 64-bit LSB pie executable, x86-64, version 1 (SYSV), dynamically linked, ... stripped
notes.txt:     PE32+ executable (console) x86-64, for MS Windows, 3 sections
photo.png:     JPEG image data, JFIF standard 1.01, aspect ratio, density 72x72, segment length 16
plan.docm:     Microsoft Word 2007+
scan_0412.jpg: Zip archive data, at least v2.0 to extract, compression method=store
$ od -A x -t x1z -N 16 invoice_q3.pdf
000000 7f 45 4c 46 02 01 01 00 00 00 00 00 00 00 00 00  >.ELF............<
```

How to judge each line:

- `invoice_q3.pdf` and `notes.txt` are executables with a document name: a strong sign of masquerading. Next: hash lookup, static analysis, search for the hash on other hosts.
- `photo.png` is a JPEG with the wrong extension: a mismatch between two harmless formats is weak evidence and often a user error.
- `scan_0412.jpg` is an archive: list and extract its members in the lab, then triage **each member**.
- `plan.docm` matches its type, and `file` says nothing about macros. List the container: an Office file with macros holds a `vbaProject.bin` part. The members are normally compressed, so `strings` on the document does not show the macro code.

```text
$ python3 -m zipfile -l plan.docm
File Name                                             Modified             Size
[Content_Types].xml                            2026-12-22 17:56:58           29
_rels/.rels                                    2026-12-22 17:56:58            4
word/document.xml                              2026-12-22 17:56:58            4
word/vbaProject.bin                            2026-12-22 17:56:58            1
```

`MZ` alone only proves an MS-DOS stub. In a PE file, the 4 bytes at offset `0x3c` give the position of the signature `PE\0\0`, followed by the machine type (`0x8664` for x64, `0x14c` for x86). Below, `f8 00 00 00` is little-endian for `0xf8`, where the signature is found, then `64 86`:

```text
$ od -A x -t x1z -j 0x30 -N 16 notes.txt
000030 00 00 00 00 00 00 00 00 00 00 00 00 f8 00 00 00  >................<
$ od -A x -t x1z -j 0xf0 -N 16 notes.txt
0000f0 00 00 00 00 00 00 00 00 50 45 00 00 64 86 03 00  >........PE..d...<
```

> **Exam trap.** A `PK` header does not mean "just an archive": modern Office documents are ZIP containers. The member names decide.

<!-- section: triage-script | objectives: 4.4.1, 4.5.1 -->
## Triage many files with a script

With hundreds of files, use a short script that only reads them:

```python
import hashlib, math, sys
from collections import Counter
from pathlib import Path

MAGIC = {b"MZ": {"exe", "dll", "sys"}, b"\x7fELF": {"", "so", "o"}, b"%PDF-": {"pdf"},
         b"PK\x03\x04": {"zip", "docx", "docm", "xlsx", "jar"}, b"\xff\xd8\xff": {"jpg", "jpeg"}}

for path in sorted(Path(sys.argv[1]).iterdir()):
    data = path.read_bytes()
    counts = Counter(data).values()
    entropy = -sum(n / len(data) * math.log2(n / len(data)) for n in counts)
    expected = next((exts for sig, exts in MAGIC.items() if data.startswith(sig)), None)
    ok = expected is None or path.suffix.lstrip(".").lower() in expected
    flag = "ok" if ok else "MISMATCH"
    print(f"{hashlib.sha256(data).hexdigest()[:16]}  {entropy:4.2f}  {flag:8}  {path.name}")
```

```text
fe49ca019fdd5e01  7.45  ok        blob.dat
2bcbd1d58f4d0346  1.44  MISMATCH  invoice_q3.pdf
4d3280f25636284a  7.26  MISMATCH  notes.txt
c3bbfc7dfd210672  2.94  MISMATCH  photo.png
f590776b449af73e  3.80  ok        update.txt
```

The middle column is the Shannon entropy in bits per byte, from 0 (one repeated value) to 8 (uniform). High entropy means compressed **or** encrypted: normal for a JPEG or a ZIP, unusual for the whole of an executable. The value of a whole file can mislead: compressed resources raise it, added zeros lower it, so measure the executable sections. Read the script's limits too: `ok` only means "no mismatch with the five signatures I know". `update.txt` is really a Bash script, which `file` reports and this script misses, and `blob.dat` has no known header at all.

<!-- section: strings | objectives: 4.5.1 -->
## What strings shows

`strings` prints sequences of at least **4** printable characters by default.

| Option | Use |
| --- | --- |
| `-n 8` | Minimum length 8: less noise. `-n 3` also finds shorter texts such as `cmd` |
| `-a` | Scan the whole file; `-d` reads only initialized, loaded data sections |
| `-t x` | Offset of each string in hexadecimal, to find it in a hex editor or a section |
| `-e l` | 16-bit little-endian characters: the UTF-16LE strings of Windows programs |

```text
$ strings -t x invoice_q3.pdf
   2004 usage: updchk <mode>
   2019 /var/tmp/.updchk.lock
   3010 ).;./)t?";7*6?t4?.GCC: (Ubuntu 13.3.0-6ubuntu2~24.04.1) 13.3.0
```

The file claims to be an invoice but contains a usage message and the path of a hidden lock file; the full list also names `connect` and `gethostbyname`. The string at `0x3010` looks random and has no meaning: a candidate for encoded data.

> **Exam trap.** No useful strings is a finding, not a dead end: the program may be packed, or its strings may be UTF-16 (`-e l`) or encoded. A URL in the strings doesn't prove that the program contacted it; that needs a sandbox run, a memory image or network logs.

<!-- section: objdump-options | objectives: 4.5.1 -->
## objdump: choose the right option

`objdump` reads object files **without running them**. GNU builds usually read PE files as well as ELF; `objdump -i` lists the supported formats.

| Need | Option |
| --- | --- |
| Architecture, flags, start address | `-f` |
| Section headers: size, address, file offset, flags | `-h` |
| Format-specific headers: PE imports and time stamp, ELF needed libraries | `-p` |
| Symbol table; dynamic symbols (functions taken from libraries) | `-t`; `-T` |
| Disassemble the sections expected to contain instructions | `-d` |
| Disassemble **all** non-empty sections, data included | `-D` |
| Raw contents in hex and ASCII | `-s` |
| Limit to one section or one address range | `-j .text`; `--start-address=`, `--stop-address=` |
| Intel syntax instead of the default AT&T syntax | `-M intel` |
| All headers and symbols: `-a -f -h -p -r -t` | `-x` |

A fragment without any header is refused: `objdump -d` answers "file format not recognized". Give the format and the architecture yourself: `objdump -D -b binary -m i386:x86-64 raw.bin`. The result is only meaningful if the architecture and the starting offset are right.

```text
$ objdump -t invoice_q3.pdf
SYMBOL TABLE:
no symbols
$ objdump -T invoice_q3.pdf
DYNAMIC SYMBOL TABLE:
0000000000000000      DF *UND*  0000000000000000 (GLIBC_2.2.5) puts
0000000000000000      DF *UND*  0000000000000000 (GLIBC_2.2.5) gethostbyname
0000000000000000      DF *UND*  0000000000000000 (GLIBC_2.2.5) connect
0000000000000000      DF *UND*  0000000000000000 (GLIBC_2.2.5) socket
```

The symbol table was stripped, so the program's own function names are gone. The dynamic symbols must stay, because the loader needs them: this file **can** resolve a name and open a connection. `*UND*` means undefined here, supplied by a library.

> **Exam trap.** `-d` disassembles only the sections expected to hold code. `-D` also decodes data as if it were instructions, so nonsense instructions in `.data` or `.rodata` are an artifact of the option, not hidden code.

Never run `ldd` on an untrusted file: it can execute code from it. `objdump -p file | grep NEEDED` lists the libraries without that risk.

<!-- section: packed-binaries | objectives: 4.4.1, 4.5.1 -->
## Recognize a packed binary

Packing compresses or encrypts an executable; the original code is restored in memory at run time, and the file on disk gets another signature. Compare the sections of `notes.txt`:

```text
$ objdump -h notes.txt
Idx Name          Size      VMA               LMA               File off  Algn
  0 UPX0          00018000  0000000140001000  0000000140001000  00000400  2**2
                  CONTENTS, ALLOC, CODE
  1 UPX1          0000a200  0000000140019000  0000000140019000  00000400  2**2
                  CONTENTS, ALLOC, LOAD, CODE, DATA
  2 .rsrc         00005600  0000000140024000  0000000140024000  0000a600  2**2
                  CONTENTS, ALLOC, LOAD, DATA
```

| Sign | In this file |
| --- | --- |
| Unusual section names, no `.text` | `UPX0`, `UPX1`: names left by the UPX packer |
| A section with a size in memory but nothing of its own in the file | `UPX0` has no `LOAD` flag and the same file offset as `UPX1`: space for the unpacked code |
| Very short import list | `objdump -p` lists only `LoadLibraryA`, `GetProcAddress`, `VirtualProtect` and `ExitProcess` from KERNEL32.DLL |
| High entropy, few strings | 7.26 in the triage list |

`LoadLibraryA` and `GetProcAddress` let the program find its real functions at run time, so the short list hides its capabilities. An ELF file packed with UPX goes further: it has no section headers, `objdump -h` prints an empty list and `objdump -d` shows **nothing** (nor does `-D`, which also works by section). That is not an empty program: `readelf -l` still shows the segments that will be loaded.

Next step: unpack a copy with the packer's own tool if it is known (`upx -d`), otherwise let the sample unpack itself in an isolated sandbox and analyze the memory. Then repeat the triage on the unpacked file, which has a **new hash** to record.

> **Exam trap.** Packed is not malicious. Legitimate software is packed too; the sign becomes strong next to others, such as a `.txt` name, no signature and a start from a temporary folder.

<!-- section: read-disassembly | objectives: 4.5.1 -->
## Read a few lines of disassembly

```text
$ objdump -d -j .text --start-address=0x119c --stop-address=0x11af invoice_q3.pdf
    119c: 0f b6 14 07    movzbl (%rdi,%rax,1),%edx
    11a0: 83 f2 5a       xor    $0x5a,%edx
    11a3: 88 14 01       mov    %dl,(%rcx,%rax,1)
    11a6: 48 83 c0 01    add    $0x1,%rax
    11aa: 49 39 c0       cmp    %rax,%r8
    11ad: 75 ed          jne    119c <__cxa_finalize@plt+0x10c>
```

The columns are the address, the instruction bytes and the instruction. In AT&T syntax the **source comes first, the destination last**; `$` marks a constant and `%` a register. Line by line: read one byte from a buffer, XOR it with `0x5a`, write it to another buffer, add 1 to the counter, compare it with the length, jump back if it isn't finished. This is a **single-byte XOR decoding loop**.

Where is the encoded data? The strings listing had an unreadable text at `0x3010`. Its 18 bytes, XORed with `0x5a` by a one-line Python script, give `status.example.net`: a host name that `strings` could not show. The next step follows: search DNS and proxy logs for that name, and the other endpoints for the file hash.

Two conversions help. An x86 processor stores a constant with the lowest byte first: `$0xa0200c0` becomes the bytes `c0 00 02 0a`, the address 192.0.2.10. A port is read in network order: `$0xbb01` becomes `01 bb`, port 443. And `objdump -h` turns a file offset into an address: offset, minus the `File off` of the section, plus its `VMA`.

| Pattern | Usual meaning |
| --- | --- |
| `xor %eax,%eax` (same register twice) | Set the register to zero: ordinary compiler output |
| `xor` with a constant or key, inside a loop over a buffer | Encoding or decoding data |
| `call` to a `...@plt` label | Call to a library function: read the name |
| `cmp` or `test`, then `je`, `jne`, `jle` | A decision or the end of a loop |

> **Exam trap.** In a stripped file, `objdump` prints the nearest symbol it knows: `<__cxa_finalize@plt+0x10c>` is only a position, not a call to that function. And a XOR loop proves decoding, not malice: what is decoded, and what is done with it, decides.

<!-- section: next-step | objectives: 4.4.1 -->
## From characteristic to recommendation

| You see | Recommend |
| --- | --- |
| Extension and header disagree, header is executable | Treat as suspicious: preserve, hash lookup, static analysis, then sandbox; look for the hash on other hosts |
| Known malicious hash | Skip deep analysis: contain the host, find the other hosts, block the hash |
| Known good hash of a vendor file | Stop on the file; look at who started it and with which arguments |
| Unknown hash, valid signature, unusual path | Keep analyzing: signatures can be stolen or abused, and the path is the anomaly |
| Office file with a macro part, or a script | Extract and read the code without opening the document in Office |
| Packed or encoded | Unpack or decode a copy, or run it in a sandbox; hash the result |
| Archive, encrypted with a password | Find the password in the delivery message; the content cannot be judged from outside, but a ZIP can still show the member names: search the endpoints for them |
| DLL | It cannot be run directly: find the process that loaded it, and the exported function that was called |
| Very large file, zeros after the last section | Binary padding, made to escape scanners: analyze a reduced copy, record both hashes |
| Office document without macros but with an external template | Look for the request in the proxy logs and get the template, which can hold macros |
| Disk image (ISO) or shortcut (LNK) | Image: triage each member, which may have no Mark-of-the-Web. Shortcut: read the target and its arguments |
| `U+202E` in the name | Right-to-left override: the text after it is displayed in reverse. Read the stored name, whose extension is the real one |
| Sandbox shows nothing, static analysis shows network and decoding code | Don't close: change the environment or run time, then disassemble the conditions before the quiet part |
| The file contains confidential data | Search by hash first; don't upload the file to a service that shares samples |

<!-- section: key-points -->
## Key points

- Copy, hash, then identify the format from the header, not from the extension. `MZ` is Windows, `7F 45 4C 46` ELF, `PK` ZIP or modern Office, `%PDF-` PDF.
- An executable header under a document name is the strong mismatch. `file` does not report macros: list the container and look for `vbaProject.bin`.
- Unknown is not clean; signed is not safe; packed is not malicious. Each result only chooses the next step.
- `strings`: 4 characters by default, `-n` for length, `-t x` for offsets, `-e l` for UTF-16LE.
- `objdump`: `-f` start address, `-h` sections, `-p` format headers and PE imports, `-T` library functions, `-d` code sections, `-D` everything, `-s` raw contents.
- Few imports with `LoadLibraryA` and `GetProcAddress`, high entropy, `UPX` section names or an empty `objdump -d` point to packing: unpack a copy and hash the result.
- `xor` of a register with itself sets zero; `xor` with a constant in a loop over a buffer decodes data.
- Static analysis shows what a program can do; a sandbox, memory or logs show what it did.
