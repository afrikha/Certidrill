# C-ccst-cyber-1 — course chapters 00, 11, 12, 13 (CCST Cybersecurity, English and French)

## Output
- `content/ccst-cyber/course/chapters/00-getting-started.{en,fr}.md`: format (from R-cisco-5 §3 and the blueprint, not refetched), Certidrill weights 10/20/30/25/15 % labelled as Certidrill's (Cisco publishes none), reading questions, confusing pairs, names and versions (SP 800-61 Rev. 2 taught, Rev. 3 as context; Microsoft Defender Antivirus / Windows Firewall; CCNA Cybersecurity; Windows 10 end of support), study plan.
- `11-security-principles.{en,fr}.md`: 1.1.1 (7 sections).
- `12-threats-vulnerabilities.{en,fr}.md`: 1.2.1 (9 sections).
- `13-access-encryption.{en,fr}.md`: 1.3.1–1.3.4, 1.4.1–1.4.4 (10 sections).
- Check: `npx tsx factory/check-cert.ts ccst-cyber 00-getting-started 11-security-principles 12-threats-vulnerabilities 13-access-encryption` → 0 problems for these chapters; `npm run -s content:validate -- --cert ccst-cyber --course --chapters …` → 0 problem(s).
- No links in the chapters, `course.yaml` untouched (references stay `[]`).

## Length
`wc -w` (markup and tables included): 00 ≈ 1,240, 11 ≈ 1,670, 12 ≈ 2,190, 13 ≈ 2,900. Above the 600–1,200 fundamentals range: the CCST is entry level but 1.1.1 and 1.2.1 each bundle 8–10 terms and chapter 13 bundles 8 objectives (two topics), so I kept the depth needed to answer questions on each term. In line with the sibling CCST chapters already in the folder (31 ≈ 2,600, 32 ≈ 2,750). Trim 13 if the reviewer prefers (the protocol and strong/weak tables are the densest parts).

## Sources fetched (2026-12-08)
- NIST SP 800-63B-4 (pages.nist.gov/800-63-4/sp800-63b.html, §3.1.1.2): 15 characters single-factor, 8 with MFA, max at least 64, no composition rules, no periodic change (change on evidence of compromise), blocklist with reason, no hints, no KBA, password managers allowed, paste SHOULD, rate limiting. Note: `pages.nist.gov` is not in the cisco `docsHosts`; not used as a link.
- RFC 2865 (www.rfc-editor.org): UDP 1812 (1645 early), Access-Request/Accept/Reject/Challenge, only User-Password hidden with MD5 + shared secret, shared secret never sent, NAS is the client, proxying.
- NIST SP 800-131A Rev. 2 (nvlpubs PDF, read locally): three-key TDEA encryption disallowed after 2023 (legacy decryption allowed); SHA-1 disallowed for digital signature generation; 112-bit minimum strength, RSA ≥ 2048. Rev. 3 is only a draft (2024).
- ISC2 Code of Ethics (www.isc2.org/ethics): the four canons (paraphrased slightly shortened in the chapter). `isc2.org` not in docsHosts; no link.
- SHA-256 and MD5 example digests computed locally with `sha256sum`/`md5sum`.

## Doubts (written from established knowledge, not fetched this run)
- RADIUS accounting port 1813 / 1646 (RFC 2866), TACACS+ TCP 49 and "obfuscation" wording (RFC 8907), 802.1X roles, ESP/AH, IKE UDP 500/4500, port numbers of the protocol table (HTTPS 443, SSH 22, FTPS 990, SMTP 587/465, IMAPS 993, POP3S 995, LDAPS 636, DoT 853, RDP 3389, TFTP 69): standard values, not refetched.
- RC4 prohibited in TLS (RFC 7465), TLS 1.0/1.1 deprecated (RFC 8996), SSL 2.0/3.0 prohibited: not refetched; RFC numbers not written in the chapter.
- OWASP IoT Top 10 (2018) item order (I1 weak passwords, I2 insecure network services, I4 update mechanism) and Mirai 2016 via default credentials: from memory.
- CISA/FBI advise against paying ransoms: from memory (#StopRansomware guidance).
- Tailgating vs piggybacking: sources disagree; the chapter says so and gives the same defense.
- Gray hat and white/black hat definitions, attacker types, reasons for attacks: Cisco NetAcad-style taxonomy, no single official source.
- Article 323-1 of the French Penal Code and the US Computer Fraud and Abuse Act named as examples of unauthorized-access laws (no deadline or penalty stated).
- Chapter 00: "Delivery: Certiport" only (online proctoring for CCST not verified, left out); exam facts from R-cisco-5, not refetched.
- French: "Windows Firewall (Pare-feu Windows)" and "Microsoft Defender Antivirus" kept in English per the brief; the shared glossary has no security-concept terms (hachage, empreinte, défense en profondeur taken from the sc-900 French chapters). "Comptabilisation" for accounting follows objectives.yaml.
