# Q-scor-1b — questions SCOR, domain `concepts`, objectives 1.3.1, 1.4.1, 1.5.1

66 files `content/scor/questions/concepts/scor-1b-*.yaml`, all `draft`, English only. Validators: `CERT=scor npx tsx factory/validate.ts --prefix scor-1b-` → `66 files, 0 problem(s). Types: multi=11 single=48 dragdrop=5 ordering=2`; `npm run content:validate -- --cert scor --prefix scor-1b-` → 0 problem(s), 0 warning(s).

- Per objective: 1.3.1 (AI/LLM vulnerabilities) = 22, 1.4.1 (anti-phishing controls) = 22, 1.5.1 (cryptography) = 22.
- Types: single 48, multi 11 (8 "Choose two." with 5 options, 3 "Choose three." with 6 options), dragdrop 5, ordering 2. Matches the task mix.
- Difficulty: 17 easy, 33 medium, 16 hard (26 / 50 / 24 %).
- Single answers spread: a 10, b 12, c 13, d 13. After a length check, the correct option is the longest in 12 of 59 single/multi items (8 of them multi).
- Exhibits: 19 of 66. They are system prompts, a tool table, a red-team summary, DKIM-Signature and Authentication-Results header fields (layout of RFC 8601 Appendix B and RFC 9989 Appendix B), DNS zone entries (RFC 9989 B.2 layout, RFC 7208 record syntax), and IOS XE configurations (ACL, trustpoint, certificate map with IKEv2 profile, IKEv2 keyring with PPK, IKEv2 proposal). There is no `show` output, because I fetched no Cisco page with the layout of `show crypto ikev2 sa` or similar.

## Sources fetched (2026-12-15)

- OWASP GenAI: LLM01, LLM03, LLM04, LLM05, LLM06, LLM07, LLM08 and LLM10 2025 pages.
- RFCs: 3947, 3948, 4301, 6376, 7208, 7296, 8601 (full text, Appendix B), 8784, 8996, 9000, 9001, 9298, 9370, 9484, 9846 (incl. Figure 1 handshake flow), 9989 (full text: tags, np/sp/t, Appendix A.6 pct removal, B.1/B.2 examples, 5.1 domain owner actions), 10024.
- CISA "Implementing Phishing-Resistant MFA" (PDF, text extracted). MITRE ATT&CK T1566, T1566.004 and T1621. Duo "Policy & Control" (Verified Duo Push, authentication methods). Cisco "What Is Phishing?" page.
- Cisco: Next Generation Cryptography. IOS XE 17.x Security and VPN guide chapters: Configuring IKEv2 (match certificate / match identity, authentication local/remote, proposal examples, NAT keepalive), Configuring Authorization and Revocation of Certificates in a PKI (revocation-check order, none, certificate map fields and operators), Quantum-Safe Encryption Using PPK (ppk manual/dynamic, required, GETVPN excluded), IPsec NAT Transparency. Secure Access data sheet (QUIC/MASQUE sentence, not used in a question).
- NIST FIPS 203 and FIPS 204 PDFs (titles and abstracts, text extracted). csrc.nist.gov timed out.

## Doubts and points for review

1. **Reference titles inferred**: the Cisco IOS XE 17.x chapter titles follow the pattern already used in the bank ("Security and VPN Configuration Guide, Cisco IOS XE 17.x - <chapter> [Cisco IOS XE 17]"). WebFetch gave the chapter headings, not the full `<title>`. The OWASP GenAI titles use the "LLMxx:2025 … - OWASP Gen AI Security Project" form that other batches use. For LLM05, LLM07 and LLM08, WebFetch returned the heading without the suffix.
2. **Chapter 13 trap (FIX-course)**: "Phase 1 completes, but no traffic passes … often means UDP 4500 is blocked" is only right for NAT-T disabled on one peer. When UDP 4500 is blocked, IKEv1 main mode message 5 (RFC 3947) and IKEv2 IKE_AUTH (RFC 7296) already move to 4500, so phase 1 / IKE_AUTH itself fails. `scor-1b-natt-udp4500-blocked` states the RFC behavior: IKE_SA_INIT completes, then the tunnel never comes up.
3. **NGE categories**: the fetched Cisco page lists the Next Generation category as AES-GCM-256, SHA-384/512, ECDH/ECDSA-384 and HMAC-SHA-256. Chapters 12/13 also put SHA-256 there; WebFetch's summary may have dropped it. No question depends on SHA-256's category. `scor-1b-ikev2-proposal-avoid` only uses "IKE groups 1, 2 and 5: avoid" and "HMAC-SHA-1 / AES-CBC acceptable". It is close in spirit to `scor-1a-nge-avoid-algorithms` (DES/MD5), but the decision differs (DH group in an IKEv2 proposal).
4. **IKEv2 `integrity` keyword**: the IKEv2 guide's examples spell it both `sha1` and `sha-256`. The exhibit uses only `integrity sha1`, which appears in the guide.
5. **`ppk manual` exhibit**: the syntax comes from the PPK chapter (`ppk manual id <id> key [0|6|hex] <password> [required]`, `keyring ppk <name>` in the profile). The key string is invented, and `address` under the keyring peer is standard IKEv2 keyring syntax that I did not re-check on that page.
6. **Certificate map value**: `subject-name co branches` follows the guide's `subject-name co MyExample` form. I avoided the spacing of the `ou =` attribute forms.
7. **Not quoted from a fetched page**: ESP = IP protocol 50 and AH = 51 (stable; RFC 4301 summary did not show the numbers); TLS 1.2 suite names `TLS_RSA_WITH_AES_128_GCM_SHA256` / `TLS_ECDHE_RSA_WITH_AES_128_GCM_SHA256`; TLS 1.2 messages ServerKeyExchange/ClientKeyExchange used as ordering distractors; ATT&CK "Spearphishing via Service" description used in one distractor explanation; DNS-layer blocking by Umbrella/Secure Access is from the Cisco phishing page's product list (it does not say "DNS-layer" in words).
8. **Overlap check with parallel batches**: I deleted my IKEv2 NAT-T ordering question because `scor-1c-vpn-order-ikev2-nat` tests the same sequence, and replaced it with a TLS 1.3 handshake ordering. HNDL, AiTM session-cookie theft, Talos AI phishing and PQC-vulnerable algorithms are covered by scor-1a, so this batch tests controls and mechanisms, not those threats.
9. **Decisions avoided** (pipeline notes): no RADIUS ports, no Duo Trust Monitor, no Secure Email Threat Defense specifics (topic 5.7, and the EML-download conflict), no Secure Access QUIC/MASQUE ports, and no Verified Duo Push code length (default three digits; it changes by edition).
