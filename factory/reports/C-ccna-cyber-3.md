# C-ccna-cyber-3 — course chapters 23, 24, 25, 31 (CCNA Cybersecurity, English only)

## Files
- `content/ccna-cyber/course/chapters/23-network-web-social-attacks.en.md` — 2.5.1, 2.6.1, 2.7.1 (6 sections + key points)
- `content/ccna-cyber/course/chapters/24-endpoint-attacks-evasion.en.md` — 2.8.1, 2.9.1 (6 sections + key points)
- `content/ccna-cyber/course/chapters/25-certificates-pki.en.md` — 2.10.1, 2.11.1–2.11.5 (8 sections + key points)
- `content/ccna-cyber/course/chapters/31-endpoint-protection.en.md` — 3.1.1–3.1.3 (4 sections + key points)

Checks: `npx tsx factory/check-cert.ts ccna-cyber 23-… 24-… 25-… 31-…` → 0 problems for these chapters; `npm run content:validate -- --cert ccna-cyber --course --chapters …` → 0 problem(s). Prose words (code blocks excluded): 23 ≈ 2,230, 24 ≈ 2,060, 25 ≈ 2,260, 31 ≈ 1,790. 23 and 25 are slightly above 2,200 because they carry 3 and 6 objectives.

## Verified with WebFetch (2026-12-08)
- OWASP Top 10:2025 (top10.owasp.org/2025/, A05 page): A05:2025 Injection includes cross-site scripting (CWE-79) and SQL injection; full list A01–A10 read. Note: `top10.owasp.org` is not in `lib/vendors.ts` (only `owasp.org`, `cheatsheetseries.owasp.org`), so it is not linked; add it if questions cite it.
- RFC 9849 "TLS Encrypted Client Hello", Proposed Standard, March 2026 (datatracker.ietf.org).
- Windows Firewall (learn.microsoft.com): default inbound blocked unless solicited or matching a rule, outbound allowed unless matching a rule; profiles Domain/Private/Public (Public = default for unidentified networks); enabled by default; log path `%windir%\system32\logfiles\firewall\pfirewall.log`, default max 4,096 KB, nothing logged until dropped packets or successful connections logging is enabled.
- Wireshark TLS display filter fields: `tls.handshake.type`, `tls.handshake.extensions_server_name`, `tls.handshake.ciphersuite`, `tls.handshake.certificate`, `tls.handshake.extensions.supported_version`.

## From standards knowledge, not fetched (fetch budget) — reviewer may spot-check
- RFC numbers: 5280 (X.509), 5246/8446 (TLS 1.2/1.3), 6176 (SSL 2.0), 7568 (SSL 3.0), 8996 (TLS 1.0/1.1), 7465 (RC4), 6962 (CT), 2827 (BCP 38); PKCS RFCs 8017, 8018, 2315/5652, 5208/5958, 2986, 7292; TLS 1.3 suite list.
- NIST SP 800-57 strength equivalences (RSA-2048 ≈ 112 bits, P-256 ≈ RSA-3072 ≈ AES-128).
- Windows event IDs 4624, 4625, 4688, 4720, 1102 (Security) and 7045 (System); 4688 XML field names in the ransomware exhibit.
- Cisco Secure Endpoint (formerly AMP for Endpoints) retrospective detection; ClamAV maintained by Cisco Talos. Named briefly only (product configuration is out of scope).
- `ufw` kernel log line: real lines carry more fields (MAC, TOS, ID…); the exhibit omits some, invents none. The HIDS file-integrity alert and the C2 flow records are deliberately generic (no product format imitated).
- YARA rule syntax and `openssl x509 -noout -text` layout.

## Deliberately left out (not verifiable on accepted hosts)
- CA/Browser Forum certificate lifetime reductions (200 days since March 2026, etc.): cabforum.org not an accepted host; the sample certificate validity (181 days) stays within it.
- Hybrid post-quantum TLS groups (X25519MLKEM768): not verified, not mentioned.
- Amplification factors per protocol (DNS, NTP, memcached): no numbers given.

## Notes
- No links in the chapters; `course.yaml` references for these chapters are empty (not my file): the orchestrator may add Learn/OWASP/RFC references (candidates above).
- CVSS and SP 800-61 do not occur in these chapters.
- Spelling mixes British forms (behaviour, parameterised) as the CCNA chapters do; harmonise in review if wanted.
