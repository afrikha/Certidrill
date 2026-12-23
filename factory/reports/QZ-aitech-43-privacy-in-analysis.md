# QZ-aitech-43-privacy-in-analysis — end-of-chapter quiz (2026-12-23)

- 10 questions: 4.3.1 three, 4.3.2 seven. Types: single 7, multi 1, dragdrop 1, ordering 1.
- The right answer is the longest option in 2 of 7 `single` questions (43-06, four numbers of the same length; 43-10, where a list of three figures is longer than a list of one or two).
- `check-quiz.ts aitech 43-privacy-in-analysis`: 0 problem, 0 warning. Figures recomputed (96 points; table of 43-10 checked by script: several solutions with the right answer, one solution with each other option).
- `shuffle: false` on 43-06 only (numbers in ascending order).

## Sources read today

- Cisco Principles for Responsible Artificial Intelligence (PDF).
- NIST SP 800-188 (masking, pseudonyms and table of codes, sensitive cells, aggregation with several releases), SP 800-122, AI 600-1 (deduction of sensitive information).
- OWASP LLM02:2026 (places of disclosure, minimal context, combination of permitted sources).

## Choices and doubts

- The doubts of `C-aitech-5` decide no question: no "anonymized", no hash, minimum sizes and rules always in the stem, no article of law.
- 43-06: the chapter gives the same method with a person who leaves; here a person joins (as in the example of SP 800-188). The mock exam has the subtraction from a total (`aitech-4a-ctl-hidden-team-average`), another decision.
- 43-09: OWASP says that a combination of permitted sources is a disclosure "when policy prohibits the synthesized conclusion"; the rule of the company is therefore quoted in the stem.
- 43-08: the order rests on the four rules of the stem only.

## Chapter to complete / correct

Nothing wrong found. Optional: chapter `43-privacy-in-analysis`, section `small-groups`, says "Hide a second cell". In a table with totals by row and by column, a second cell isn't always enough: three further cells are needed in question 43-10. Suggested wording: "Hide further cells until neither a row nor a column gives the figure back, or combine small departments." Source for hiding cells and combining categories: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-188.pdf (the arithmetic is ours).

## Access and rules

- www.cisco.com: one WebFetch (the principles PDF) for the four quizzes 41 to 44, alone in its message. The tool saved the PDF, whose text was then read locally.
- Other sites read with `curl` and its own User-Agent, all 200. No instruction addressed to an AI noticed in the parts read.
