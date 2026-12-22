# C-sdsi-1 — COURSE, SDSI (300-745 v1.0), English only

Files: `content/sdsi/course/chapters/00-getting-started.en.md` (no objective), `11-design-method-endpoints.en.md` (1.1.1), `12-identity-continuous-trust.en.md` (1.1.2), `13-email-threats.en.md` (1.1.3). 2141, 2174, 2173, 2123 words (`wc -w`). `check-cert`: 0 problems in these chapters.

## Sources (read 2026-12-22)

`course.yaml` was not edited: the references are for the orchestrator to copy. The PDF, RFC, ATT&CK and Duo pages were downloaded and searched for the point, not read in full.

**00**: `factory/reports/R-cisco-25.md`, `factory/reports/A-sdsi.md`, `factory/profiles/sdsi.md`. No page reopened.

**11**
- https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-160v1r1.pdf (appendix E, design principles)
- https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-207.pdf (tenets; 3.2.1 agent and gateway, 3.2.3 portal)
- https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-46r2.pdf (threats of telework devices, tiers of access, separate network)
- https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-83r1.pdf (limits of antivirus software); `NIST.SP.800-167.pdf` (allowlisting, audit mode); `NIST.SP.800-124r2.pdf` (management of applications for personal phones), same folder
- https://docs.amp.cisco.com/en/SecureEndpoint/Secure%20Endpoint%20User%20Guide.pdf (endpoint isolation)
- https://attack.mitre.org/mitigations/M1040/ and `M1038/`

**12**
- https://pages.nist.gov/800-63-4/sp800-63b.html (3.2.5 phishing resistance; 2.2, 2.3 and appendix B synced keys; 5.2 and 5.3 sessions)
- https://duo.com/docs/authentication-methods-security-guide ; https://duo.com/docs/risk-based-auth ; https://duo.com/docs/passwordless
- https://www.cisco.com/c/en/us/td/docs/security/identity/user-trust-level/user-trust-level.html (WebFetch)
- https://attack.mitre.org/techniques/T1621/ ; `T1539/` ; `T1550/004/` ; `T1684/`
- The other Identity Intelligence facts (sources, checks, write permissions) come from SSCA chapter 21, not read again.

**13**
- https://www.rfc-editor.org/rfc/rfc9989.txt (2.2, 2.4, 4.4, 7.4, 11.4) ; `rfc7208.txt` ; `rfc6376.txt`
- https://attack.mitre.org/techniques/T1566/ ; `T1534/` ; `T1657/` ; `T1114/003/` ; `T1486/` ; https://attack.mitre.org/mitigations/M1053/
- https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8374r1.pdf (Rev. 1, final since June 2026)
- https://www.cisco.com/site/us/en/products/security/secure-email/index.html ; https://www.cisco.com/c/en/us/products/collateral/security/cloud-email-security/datasheet-c78-742868.html (WebFetch, extracts)

## Doubts (no question should depend on them)

1. **"On-network, off-network, and remote" (1.1.a)**: Cisco doesn't define the three words. Chapter 11 gives its own reading and says so. A stem must describe the situation (company connection or not, access to internal applications or not), never use the word alone.
2. **Duo Push with proximity verification**: Duo lists it as phishing-resistant because of the origin binding by Duo Desktop. NIST SP 800-63B says that out-of-band authentication isn't phishing-resistant. Attribute the statement to Duo; never ask whether NIST accepts it.
3. **"Continuous trust"**: no definition by Cisco found. The chapter uses SP 800-207 (tenet 6) and "session monitoring" of SP 800-63B. The stem must state the need (react during the session), not the label.
4. **A mail from a stolen genuine mailbox passes DMARC**: deduction from RFC 9989 (DMARC authenticates domains). Put "SPF, DKIM and DMARC pass" in the exhibit, as the worked example does.
5. **DMARC `reject`**: RFC 9989 says that domains whose users write to mailing lists SHOULD NOT publish it, and that receivers MUST NOT reject on that policy alone. Many older texts say "always reach reject": no question should make `reject` the best answer without a stem that settles it (for example, a domain that sends only automatic mail).
6. **Gateway against API**: Cisco's page says "pre-delivery" and "post-delivery" and one console for both modes. "API sees internal mail" is documented for Secure Email Threat Defense with Microsoft 365 only: give the fact in the stem for any other service. The failure modes of the two placements are general engineering, not a quote.
7. **Editorial choices, without a source**: the "requirement to approach" tables, the ranking of controls, the numbers of the worked examples, the fail open and fail closed examples, the "minute and a half" per question.
8. **Assurance levels**: only AAL2 and AAL3 for synced keys were checked. No question on time limits.

## Deviations

- **Rule slip**: the third `www.cisco.com` WebFetch (email data sheet) was sent in the same message as two local shell commands, one of which downloaded pages from NIST and the RFC Editor. The other two were alone. Never `curl` on that host.
- `docs.oort.io` returns an empty page without JavaScript: the Cisco copy was used.
- No page contained an instruction addressed to an AI, as far as the text read shows.
- No question exists yet in `content/sdsi/questions/`: nothing to compare.
- Left out for lack of space: S/MIME, MTA-STS and ARC in chapter 13, certificates as a phishing-resistant factor in chapter 12, mobile threat defense in chapter 11.
