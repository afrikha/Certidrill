# Q-ccna-cyber-2d — questions 2.7.1 and 2.8.1 (CCNA Cybersecurity, English only)

## Result
- 50 questions in `content/ccna-cyber/questions/monitoring/`, prefix `ccnacyber-2d-`: 25 on 2.7.1 (`se-*`), 25 on 2.8.1 (`ep-*`).
- Types: single 37, multi 8 (one is "Choose three."), dragdrop 3, ordering 2. Difficulty: 15 easy / 25 medium / 10 hard (8/12/5 and 7/13/5). 16 questions have an exhibit (log, header fields, sign-in log, hosts file, registry query, kernel line, sandbox report, EDR events, Windows Security events).
- Correct single answers: a 9, b 9, c 10, d 9. Option lengths were rebalanced where the correct answer stood out.
- `CERT=ccna-cyber npx tsx factory/validate.ts --prefix ccnacyber-2d-` → 0 problem(s); `npm run content:validate -- --cert ccna-cyber --prefix ccnacyber-2d-` → 0 problem(s), 0 warning(s).

## Sources fetched (2026-12-08) and used as references
- Cisco: What Is Phishing? (types incl. angler, BEC, AI-improved phishing, QR codes, "verify through a known number", limit public contact details); What Is Social Engineering?; What Is Malware?; What Is Ransomware? (key not always delivered, data held for a second ransom, backups).
- MITRE ATT&CK: T1566, T1566.004 (callback phishing, RMM tools), T1621 (MFA fatigue), T1684 and T1684.001 (social engineering / impersonation, "AI-enabled voice interactions", BEC), T1071, T1568.002 (DGA as fallback), T1490 (exact `vssadmin`, `wmic`, `wbadmin`, `bcdedit` commands used in the exhibit), T1486 (worm-like spread with valid accounts and admin shares), T1547.001 (Run keys), T1036.005 (svchost.exe name abuse).
- CISA "Implementing Phishing-Resistant MFA" (FIDO/WebAuthn, push bombing, number matching, SIM swap, SS7).
- Cisco Talos "Cybercriminal abuse of large language models" (LLMs as a force multiplier).
- NIST SP 800-83 Rev. 1 PDF (virus, worm, Trojan horse, blended attack, malicious mobile code, backdoor, keystroke logger, rootkit); CSRC glossary "buffer overflow".
- Microsoft Learn: Data Execution Prevention; Exploit protection reference (ASLR, CFG, stack pivot).
- RFC 8601 (Authentication-Results syntax: `spf=pass smtp.mailfrom=`, `dkim=pass header.d=`).

## Doubts and points for review
- **ATT&CK reorganization (2026).** T1656 Impersonation now redirects to T1684.001 "Social Engineering: Impersonation", and the new pages show a tactic named "Stealth". No question names a tactic or depends on the tactic count; references point to the new IDs. Other batches citing T1656 should be updated.
- **From knowledge, not fetched:** Windows event 4624 with logon type 3 = network logon (exhibit of `ep-rw-spread-admin-account`); the genuine svchost.exe path (System32) and parent (services.exe); `reg query` output layout; Linux kernel segfault line layout (`segfault at … ip … sp … error 14`, truncated after the error code, 32-bit process so the faulting address is 0x41414141); `ss -tnp` column layout; DMARC `p=reject` semantics and `dmarc=pass header.from=` (RFC 7489 not fetched; DMARC is cited through ATT&CK T1566 M1054). Exhibits keep only fields I am confident of; no product log format is imitated.
- **Not in a fetched source:** persuasion principles (social proof, scarcity, authority, intimidation) in `se-social-proof`, and quid pro quo / shoulder surfing as distractors in `se-pretext-contractor` (standard terms; Cisco pages do not define them). Remove if strict sourcing is required.
- **Deepfake and voice cloning**: no accepted-host source describes voice cloning in detail; questions rely only on ATT&CK T1684 ("AI-enabled voice interactions") and on verification controls, never on a cloning capability figure.
- **Domains**: lookalike and DGA-style names use reserved names only (example.net/.org, `.example`), noted in the stems where needed.
- **Overlap check**: `ccnacyber-2b-trans-dns-nxdomain` already tests DGA identification from NXDOMAIN bursts, so this batch tests the DGA fallback after blocking (`ep-c2-block-fallback`) instead. `ccnacyber-1a-cia-double-extortion` asks the CIA property; `ep-rw-restored-still-extorted` asks why backups do not end the extortion.
- `tailgating` appears only as a target in the controls drag-and-drop (vestibule), to avoid the tailgating/piggybacking consent distinction, which sources define inconsistently.
