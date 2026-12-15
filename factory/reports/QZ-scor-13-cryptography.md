# QZ-scor-13-cryptography: end-of-chapter quiz, SCOR chapter 13-cryptography

File: `content/scor/quizzes/13-cryptography.yaml`, 10 questions `scor-qz-13-01` to `-10`, English only, all objective 1.5.1. `npx tsx factory/check-quiz.ts scor 13-cryptography` gives 0 problem(s) and 0 warning(s), before and after the candidate reread.

- Types: 6 single, 2 multi (Choose two, 5 options), 1 ordering (4 of 6), 1 dragdrop (4 targets, 6 items, no reuse). Positions 6 to 10 are single, multi, ordering, dragdrop and multi.
- Difficulty: 1, 1, 2, 2, 2, then 3 x 5.
- Topics: hash irreversibility; MASQUE over HTTP/3 = UDP 443; signature vs hash/HMAC/TLS for image origin; AH through PAT (use ESP + NAT-T); TLS 1.3 cipher suite naming; TLS 1.3 passive inspection (encrypted certificate, no static RSA); IKEv2 profile with local pre-share and remote rsa-sig; RFC 9370 hybrid IKEv2 sequence; IOS XE PKI troubleshooting (cached CRL, no CRL without none, non-authoritative clock, OCSP nonce); PPK plan (GETVPN excluded, `required`, ML-DSA does not help HNDL, AES-256).
- Bank overlap avoided: none of the 22 bank 1.5.1 decisions is reused. The bank tests `revocation-check ocsp none`, the PSK vs certificate scale, ESP vs AH protocol numbers, the PPK purpose, connect-ip and the TLS 1.3 change list. The quiz tests other decisions on the same areas, as listed above.

## Pipeline notes applied

- Chapter 13 trap "phase 1 completes but no traffic passes = UDP 4500 blocked" (logged as wrong): no question uses it.
- IOS XE ML-KEM CLI (`pqc`, `optional`, release 26.1, 8000 Series): the PQC-on-8000-Secure-Routers FAQ I fetched confirms hybrid ML-KEM and an optional mode but gives no release or keyword. Q10 therefore says only "releases that do not support ML-KEM", and no answer depends on the CLI.

## Sources fetched (2026-12-15)

Cisco: IOS XE 17.x guide chapters on PPK, on authorization and revocation of certificates, on IKEv2 (including Cisco's example profile with `authentication local pre-share` and `authentication remote rsa-sig`) and on IPsec NAT Transparency; tech note 222538 "Loss of Network Time Impacts PKI"; Next Generation Cryptography; the 8000 Secure Router PQC FAQ (not cited).

Standards: RFC 3948, 8784, 9114, 9298, 9370, 9484, 9846, plus 5288, 5289 and 7905 for the exact names of the TLS 1.2 distractor suites. NIST FIPS 204 abstract.

## Doubts

1. Q4 explanation: "in transport mode AH still protects the immutable IP header fields" is standard AH behaviour (RFC 4302), but I did not fetch RFC 4302's text. The fetched RFC 3948 confirms only that protecting the outer addresses is incompatible with NAT and that AH is out of NAT-T's scope.
2. Q6: the correct option describes active decryption in general terms: an inline device terminating TLS as a proxy. I did not tie it to an FTD rule action, so it does not depend on whether the FTD "known key" action works with TLS 1.3.
3. Q8: RFC 9370 is generic. Using ML-KEM-768 as the additional key exchange comes from the chapter and Cisco's FAQ ("hybrid key exchange"). No IANA transform ID is shown.
4. Q10: "Without `required`, a peer without a PPK continues without one" rests on RFC 8784 (an optional PPK falls back to normal IKEv2) and on Cisco's definition of `required` ("no fallback"). The Cisco page does not describe the case without `required`.
5. Chapter 13: nothing new found wrong besides the logged UDP 4500 trap. Its sentence "ML-KEM in IKEv2 from IOS XE 26.1 on Cisco 8000 Series Secure Routers, `pqc` keyword, `optional`" is not confirmed by a Cisco configuration guide I could fetch: the FAQ has no release, and the syntax appears only in a Cisco blog found by search. FIX-course could source it or soften it.
6. The Cisco IKEv2 guide lists DH group 5 in the IKEv2 default proposal, which Cisco's NGE page places in Avoid. This is not used in the quiz, but it could be a future bank question once it is checked.
