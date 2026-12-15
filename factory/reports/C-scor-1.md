# C-scor-1 — course chapters 00, 11, 12, 13 (350-701 SCOR v2.0), English only

Date: 2026-12-15. Files written (English only, no `.fr.md`):

- `content/scor/course/chapters/00-getting-started.en.md` (about 1,380 words; intro, no objective)
- `content/scor/course/chapters/11-threats-social-engineering.en.md` (about 2,200 words; 1.1.1, 1.4.1)
- `content/scor/course/chapters/12-vulnerabilities-owasp-ai.en.md` (about 2,180 words; 1.2.1, 1.3.1)
- `content/scor/course/chapters/13-cryptography.en.md` (about 2,200 words; 1.5.1)

Word counts exclude section markers; tables are counted. Chapters 11, 12 and 13 are at the 2,200-word ceiling.

Checks: `npx tsx factory/check-cert.ts scor 00-getting-started 11-threats-social-engineering 12-vulnerabilities-owasp-ai 13-cryptography` → 0 problems for these chapters; `npm run content:validate -- --cert scor --course --chapters ...` → 0 problem(s). `content/scor/questions/` does not exist yet (no stems to compare).

## Sources fetched (2026-12-15)

- OWASP: top10.owasp.org/2025 (A01, A04, A05, A07 pages), genai.owasp.org LLM Top 10 2025 (LLM01, LLM03, LLM07, LLM08 pages), cheatsheetseries (CSRF, XSS, SQL injection), community.owasp.org Path Traversal.
- FIRST CVSS v4.0 and v3.1 specifications, FIRST EPSS; CISA KEV catalog; CISA "Implementing Phishing-Resistant MFA" (October 2022, PDF).
- Cisco: Security Vulnerability Policy (CVSS v3.1, SIR, CNA), Next Generation Cryptography, IOS XE PPK chapter (RFC 8784, SKIP), "Post-Quantum Cryptography on Cisco 8000 Series Secure Routers for IKEv2 Sessions", Catalyst 9300 17.15 PKI revocation chapter, FlexVPN/IKEv2 guide (XE 16.6), Umbrella QUIC tech note, Secure Access data sheet, Secure Email Threat Defense page, "What is a DDoS attack", "What is malware", Compare TACACS+ and RADIUS, Security Cloud Control "What's New 2024" (CDO rename, November 2024); Talos blog (Q3 2026 IR trends, AI phishing 2023, UAT-11985).
- MITRE ATT&CK T1557, T1110, T1014.
- RFCs: 3947, 3948, 4301, 6376, 7208, 7296, 7568, 8784, 8907, 8996, 9000, 9001, 9298, 9370, 9484, 9846, 9989, 10024.
- NIST: FIPS 203/204/205 and NIST IR 8547 (ipd and final, October 2026) PDFs from nvlpubs.nist.gov (csrc.nist.gov answered 503).

## Doubts and points for review

1. **New RFCs in 2026** used as current references: RFC 9846 (TLS 1.3, July 2026, obsoletes RFC 8446), RFC 9989 (DMARC, May 2026, obsoletes RFC 7489; `pct` removed, `t` tag added), RFC 10024 (hybrid ML-KEM groups for TLS 1.3, August 2026). Each checked on rfc-editor.org or datatracker. Question writers should not cite RFC 8446 or RFC 7489 as current.
2. **NIST IR 8547 final (October 2026)**: deprecated after 2030, disallowed after 2035 for quantum-vulnerable public-key algorithms; it also cites EO 14412 and OMB M-26-15 federal deadlines (2030/2031), which I left out (US federal policy, not exam material).
3. **Cisco Secure Access and MASQUE**: the only Cisco statement found is the data sheet sentence "Utilizes QUIC and MASQUE protocols for faster transit and VPP acceleration for better throughput." The Secure Client ZTA module guide and the Secure Access ZTA help page do not mention QUIC, MASQUE or ports; securitydocs.cisco.com answered 503. Chapter 13 only quotes the data sheet; the ports and fallback of client-based ZTA are left to chapter 41.
4. **Cisco IOS XE PQC page** (Cisco 8000, IOS XE 26.1): its sample configuration and `show` output do not match (DH group, ML-KEM size) and it writes both "Multi-Lattice" and "Module-Lattice". Only the `pqc` keyword, `optional` fallback, the release and platform are used, in prose; no configuration or output shown.
5. **Cisco Next Generation Cryptography page** predates the NIST PQC standards (it says there are no standards yet for post-quantum algorithms in Internet protocols). Its algorithm categories are used; its PQC statements are not, except "AES-256, SHA-384 and SHA-512 are believed to have postquantum security".
6. **CVE ID format** not stated: cve.org and nvd.nist.gov render only with JavaScript and could not be read; the CNA role is taken from Cisco's vulnerability policy.
7. **Cisco SIR**: the policy table has Critical, High, Medium and Informational; Low issues "are typically published as a bug Release Note Enclosure (RNE)". Its CVSS v3.1 sentence reads "as part of its standard process of evaluating reported potential vulnerabilities that do not have a CVE"; chapter 12 says only that PSIRT uses CVSS v3.1 in its evaluation process.
8. **OWASP API Security Top 10 2023** facts come from api-security.owasp.org (owasp.org redirects there). That host is not in the cisco entry of `lib/vendors.ts`; no link was written, but question writers who want it as a reference need the host added.
9. **TACACS+**: Cisco's comparison note says TACACS+ "encrypts" the body; RFC 8907 calls it obfuscation. Chapter 00 uses "protects ... (RFC 8907 calls it obfuscation)".
10. Not sourced on a fetched page, kept as general knowledge: XSS types stored/reflected (the XSS cheat sheet names only DOM-based), Secure Boot and measured boot as rootkit controls, ISE authorization on certificate attributes after EAP-TLS (to be confirmed by the chapter 62 writer), HTTP/3 "normally on UDP port 443".
11. **Exhibits**: chapter 11 shows a DMARC TXT record built from RFC 9989 Appendix B examples; chapter 12 shows the CVSS v4.0 and v3.1 example vectors from the FIRST specifications; chapter 13 shows an IKEv2 profile whose lines come from the IOS XE FlexVPN/IKEv2 guide examples (`authentication local/remote rsa-sig`, `pki trustpoint`) and the ENCOR chapter 23 form of `match identity remote address`. No `show` output was written.
12. Talos figure "phishing 37 % of IR engagements, Q3 2026" (post of October 29, 2026) will age; it is presented as a dated figure.
