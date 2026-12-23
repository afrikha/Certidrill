# QZ-wlsi-21-qos-wired-wireless-mapping — report (2026-12-23)

10 questions, objective 2.1.1: single 6, multi 2, ordering 1, dragdrop 1. Difficulty 1, 1, 2, 2, 2, then 3. Check: `1 quiz file(s), 0 problem(s), 0 warning(s)`. The right answer is the longest option in 1 of the 6 `single` questions (a command keyword).

## Sources read

www.cisco.com with WebFetch (extracts and paraphrases, not the full text):

- 17.18 configuration guide: Quality of Service, Wireless Auto-QoS
- Support notes 221906 and 222241
- Best practices guide `c9800-best-practices.html`, from character 100,000 to the end

RFC 8325 (text, curl).

## Doubts and choices

- Every DSCP to UP value that decides is in the exhibit or the stem. In question 7, the site 1 map follows RFC 8325 without CS3, CS4, CS6 and CS7; site 2 is Tables 4 and 5 of the 17.18 guide.
- Question 8: the result on the outer DSCP is worded "isn't above 8", because the sources differ on what happens to a packet above the ceiling (lowered, or best effort). For local switching, only the upstream direction is used: the guide says that the access points don't apply the limit there. Note 221906 describes a limit in the downstream direction for local switching, which doesn't agree with "not pushed to access points" in the guide: not tested.
- Question 10: "UP 5 -> 34 without DSCP trust" comes from note 221906 and is given in the exhibit (RFC 8325 describes UP x 8, so 40).
- Note 222241 says that the controller maps the DSCP to a UP downstream; note 221906 and the best practices guide say that the access point does it. Question 6 follows the last two and has no option on a UP made by the controller.
- The capture tables are invented and consistent with the sources.

## Chapter to complete / correct

Chapter `21-qos-wired-wireless-mapping`: no sentence is contradicted. Possible additions:

- section `trust`: "RFC 8325 says that an access point must not build the wired DSCP from the user priority of the client, and recommends passing the DSCP through." Source: https://www.rfc-editor.org/rfc/rfc8325.txt (5.2, 5.3).
- section `auto-qos`: "In voice mode, the policy profile must be shut down and enabled again before the beacons announce the new admission control values." Source: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_wireless_autoqos_cg_vewlc.html

No mock-exam question of 2.1.1 was found wrong.

## Access and rules

- **Rule slip, once**: the WebFetch of note 222241 on www.cisco.com went in the same message as a local shell command. No `curl` on that site.
- No refusal, no instruction addressed to an AI in the extracts. No git, no sub-agent.
