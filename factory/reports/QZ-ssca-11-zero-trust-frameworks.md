# QZ-ssca-11-zero-trust-frameworks: end-of-chapter quiz

Quiz `content/ssca/quizzes/11-zero-trust-frameworks.yaml`: 10 questions, all on 1.1.1 (6 single, 3 multi, 1 dragdrop). `npx tsx factory/check-quiz.ts ssca 11-zero-trust-frameworks`: 0 problems, 0 warnings. The right answer is the longest option in at most 2 of the 6 single questions; positions a, b, c and d are all used.

## Sources (read 2026-12-22, with curl and its own User-Agent)

- NIST SP 800-207 (PDF text): sections 2, 3 to 3.4.1, 4.2, 5.1 to 5.4.
- Microsoft Learn's copy of the CISA model: introduction and the pages of the five pillars. www.cisa.gov was not tried, as the pipeline notes say.
- The abstract page of SP 800-207A was read; no question depends on it.

## Not repeated from the mock exam

The ten `ssca-1a-` questions and the SCOR questions on zero trust were read first. The quiz tests other decisions: definition of the architecture, false sixth pillar, choice between the two documents, what the enclave model exposes, encrypted traffic, reading a score-based and singular algorithm, stage of other functions, next stage of access management, errors in a design draft, and what a contextual algorithm changes for each request of an attack. The SCOR question `scor-1c-zt-contextual-trust-algorithm` is the closest to question 10: it asks for the type of algorithm, here the question is its effect on three requests.

## Doubts

- The stages come from Microsoft Learn's copy of the CISA model, not from the CISA document.
- Question 3 ("which document helps most") follows the split that the chapter teaches; the two tasks are ratings and stages, which NIST SP 800-207 doesn't contain.
- Question 7 has four practices but two references (the limit of the format): the pages of the applications and devices pillars were read too.

## Chapter to complete / correct

- Chapter 11: no error found in the parts used. The section "Approaches and deployment models", row "Enclave", "Resources behind the gateway aren't protected one by one": add that subjects may see resources that they can't access (question 4). Source: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-207.pdf, section 3.2.2.
- Chapter 11, section "Components, planes and the trust algorithm", row "Score-based": add that a level under the threshold can also reduce the privileges (read without write) instead of a denial (question 6). Same source, section 3.3.1.
