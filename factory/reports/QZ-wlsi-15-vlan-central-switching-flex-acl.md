# QZ-wlsi-15-vlan-central-switching-flex-acl — end-of-chapter quiz (2026-12-23)

`content/wlsi/quizzes/15-vlan-central-switching-flex-acl.yaml`: 10 questions on 1.2.3 (single 5, multi 2, dragdrop 2, ordering 1). `check-quiz.ts`: 0 problem, 0 warning. The right answer is the longest option in none of the 5 singles.

## Sources (www.cisco.com, WebFetch, extracts and not full pages)

- FlexConnect branch deployment guide (first part): cases of VLAN-based central switching, connected and standalone; missing ACL.
- 17.18 guide, `m-sniffer-cg.html`: commands and restrictions. 17.18 guide, `m_conf_ipv4_acl_ewlc.html`: implicit deny, `ipv4 acl`.
- Note 213945: ACL applied in both directions, pushed to the access point, *Server Policies* in the client detail.
- Note 213920: meaning of `deny` in a redirect ACL.

## Doubts

- Question 7: the branch guide describes the cases, not a sequence. The order (VLAN of the access point first, then VLAN of the controller) follows from "the VLAN on the AP takes precedence" and from the text of the cases.
- Question 8: the addresses and ports are invented. Which device opens the session decides the two entries; the documented fact is that the ACL applies in both directions.
- Question 4 says "as written on the controller", because the central web authentication box of the flex profile inverts the redirect ACL on the access point.
- Not used: order between WLAN, client and VLAN ACLs; a missing ACL for a centrally switched client; a returned VLAN missing on the access point without VLAN-based central switching.

## Rules and access

Every www.cisco.com fetch made for this chapter was alone in its message. For the group (chapters 11 to 15) there was one slip, described in the report of chapter 14. No refusal, no instruction addressed to an AI, no git, no sub-agent.

## Chapter to complete / correct

- No sentence of `15-vlan-central-switching-flex-acl` was found wrong.
- Same chapter, "Configuring VLAN-based central switching", list "Restrictions": the 17.18 page also gives "VLAN-based central switching for FlexConnect in auto-anchor deployment is not supported." To add after rereading. Source: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m-sniffer-cg.html
- Same chapter, "Flex ACLs": the branch guide says "Multicast traffic on an AAA-overridden VLAN is not supported", while the multicast chapter of the 17.18 guide supports it from 17.12.2 and 17.14 (doubt of `A-wlsi.md`). No question on it.
