# QZ-clcor-39-call-handlers-routing-rules — quiz, CLCOR (2026-12-23)

`content/clcor/quizzes/39-call-handlers-routing-rules.yaml`: 10 questions, all on 3.6.3. Types: 6 single, 1 multi, 2 dragdrop, 1 ordering. `check-quiz.ts`: 0 problem, 0 warning. The right answer is the longest option in 1 of the 6 `single` questions.

## Sources read (WebFetch, which returns extracts)

- Unity Connection 15: administration guide, chapter 0111 (call management) and appendix 010011 (user settings); troubleshooting guide, chapter 0100.
- Interface reference guide 10.x, page 060 (call management settings): first 100,000 characters of about 160,000.

The exhibits are constructed examples, not captures.

## Doubts and choices

- **Release to Switch, Supervise Transfer and Rings to Wait For** (05, 08): described on the 10.x page. The release 15 page read doesn't describe them.
- **`5550*` in a calling number condition** (09, 10): the wildcard comes from the 10.x reference, as in the chapter. The explanations say which numbers it covers, and no answer rests on the wildcard alone.
- **Alternate transfer rule and alternate greeting** (08): two separate settings. The exhibit gives the status of each one.
- **Supervised transfer, four rings, against a line that forwards after six** (08): the troubleshooting guide asks for two rings fewer than the forward timer of the phone system. The values respect it.
- Closest mock-exam questions: the ones on the forwarded table and on the direct rule that is too wide. Here, 06 corrects a rule in three places, and 09 builds a whole table.

## Access

- One `www.cisco.com` WebFetch per message for this chapter. No curl on that site. No refusal. No instruction addressed to an AI in the extracts. No git, no sub-agent.

## Chapter to complete / correct

Nothing to correct: the statements of the chapter that the quiz uses agree with the pages read.
