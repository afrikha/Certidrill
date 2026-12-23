# QZ-clhct-23-network-bandwidth-qos: end-of-chapter quiz

Date: 2026-12-23. File: `content/clhct/quizzes/23-network-bandwidth-qos.yaml`, 10 questions.

- Objectives: 2.2.1 six questions (1, 2, 4, 6, 7, 9), 2.2.2 four (3, 5, 8, 10).
- Types: single 7, multi 2, dragdrop 1. Difficulty: 1, 2, 2, 2, 2, then 3 five times. Exhibits in questions 1, 3, 4, 6, 8, 9 and 10.
- The right answer is never the longest option of a `single` question. Positions: b, a, d, c, b, c, c.
- Check: `npx tsx factory/check-quiz.ts clhct 23-network-bandwidth-qos` gives 0 problem, 0 warning.
- Figures: question 9, 10 × 2 × 40 + 15 × 80 + 5 × 40 = 2,200 kbps; question 10, voice 1.5 + 0.3 = 1.8 Mbps (limit 2), video 4 + 4.5 = 8.5 Mbps (guarantee 6, then 9), sum of the guarantees 11.5 of 20 Mbps.
- The mock-exam questions of 2.2.1 and 2.2.2 were read first. Nearest neighbours: question 9 and `clhct-2b-bw-sum-of-call-legs` (there, the total without optimization; here, what remains with it, recorded calls included); question 10 and `clhct-2b-policies-forget-the-meetings` (there, the marking alone; here, also the size of the class); question 8 and `clhct-2b-where-the-marking-fails` (there, one fault for each case; here, two faults one after the other).

## Pages read

All with `curl`, code 200: `https://help.webex.com/en-us/article/` + `b2exve`, `WBX000028782`, `3btu5u`, `y27bej`, `nt6eyxb`, `frj1efb` (cited), and `51qu5cb`, `ni3wlvw`, `n0rlwxe`, `uil72l` (searched, not cited); `https://www.rfc-editor.org/rfc/rfc7657.txt`. No www.cisco.com page: the Preferred Architecture and the IOS XE QoS guide weren't opened and aren't cited.

## Doubts

1. Question 9: the rates of 40 and 80 kbps are data of the exhibit. Their source (Preferred Architecture) wasn't opened.
2. Question 10: the meaning of a guarantee is in the stem, because no IOS XE page is cited.
3. Question 3: `b2exve` gives the audio ports 8500 to 8599, `3btu5u` gives 8500 to 8598. The capture uses 8512.
4. Question 7: the page asks for a NAT timeout longer than the interval of the phones' refresh messages. The symptom (outgoing calls work, incoming calls fail after a silence) comes from the chapter, not from the page.

## Chapter to complete / correct

Chapter `23-network-bandwidth-qos`:

- Section markers `bandwidth` and `loss`: `objectives: 2.2.2` should be `2.2.1`, as in the mock-exam questions on bandwidth, loss and CScan. The QoS section stays in 2.2.2.
- Section `qos`, table: the source ports UDP 8500–8599 and 8600–8699 are those of **Webex Calling** calls. In Webex **meetings**, the Webex App on Windows uses 52000–52049 (audio) and 52100–52199 (video) when the dedicated ranges are enabled. A policy made only for the first ranges leaves the meetings at 0. Source: https://help.webex.com/en-us/article/3btu5u
- Section `qos`, table, "Audio and video of desk phones and room devices | … | UDP 19560–19661": the port table of the same page gives other source ports for the Room Series (52050–52099 for audio, 52200–52299 for video), while its QoS table groups all the devices under 19560–19661. Limit the row to desk phones, or mention the difference. Source: https://help.webex.com/en-us/article/b2exve
- Section `bandwidth`: add that the media of **recorded** calls always goes through the cloud, even when ICE is possible. Source: https://help.webex.com/en-us/article/nt6eyxb
- Section `loss`, first table: the endpoint limits grade the call and the hop limits grade each hop, so a call can be good with a poor hop. One sentence would help. Source: https://help.webex.com/en-us/article/frj1efb

No instruction addressed to an AI was noticed in the pages.
