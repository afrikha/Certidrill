# QZ-clcor-31-digit-analysis — quiz, CLCOR (2026-12-23)

`content/clcor/quizzes/31-digit-analysis.yaml`: 10 questions, 6 on 3.1.1 and 4 on 3.3.7. Types: 6 single, 2 multi, 1 dragdrop, 1 ordering. `check-quiz.ts`: 0 problem, 0 warning. The right answer is the longest option in 1 of the 6 `single` questions.

## Sources read

All on www.cisco.com with WebFetch, which returns extracts:

- System Configuration Guide, release 15, chapter Configure Call Routing: wildcards, translation patterns.
- Tech note 200477, Urgent Priority Configuration on Directory Number.
- Design guide for Unified CM 5.x, chapter Dial Plan, characters 0 to 100,000, read twice: closest match, T302, urgent priority, digits one by one.

A short script (private folder) compared the patterns of 05, 06, 08, 09 and 10 with the dialed digits: matches and longer patterns still possible agree with the answers.

## Doubts and choices

- **Age of the design guide**: it is for release 5.x. The bank already uses it for the same rules. The stems that rest on it alone say "Unified CM cluster", without a release.
- **Digits one by one**: every stem about a wait says so. A phone that sends the number in one block has other timers.
- **Fast busy tone** (05): the extracts say that the tone is immediate for an invalid number when the digits arrive one by one. The exact digit (the third) follows from the patterns.
- **Wait after a translation** (07, 10): the tech note shows it with one example, 666X changed to 7770 with `777XX`. The two questions use the same mechanism.
- **Use Originator's Calling Search Space**: 10 says that it isn't selected. In 03 and 07, the exhibit gives the list of the translation pattern.
- Avoided: equal patterns in one partition, default value of urgent priority, urgent priority with a number sent in one block, speed dials.
- Closest mock-exam questions: `clcor-3d-up-second-search` (07 orders the events of a similar case, 10 compares five calls), `clcor-3a-two-searches-destination` (03 asks for the correction, not the destination), `clcor-3d-up-hidden-numbers` (09 also needs a real wait and the numbers in use), `clcor-3d-up-numbers-without-wait` (06 asks for the destination too), `clcor-3a-reorder-first-digit` (in 05, the tone comes later).

## Access

- One www.cisco.com page per message, alone. No refusal, no curl on that site, no git, no sub-agent, no instruction addressed to an AI.

## Chapter to complete / correct

- **31-digit-analysis**: nothing to correct. The chapter covers the ten questions.
