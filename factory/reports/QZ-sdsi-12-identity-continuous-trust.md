# QZ-sdsi-12-identity-continuous-trust: end-of-chapter quiz

Quiz `content/sdsi/quizzes/12-identity-continuous-trust.yaml`: 10 questions; 1.1.2 = 10; 6 single, 2 multi, 1 dragdrop, 1 ordering. The right answer is the longest option in 2 of 6 single questions (one of them with four options of equal length). `npx tsx factory/check-quiz.ts sdsi 12-identity-continuous-trust`: 0 problems, 0 warnings.

## Sources

NIST SP 800-63B-4 (3.2.5, 5, appendix B), SP 800-207; Duo authentication methods guide and identity security guide; MITRE ATT&CK T1539.

Pages of NIST, the RFC Editor, AWS, Microsoft, Duo, MITRE and ISA were downloaded on 2026-12-23 with `curl` and its own User-Agent, and searched for the point, not read in full. Pages of `www.cisco.com` were read with WebFetch, which returns extracts, each one alone in its message. No access was refused, and no instruction addressed to an AI was seen in the parts read.

## Doubts

- Question 6: SP 800-63B says that the sessions at the identity provider and at each application are independent. That this application accepts no signal and that its session setting can be changed are given in the exhibit.
- Question 8, drivers: a push with a code isn't phishing-resistant; the item says that this isn't required. No question says that NIST accepts a push with proximity verification.
- Question 9 describes the relay as events, for explanation only, without any technical detail that could be used.

## Neighboring questions

- Question 4 and `sdsi-1a-id-leavers-four-directories` (find accounts there, refuse the login here).
- Question 7 and `sdsi-1a-id-disabled-account-session` (which element of the chain is missing here).
- Question 10 and `sdsi-1a-id-legacy-app-gateway` (one requirement among four here).

## Chapter to complete / correct

- Chapter 12, section `continuous-trust`, "ending the first doesn't end the others.": add that a shorter session at the identity provider doesn't shorten the session of the application either (question 6). https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-63B-4.pdf
- No wrong sentence found.
