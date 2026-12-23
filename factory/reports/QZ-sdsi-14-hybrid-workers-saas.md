# QZ-sdsi-14-hybrid-workers-saas: end-of-chapter quiz

Quiz `content/sdsi/quizzes/14-hybrid-workers-saas.yaml`: 10 questions; 1.2.1 = 6, 1.2.3 = 4; 6 single, 2 multi, 1 dragdrop, 1 ordering. The right answer is the longest option in 1 of 6 single questions (four options of equal length). `npx tsx factory/check-quiz.ts sdsi 14-hybrid-workers-saas`: 0 problems, 0 warnings.

## Sources

NIST SP 800-215, 800-207, 800-46r2; Microsoft (tenant restrictions, Microsoft 365 connectivity principles); Cisco Secure Client 5.1 guide, Zero Trust Access module.

Pages of NIST, the RFC Editor, AWS, Microsoft, Duo, MITRE and ISA were downloaded on 2026-12-23 with `curl` and its own User-Agent, and searched for the point, not read in full. Pages of `www.cisco.com` were read with WebFetch, which returns extracts, each one alone in its message. No access was refused, and no instruction addressed to an AI was seen in the parts read.

## Doubts

- Question 3 rests on the Cisco guide ("All TCP connection or UDP flows must be initiated by the client application"). Questions 6 and 10 give the same fact in the text.
- Question 7, meetings: Microsoft says that bypassing inspection is beneficial for certain endpoints; the stem says that the firm accepts not to see this traffic.
- Question 8: the order rests on the dependencies in the stem, not on a published procedure.

## Neighboring questions

- Question 4 and `sdsi-1b-guest-in-client-tenant` (first choice of the control here, correction of the list there).
- Question 8 and `sdsi-1b-zero-trust-migration-steps` (steps of SP 800-207 there).
- Question 8 and `sdsi-1b-old-vpn-group-remains` (last step only).

## Chapter to complete / correct

- Chapter 14, section `access-options`, "all connections must be started by the client application, and that protocols which need a unique client address at the server don't work": the page also excludes applications where the server sends data first (it names MySQL) and applications that rely on ICMP. https://www.cisco.com/c/en/us/td/docs/security/vpn_client/anyconnect/Cisco-Secure-Client-5/admin/guide/b-cisco-secure-client-admin-guide-5-1/zta-module.html
- No wrong sentence found.
