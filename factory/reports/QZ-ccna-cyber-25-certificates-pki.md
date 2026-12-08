# QZ-ccna-cyber-25-certificates-pki — report

File: `content/ccna-cyber/quizzes/25-certificates-pki.yaml`, 10 questions (`ccnacyber-qz-25-01` to `-10`), English only.
Check: `npx tsx factory/check-quiz.ts ccna-cyber 25-certificates-pki` → 0 problem(s), 0 warning(s). I ran it again after rereading the quiz as a candidate.

## Plan

| # | Obj. | Diff. | Type | Decision tested |
|---|---|---|---|---|
| 1 | 2.10.1 | 1 | single | What a certificate is for: it binds a public key to an identity, signed by a CA |
| 2 | 2.11.5 | 1 | single | PKCS #11, the token/HSM API (no mock-exam question tests #11) |
| 3 | 2.10.1 | 2 | single | OCSP stapling compared with CRL, CT and pinning |
| 4 | 2.11.3 | 2 | single | What RSA key transport puts in ClientKeyExchange, and that it gives no forward secrecy |
| 5 | 2.11.1 | 2 | single | Risk of a `DH_anon` suite even with AES-256-GCM: MITM |
| 6 | 2.11.4 | 3 | single (exhibit) | IDS alert on record version 0x0301 when TLS 1.3 was negotiated: false positive |
| 7 | 2.11.1 | 3 | dragdrop (reuse) | Five suites checked against forward secrecy, authentication and AEAD (trap: static `ECDH_RSA`) |
| 8 | 2.11.3 | 3 | ordering | TLS 1.3 ECDHE from the client's side: key_share, derive keys, decrypt Certificate, check CertificateVerify |
| 9 | 2.11.2 | 3 | multi (exhibit) | Signature Algorithm is the issuer's (RSA) and the subject key is EC, so the gateway needs ECDSA suites in TLS 1.2 |
| 10 | 2.10.1 | 3 | multi (exhibit) | Expired intermediate with a valid leaf: send the renewed CA certificate (same name and key) |

## Sources fetched

RFC 8446 (sections 2, 4.2.1, 4.2.8, 4.3.1, 4.4.3, 5.1), RFC 5246 (7.4.2, 7.4.7.1, A.5), RFC 5288, RFC 5289, RFC 8422, RFC 6066 (section 8), RFC 7512, RFC 5280 (6.1, 6.1.3, 6.1.4).

## Doubts and points not verified against a fetched page

- Q3: the fetched section 8 of RFC 6066 does not say that the stapled OCSP response is signed by the responder. I took that from OCSP itself (RFC 6960) and the chapter, but did not fetch RFC 6960 for this task.
- Q2: RFC 7512 describes PKCS #11 as an API for "devices that hold cryptographic information and perform cryptographic functions" but does not use the words HSM or smart card. The chapter does.
- Q6: the exhibit uses simplified field labels ("Record layer version", "Handshake version"), not Wireshark's exact tree labels, which I did not check. This follows the style of the mock exhibits.
- Q7: the chapter says static DH key exchange was removed in TLS 1.3, and its table lists only ephemeral DHE and ECDHE as forward secret. It never names the `ECDH_` (static) TLS 1.2 suites, so a learner has to work that out. RFC 8422 says the removed ECDH_RSA and ECDH_ECDSA algorithms are among the deprecated ones that lack forward secrecy. I left `DH_anon` out of the matching on purpose: whether it is ephemeral is not clear, and that would have made the verdict ambiguous.
- Q10: the fix (send the renewed CA certificate, which has the same name and key) follows from RFC 5280 6.1.3, which checks the signature with the issuer's public key, the issuer name and the validity of each certificate. The chapter teaches these checks but not CA certificate renewal. The stem states that paths are built only from what the server sends, so that AIA fetching or cached intermediates cannot be argued.
- Closeness to the mock exam: questions 4, 6 and 10 touch the same areas as mock questions `cert-cross-network` (the encrypted premaster secret is a wrong option there and the correct answer here), `ver-negotiated-12` (same kind of exhibit, but TLS 1.3 and a false-positive alert) and `cert-missing-intermediate` (a missing intermediate there, an expired one here). Each one tests a different decision with a different answer.

## Chapter remarks (not edited)

- The fetched RFC 5246 page says the RFC is obsoleted by RFC 8446 and RFC 9846. The chapter cites RFC 5246 for TLS 1.2 and RFC 8446 for TLS 1.3 and does not mention RFC 9846. I did not check what RFC 9846 is: worth checking for the next chapter revision.
- The chapter says the TLS 1.2 suite hash serves the PRF ("MAC with older CBC suites"). This matches RFC 5289, which says that for `_SHA256`/`_SHA384` suites the PRF uses that hash.
