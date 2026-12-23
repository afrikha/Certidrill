# QZ-wlsi-22-client-qos — report (2026-12-23)

10 questions, objective 2.2.1: single 7, multi 1, ordering 1, dragdrop 1. Difficulty 1, 1, 2, 2, 2, then 3. Check: `1 quiz file(s), 0 problem(s), 0 warning(s)`. The right answer is the longest option in 1 of the 7 `single` questions, by 2 characters.

## Sources read (www.cisco.com with WebFetch: extracts and paraphrases)

- 17.18 configuration guide, Quality of Service (two readings)
- Support notes 215441 and 222241
- Best practices guide `c9800-best-practices.html`, from character 100,000 to the end
- 26.x guide, "Bidirectional rate limiting" (comparison only, not cited)

## Doubts and choices

- Per client or per flow with local switching: rule of the 17.18 guide (default class alone = per client; another class = per flow; removing the class restores the limit per client). Note 215441 speaks of a limit per client from 17.6 without this condition. The classes and the switching mode are always given, and no question depends on a release.
- Questions 5 and 8 to 10 use AAA override and central authentication for locally switched WLANs, as the guide asks from 17.5.
- Questions 7 and 9: the totals (40 + 60, 3 x 4) are arithmetic on the documented rules, not examples of Cisco. In question 7, the WLAN is on one band only, so one access point has one SSID instance.
- Question 4: the layout of the exhibit follows note 215441, with invented values; the case "input returned, output missing" isn't an example of the note.
- Not tested: which policy applies in a direction for which ISE returns nothing while the policy profile has a client policy; `match access-group` in local mode; Airespace attributes (their direction isn't described on the 17.18 page: the name without a suffix and the `-Upstream` name are only listed).
- The QoS page doesn't describe the effect of the shutdown of a policy profile on its clients. Question 6 only says that the profile must stay out of service as briefly as possible.

## Chapter to complete / correct

Chapter `22-client-qos`: no sentence is contradicted. Possible additions:

- section `switching-mode`: "When the additional class is removed and only `class-default` remains, the access point applies the limit per client again." Source: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_wireless_qos_cg_vewlc1_from_17_3_1_onwards.html
- section `write-policy`, sentence "The policy profile is shut down during the change, so the clients of all WLANs mapped to it are disconnected.": no page read for this quiz states the effect on the clients. To confirm on the policy profile chapter of the guide.
- To add, from the same QoS page: with a foreign and an anchor controller, the same limits are configured on the two.

No mock-exam question of 2.2.1 was found wrong.

## Access and rules

- Every www.cisco.com WebFetch for this chapter was alone in its message, except the reading of note 222241, made for chapter 21 (see that report). No `curl` on that site.
- No refusal, no instruction addressed to an AI in the extracts. No git, no sub-agent.
