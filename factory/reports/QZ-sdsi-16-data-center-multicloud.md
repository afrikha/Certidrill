# QZ-sdsi-16-data-center-multicloud: end-of-chapter quiz

Quiz `content/sdsi/quizzes/16-data-center-multicloud.yaml`: 10 questions; 1.2.4 = 10; 6 single, 2 multi, 1 dragdrop, 1 ordering. The right answer is the longest option in 2 of 6 single questions (one of them with four options of equal length). `npx tsx factory/check-quiz.ts sdsi 16-data-center-multicloud`: 0 problems, 0 warnings.

## Sources

NIST SP 800-207A; AWS (peering, transit gateway, PrivateLink, security groups); Cisco Secure Workload data sheet.

Pages of NIST, the RFC Editor, AWS, Microsoft, Duo, MITRE and ISA were downloaded on 2026-12-23 with `curl` and its own User-Agent, and searched for the point, not read in full. Pages of `www.cisco.com` were read with WebFetch, which returns extracts, each one alone in its message. No access was refused, and no instruction addressed to an AI was seen in the parts read.

## Doubts

- Questions 5 and 7: the data sheet says that agents use the filter of the operating system; that they don't inspect content is given in the stem of question 5.
- Question 7, refund function: SP 800-207A supports authorization by service identity; the shared servers are given in the stem.
- Question 8: design reasoning; the dependencies are in the exhibit.
- Question 9: the order (record, write, simulate, correct, enforce) follows the chapter; the data sheet names the analysis and the simulation of policies, without an order.

## Neighboring questions

- Question 1 and `sdsi-qz-24-02` (labels between places here, instances of a microservice there).
- Question 5 and `sdsi-1b-managed-database-gap` (what is missing here, which elements to choose there).
- Question 9 and `sdsi-1b-flow-nobody-documented` (one step there).

## Chapter to complete / correct

- Chapter 16, section `failure-modes`, "Keep the tiers of one application together, or replicate them": add that a shared service (login, prices) that exists in one place only creates the same dependence (question 8). https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-207A.pdf
- No wrong sentence found.
