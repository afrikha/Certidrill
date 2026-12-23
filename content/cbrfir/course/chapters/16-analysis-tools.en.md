Four classes of tools take an unknown file or a memory image from raw bytes to an explanation: hex editors show the bytes, disassemblers and debuggers explain the code, deobfuscation tools remove a hiding layer, and memory forensics tools rebuild what the system was doing. CBRFIR asks for the **role** of each class: which one answers the question asked, whether it runs the sample, and what its result does not prove. Commands come later: Volatility 3 in chapter 26, `objdump` and `strings` in chapter 44.

<!-- section: hex-editors | objectives: 1.6.1 -->
## Hex editors

A hex editor displays the exact content of a file: offset, bytes in hexadecimal, and the same bytes as text. It interprets almost nothing, which is its strength: a renamed extension, a damaged header or a hidden block cannot fool it.

| Tool | Platform | Useful in an investigation |
| --- | --- | --- |
| HxD | Windows | General viewing, searching and comparing of bytes |
| Hiew | Windows, console program | Text, hexadecimal and **disassembler** views of the same file; knows the PE, ELF and Mach-O executable formats; can open drives |
| Hex Fiend | macOS | Opens very large files without loading them in memory; compares two files, including insertions and deletions; data inspector that reads bytes as numbers in either byte order |

Typical tasks:

- Check the **file signature** against the extension: `4d 5a` (Windows executable), `50 4b 03 04` (ZIP and Office documents), `25 50 44 46` (PDF), `7f 45 4c 46` (ELF).
- Find data added after the normal end of a file, or an executable embedded in a document or an image. In an unsigned Windows executable, the sections end at PointerToRawData + SizeOfRawData of the last one (VirtualSize is the size in memory).
- Read a value at a known offset, for example a time stamp or a length, in the correct byte order.
- Spot the repeated byte that reveals a XOR key, and collect the bytes for a YARA rule.
- Look at slack space or unallocated data in a disk image.

```text
$ hexdump -C invoice_0412.pdf
00000000  4d 5a 90 00 03 00 00 00  04 00 00 00 ff ff 00 00  |MZ..............|
00000010  b8 00 00 00 00 00 00 00  40 00 00 00 00 00 00 00  |........@.......|
```

**What it proves**: this "PDF" has the header of a Windows executable. **What it does not prove**: that the file is malicious, complete or was ever run. **Next step**: hash it, treat it as an executable (strings, imports, sandbox), and search for the way it arrived.

> **Exam trap.** A hex editor can also **write**. Saving a change alters the evidence and its hash. Open a working copy, read-only if the tool allows it, and keep the original with its recorded hash. For a whole disk, a write blocker protects the source during imaging; the editor then reads the image.

A hex editor is the wrong answer when the question is "what does this program do?" (disassembler, debugger or sandbox) or "which process held this data?" (memory forensics). NIST SP 800-86 also notes that searching a large memory or swap file by hand in a hex editor is very slow; filtering tools do it better.

<!-- section: disassemblers-debuggers | objectives: 1.6.2 -->
## Disassemblers and debuggers

| | Disassembler | Decompiler | Debugger |
| --- | --- | --- | --- |
| Input | The file | The file | A running process |
| Result | Assembly instructions, functions, references | Approximate C-like code | Registers, memory and real values at a chosen instruction |
| Runs the sample? | **No** (static) | **No** (static) | **Yes** (dynamic) |
| Strong at | The whole program, including paths that are not executed | Fast reading of the logic | Decrypted strings, computed addresses, unpacked code |
| Limit | Blind on packed code | Lost names and types; can be wrong | Shows only the path taken; the sample may notice the debugger |

The tools named in the topic:

| Tool | Class | To remember |
| --- | --- | --- |
| Ghidra | Disassembler and decompiler | Open source framework published by the US National Security Agency; used mainly for static analysis, many processor types |
| radare2 ("Radare") | Command-line framework: hex editing, disassembly, analysis, debugging, patching, scripting | Opens executables, disk images, memory dumps and live processes; includes a simple pseudo-decompiler, others are added as plugins; `rabin2` lists headers, imports, sections and strings |
| edb-debugger ("Evans Debugger") | Graphical debugger | For Linux programs (ELF) on x86 and x86-64 |

**Basic malware analysis** goes from the safest to the most demanding:

1. Identify and hash the file; search the hash in internal and external sources.
2. Static, without code: strings, imports, sections, entropy, signature.
3. Automated dynamic analysis: sandbox report.
4. Static on code: open the functions that use the suspicious strings or imports.
5. Debugging, for what remains unknown: stop just after a decryption routine, read the result in memory.

Imports give direction before any code is read:

| Imported functions | Hypothesis to check |
| --- | --- |
| `OpenProcess`, `VirtualAllocEx`, `WriteProcessMemory`, `CreateRemoteThread` | Code injection into another process |
| `RegSetValueExW` | Registry change, possibly persistence |
| `InternetOpenW`, `HttpSendRequestW` | HTTP communication |
| `IsDebuggerPresent` | Behavior that changes under a debugger |
| Only `LoadLibraryA` and `GetProcAddress` | Imports resolved at run time, often a packed file |

These are hypotheses: many legitimate programs import the same functions. A function present in the code proves a **capability**, not an action on the victim. The action is proven by host and network evidence.

> **Exam trap.** Loading a file in a disassembler does not execute it; starting it in a debugger does. Debugging therefore requires an isolated virtual machine with a clean snapshot, without access to the production network. If the question says "without executing the sample", every debugger and sandbox is eliminated.

