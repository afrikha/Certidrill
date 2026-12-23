# QZ-clcor-16-certificates-tls — quiz, CLCOR (2026-12-23)

`content/clcor/quizzes/16-certificates-tls.yaml`: 10 questions, 1.4.2 (6) and 1.4.4 (4). Types: 7 single, 1 multi, 1 dragdrop, 1 ordering. `check-quiz.ts`: 0 problem, 0 warning. The right answer is the longest option in 1 of the 7 `single` questions (tied).

## Sources read

- www.cisco.com, through WebFetch, which returns extracts: Security Guide 15, chapters Certificates and Trunk and Gateway SIP Security; note 225746; Expressway X15.0 certificate guide, chapter Loading Certificates and Keys Onto Expressway.
- RFC 3261 (404), 5246 (Certificate Request, handshake), 5280, 9293 (SYN, RST), 9846 (alerts), relevant passages.

## Doubts and choices

- **Same subject in one trust store** (10): the guide says that several certificates with the same SubjectDN aren't supported in one store, and that the incoming certificate replaces the existing one if its start date is the latest. The question gives a new root with a later start date. No alert name is given, because no page read says which alert Unified CM sends in this case.
- **Purpose of the certificate** (06): recent updates of Unified CM can ignore the client purpose. The stem says that the node requires it.
- **Authenticated mode with a minimum of TLS 1.3** (08): written in the guide (note for 15SU2).
- **Unique pair of name and port** (09): written in the guide, with an example of the same form.
- The exhibits are simplified and their titles or tables show it. They are not literal output.
- Closest mock-exam questions: `clcor-1b-certificate-purpose` (SBC-B is one element of question 06), `clcor-1c-tls-syn-reset` (04 is the case without any answer), `clcor-1b-two-signing-requests` (a distractor of 07).

## Access

- Every www.cisco.com WebFetch was alone in its message. No curl on that site, no git, no sub-agent, no refusal. No instruction addressed to an AI in what was read.

## Chapter to complete / correct

- **16-certificates-tls**, section `renewal`: "Two CA certificates with the same subject can't stay in one trust store: the newer replaces the older." is right for Unified CM. Optional: Expressway behaves differently, its list appends and the previous certificate must be deleted by hand. Source: https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/expressway/config_guide/X15-0/cert-creation-use/exwy_b_cisco-expressway-certificate-creation-and-use-deployment-guide-x150/exwy_m_loading-certificates-and-keys-onto.html
- **16-certificates-tls**, section `handshake`: optional, after the row "Suites without encryption (*Authenticated* mode)": with a minimum of TLS 1.3, the trunks in Authenticated mode no longer connect. Source: https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cucm/security/15_0/cucm_b_security-guide-release-15/cucm_m_trunk-and-gateway-sip-security_reog.html
