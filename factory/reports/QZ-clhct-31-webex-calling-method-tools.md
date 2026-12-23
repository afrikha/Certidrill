# QZ-clhct-31-webex-calling-method-tools: end-of-chapter quiz

Date: 2026-12-23. File: `content/clhct/quizzes/31-webex-calling-method-tools.yaml`, 10 questions, objective 3.1.1.

- Types: single 7, multi 2, dragdrop 1. Difficulty: 1, 1, 2, 2, 2, then 3 five times. Five exhibits.
- The right answer is the longest option in none of the 7 `single` questions. Positions: b, c, a, d, b, c, d.
- Check: `npx tsx factory/check-quiz.ts clhct 31-webex-calling-method-tools` gives 0 problem, 0 warning.
- The 22 mock-exam questions of 3.1.1 were read, and the quality questions of 2.2.1 and 2.2.2. The quiz tests other decisions: number of segments, problem report without anybody at the phone, country code in a search, personal against overall quality, single record of a PSTN call, choice of the tool, two calls mixed in one extract, call through a Local Gateway without return figures, common element of several bad calls, end of a loop.

## Pages read

All with `curl`, code 200: `https://help.webex.com/en-us/article/` + `frj1efb`, `nmug598`, `n0xb944`, `n4hssfr`, `npxvalo` (not cited). No www.cisco.com page.

## Doubts

1. Question 7: the extract is built from the example of the report page (blind transfer by a user). The page has no example with an auto attendant. The question depends only on the Correlation ID, the redirecting number and the dialed digits, whose definitions are on the page.
2. Question 9: the page gives the method for one call. The comparison of four calls applies the same reading; the exhibit gives the first poor place.
3. Question 10: the page defines `LocalGatewayLoop` in one line. The way the call goes round is given in the exhibit (Unified CM returns the numbers that it doesn't know).
4. Question 3: the page says that `+1` must be included for a pasted number. The example is therefore a number of the United States.
5. Extracts are simplified summaries, not screens of Control Hub.

## Chapter to complete / correct

Chapter `31-webex-calling-method-tools`: no wrong sentence found. Optional additions, source https://help.webex.com/en-us/article/frj1efb:

- Section `search`: the partial search on a phone number, a user name and a device name; the search results can be exported in CSV.
- Section `hops`: for a call through a Local Gateway or a provider, the reception figures and the end-to-end experience of the person on the other side aren't available.
- Section `segments`: the SIP call diagram of a call, and the limits of the **Call summary** (conference, hold, announcements).

No instruction addressed to an AI was noticed in the pages.
