# QZ-clhct-15-certificate-based-local-gateway — end-of-chapter quiz (2026-12-23)

`content/clhct/quizzes/15-certificate-based-local-gateway.yaml`: 10 questions, all 1.4.1 (single 6, multi 2, dragdrop 1, ordering 1). Check: 0 problem, 0 warning. Correct positions of the `single` questions: b, d, c, a, a, c. The correct option is the longest one in 1 of 6.

Decisions tested: role of OPTIONS, wildcard certificate, result of `crypto pki enroll`, port of an SRV record, what to load after a change of authority, lines that contain the name of the trunk, four faults and the element that explains each, replacement of a gateway without interruption, five proposed trunks (CNAME, address already used with another port, other port, SRV with one gateway, domain not verified), mask of the trusted list. Compared with the questions `clhct-1b-lg-*` and `clhct-3b-tk-*`.

## Pages read

`https://help.webex.com/en-us/article/`: `jr1i3r`, `n0xb944`, `t9xctu`, `yp8gwt`, `cd6d84`, `WBX9000008850`, `b2exve`, with `curl` (200). Also the Preferred Architecture for Webex Calling (see the report of quiz 14), not used as a reference here.

## Doubts

- Question 4: `n0xb944` says to use the same listening port for all the records of an SRV name. That Webex reads the port in the record is how SRV records work, and chapter 15 says it.
- Question 6: the exhibit leaves out the SIP profile of the keepalive, which also contains the name. The question asks only for the lines shown.
- Question 7: the observations are invented. Each one is the opposite of the documented role of one element. The two profiles are told apart by the message that is correct.
- Question 8: the order comes from three documented points (the edge proxy address is displayed at the end of the creation, an address isn't editable, a trunk in use can't be deleted) and from the condition "calls must continue".
- Question 9: the certificate of Porto contains the SRV name and the name of the target, so it is right on both pages (`jr1i3r` says that the target is optional in the SAN, `n0xb944` that it is required).
- Question 10: the network 198.51.100.0/24 stands for the published networks, and the stem says so.
- Not used: client authentication usage, capacity of a trunk, delays of the trunk status.

## Chapter to complete / correct

Chapter `15-certificate-based-local-gateway`:

- Nothing wrong found by this task. The remarks of Q-clhct-1b on this chapter still apply.
- **To complete** (optional), section `control-hub-trunk`, after the row "Port | Written in Control Hub | Read in the SRV record": the guide recommends the same listening port for all the gateways of an SRV name. Source: `https://help.webex.com/en-us/article/n0xb944`.
- **To complete** (optional), same section, after "create a new trunk, move the traffic to it, and delete the old one": a trunk can be deleted only when it isn't in use. Source: `https://help.webex.com/en-us/article/n0xb944`.
