# QZ-sdsi-11-design-method-endpoints: end-of-chapter quiz

Quiz `content/sdsi/quizzes/11-design-method-endpoints.yaml`: 10 questions; 1.1.1 = 10; 6 single, 2 multi, 1 dragdrop, 1 ordering. The right answer is the longest option in 2 of 6 single questions (one of them with four options of equal length). `npx tsx factory/check-quiz.ts sdsi 11-design-method-endpoints`: 0 problems, 0 warnings.

## Sources

NIST SP 800-160v1r1, 800-207, 800-46r2, 800-83r1, 800-111; Cisco Secure Endpoint User Guide.

Pages of NIST, the RFC Editor, AWS, Microsoft, Duo, MITRE and ISA were downloaded on 2026-12-23 with `curl` and its own User-Agent, and searched for the point, not read in full. Pages of `www.cisco.com` were read with WebFetch, which returns extracts, each one alone in its message. No access was refused, and no instruction addressed to an AI was seen in the parts read.

## Doubts

- Question 9: the order rests on the dependencies given in the stem (copy in progress, memory lost at reinstallation, controls before access) and on SP 800-83 for the rebuild. That evidence can be collected through the management console is given in the stem.
- Question 6: the reading of each sentence (an alert is enough, fail open, fail closed) follows the method of the chapter, not a published table.
- Question 10: the behavior of the tablet (it turns itself off, PIN at startup) is given, because disk encryption protects a computer that isn't started.

## Neighboring questions

- Question 7 and `sdsi-1a-ep-no-night-team` (automatic isolation there, a human decision by an outside team here).
- Question 9 and `sdsi-1a-ep-isolation-keep-support` (isolation as one step among five).

## Chapter to complete / correct

- Chapter 11, section `endpoint-locations`, "Check it at the network entry, and limit what it can reach.": add the repair segment that reaches only the update server, so that the user can correct the laptop (question 4). https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-46r2.pdf
- Chapter 11, section `endpoint-approaches`, "**Isolation** is the endpoint's containment tool.": add what follows isolation: evidence before reinstallation, rebuild from a good image, verification before access (question 9). https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-83r1.pdf
