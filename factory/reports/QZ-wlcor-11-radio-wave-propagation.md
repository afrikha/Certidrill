# QZ-wlcor-11-radio-wave-propagation — quiz report (2026-12-23)

`content/wlcor/quizzes/11-radio-wave-propagation.yaml`: 10 questions, objective 1.1.1. Types: 6 single, 1 multi, 2 dragdrop, 1 ordering. `check-quiz.ts`: 0 problem, 0 warning. The correct answer is the longest option in 1 of the 6 `single` questions; positions c, b, b, d, a, d.

## Sources

- www.cisco.com with WebFetch (extracts): multipath and diversity (27147), RF reference guide (characters 0 to 100,000), mesh guide 8.0 site planning, E-Learning pages 3.7.2 and 3.7.4.
- ITU, read in the PDF: P.1238-13 (09/2025), P.525-5 (11/2024), P.526-16 (11/2025), the editions in force.
- Meraki with curl: Wi-Fi 6 guide, mesh deployment guide, wireless performance and coverage.

## Doubts

1. No page read says word for word that a loss doesn't change the frequency or the speed in the air (01), or gives the width of a null (09). Standard physics, as taught by the chapter.
2. 07 rests on two rules given in the stem (constant gap in free space, every obstacle attenuates 6 GHz more). The levels are invented.
3. 10 gives the wavelengths and says that the reflection doesn't change the phase, because a real reflection can change it.
4. 08: the retries and levels are invented; the stem excludes noise and channel use.

## Rule slip and access

- **One slip**: the fetch of the mesh guide page (www.cisco.com) went out in the same message as an empty shell command (`true`). The others were alone.
- No refusal, no instruction addressed to an AI, no git, no sub-agent.

## Chapter to complete / correct

- No wrong sentence found in chapter 11.
- For information, mock-exam questions `wlcor-1a-*` cite P.1238-11, P.525-4 and P.526-15. The ITU now marks P.1238-11 and P.525-4 as "Superseded" and lists P.526-16 as in force. The facts used are unchanged for P.1238 (coefficients 18, 20 and 40) and P.525 (formula). Pages in force: https://www.itu.int/rec/R-REC-P.1238-13-202509-I/en , https://www.itu.int/rec/R-REC-P.525-5-202411-I/en , https://www.itu.int/rec/R-REC-P.526-16-202511-I/en
