Malware rarely shows its strings, addresses and code in clear. It encodes them, combines them with a key, compresses the whole program or rewrites itself, so that a signature written yesterday no longer matches and an analyst sees noise. CBRFIR items show a command line, a hex dump or a description of two samples and ask which technique it is, what it proves, and which step recovers the content. This chapter teaches recognition; chapter 15 turns what you recover into a rule, and chapter 16 presents the tools.

<!-- section: four-families | objectives: 1.4.1 -->
## Encoding, encryption, obfuscation and packing

The exam expects the exact word. The test is simple: **what does the reader need to get the original back?**

| Technique | Purpose | What you need to reverse it | Example |
| --- | --- | --- | --- |
| Encoding | Represent data in another alphabet, for transport or storage | Only the name of the scheme: there is no key | Base64, hexadecimal, URL encoding |
| Compression | Make data smaller | The algorithm; no key | gzip, ZIP |
| Encryption | Keep data confidential | The algorithm **and the key** | AES, a password-protected archive |
| Obfuscation | Make content hard to read or to match, with the same behavior | Analysis: undo each trick, or watch the result at run time | String splitting, useless code, renamed variables |
| Packing | Compress or encrypt a whole executable behind a small loader | The packer's own unpacker, or a memory dump after the loader ran | UPX, custom packers |

Hashing is in none of these rows: a hash is one-way and cannot be decoded.

MITRE ATT&CK groups these methods under the technique **Obfuscated Files or Information**, with sub-techniques such as Software Packing, Command Obfuscation, Encrypted/Encoded File, Polymorphic Code, Compression and Junk Code Insertion. The reverse operation on the victim is a separate technique, **Deobfuscate/Decode Files or Information**: the malware must decode its content before using it, and that moment leaves evidence (a process, a memory region, a new file).

> **Exam trap.** Base64 is not encryption. Anyone can decode it without a key, so it protects nothing; "the data was encrypted with Base64" is always wrong. In the other direction, readable text after Base64 decoding is not guaranteed: attackers add layers, and the decoded bytes may be compressed or encrypted.

<!-- section: base64-hex | objectives: 1.4.1 -->
## Recognizing Base64 and hexadecimal

| Clue | Base64 (RFC 4648) | Hexadecimal |
| --- | --- | --- |
| Alphabet | `A-Z`, `a-z`, `0-9`, `+`, `/`; the URL-safe variant uses `-` and `_` instead | `0-9` and `a-f`, upper or lower case |
| Size | 4 characters for 3 bytes, about one third larger | 2 characters for 1 byte, twice as large |
| Length | Multiple of 4 when padded | Always even |
| End | None, one or two `=` characters | No padding |
| Often seen as | Email attachments, script variables, `-EncodedCommand`, cookies | `\x4d\x5a`, `0x4d,0x5a`, `%4D%5A` in URLs, registry binary values |

Padding tells how many bytes the last group had: `==` means one byte, a single `=` means two bytes, none means three. A string without `=` can still be Base64, because one input in three needs no padding and some encoders drop it.

Two traps: a 32-character or 64-character hexadecimal string is usually an MD5 or SHA-256 **hash**, not encoded text; and a random-looking file name made of letters and digits also fits the Base64 alphabet. Decode, then judge the result. If a value has the Base64 form but always decodes to noise, the sample may use its own order of the 64 characters: find that alphabet in the code. In URLs, a percent sign can be encoded too: `%252e` gives `%2e`, then `.`.

The first characters often reveal the type of the hidden file, because file headers are constant:

| Base64 starts with | Hexadecimal | Decoded content |
| --- | --- | --- |
| `TVqQ` | `4d 5a 90` | `MZ`, a Windows executable |
| `UEsDB` | `50 4b 03 04` | ZIP container, also modern Office documents |
| `JVBERi` | `25 50 44 46` | `%PDF` |
| `H4sI` | `1f 8b 08` | gzip data |
| `iVBORw0KGgo` | `89 50 4e 47 0d 0a 1a 0a` | PNG image |

A script that holds a long string starting with `TVqQ` therefore carries an executable. This proves that the file is embedded, not that it ran: look for the process creation, the file write or the memory region.

<!-- section: powershell-utf16 | objectives: 1.4.1 -->
## Encoded PowerShell and UTF-16LE

`powershell.exe -EncodedCommand` accepts a Base64 string whose content **must be UTF-16LE**: two bytes per character, so ordinary Latin text has a zero byte after each letter. After encoding, those zeros become the many `A` characters that make such strings recognizable.

