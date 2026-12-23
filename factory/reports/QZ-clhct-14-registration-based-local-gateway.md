# QZ-clhct-14-registration-based-local-gateway — end-of-chapter quiz (2026-12-23)

`content/clhct/quizzes/14-registration-based-local-gateway.yaml`: 10 questions, all 1.4.2 (single 6, multi 2, dragdrop 1, ordering 1). Check: 0 problem, 0 warning. Correct positions of the `single` questions: c, a, d, b, d, b. The correct option is the longest one in 1 of 6 (four options of equal length).

Decisions tested: proof of identity of the gateway, first `401`, customer that can't use this type, what **Config Validation** doesn't see, identities with **Dual Identity Support** disabled, preparations that are useless for this type, path of a call from Webex to the provider, four observations and their causes, two values in the wrong place, direct media blocked by the firewall of a DMZ. Compared with the questions `clhct-1c-*` and `clhct-3b-tk-*`.

## Pages read

- `https://help.webex.com/en-us/article/`: `jr1i3r`, `n0xb944`, `t9xctu`, `2zx7fg`, `yp8gwt`, `b2exve`, with `curl` (200).
- `https://www.cisco.com/c/dam/en/us/td/docs/solutions/CVD/Collaboration/hybrid/AltDesigns/PA-WbxCall.pdf` ("Cisco Preferred Architecture for Webex Calling", Aug 2025), one WebFetch. The tool couldn't read the PDF itself, but it saved the file outside the repository; its text was then extracted locally.

## Doubts

- Question 5 rests only on what Webex sends to the gateway, not on what the provider receives.
- Question 7: the four steps inside the gateway follow the documented roles of `voice class uri`, `incoming uri request`, `destination dpg` and `session target`. No page shows them as one list.
- Question 8: `403` for the calls above the limit is written in the Preferred Architecture; that the registration stays active is in the observation, so no candidate has to know it. The two TLS observations give the reason written by the gateway in plain words, not a real log line.
- Question 9 avoids `sip-server`: the example of `jr1i3r` gives it the register domain, and its explanation the edge proxy address. It also avoids the two user names of the explanation, which differ from those of the command (already in C-clhct-2).
- Question 10: the Preferred Architecture describes this case (gateway in the DMZ with two interfaces, internal endpoints that can't reach the external one). The addresses and the rules are invented.
- Not used: the real refresh interval, the output of `show sip-ua register status`, the effect of a missing `otg=` rule.

## Chapter to complete / correct

Chapter `14-registration-based-local-gateway`:

- **To correct** (already noted by Q-clhct-1c), section `control-hub-side`: "A provider that must receive the direct line for billing, and the main number for display, needs the setting **enabled**." With `asserted-id pai` in the chapter's own tenant, CUBE uses the received PAI for the outgoing `From` too. Source: `https://help.webex.com/en-us/article/jr1i3r`.
- **To complete**, section `common-needs`, after "**ICE Lite** lets the media take the direct path between a phone on the site and the gateway, when the call needs no media service in the cloud.": the phones must also be able to reach the interface of the gateway that faces Webex. Otherwise, the media goes through Webex Calling. Source: `https://www.cisco.com/c/dam/en/us/td/docs/solutions/CVD/Collaboration/hybrid/AltDesigns/PA-WbxCall.pdf`. Question 10 depends on it.