<!-- section: deobfuscation-tools | objectives: 1.6.3 -->
## Deobfuscation tools

These tools remove one layer so that the other tools can work. Choosing one means naming the layer first.

| Tool | What it does | Choose it when |
| --- | --- | --- |
| XORBruteForcer ("XORBruteForces" in the topic) | Python script that tries XOR keys on a file, or applies a key you give; can search the results for a word | The key is short and you know a word that must appear, such as `http`. A very short word matches by chance: check the header at offset 0 and the readable text |
| xortool | Analyzes XOR with a key of **several bytes**: estimates the key length, then the key, from the most frequent character | The key is longer than one byte and unknown |
| Unpacker | Restores the original executable from a packed one; specific to a packer, or generic through memory | The file is packed |

xortool needs one hypothesis: the most frequent byte of the original. Use `00` for an executable, `20` (space) for text.

```text
$ xortool -c 00 blob2.bin
The most probable key lengths:
   2:   10.1%
   4:   17.3%
   6:   8.6%
   8:   14.4%
  12:   11.8%
Key-length can be 4*n
1 possible key(s) of length 4:
K7\x91.
```

The peaks at 4, 8 and 12 point to a four-byte key, `4b 37 91 2e` in hexadecimal. The tool writes each decoded candidate to a file. **This is a statistical guess**: confirm it with a known header (`4d 5a`) or readable text. If nothing makes sense, try another frequent byte, a longer maximum key length, or read the decoding function: a key that changes at each byte (rolling key) defeats both tools. The data may also be encrypted by something else: XOR tools cannot break AES.

For packed files, the order is: identify the packer, use its own unpacker (UPX can test and unpack its files, but fails if someone altered its packing data, even when the sample still runs), and otherwise let the stub finish in an isolated system and dump the unpacked code from memory. The unpacked file is a **new artifact**: give it its own hash and note the tool and version. Its hash never matches the one found on the victim, so keep both in the report.

> **Exam trap.** A Base64 decoder does nothing against XOR, and a XOR tool does nothing against a packer. Read the clue: `=` and a 64-character alphabet, a repeated byte, or few imports and a raw size of 0.

<!-- section: memory-forensics-tools | objectives: 1.6.4 -->
## Memory forensics tools

Memory holds what the disk never sees: running and recently ended processes, network connections, command lines, injected code, decrypted strings, sometimes keys and passwords. It is the main source for fileless malware and for packed files, and it disappears at power-off.

Two different roles, often confused:

| Role | Examples | Remember |
| --- | --- | --- |
| **Acquisition** | WinPmem, FTK Imager (Windows), AVML (Linux), memory file of a virtual machine | Done on the live system, before shutdown; changes a small part of memory, so record the tool, time and operator |
| **Analysis** | Volatility 3 | Done on a copy of the image, on another machine; **cannot acquire memory** |

Volatility 3 needs **symbol tables**, which describe the structures of the exact kernel. For Windows it finds or downloads them automatically from the Microsoft symbol server, so an analysis station without internet access must be prepared in advance. For Linux you need a table for the same kernel version, created from a kernel with debugging symbols. Volatility 3 no longer uses the profiles of version 2.

| Question | What the tool compares or shows |
| --- | --- |
| Is a process hidden? | The system's own process list against a scan of memory for process structures |
| Is code injected? | Memory ranges that look executable without a file behind them: candidates to examine |
| Who talked to this address? | Connections with the owning process |
| Which command started it? | Command line and parent process |
| Is this malware family present? | YARA rules applied to process memory |

A process found only by the scan may be hidden, or may simply have **ended**: check its exit time before concluding.

Other files contain memory content when no image was taken: hibernation file, page or swap file, crash dump. They are partial or older, but they survive a shutdown.

> **Exam trap.** A memory image is captured while the system keeps running, so parts of it may be inconsistent. A matching hash proves that a copy equals the image, not that the image shows a single instant. An unreadable structure is not proof of tampering. And a result from an analysis plugin is a lead: confirm it with the disk, the logs or the network.

<!-- section: choosing-tool | objectives: 1.6.1, 1.6.2, 1.6.3, 1.6.4 -->
## Choosing the tool

| Need in the question | Answer |
| --- | --- |
| Verify the real type of a file, read bytes at an offset | Hex editor |
| Understand the logic without executing | Disassembler, decompiler |
| See the value of a variable after decryption | Debugger, in an isolated system |
| Unknown XOR key of several bytes | xortool |
| Packed executable, known packer | Its unpacker |
| Packed executable, unknown packer | Run in isolation, dump memory, then disassemble |
| Injected code, no file on disk | Memory acquisition, then Volatility 3 |
| Fast overview of behavior | Sandbox, before any manual analysis |

<!-- section: key-points -->
## Key points

- Hex editors (HxD on Windows, Hiew with its disassembler view, Hex Fiend on macOS) show raw bytes: signatures, embedded data, XOR patterns. They can write: use a copy.
- Disassemblers and decompilers are static; debuggers execute the sample and need an isolated system.
- Ghidra: disassembler and decompiler. radare2: command-line framework. edb-debugger: graphical debugger for Linux programs.
- Imports and strings show capability, not proof of action on the victim.
- XORBruteForcer tries keys, xortool estimates the length and value of a longer key, an unpacker restores a packed executable. Verify every result with a known header.
- Memory: acquire on the live system, analyze elsewhere. Volatility 3 analyzes and does not acquire; it needs symbol tables, not profiles.
- Each derived file gets its own hash and a note of the tool used.
