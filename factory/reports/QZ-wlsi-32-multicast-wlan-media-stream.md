# QZ-wlsi-32-multicast-wlan-media-stream — report (2026-12-23)

10 questions: single 7, multi 1, ordering 1, dragdrop 1. Objectives: 3.3.1 (4: questions 1, 4, 6, 7), 3.5.1 (6). Difficulty 1, 1, 2, 2, 2, then 3. Check: `1 quiz file(s), 0 problem(s), 0 warning(s)`. The right answer is the longest option in 2 of the 7 `single` questions, both ties (question 10 has options of equal length).

## Sources read

www.cisco.com with WebFetch, which returns extracts and paraphrases chosen by a tool, not the full text:

- 17.18 configuration guide: Media Stream, Wireless Multicast
- Support notes 215859 (VideoStream) and 225203 (multicast)
- FlexConnect branch deployment guide, whole page
- Best practices guide `guide-c07-743627.html`, whole page, not cited

## Doubts and choices

- Question 8: the guide says that the violation action applies during the periodic re-evaluation. Note 215859 describes the fallback as a move to best effort. The guide also says that `no ... admission-besteffort` drops a stream that can't be prioritized. That a stream with the initial check stays in the video queue follows from these texts; no page read describes the case. The mock-exam question `wlsi-3b-ms-rrc-initial` rests on the same reading.
- Question 10: "one copy per VLAN on the wire, one unicast copy per viewer on the air" combines the multicast VLAN section and the Media Stream chapter. No page read describes the two features together.
- Question 9: the exhibit gives the frames seen on the air. The guide says only that IPv6 isn't supported for Media Stream in FlexConnect local switching, not what the viewers then receive.
- Question 6: the stem says that the policy profile must be shut down, as in chapter 32. The extracts of the multicast chapter don't show this step.
- Question 4: the guide says that broadcast can't be forwarded when a VLAN group is mapped to the WLAN.
- No question depends on the meaning of `MC_ONLY` or `MC2UC_ALLOWED`, on what a refused stream becomes in best effort (unicast or multicast), on the global command in FlexConnect, or on multicast filtering beyond "the report of a client is dropped".

## Chapter to complete / correct

Chapter `32-multicast-wlan-media-stream`:

- section `filter-broadcast`: "**Multicast filtering** makes the controller drop the membership requests of the clients (IGMP and MLD) for the WLANs of that policy profile". The access points drop them, and for MLD only the reports for a group scope greater than three (already reported by Q-wlsi-3a; confirmed). Source: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m-vewlc-multicast-cg.html
- section `wlan-vlan`: "VLAN returned by RADIUS (**AAA override**) | Supported by IOS XE 17.18". Correct for the controller guide. The FlexConnect branch guide still says that multicast on an overridden VLAN isn't supported: the line could say that this is about central switching. Source: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/cat-9800-flexconnect-branch-deployment-guide-og.html
- section `admission-control`, to complete: the minimum PHY rate of the band (already reported by Q-wlsi-3b), and the command `video-redirect`, which sends the unicast video to the best-effort queue. Source: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_ewlc_videostream.html

No mock-exam question of 3.3.1 or 3.5.1 was found wrong.

## Access and rules

- Every www.cisco.com fetch was alone in its message. No `curl` on that site, no refusal, no instruction addressed to an AI in the extracts. No git, no sub-agent, no page saved in the repository.
