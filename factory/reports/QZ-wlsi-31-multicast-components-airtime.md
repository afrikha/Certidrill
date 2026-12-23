# QZ-wlsi-31-multicast-components-airtime — report (2026-12-23)

10 questions: single 6, multi 2, ordering 1, dragdrop 1. Objectives: 3.1.1 (7), 3.2.1 (3: questions 2, 5, 7). Difficulty 1, 1, 2, 2, 2, then 3. Check: `1 quiz file(s), 0 problem(s), 0 warning(s)`. The right answer is the longest option in 2 of the 6 `single` questions (one tie, one by a single character in a list of numbers).

## Sources read

www.cisco.com with WebFetch, which returns extracts and paraphrases chosen by a tool, not the full text:

- 17.18 configuration guide, Wireless Multicast (two readings)
- Support notes 225203, 225171 and 222000 (the last one: first 100,000 characters)
- Best practices guide `guide-c07-743627.html`, whole page
- FlexConnect branch deployment guide, whole page
- Catalyst 9300 "Configuring IGMP" 17.15 (first 100,000 characters), not cited

RFC 9119 (text, curl).

## Doubts and choices

- Question 3: the guide gives `wireless multicast` without an address as the command of the unicast mode (MCUC). The scenario uses the 9800-CL small template, the only platform on which the pages agree.
- Question 6: the order comes from the documented roles (the access point processes the report and switches the traffic, PIM and IGMP snooping in the branch). No page read lists these five steps one by one for FlexConnect.
- Questions 5 and 7: arithmetic only, with the method in the stem. Data rates and numbers of viewers are examples.
- Question 8: the addresses are invented. The outer addresses of packets 3 and 4 follow note 225203 (report sent as unicast to the controller, stream sent to the CAPWAP group from the management VLAN). The note shows no capture of packet 3.
- Question 9: each access point receives every stream (guide: the controller sends multicast to all access points). The rates are given in the exhibit.
- Question 2 gives a single mandatory rate, so nothing depends on "lowest" or "one of the mandatory rates", where the pages differ (best practices guide against note 222000).
- No question depends on multicast over unicast on the 9800-L (the guide contradicts itself) or on IGMP snooping with FlexConnect central switching.

## Chapter to complete / correct

Chapter `31-multicast-components-airtime`:

- section `snooping-mgid`: "Without snooping, multicast is treated much like broadcast." More exact: the access points send the stream on all the BSSIDs mapped to the client VLAN (already reported by Q-wlsi-3a; confirmed). Source: https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/225171-understand-vocera-broadcast-on-wlc-9800.html
- section `configure-capwap-group`, to complete: an IPv6 CAPWAP group is needed when access points have an IPv6 address, or with a mix of IPv4 and IPv6 access points. Source: https://www.cisco.com/c/en/us/products/collateral/wireless/catalyst-9800-series-wireless-controllers/guide-c07-743627.html

No mock-exam question of 3.1.1 or 3.2.1 was found wrong.

## Access and rules

- Every www.cisco.com fetch was alone in its message. No `curl` on that site, no refusal, no instruction addressed to an AI in the extracts. No git, no sub-agent, no page saved in the repository.
