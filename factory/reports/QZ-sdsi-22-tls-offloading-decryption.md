# QZ-sdsi-22-tls-offloading-decryption — end-of-chapter quiz (2026-12-23)

`content/sdsi/quizzes/22-tls-offloading-decryption.yaml`: 10 questions (6 single, 2 multi, 1 dragdrop, 1 ordering), all on 2.1.2. Check: 0 problem, 0 warning. Single answers: b d c a d a; the right option is the longest in 2 of 6.

## Sources

Read with curl and searched by keyword: RFC 9846, RFC 8404, NIST SP 800-52 Rev. 2, SP 800-94; Elastic Load Balancing (HTTPS listener, target groups, mutual authentication, forwarded headers, Network Load Balancer listeners) and AWS Network Firewall (TLS inspection) pages; OWASP Logging Cheat Sheet. No `www.cisco.com` page was needed. No refusal, no instruction addressed to an AI.

## Doubts

- 05: the stem says that the load balancer adds no header, because products can pass the client's address or certificate in a header.
- 06: the stem gives the servers' limits (HTTP only) and the place where clear text is allowed.
- 07: whether a load balancer verifies the servers depends on the product. The target states it as a requirement.
- 08: "the first rule that matches is applied" is given in the stem.
- 09: the order follows from the constraints of the stem (no interruption, verification from the first HTTPS connection). No page gives this procedure.
- No question on QUIC, Encrypted Client Hello or the words "end-to-end encryption".

## Chapter to complete / correct

- Chapter 22, sentence "Some traffic is a technical limit: a product may not decrypt QUIC, which runs over UDP.": to complete as noted in `Q-sdsi-2a.md` (Secure Firewall 7.7 can, disabled by default). Not tested here.
- To complete, chapter 22, "Cost and failure modes", line "Privacy": say which fields to mask (passwords, session identifiers, health and payment data). Source: https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html