```text
Event ID 4688   A new process has been created.
  Creator Subject / Account Name:  jdoe
  New Process Name:      C:\Windows\System32\WindowsPowerShell\v1.0\powershell.exe
  Creator Process Name:  C:\Program Files\Microsoft Office\root\Office16\WINWORD.EXE
  Process Command Line:  powershell.exe -NoProfile -EncodedCommand
                         cABpAG4AZwAgAC0AbgAgADEAIAAxADkAMgAuADAALgAyAC4AMQAwAA==
```

Decode it on the analysis station, never by running it:

```bash
echo 'cABpAG4AZwAgAC0AbgAgADEAIAAxADkAMgAuADAALgAyAC4AMQAwAA==' | base64 -d | iconv -f UTF-16LE -t UTF-8
# ping -n 1 192.0.2.10
```

The same command encoded from ASCII or UTF-8 gives a different string, `cGluZyAtbiAxIDE5Mi4wLjIuMTA=`. This matters twice: PowerShell would not accept it as an encoded command, and a search for only one form misses the other.

- **What the event proves**: Word started PowerShell with a hidden command, under the account `jdoe`; the command, once decoded, contacts one address.
- **What it does not prove**: that the command succeeded, or that encoding alone is malicious. Management tools also use `-EncodedCommand` to avoid quoting problems.
- **Next step**: the parent process is the anomaly. Collect the document, look for PowerShell script block logging events, which record the decoded code when that logging is enabled, and search network logs for the address.

> **Exam trap.** If the decoded output shows a dot or a null between all letters (`p.i.n.g.`), nothing is encrypted: you read UTF-16LE as ASCII. And event 4688 has an empty Process Command Line field by default; a group policy must enable it.

<!-- section: xor | objectives: 1.4.1 -->
## XOR in a hex dump

XOR combines each byte with a key byte; applying the same key again restores the original. It is fast, needs a few instructions, and hides strings from a simple search, so it is common for configuration blocks and embedded files. Two properties betray it:

- A byte equal to zero becomes the key itself (`00 XOR k = k`). Executables contain long runs of zeros, so the key shows up as a **repeated byte or a repeated pattern**. In Latin text stored as UTF-16LE, a one-byte key appears in every second byte.
- If you know a piece of the original, you can compute the key: `ciphertext XOR plaintext = key`. Every Windows executable starts with `4d 5a`.

```text
$ hexdump -C blob.bin
00000000  17 00 ca 5a 59 5a 5a 5a  5e 5a 5a 5a a5 a5 5a 5a  |...ZYZZZ^ZZZ..ZZ|
00000010  e2 5a 5a 5a 5a 5a 5a 5a  1a 5a 5a 5a 5a 5a 5a 5a  |.ZZZZZZZ.ZZZZZZZ|
00000020  5a 5a 5a 5a 5a 5a 5a 5a  5a 5a 5a 5a 5a 5a 5a 5a  |ZZZZZZZZZZZZZZZZ|
```

Read it in three steps. `5a` dominates where a file header normally has zeros, so the key is probably `5a`. Check with the first two bytes: `17 XOR 5a = 4d` and `00 XOR 5a = 5a`, that is `MZ`. Conclusion: a Windows executable, XORed with the one-byte key `0x5a`.

With a key of several bytes, the zeros show the whole key in a loop:

```text
00000010  f3 37 91 2e 4b 37 91 2e  0b 37 91 2e 4b 37 91 2e  |.7..K7...7..K7..|
00000020  4b 37 91 2e 4b 37 91 2e  4b 37 91 2e 4b 37 91 2e  |K7..K7..K7..K7..|
```

The pattern `4b 37 91 2e` repeats every four bytes: a four-byte key. A line starts with the first byte of the key only if its offset is a multiple of the key length, as here. Real ciphers such as AES do not leave such a pattern in the zeros when they are used properly; seeing none, with high entropy, suggests encryption or compression.

> **Exam tip.** A key of `0x00` changes nothing, so a one-byte XOR has only 255 useful keys: trying them all takes an instant. That is why single-byte XOR is called obfuscation rather than protection.

<!-- section: packing | objectives: 1.4.1 -->
## Packed executables

Software packing compresses or encrypts an executable. At start, a small stub restores the original code **in memory** and jumps to it. The file on disk changes, so its hash and byte signatures change too, while the behavior stays the same. ATT&CK also names virtual machine protection, where the code is translated into instructions that only an embedded interpreter runs: there, no original code reappears in memory.

| Sign on disk | Why |
| --- | --- |
| Very few readable strings, very few imported functions | The real ones are compressed; the stub needs only a handful |
| Entropy near 8 bits per byte in a section | Compressed or encrypted data looks random |
| Section with a raw size of 0 but a large virtual size | Empty on disk, filled at run time |
| Section both writable and executable | The stub writes code there, then runs it |
| Unusual section names, for example `UPX0` and `UPX1` | Left by a known packer; easy to rename |

