# QZ-clhct-36-endpoint-registration: end-of-chapter quiz

Date: 2026-12-23. File: `content/clhct/quizzes/36-endpoint-registration.yaml`, 10 questions, objective 3.5.1.

- Types: single 6, multi 2, dragdrop 1, ordering 1. Difficulty: 1, 1, 2, 2, 2, then 3 five times. Four exhibits, in three questions.
- The right answer is the longest option in none of the 6 `single` questions. Positions: b, d, a, c, b, a.
- Check: `npx tsx factory/check-quiz.ts clhct 36-endpoint-registration` gives 0 problem, 0 warning.
- The 19 mock-exam questions of 3.5.1 were read, and the stems of the CLCOR questions and quizzes on activation codes. The quiz tests other decisions: direction of the rule, meaning of Online, filter by address, phone still assigned after a reset, public status page, source port kept by the NAT, sound against registration, necessary or useless reset, phone moved with a new code, two devices with three causes.

## Pages read

With `curl`, on `https://help.webex.com/en-us/article/`: `WBX000023772`, `WBX000028782`, `b2exve`, `n9r1aac`, `nz17xaab`, `u3uiam`, `o9j6zx`, `s189es`, `no5dwuq`, `708ce3` (200), `ndb7w0db` and `nujzhkab` (503 once, 200 one try later). `s189es` and `nujzhkab` were downloaded, not used. No www.cisco.com page.

## Doubts

1. Question 5: the page gives the address of the status page for "the current state of Cisco Webex". That it comes first when four independent sites fail together is the reasoning of the stem.
2. Question 6: the page says that strict preservation of the source port can cause registration failures. The layout of the firewall extract was written for the question.
3. Question 7: the page describes the ports and statuses. That a call without sound points to the UDP media is a consequence of its port table.
4. Question 10: the clock fault is on the desk phone, not on the Board, because `WBX000028782` says that cloud-registered devices can take the time from `activation.webex.com`.
5. Question 9 follows the order of `n9r1aac` (delete, reset, add, enter the code).

## Chapter to complete / correct

Chapter `36-endpoint-registration`. No sentence was found wrong. Optional additions:

- Section `status`, "Issues exists for phones with PhoneOS": the table of https://help.webex.com/en-us/article/nz17xaab also lists RoomOS devices registered natively with SIP.
- Section `activation`, "Moving a phone": add that a phone added by MAC address and reset without being deleted comes back to its first user (https://help.webex.com/en-us/article/708ce3).

No instruction addressed to an AI was noticed in the pages.
