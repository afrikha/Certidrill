# QZ-clhct-16-site-survivability: end-of-chapter quiz

Date: 2026-12-23. File: `content/clhct/quizzes/16-site-survivability.yaml`, 10 questions, objective 1.5.1.

- Types: single 7, multi 2, dragdrop 1. Difficulty: 1, 1, 2, 2, 2, then 3 five times. Four exhibits.
- The right answer is the longest option in 1 of the 7 `single` questions. Positions: c, a, b, d, c, a, d.
- Check: `npx tsx factory/check-quiz.ts clhct 16-site-survivability` gives 0 problem, 0 warning.
- The 21 mock-exam questions of 1.5.1 were read. The quiz tests other decisions: origin of the gateway address, content of the synchronization, number of gateways, instructions to app users, hunt group missing on the gateway, video, call from a registered phone while the trunk to Webex is up, limits of shared lines, review of a site.

## Pages read

All with `curl`, code 200: `https://help.webex.com/en-us/article/` + `d68vi1`, `w0qmeu`, `dgjdi9` (503 once, 200 one try later), `n0qkgho`, `yp8gwt` (commands used). No www.cisco.com page.

## Doubts

1. Question 6: the page gives the effect of `asymmetric payload full` in one sentence ("Enables video calling in survivability mode"). It doesn't describe the symptom of its absence.
2. Question 7: the four results are consequences of the documented role of each setting, not a symptom table of the page.
3. Question 8: the page says that this route applies only if the trunk to Webex Calling is still up. The stem says so.
4. Question 9: the page lists Hold and Resume among the functions of a shared line that aren't available, without saying whether resuming on the same phone works. The quiz only uses resume from the other phone, and an ordinary call for the fault.
5. Question 10: 90 phones x 2 lines = 180 appearances, above `max-dn` 100 and with 90 devices below `max-pool` 120.

## Chapter to complete / correct

Chapter `16-site-survivability`, optional additions, source https://help.webex.com/en-us/article/d68vi1:

- Section `ios-xe`, table of commands: add `asymmetric payload full` (enables video calls in Survivability mode). The line is in the extract, but its role isn't explained.
- Section `ios-xe`: say that `ip address trusted list` is for addresses that don't register, such as the SIP trunk of the provider. Directly connected subnets are trusted automatically.
- Section `design`: the gateway must use an IPv4 address; IPv6 isn't supported.
- Section `user-experience`, "Shared lines" in the column of what works: calls ring on all the devices, but line state, hold and resume between devices aren't available.

No sentence of the chapter was found wrong. No instruction addressed to an AI was noticed in the pages.