```text
Section   VirtualSize   SizeOfRawData   Characteristics
UPX0      0x0002C000    0x00000000      EXECUTE READ WRITE
UPX1      0x00013000    0x00012800      EXECUTE READ WRITE
.rsrc     0x00001000    0x00000600      READ WRITE
```

`UPX0` holds nothing on disk and 176 KB in memory: that is where the unpacked program appears. This proves the file is packed, not that it is malicious. UPX is a legitimate tool, used to reduce file size; its own program can test and unpack its files. If the unpacker fails because the attacker altered the headers, run the sample in an isolated analysis system and dump the process memory.

> **Exam trap.** High entropy means "compressed or encrypted", not "malware": ZIP files and JPEG images are high too. Text that is only Base64-encoded stays at 6 bits per byte or less, because it uses 64 symbols.

<!-- section: polymorphic-metamorphic | objectives: 1.4.1 -->
## Polymorphic and metamorphic code

Both produce copies that look different, so one hash or one byte signature does not cover them all. The difference is **what changes**. The definitions below come from the first edition of NIST SP 800-83 (2005), which describes viruses; the current revision no longer has them, and ATT&CK now uses one entry, Polymorphic Code, "also known as metamorphic or mutating code".

| | Polymorphic | Metamorphic |
| --- | --- | --- |
| What changes | The encryption settings and the decryption routine | The code itself |
| What stays the same | The code body, once decrypted | Only the function: what the program does |
| How it changes | New key and new decryptor for each copy | Added useless instructions, reordered blocks, rewritten code |
| Decrypted body in memory | Identical from one copy to the next | Different in each copy, and no decryption is needed |
| What detects it | A signature on the body in memory, emulation, behavior | Behavior mainly |

```text
Sample   SHA-256 (start)   Bytes at entry point        Unpacked body in memory (SHA-256 start)
A        3f9c1e...         b9 40 01 00 00 80 34 ...    c71d08...
B        a0274b...         31 c9 8a 04 0e 34 91 ...    c71d08...
```

Two files, two decryptors, the same body after decryption: polymorphic. If the bodies in memory also differed while both samples created the same mutex and contacted the same server, the mechanism would be metamorphic.

> **Exam trap.** Repacking by hand, or changing one byte to change the hash, is neither. Polymorphic and metamorphic malware change **by themselves**, with each copy or execution. When a question describes a body that stays constant under a changing encryption layer, answer polymorphic; when the instructions themselves are rewritten, answer metamorphic.

<!-- section: analyst-workflow | objectives: 1.4.1 -->
## From an obfuscated artifact to indicators

1. Work on a copy; record the SHA-256 of the original.
2. Identify the outer layer: alphabet, length, padding, header, repeated bytes, entropy.
3. Remove one layer, save the result as a new file, hash it, and note the operation and the key.
4. Check the output: readable text, a known header, or another layer. Repeat from step 2.
5. If static decoding stops, observe the decoded content at run time in an isolated system: script logs, sandbox report, memory dump.
6. Extract indicators from the **last** layer: addresses, domains, mutex names, paths.

| Artifact | First decision |
| --- | --- |
| Long string ending in `=`, many `A` characters | Base64 decode, read as UTF-16LE |
| Commands split by `^`, `+` or quotes | Command obfuscation: remove the separators, or read the script block log |
| Same byte everywhere in a blob | One-byte XOR; test it against a known header |
| Few strings, high entropy, few imports | Packed: unpack, or dump from memory |
| Many files, different hashes, same behavior | Stop collecting hashes; detect on memory content or behavior |

An indicator from the outer layer (the hash of this packed file) expires with the next copy; the server address or mutex found inside lasts longer.

<!-- section: key-points -->
## Key points

- Encoding needs no key, encryption needs one, packing hides a whole executable behind a stub, obfuscation keeps the behavior and hides the meaning. Base64 is never encryption.
- Base64: 4 characters for 3 bytes, up to two `=`. Hexadecimal: 2 characters for 1 byte. `TVqQ` and `4d 5a` both announce a Windows executable.
- `-EncodedCommand` takes Base64 of UTF-16LE: many `A` characters, null bytes after decoding.
- XOR: zeros in the original reveal the key; a known header computes it. One-byte keys: 255 useful values.
- Packed files: few strings and imports, high entropy, raw size 0 with a large virtual size, writable and executable sections. Packed is not the same as malicious.
- Polymorphic: same body, changing encryption. Metamorphic: the body itself is rewritten. Hashes fail for both; behavior works for both.
- Decode one layer at a time, hash each result, take indicators from the last layer, and never run a sample outside an isolated system.
