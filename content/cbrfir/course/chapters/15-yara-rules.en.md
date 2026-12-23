YARA describes a malware family by the text, bytes and structure its files share, then finds every file or process that matches. The same rule identifies a sample, classifies it into a family and documents what the analyst knows about it. CBRFIR stays at the level of the basics: read a rule, say whether a given file matches, pick the modifier or the condition that fits a situation, and recognize a rule that is too narrow or too broad. The syntax here is that of the YARA 4 documentation.

<!-- section: role-of-yara | objectives: 1.5.1 -->
## What YARA is for

| Use | How a rule serves it |
| --- | --- |
| Identification | Tells that a file or a process memory contains the characteristics of a known sample, even if its hash is unknown |
| Classification | One rule per family or variant; tags such as `loader` or `ransomware` sort the results |
| Documentation | The `meta` section records author, date, description, reference and hash of the analyzed sample |
| Hunting | The same rule is applied to a file share, a set of disk images, a sample collection or a memory image |

Compared with other detection content:

| | Matches on | Weakness |
| --- | --- | --- |
| File hash | One exact file | One changed byte defeats it |
| YARA rule | Content and structure of a file or of memory | Does not see behavior or network traffic; needs the content to be readable |
| Sigma rule | Events in logs | Needs the log to exist |
| Snort rule | Network packets and streams | Does not see what stays on the host |

A match is a **lead, not a verdict**: it proves that the file satisfies the condition, nothing more. An antivirus product, a malware report or another rule file can contain the same strings. An absence of match does not prove that a file is clean either: it may be packed, encrypted or a new variant.

YARA-X, written in Rust by the same VirusTotal team, is intended to replace YARA; most rules work unchanged (one difference: a literal `{` in a regular expression must be escaped). YARA itself is still maintained for fixes. Process scanning is not implemented in YARA-X.

<!-- section: rule-anatomy | objectives: 1.5.1 -->
## Anatomy of a rule

```text
import "pe"

rule Loader_Kestrel_Config : loader windows
{
    meta:
        author      = "SOC, Example Corp"
        date        = "2026-12-22"
        description = "Kestrel loader, unpacked: mutex, user agent, XOR loop"
        reference   = "Case IR-2026-118"
    strings:
        $mutex = "Global\\krl-7731" ascii wide
        $agent = "KestrelUpdate/1." ascii
        $path  = "\\ProgramData\\krl\\" ascii wide nocase
        $loop  = { 80 34 0? 5A 4? 3B ?? 7? F? }
    condition:
        pe.is_pe and filesize < 2MB and
        ($mutex or 2 of ($agent, $path, $loop))
}
```

| Part | Rules to know |
| --- | --- |
| `import` | Loads a module, outside any rule: `pe`, `hash`, `math`... |
| Identifier | Letters, digits and underscore; cannot start with a digit; case-sensitive; at most 128 characters |
| Tags | After the colon; used to filter the output |
| `meta` | Identifier and value pairs: string, integer or Boolean. **Cannot be used in the condition** |
| `strings` | Optional. Identifiers start with `$` |
| `condition` | **Always required**. A Boolean expression |

Reading it on four files:

