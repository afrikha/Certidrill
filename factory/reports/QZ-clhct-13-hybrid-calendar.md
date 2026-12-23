# QZ-clhct-13-hybrid-calendar — end-of-chapter quiz (2026-12-23)

`content/clhct/quizzes/13-hybrid-calendar.yaml`: 10 questions, all 1.3.1 (single 6, multi 2, dragdrop 1, ordering 1). Check: 0 problem, 0 warning. Correct positions of the `single` questions: c, a, b, d, a, c. The correct option is the longest one in 2 of 6.

Decisions tested: default result of `@meet`, nothing on the premises, values of the domain-wide delegation, `:onetime`, Default Language and planned meetings, three acquired mail systems, what to check for four reports, primary and alternative address exchanged, order of a Google deployment, five rooms and three meetings. Compared with the 17 questions `clhct-1b-hc-*`.

## Pages read

`https://help.webex.com/en-us/article/`: `n6cwujdb`, `niqovwv`, `m2az0i`, `qtrehbb`, `zqvufbb`, with `curl` (200).

## Doubts

- Question 6: the guide says that the Calendar Connector and the cloud service for Microsoft 365 can run at the same time. The move of the mailboxes of Brisa is the consequence of "We don't currently support deploying both Google Calendar and Office 365"; the exhibit says that this company can change its mail system.
- Question 7, fourth report: `@meet` works and `@webex` doesn't, for one organizer. The cause follows from "make sure that meeting schedulers have their Personal Rooms associated with their Webex App accounts".
- Question 8: the guide asks for an exact match with the "Primary Email Address" of the mailbox. That the alternative address isn't used for the calendar is written in the guide of Directory Connector (`zqvufbb`), which is the second reference.
- Question 9: "Control Hub displays the values after the option is chosen" follows the order of the steps of the page.
- Question 10: rooms and meetings are invented. Each excluded room fails one documented condition.
- Not used: automatic move from the connector, retry times, numbers of invitees, the period of 180 days.

## Chapter to complete / correct

Nothing wrong found in `13-hybrid-calendar`. Optional addition, section `microsoft-365`: a Privileged Role Administrator can also authorize the application (`https://help.webex.com/en-us/article/n6cwujdb`), already noted by Q-clhct-1b.
