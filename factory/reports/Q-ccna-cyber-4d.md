# Q-ccna-cyber-4d — questions, CCNA Cybersecurity, domain `intrusion` (4.9.3–4.9.6, 4.10.1)

## Output
- 35 files `content/ccna-cyber/questions/intrusion/ccnacyber-4d-*.yaml`, English only, all `status: draft`.
- Per objective: 4.9.3 = 4 (`proc-*`), 4.9.4 = 3 (`api-*`), 4.9.5 = 3 (`hash-*`), 4.9.6 = 3 (`url-*`), 4.10.1 = 22 (`rx-*`).
- Types: single 26, multi 6 (one "Choose three."), dragdrop 2 (API sequences → behaviour; regex → data), ordering 1 (process chain from PID/PPID). Difficulty: 10 easy / 18 medium / 7 hard (28.6 / 51.4 / 20 %). Correct single answers: a 7, b 5, c 7, d 7.
- 17 questions have a `text` exhibit (Sysmon events 1 and 13, EDR and FIM alerts, process list, sandbox API trace, IDS payload, proxy log, access log lines, config lines, DHCP leases, digests). Other regex items give the pattern and values inline in the stem.
- Checks: `CERT=ccna-cyber npx tsx factory/validate.ts --prefix ccnacyber-4d-` → 35 files, 0 problem(s); `npm run -s content:validate -- --cert ccna-cyber --prefix ccnacyber-4d-` → 0 problem(s), 0 warning(s).
- No CVSS, no SP 800-61 content. No question depends on PSI, on the number of ATT&CK tactics, on a tactic name (none is named) or on a technique ID (IDs appear only in reference titles and URLs).

## Sources fetched (2026-12-08)
- Python `re` documentation and Regular expression HOWTO (`.`, anchors, `* + ?`, `{m,n}`, sets, `[^...]`, `|` "very low precedence", `\b`, `\w` = alphanumerics and underscore, `(?i)`, greedy `<.*>` vs lazy `<.*?>`, quantifier on a group).
- Microsoft Learn: SetWindowsHookExW (WH_KEYBOARD_LL monitors low-level keyboard input), MiniDumpWriteDump (needs PROCESS_QUERY_INFORMATION and PROCESS_VM_READ), Conventions for Function Prototypes (A = Windows code page/ANSI, W = Unicode), Sysmon (default hash SHA1; MD5, SHA256, IMPHASH supported; event IDs 1, 8, 10, 13, 25).
- MITRE ATT&CK: T1055.012 (process hollowing call sequence), T1003.001 (LSASS memory, MiniDumpWriteDump), T1546.008 (accessibility features, SYSTEM at logon screen), T1546.012 (IFEO Debugger value, path under HKLM), T1547.004 (Winlogon Userinit/Shell), T1036.005 (trusted name or location, parent mismatch).
- RFC 9110 (Host carries host and port of the target URI; CONNECT target is host and port of the tunnel destination), RFC 1034 (labels from node to root), CSRC FIPS 180-4 page.

## Verified locally, not on a fetched page
- Every regex answer and distractor was run with Python's `re` (script in the private scratch folder), including the six `10.1.1.1` source values, the `^[^#]` lines with an indented comment, the greedy/lazy captures and the SHA-256 extraction against a 128-character SHA-512 value.
- `e3b0c442…b855` is the SHA-256 of empty input (computed with `hashlib`); FIPS 180-4 does not print it. All other hash values in exhibits are random values generated locally.

## Doubts and choices
- **Sysmon field names** (`Image`, `CommandLine`, `CurrentDirectory`, `IntegrityLevel`, `Hashes`, `ParentProcessId`, `ParentImage`, `EventType`, `TargetObject`, `Details`) come from the Sysmon event schema as commonly seen; the fetched Learn page describes the events but does not list their fields. The exhibits are extracts, not full events.
- **svchost.exe started by services.exe** and **default Userinit data `C:\Windows\system32\userinit.exe,`** are established Windows facts not quoted on a fetched page (T1547.004 only says Userinit points to userinit.exe). **Sticky Keys shortcut** for sethc.exe: T1546.008 names sethc.exe "sticky keys"; the five-Shift shortcut is not spelled out in the question.
- **API names not on a fetched page**: GetForegroundWindow, RegOpenKeyExW, CreateFileW, WriteFile, NtUnmapViewOfSection (named by T1055.012), SetThreadContext, ResumeThread, RegSetValueExA/W. URLDownloadToFile's Learn page sits under `/en-us/previous-versions/...`, a path not accepted by `lib/vendors.ts`, so no download API appears in a correct answer.
- **Proxy log format** in `url-connect-tunnel` is generic key=value text, not a specific product's format.
- **Overlap with other batches**: 3.6.x already tests hashes, URLs and sandbox process/registry findings (3d-*), and 3.2.1/3.3.4 test Run keys, LSASS access and injection. I chose different decisions: Sysmon fields of a masquerading svchost, IFEO Debugger, Userinit, PID/PPID chain, A/W suffix, hollowing, empty-file hash, no conversion between digest algorithms, utilman replaced by cmd (hash equality), registered domain read from the right, URL rebuilt from request line + Host, CONNECT hides the path. Closest pairs a reviewer may want to compare: `api-hollowing` with 3d-sys-injection and 3a-os-win-injected-thread (injection theme, different technique and question), `hash-utilman-cmd` and `proc-ifeo-debugger` (same accessibility-feature backdoor, two different artefacts), `api-sequence-match` LSASS target with 3b-ioa-lsass-access.
- The 4a–4c batches were being written at the same time; I could not check my 4.9/4.10 decisions against them.