| File | Match? | Why |
| --- | --- | --- |
| Executable, 300 KB, with the mutex in UTF-16 | Yes | `wide` covers two bytes per character, and `$mutex` is enough alone |
| Executable with only the user agent | No | One string out of the three; two are required |
| Executable with the user agent and `c:\programdata\KRL\` | Yes | Two of three; `nocase` accepts the capitals |
| Text report that quotes the mutex | No | Not a PE file |

> **Exam trap.** The backslash is an escape character in text strings: a Windows path is written with `\\`. And a string defined but not used in the condition is an error, unless its name starts with an underscore (`$_note`).

<!-- section: strings | objectives: 1.5.1 -->
## Three kinds of strings

| Kind | Written | Use |
| --- | --- | --- |
| Text | `"text"` | Mutex names, URLs, messages, paths. Case-sensitive and ASCII by default |
| Hexadecimal | `{ 4D 5A 90 }` | Instructions, headers, binary constants |
| Regular expression | `/md5: [0-9a-f]{32}/` | Text with a variable part |

Hexadecimal strings accept four constructions:

| Construction | Example | Meaning |
| --- | --- | --- |
| Wildcard | `E2 ?? C8 A?` | Unknown byte, or unknown half of a byte |
| Not | `F4 ~00 62` | Any byte except this one (YARA 4.3.0 and later) |
| Jump | `F4 23 [4-6] 62 B4` | 4 to 6 bytes of anything |
| Alternatives | `F4 ( 62 B4 \| 56 ) 45` | One sequence or the other |

Use wildcards for the bytes that a new compilation changes, such as addresses and offsets, and keep the operation codes. In the rule above, `$loop` is a decryption loop whose registers may vary but whose key byte `5A` is fixed.

<!-- section: modifiers | objectives: 1.5.1 -->
## Modifiers

| Modifier | Effect | Cannot be combined with |
| --- | --- | --- |
| `nocase` | Ignores case | `xor`, `base64`, `base64wide` |
| `wide` | Two bytes per character: a zero after each letter | None |
| `ascii` | Default; written only to add ASCII to `wide` | None |
| `xor` | Tries every one-byte key, plain text included | `nocase`, `base64`, `base64wide` |
| `base64` | Searches the three possible Base64 forms of the text | `nocase`, `xor`, `fullword` |
| `base64wide` | Same, then two bytes per character | `nocase`, `xor`, `fullword` |
| `fullword` | No letter or digit just before or after | `base64`, `base64wide` |
| `private` | Never shown in the output | None |

What the exam tests:

- **`wide` alone does not match ASCII.** Many Windows programs hold both forms: write `ascii wide`. `wide` only inserts zeros, so it is not true UTF-16 for non-English characters.
- **`xor` handles one-byte keys only.** A four-byte key gives no match. `xor(0x01-0xff)` leaves out key `00`, hence the unencoded text. `xor` is applied after every other modifier: with `wide`, the zero bytes are combined with the key too, and show it after each character.
- **`base64` does not include the clear text.** Add a second string for it. The three forms exist because the text can start at three positions in a 3-byte group.
- For an encoded PowerShell command, the text is UTF-16LE first and Base64 second: `"DownloadString" wide base64`. `wide` is applied before `base64`, so this is the right order.
- `fullword` on `"domain"` matches `www.my-domain.com` and not `www.mydomain.com`.

> **Exam trap.** `base64` and `base64wide` are not the same choice as `wide`. `wide base64` encodes a two-byte text; `base64wide` encodes the text, then writes the **result** in two bytes per character, as when a Base64 string is stored in a Windows program.

<!-- section: conditions | objectives: 1.5.1 -->
## Conditions

| Expression | True when |
| --- | --- |
| `all of them` | Every string is present |
| `any of them` | At least one is present |
| `2 of ($a*)` | At least two of the strings whose name starts with `$a` |
| `none of ($ok*)` | No string of the set is present |
| `#a > 10` | `$a` appears more than 10 times |
| `@a[1] < 100`, `!a[1] > 20` | The offset of the first occurrence of `$a` is below 100; the length of its first match is over 20 |
| `$a at 0` | `$a` is exactly at offset 0 |
| `$a in (0..1024)` | `$a` starts within this range |
| `filesize < 500KB` | Size of the scanned file; never true on a running process |
| `uint16(0) == 0x5A4D` | The first two bytes are `MZ` |

`uint16` and `uint32` read **little-endian** values, so the bytes `4D 5A` are compared with `0x5A4D`. With `uint16be(0)`, big-endian, the value is `0x4D5A`. The full check of a Windows executable also reads the offset stored at `0x3C`:

```text
uint16(0) == 0x5A4D and uint32(uint32(0x3C)) == 0x00004550
```

Common headers to test at offset 0: `uint16(0) == 0x5A4D` (Windows executable), `uint32(0) == 0x464C457F` (ELF), `uint32(0) == 0x04034B50` (ZIP), `uint32(0) == 0x46445025` (PDF).

`and` is evaluated before `or`: without parentheses, `A and B or C` means "(A and B) or C", and `C` alone is then enough. This is the most common reason for a rule that matches far too many files.

