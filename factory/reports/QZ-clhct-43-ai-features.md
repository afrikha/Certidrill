# QZ-clhct-43-ai-features: end-of-chapter quiz

Date: 2026-12-23. File: `content/clhct/quizzes/43-ai-features.yaml`, 10 questions, objective 4.2.1.

- Types: single 7, multi 2, dragdrop 1. Difficulty: 1, 1, 2, 2, 2, then 3 five times. Five exhibits, in four questions.
- The right answer is the longest option in 2 of the 7 `single` questions, one of them because the four options have the same length. Positions: c, a, d, b, c, b, d.
- Check: `npx tsx factory/check-quiz.ts clhct 43-ai-features` gives 0 problem, 0 warning.
- The 12 mock-exam questions of 4.2.1 were read. The quiz tests other decisions: which AI feature answers callers, private questions, smart audio mode, external participants, pilot group, who hears the announcement, schedule and circle with an auto attendant, element of AI Receptionist to review, automatic start with a recording, choice of a configuration with templates.

## Pages read

With `curl`, code 200, on `https://help.webex.com/en-us/article/`: `9dofjcb`, `nyzkuik`, `a1hui6`, `cp79g9`, `4chov0` (parts on the default action, intents, knowledge base, schedules, transparency), `e4roeg`, `n0l393f`, `yrsw3l`, `nqzpeei`, `noae57p`, `5h5d8ab`, and `n5uf91x` for the ranks. No www.cisco.com page.

## Doubts

1. Question 6: the page says that the announcement can be turned off "for internal meetings only". The question shows an internal meeting without anybody from outside, and a meeting with a customer.
2. Question 9: the page limits the automatic start with the recording to internal meetings. The stem says that the five meetings are internal and that the settings of the host apply.
3. Question 10: the page says that these options also exist in templates and per user, but the pages differ on which template holds them (report C-clhct-5). The question speaks of "the template of the group" without naming its type.
4. Question 3: the smart audio modes are those of the Webex App on a computer. The page doesn't call them AI: the chapter presents them as a neighbouring function.
5. AI Notes, explicit consent, languages, licenses and the obligation of AI transparency aren't used, because the notes and reports list them as wrong or unsettled.

## Chapter to complete / correct

Chapter `43-ai-features`:

- Section `devices-audio`, already known (TO CORRECT): "**AI Notes** takes notes of a conversation in the room, even without an online meeting; the administrator enables it." The page speaks of Webex meetings on devices (https://help.webex.com/en-us/article/n0l393f). For in-person meetings, the function is **Notetaker** (https://help.webex.com/en-us/article/9dofjcb).
- Section `meetings`, row "**AI Assistant while recording a meeting** | Starts with the recording": add that it is for internal meetings only. https://help.webex.com/en-us/article/9dofjcb
- Section `meetings`, "The audio announcement has two limits": the restriction to internal meetings is in the table above, and could be repeated here, because it decides who hears the announcement. https://help.webex.com/en-us/article/9dofjcb
- Section `calling`, optional: Cisco advises testing each function alone (number, schedule, intent, default action) before connecting the whole flow. https://help.webex.com/en-us/article/4chov0

No instruction addressed to an AI was noticed in the pages.
