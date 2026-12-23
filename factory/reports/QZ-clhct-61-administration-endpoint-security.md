# QZ-clhct-61-administration-endpoint-security — end-of-chapter quiz (2026-12-23)

`content/clhct/quizzes/61-administration-endpoint-security.yaml`: 10 questions, 6.1.1 (4: positions 1, 3, 9, 10) and 6.1.2 (6). Single 7, multi 2, dragdrop 1. Check: 0 problem, 0 warning. Correct positions of the `single` questions: c, b, a, d, b, c, d. The correct option is the longest in 2 of 7 (question 2 by one character, question 8 with four options of equal length).

Decisions tested: log of the sign-ins, MAM for personal phones, second domain in the proxy header, deletion for an immediate departure, local user for SSH, smallest access to the web interface, new enrollment after a factory reset, setup of personal devices, scope of three controls (proxy, client type, messaging), people signed out by two different timeouts. Compared with the 14 questions of 6.1.1 and 6.1.2 and with quiz 22. Closest neighbours: question 3 and `clhct-6a-adm-personal-accounts-at-work` (there, TLS isn't inspected; here, a domain is missing), question 10 and `clhct-6a-adm-web-timeout-in-office` (there, repair the test address; here, apply the values to six people), question 7 and `clhct-6a-ep-certificate-by-scep` (there, the order of the enrollment; here, the diagnosis after a reset).

## Pages read

All on `https://help.webex.com/en-us/article/`, with `curl` (200): `fs78p5`, `x7l1qbb`, `nk1ktdo`, `52szeq`, `nl4m0jo`, `2j42yk`, `2tc9yx`, `pf66vg`, `m0jby2`, `d2xpgm`, `alsshfb`, `nigu6hc`, `7y056e`, `j27bd0`, `pyfxdf`, `nzwo1ok`, `gge81eb`, `n959q76`, `agrt8`. `u3uiam` and `uil72l` were fetched, but only searched by keyword. No page of www.cisco.com.

## Doubts

- Question 7: the exhibit says that only the factory certificates remain after the reset. `n959q76` says that a new or reset device must reach the SCEP server from a network without 802.1X. It doesn't list what the reset erases.
- Question 8 rests on two default values: the lock is *Optional* (`7y056e`) and the Wi-Fi configuration skips the check of the server (`n959q76`). To check again if these pages change.
- Question 9, option e: the block list applies to all users in the exhibit, because the policy can exempt groups (`agrt8`). This page isn't in the references, which are limited to two.
- Question 4: `nigu6hc` presents **Reset Access** for a departure too. The words "immediately and forever" in the stem lead to the deletion, as on the page.

## Chapter to complete / correct

- Section `room-devices`, list of the local roles, add what the drag-and-drop question uses: *Audit* changes the security audit settings, which *Admin* can't do; *Integrator* is for audiovisual installations; *RoomControl* is for touch extensions. Source: https://help.webex.com/en-us/article/pyfxdf
- Same section, the lock: say that the default value of the policy is *Optional*. Source: https://help.webex.com/en-us/article/7y056e
