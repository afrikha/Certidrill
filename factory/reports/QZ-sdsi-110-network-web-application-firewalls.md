# QZ-sdsi-110-network-web-application-firewalls: end-of-chapter quiz

Quiz `content/sdsi/quizzes/110-network-web-application-firewalls.yaml`: 10 questions (1.5.1 = 5, 1.5.2 = 5); 7 single, 2 multi, 1 dragdrop. `npx tsx factory/check-quiz.ts sdsi 110-network-web-application-firewalls`: 0 problems, 0 warnings. The right answer is never the longest option in the 7 single questions.

## Sources (read 2026-12-23)

- With `curl`, searched for the points used: SP 800-41 Rev. 1, SP 800-94, OWASP (web application firewall, virtual patching, API1:2023).
- With WebFetch, alone in its message, extracts chosen by a tool: NGFW vs traditional firewall (www.cisco.com).
- No access refused, no instruction addressed to an AI seen.

## Doubts

- Question 2: the OWASP page says that a WAF applies its rules to HTTP. That it doesn't analyze SMTP is deduced from this definition (already noted in C-sdsi-3).
- Question 3: the models and capacities are invented. SP 800-41 only asks for a throughput that avoids a bottleneck. The Cisco page gives no effect of the functions on the capacity.
- Questions 4 and 10: the behavior on failure is stated in each option. SP 800-94 speaks of high load and of inline or passive placement, not of a hardware failure.
- Question 5: OWASP says that the customization must be maintained when the application changes. The release process is design advice from the chapter.
- Question 7: that only the application knows the owner of an invoice is given in the stem.
- Question 8: that a device in alert mode can still interrupt the traffic when its hardware fails is the chapter's reasoning from the inline placement. No question relies on a hardware bypass.
- The exhibits are written for the questions.

## Not repeated from the mock exam

The `sdsi-1d-` stems on 1.5.1 and 1.5.2 were read first. Close subjects with another decision: question 4 and `sdsi-1d-fail-behavior-by-segment` (redundancy is added); question 6 and `sdsi-1d-functions-for-two-needs` (five requirements to sort); question 9 and `sdsi-1d-requests-that-avoid-the-waf` (find the paths, not the correction); question 7 and `sdsi-1d-needs-outside-the-waf`.

## Chapter to complete / correct

No error found. Points tested that the chapter could add:

- Chapter 110, "Throughput with all inspections and decryption is lower than with simple filtering. Size it for the functions the design enables.": a short capacity table would help (question 3). https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-41r1.pdf
- Chapter 110, "**Traffic that goes around it.** If the servers still accept connections from the whole Internet, the WAF is optional for the attacker.": add the internal paths, such as partners on a VPN or employees whose DNS gives the internal address (question 9). https://cheatsheetseries.owasp.org/cheatsheets/Virtual_Patching_Cheat_Sheet.html
