# Q-cbrcor-3c: 48 questions, objectives 3.3.5 (13), 3.3.6 (13), 3.4.1 (22)

Types: 35 single, 8 multi, 3 dragdrop, 2 ordering. Difficulty: 12 easy, 24 medium, 12 hard. 23 questions have an exhibit.
`CERT=cbrcor npx tsx factory/validate.ts --prefix cbrcor-3c-`: 48 files, 0 problem(s). `content:validate` with the same prefix: 0 problem(s), 0 warning(s).
The correct answer is the longest option in 9 of 35 single questions. Positions: a 7, b 9, c 9, d 10.

## Checks

- Pages read with WebFetch on 2026-12-22: Microsoft (PE Format, Get-AuthenticodeSignature, SignatureStatus, about_PowerShell_exe, Sigcheck), ATT&CK techniques cited, YARA (rules, `pe` module), radare2 book (imports), man7 (`ldd`, `ld`), FIRST TLP, Splunk `predict` 10.4, Cisco XDR (Incidents, Incident Detail with AI Analysis), Cisco Security Analytics white paper, Flexible NetFlow command reference.
- PDFs: WebFetch downloads them but doesn't extract their text (SP 800-150, SP 800-86, SP 800-61 Rev. 3, Secure Network Analytics 7.5.0, Secure Cloud Analytics data sheet). The facts come from the text extracted by C-cbrcor-6; its copy of the Secure Network Analytics PDF is identical to the file downloaded today. STIX: WebFetch stopped before section 3.6 (versioning), read in the same text copy.
- Real output, some lines removed: `st-embedded-resource` and `st-static-elf` come from two harmless programs compiled for this batch (`rabin2`, `file`). Other exhibits use invented values. The Secure Network Analytics tables are simplified arrangements, as in chapter 35.
- Compared with the stems of 2a, 2c, 3a, 3b and 3e present at the time. One question identical in substance to `cbrcor-2c-ati-validate-beacon` was replaced (`sq-link-events`). 3d and 3f weren't written yet.

## Doubts

- `sq-camera-group`: the group dimension comes from the data sheet of Secure Cloud Analytics (December 2022), a product being absorbed by Cisco XDR. The question doesn't name the product, but the reference does.
- `sq-match-stage`: the mapping of patterns to tactics is a judgment consistent with ATT&CK. The stem says that the legitimate explanations are excluded.
- `st-hash-mismatch`: the exhibit shows documented properties, but the command was not run on Windows. The meaning of `HashMismatch` was read on the SignatureStatus page (`/en-us/dotnet/api/`), a path not accepted by `lib/vendors.ts`; the cited pages describe the cmdlet and the image hash.
- `st-match-imports`: the ATT&CK pages cited cover injection and keylogging. The `Run` key is on T1547.001 (read, not cited). `URLDownloadToFileA` is general knowledge of the Windows API; no page was read for it.
- `sq-late-detection`: the export of a record at the end of a flow or after a timer is documented; the time needed by the engine is general knowledge and no value is tested.

## Chapter to complete / correct

- `34-malware-static-reverse-engineering`, section `static-levels`, row "Compile time | Clue for the timeline | Written by the author's tools, easy to change": add that a reproducible build (`IMAGE_DEBUG_TYPE_REPRO`) puts part of a hash in this field, so a date in the future isn't proof of falsification. Source: https://learn.microsoft.com/en-us/windows/win32/debug/pe-format
- Same section, "Static analysis examines the file **without executing it**.": add that `ldd` can execute the file and that `objdump -p` is the safe alternative (https://man7.org/linux/man-pages/man1/ldd.1.html). Also tested and not taught: an empty import list also means static linking (https://man7.org/linux/man-pages/man1/ld.1.html); a DLL is examined through its export table; a signature with `HashMismatch`; a large resource treated as a new sample (https://attack.mitre.org/techniques/T1027/009/).
- `34-malware-static-reverse-engineering`, section `share`, question 2 "What must be removed?": add consistent replacement of addresses in flow records, and tear line reporting. Question 1 "May I?": add the marking "currently under investigation", which can forbid DNS lookups on the suspect domain. Source: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-150.pdf (3.4.1, 3.4.2, and the text on indicator production and publication)
- Same section, question 4 "Provide a way to update or withdraw an indicator": add the STIX method (same `id`, later `modified`, `revoked: true`, permanent, creator only). Source: https://docs.oasis-open.org/cti/stix/v2.1/os/stix-v2.1-os.html (3.6)
- `35-attack-sequences-iocs-ioas`, section `sequence-rules`, rule 3: add that a smaller upload doesn't exclude exfiltration, because data can be compressed first. Source: https://attack.mitre.org/techniques/T1560/
