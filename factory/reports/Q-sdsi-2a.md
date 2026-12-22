# Report Q-sdsi-2a

50 questions in `content/sdsi/questions/applications/sdsi-2a-*.yaml`: 2.1.1 = 26, 2.1.2 = 24. Types: single 37, multi 8, dragdrop 3, ordering 2. Difficulty: 12 easy, 26 medium, 12 hard. 30 questions have an exhibit.
`CERT=sdsi npx tsx factory/validate.ts --prefix sdsi-2a-`: 50 files, 0 problem(s); `content:validate`: 0 warning. The correct answer is the only longest option in 5 of 37 `single`; positions a6 b10 c11 d10. `shuffle: false` on `two-flows-to-investigate` (options Flow A to Flow E).

## Sources (2026-12-22)
- With `curl`: NIST SP 800-41, 800-94, 800-207A, 800-52 Rev. 2 (PDF, searched by keyword), SP 1800-37 (abstract page); RFC 5103, 6797, 7011, 7239, 9308, 9440, 9846; OWASP cheat sheets; MITRE ATT&CK M1037 and T1498; AWS WAF, Elastic Load Balancing and Network Firewall pages.
- `www.cisco.com` with WebFetch, which returns extracts: Secure Access traffic decryption; Secure Firewall decryption (7.7 overview, 7.6 best practices, 7.3 policies and examples), prefilter and identity policies (10.x); Secure Network Analytics data sheet. Two guessed addresses of the 10.0 guide answered 404, and the 7.7 "Decryption Rules" page gave only a table of contents: older guides are cited.

## Rule not respected
- **www.cisco.com, once:** the fetch of the Secure Network Analytics data sheet was in the same message as a fetch of rfc-editor.org. All other fetches of that site were alone in their message. No `curl` on that site, no git command.

## Doubts
- `payroll-client-refuses`: that the program pins its certificate is deduced from the exhibit; the explanation says "behaves like".
- `udp-443-grows`: the stem says that this firewall doesn't decrypt QUIC. The answer must not be generalized: the Secure Firewall 7.7 guide describes QUIC decryption, disabled by default.
- `sensor-with-the-old-key`: SP 1800-37 shows other ways to keep visibility of TLS 1.3 (keys supplied to the monitoring system). No option proposes one.
- `other-tenant-of-the-waf`: the stem gives the possibility to install a client certificate per customer; the shared-provider bypass is reasoning on this fact, not a quote.
- `authority-for-decryption`: the advantage of a subordinate authority (inherited trust, separate revocation) is general certificate practice; the pages cited only require an authority that the clients trust.
- `partners-may-only-download`: SP 800-41 (2.1.3) gives the example of a firewall that refuses the FTP "put" command.
- `logins-from-many-addresses`: OWASP calls MFA the best defense; the stem excludes an additional step for customers.
- All tables, volumes and companies are invented; sums and rates were recalculated.

## Neighboring questions
- Replaced while writing, because other batches had the same decision: ownership check of an order (2b), outbound rule by name (1b, 2c), hypervisor firewall, remote control on 443, unsupported server (1b, 1d).
- Still close, to compare in the fix pass: `booking-form-requests` and `sdsi-1d-injection-in-stock-application`; `large-bodies-not-inspected` and `sdsi-1d-body-larger-than-inspected`; `database-outbound` and `sdsi-1b-servers-that-call-out`.

## Chapter to complete / correct
- Chapter 22 (`22-tls-offloading-decryption.en.md`), "Some traffic is a technical limit: a product may not decrypt QUIC, which runs over UDP.": still true, but add that others can, for example Secure Firewall 7.7, where it is disabled by default. Source: https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/device-config/770/management-center-device-config-77/encrypted-traffic-overview.html
- Chapter 22, after "The client's address disappears.": could add that the original protocol disappears too (X-Forwarded-Proto, endless redirection to HTTPS). Source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/x-forwarded-headers.html
- Chapter 21, "Blind spots": could add data that leaves through the internal DNS resolver, invisible as a direct outbound flow. Source: https://attack.mitre.org/mitigations/M1037/
- Chapter 21: a saturated internet link (filtering upstream) isn't covered. Source: https://attack.mitre.org/techniques/T1498/

## Access
- No access refused. Some AWS pages contain a pointer to a Markdown version; ignored. No instruction addressed to an AI was followed.