Modules add structure: `pe.is_pe`, `pe.number_of_sections`, `pe.imphash()` (a hash of the import table, shared by samples built alike), `hash.sha256(0, filesize)` and `math.entropy(0, filesize) >= 7`. The hash functions return **lowercase** text: a comparison with an uppercase hash never matches. A module value that makes no sense for the file is **undefined**, and an undefined condition counts as false: `pe.number_of_sections != 5` doesn't match a PDF document.

<!-- section: running-rules | objectives: 1.5.1 -->
## Running rules and reading the result

```text
$ yara -r kestrel.yar /cases/IR-2026-118/files
Loader_Kestrel_Config /cases/IR-2026-118/files/host14/svcupd.exe
Loader_Kestrel_Config /cases/IR-2026-118/files/host22/tmp81.bin
```

Each line is the rule name, then the file. The target can be a file, a folder or a process.

| Option | Effect |
| --- | --- |
| `-r` | Also scans subdirectories; not the default |
| `-s` | Prints the matching strings |
| `-m` | Prints the metadata |
| `-t loader` | Only the rules with this tag |
| `-n` | Only the rules that are **not** satisfied |
| `-C` | The rule file is already compiled (with `yarac`) |

**What the output proves**: two files on two hosts share the characteristics chosen in the rule. **What it does not prove**: that they ran, or that they are identical. **Next step**: print the strings with `-s`, hash both files, compare them with the reference sample, then search both hosts for execution and persistence.

Accept compiled rules from trusted sources only: the documentation warns that they can execute code on your computer.

To scan a memory image, analysts use the YARA plugins of Volatility 3 rather than the file as a whole, so that a match is linked to a process. Because a packed sample is readable only in memory, a rule written on unpacked strings works on a memory image and stays silent on the packed file.

<!-- section: good-rules | objectives: 1.5.1 -->
## Writing a rule that lasts

| Problem | Symptom | Correction |
| --- | --- | --- |
| Based on the packer | Matches every UPX file, clean ones included | Use strings of the unpacked code |
| Common strings (`http://`, `kernel32.dll`, `This program cannot`) | Thousands of false positives | Keep strings specific to the family: mutex, configuration keys, spelling mistakes |
| `any of them` with weak strings | Too broad | `2 of`, or one strong string **or** several weak ones |
| `all of them` with many strings | Misses each new variant | Require a subset |
| No header or size test | Slow; matches reports and rule files | Add `uint16(0)` and `filesize` |
| Address or domain only | Expires with the infrastructure | Combine with code or structure |

Method, in order:

1. Collect several samples of the family and unpack them.
2. Extract strings and bytes that they share.
3. Remove those also present in clean software.
4. Write the condition: file type, size, then the strings.
5. Test on the known samples: all must match.
6. Test on a large set of clean files: none should match.
7. Fill in `meta` (author, date, description, reference, sample hash), then publish and version the rule.

Two rule types help to organize a set: a **private** rule is not reported and serves as a building block for others; a **global** rule must be satisfied before any other rule in the set is evaluated, for example a size limit.

> **Exam tip.** When a question gives a rule and a missed variant, compare the condition with the variant string by string. The usual answers: `all of` instead of `any of` or `2 of`, a missing `wide` or `nocase`, a fixed byte that should be a wildcard, or a packed file.

<!-- section: key-points -->
## Key points

- A rule has a name, optional `meta` and `strings`, and a mandatory `condition`. `meta` documents and never influences the match.
- Text strings are ASCII and case-sensitive by default; `ascii wide` covers both widths, `nocase` ignores case.
- `xor` covers one-byte keys; `base64` searches three encoded forms and not the clear text; `wide base64` finds text hidden in an encoded PowerShell command.
- Hexadecimal strings: `??` wildcard, `[4-6]` jump, `( A | B )` alternatives, `~` not.
- `all of them` demands every string, `any of them` one, `2 of` at least two. `and` binds tighter than `or`: use parentheses.
- `uint16(0) == 0x5A4D` tests `MZ` in little-endian; `filesize` does not work on a process.
- A match is a lead: confirm on the file and the host. No match is not a clean verdict, especially on packed files.
- Good rules rest on several specific, unpacked strings, a file type and a size, and are tested on clean files.
