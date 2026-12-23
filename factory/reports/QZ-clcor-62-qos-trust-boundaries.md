# QZ-clcor-62-qos-trust-boundaries — quiz, CLCOR (2026-12-23)

`content/clcor/quizzes/62-qos-trust-boundaries.yaml`: 10 questions: 6.2.1 (01, 02, 04, 07, 09), 6.3.1 (03, 05, 06, 08, 10). Types: 6 single, 2 multi, 1 dragdrop, 1 ordering. `check-quiz.ts`: 0 problem, 0 warning. The right answer is the longest option in 0 of 6 `single` questions.

## Sources read (2026-12-23)

- `www.cisco.com` with WebFetch, extracts only: Catalyst 9300 QoS guide 17.12 (characters 0 to 100,000 of 200,237: DSCP kept without a policy, trusted boundary with CDP, trust disabled when no phone is detected); Preferred Architecture 14, "Bandwidth Management" (characters 0 to 100,000 of 160,501: untrusted ports, access lists by UDP range and DSCP, CS3 for signaling). No such chapter was found for release 15 (see `Q-clcor-6b.md`).
- `help.webex.com/en-us/article/b2exve` (ports and DSCP of Webex Calling), RFC 4594, RFC 8325 (sections 2.3 and 2.4).

## Doubts and choices

- **Trust of a detected phone** (05): the question is only about a phone that is removed. Nothing says that the computer behind a phone is outside the trust, because the chapter is wrong there (see below).
- **Two match conditions in one class** (06): the design guide matches the UDP range and the DSCP together. The configuration was not entered on a switch.
- **Port ranges** (06, 08, 10): 17000-17999 for phones and 3000 to 3999 and 5000 to 5999 for soft clients follow the design guide. The questions always give them.
- **Order of the classes** (08): each class is a part of the next one, so only one order gives the table. Both distractors break the table.
- **Wi-Fi** (10): the stem says that the access point doesn't use a tunnel. With a tunnel to a controller, the switch port would not see the ports of the laptop.
- **AF41 or AF42 for soft clients** (09): the value is a decision of the design. The stem and the exhibit decide.
- Closest mock-exam questions: `clcor-6c-tb-access-policy-forgets-signaling` (06), `clcor-6b-wifi-dscp-from-up` and `clcor-6b-wifi-tablet-up-five` (07 compares four sets of captures), `clcor-6c-tb-cdp-disabled-on-phone-port` (05), `clcor-6b-sig-gateway-other-value` (04).

## Access

- The www.cisco.com fetches were alone in their message, no `curl` on that site. No refusal, no git, no sub-agent, no instruction addressed to an AI, no page saved in the repository.

## Chapter to complete / correct

- **62-qos-trust-boundaries**, section `trust-boundary`: "A **recognized** phone extends it to itself. The computer plugged into this phone stays outside." True for the CoS only. The design guide says: "The endpoints re-mark only Layer 2 CoS." An input policy is needed for the DSCP of the computer. Same correction for the key point "Phone yes when recognized by CDP, computer no." Source: https://www.cisco.com/c/en/us/td/docs/solutions/CVD/Collaboration/enterprise/14/collbcvd/bwmgmt.html
- **62-qos-trust-boundaries**, section `markings`: "For the Webex App, this requires separate port ranges for audio and video, an option of the organization in Control Hub." The page says to contact the account team to enable the separate source ports for an organization; it names no such option in Control Hub (see also `Q-clcor-6b.md`). Source: https://help.webex.com/en-us/article/b2exve/Port-Reference-Information-for-Webex-Calling
- **62-qos-trust-boundaries**, section `markings`, "If you want a treatment for it, the network must recognize it and mark it.": add how, with TCP destination port 8934 for Webex Calling (question 04). Same source.
- **62-qos-trust-boundaries**, section `wireless`, "which loses precision": add the calculation, UP x 8, thus 48 for voice (question 07). Source: https://www.rfc-editor.org/rfc/rfc8325.txt (section 2.4)
- **62-qos-trust-boundaries**, section `catalyst`: add that a policy made for the computers must not be put on an uplink, where it erases the markings that arrive (question 10). This follows from the table of the section `trust-boundary`.
