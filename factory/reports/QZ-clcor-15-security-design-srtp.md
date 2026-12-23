# QZ-clcor-15-security-design-srtp — quiz, CLCOR (2026-12-23)

`content/clcor/quizzes/15-security-design-srtp.yaml`: 10 questions. Objectives: 1.1.8 (5), 1.4.5 (5). Types: 7 single, 2 multi, 1 dragdrop. `check-quiz.ts`: 0 problem, 0 warning. The right answer is never strictly the longest option of a `single` question (05 has four options of the same length).

## Sources read

- www.cisco.com pages, through WebFetch, which returns extracts: Security Guide 15, chapters Phone Security, TLS Setup, Default Security, Trunk and Gateway SIP Security; CUBE guide, chapters SRTP-SRTP Interworking, SRTP-RTP Internetworking, SIP TLS Support. The titles of Phone Security, TLS Setup, SRTP-SRTP Interworking and SIP TLS Support weren't in the extracts: they are written as in the mock exam. Preferred Architecture 15 (PDF saved by WebFetch, whole text read).
- RFC 4568 (keys and suites in SDP).

## Doubts and choices

- **`488` without a common suite** (06): it is in the exhibit text of the target, as C-clcor-2 asks. The CUBE page names no response code.
- **Silence and a wrong key** (06, 09): no Cisco page describes the symptom. 06 says that all the packets arrive, and the cause names the two keys. 09 gives the offer and the answer, and rests on RFC 4568 only.
- **No common suite, no fallback** (05): the CUBE page doesn't describe the result; the RFC does (the stream is refused). The stem says that no fallback is configured.
- **TLS on dial peer 100** (10): the TLS page says that TLS can be configured globally, per tenant or per dial peer, but its example uses a tenant. The command on the dial peer is the one of the chapter.
- **Minimum TLS 1.3 and the Authenticated mode** (08): documented from 15SU2, so the stem names this release.
- No question names the signer of the ITL, or the order of renewal of certificates. SSO is only in a wrong option, because chapter 17 owns it.
- Nearest mock questions: `clcor-1a-move-phones-prepare-itl` (03 is after the move, and the old cluster is gone), `clcor-1a-trunk-srtp-keys-exposed` (10 asks for the repair on both ends), `clcor-1a-authenticated-mode-result` (08 is a change of TLS version), `clcor-2b-sdp-488-no-common-suite` (05 is the choice of a list for four partners), `clcor-2b-sdp-srtp-fallback-ucm` (04 is the opposite policy).

## Access

- **Rule slip**: the WebFetch of the CUBE page SIP TLS Support was sent in the same message as a local shell command, although such a message must contain the WebFetch alone. The page answered normally. The other www.cisco.com calls of this chapter were alone in their message.
- No curl on that site, no git, no sub-agent, no refusal. No instruction addressed to an AI in what was read.

## Chapter to complete / correct

- **15-security-design-srtp**, section `default-security`: "It contains the certificates that the phone trusts at the start: those of the TFTP server and of the Trust Verification Service, and the recovery certificate, *ITLRecovery*." Read again today: the guide also lists the CAPF certificate (already in Q-clcor-1a). Source: https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cucm/security/15_0/cucm_b_security-guide-release-15/cucm_m_default-security-setup_su2_reorg.html .
- Same section, optional, after "or the rollback parameter that empties the ITL": while the parameter is True, phones accept unsigned files; if the old cluster stays in service, set it back to False. Same source.
- Section `encrypting-endpoints`, optional, after "Cisco recommends the LSC over the MIC.": the guide recommends the MIC for the installation of the LSC only. Source: https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cucm/security/15_0/cucm_b_security-guide-release-15/cucm_m_phone-security_reorg.html .
- The supplements of Q-clcor-1c for the sections `srtp-keys` and `srtp-diagnosis` remain valid.
