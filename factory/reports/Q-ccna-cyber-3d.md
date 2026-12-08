# Q-ccna-cyber-3d — questions, CCNA Cybersecurity, domain `host` (3.6.1–3.6.3)

## Output
- 36 files `content/ccna-cyber/questions/host/ccnacyber-3d-*.yaml`, English only, all `status: draft`.
- Per objective: 3.6.1 = 12 (`hash-*`), 3.6.2 = 12 (`url-*`), 3.6.3 = 12 (`sys-*`).
- Types: single 26, multi 6 (two per objective), dragdrop 3 (one per objective), ordering 1 (3.6.1). Difficulty: 11 easy / 18 medium / 7 hard (30.5 / 50 / 19.5 %). Correct single answers: a 5, b 7, c 7, d 7.
- 22 questions have a `text` exhibit (sandbox report extracts: hashes, process trees, file, registry, DNS, HTTP and TCP sections; `sha256sum` output; URL redirect chain). This is more than a third, because the objective is the interpretation of report output.
- Checks: `CERT=ccna-cyber npx tsx factory/validate.ts --prefix ccnacyber-3d-` → 36 files, 0 problem(s); `npm run -s content:validate -- --cert ccna-cyber --prefix ccnacyber-3d-` → 0 problem(s), 0 warning(s).
- No CVSS or SP 800-61 content. Nothing depends on PSI, on the number of ATT&CK tactics or on the name "Defense Evasion". The tactic dragdrop (`sys-tactic-match`) uses only Execution, Persistence, Command and Control, Impact, Discovery and Exfiltration, which are all on the current tactics page. The process injection question names no tactic: ATT&CK now files T1055 under "Stealth".

## Sources fetched (2026-12-08)
- Cisco Secure Malware Analytics Admin Guide 2.20.2, Introduction. It only confirms "static and dynamic analysis techniques" and does not describe report sections, scores or Glovebox.
- CSRC FIPS 180-4 page and the FIPS 180-4 PDF (digests of 160 to 512 bits; any change gives a different digest). RFC 6151 (MD5: 128-bit; "no longer acceptable where collision resistance is required").
- RFC 3986 (components; authority = [userinfo@]host[:port]; §7.6 semantic attacks with the userinfo example; percent-encoding). RFC 5890 (A-label, `xn--` ACE prefix, confusables). RFC 9110 (title; 301/302 definitions; the 404 definition was not in the part read).
- MITRE ATT&CK: Tactics (Enterprise), T1547.001 (Run keys and Startup folder paths, run at user logon), T1490 (vssadmin, wbadmin and bcdedit command lines; tactic Impact), T1568.002 (DGA: NXDOMAIN, high-entropy names), T1055 (process injection, VirtualAllocEx/WriteProcessMemory/CreateRemoteThread), T1036.007 (double extension), T1041, T1071.001.
- Microsoft Learn: Sysmon (event IDs 1, 2, 3, 8, 11, 13, 22; hash algorithms), sc.exe create (`start= auto` starts at restart with no logon; `demand` is manual), Configure trusted roots and disallowed certificates (Windows fetches `authrootstl.cab` from ctldl.windowsupdate.com).
- CSRC SP 800-83 Rev. 1 landing page. One fetch failed with a 404 (CSRC glossary "indicators of compromise").

## Doubts and choices
- **Sandbox report layout**: every report exhibit is generic text in the style of chapter 34 and names no product, because no fetched Cisco page shows a real report layout. Hash values are random values generated locally. Domains use example.com/net/org and the `.example` TLD; addresses come from the documentation ranges. The one exception is `xn--exmple-4nf.com` in `url-idn-lookalike`: by definition, a look-alike of example.com cannot be under example.com. The value was computed and round-tripped with Python's IDNA codec.
- **`url-os-traffic`**: the ctldl.windowsupdate.com request is shown as `GET .../authrootstl.cab` with "(paths shortened)", because the Learn page gives the host and file name but not the full path.
- **References that support only part of a question**: `url-defanged` (defanging has no standard; it cites RFC 3986), `url-compromised-site` (the explanation calls `/wp-content/uploads/` the WordPress upload folder; no source was fetched), `hash-known-good-tool` (the 7-Zip copy is a scenario element; no page fetched), `sys-office-child` (Sysmon page for process-creation logging only), `sys-hardcoded-ip` and `sys-beacon` (T1071.001; the beaconing-interval reasoning comes from the course chapter, not from the page), `url-404-stage` (RFC 9110; 404 wording from established knowledge).
- **Commands shown without their own reference page**: `whoami /all`, `ipconfig /all`, `net view` (descriptions from established knowledge), and the `rundll32.exe <dll>,<entry>` form. `vssadmin`/`bcdedit` come from T1490 and `sc.exe create` from its Learn page.
- **Overlap with other batches** (checked against the 2a–2e and 3a–3b files present during the task): I removed or rewrote three of my first drafts that repeated a sibling decision: renamed file with the same hash (2b-meta-file-hash), renamed files to `.lkd` meaning ransomware (3b-ioa-shadow-delete), and NXDOMAIN burst meaning DGA (2b-trans-dns-nxdomain; mine now asks which entry identifies the live server). Close themes remain:
  - `hash-variants-same-c2` and `hash-polymorphic-runs` are close to 2e-evade-polymorph-controls, 3a-av-hash-variant and 3b-ioc-hash-recompiled ("a hash misses variants"). Mine ask for the reading of two reports (shared Run value and domain; a stable sample hash with a changing payload hash).
  - `sys-recovery-inhibit` uses the same vssadmin/bcdedit commands as 2d-ep-rw-inhibit-recovery and 3b-ioa-shadow-delete, but asks to separate them from discovery commands.
  - `sys-beacon` overlaps one choice of 2d-ep-mw-sandbox-capabilities.
  A reviewer may want to drop one of each pair.
- **`hash-dropped-payload`** deliberately contrasts with 2a-ds-email-attachment-hash: there the attachment hash is the answer, here the dropped payload's hash is.
- **`url-userinfo`**: browsers may warn about or strip user information in URLs; the question asks only which host the URL designates (RFC 3986), which does not depend on browser behaviour.
