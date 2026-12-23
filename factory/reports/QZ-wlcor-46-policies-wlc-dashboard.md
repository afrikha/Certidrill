# QZ-wlcor-46-policies-wlc-dashboard — quiz report (2026-12-23)

`content/wlcor/quizzes/46-policies-wlc-dashboard.yaml`: 10 questions, 6 on 4.5.1 (Catalyst 9800) and 4 on 4.5.2 (Meraki dashboard). Types: 6 single, 3 multi, 1 dragdrop. `check-quiz.ts`: 0 problem, 0 warning. The correct answer is the longest option in 1 of the 6 `single` questions; positions b, d, c, a, b, d.

## Sources

- www.cisco.com with WebFetch (extracts): 17.18 guide, "Native Profiling", "Deny Wireless Client Session Establishment Using Calendar Profiles", "New Configuration Model" (characters 0 to 100,000); best practices guide (characters 150,000 to 250,000).
- documentation.meraki.com with curl: group policies, blocking and allowing clients, policies by device type, client isolation, MAC address randomization.

## Doubts

1. 06: the guide says that, if the WLAN profile or the policy profile is disabled, "that mapping is not pushed to the AP". The question therefore asks which services are interrupted, not what happens frame by frame to connected clients.
2. 08: no page read says in words that a client without a recognized type keeps the VLAN of the policy profile. The chapter says it ("all clients stay in VLAN 110").
3. 09: the guide doesn't define `match-all` and `match-any`; the question uses the usual meaning of the two keywords, as `wlcor-4e-class-map-join-time` does. The entry numbers `10` are the chapter's.
4. 10: which elements carry the clock icon isn't on the page, so the exhibit states it. The device type names are given as the result found by the access point.
5. 10 comes close to `wlcor-4e-scheduled-policy-clock-icon` for one element (the clock), but the decision also depends on how the type is found.
6. Left out: RADIUS against a manual or device type policy, clients already known when device type policies are enabled (the two Meraki pages don't say the same thing), clients already connected when a calendar period starts.

## Rule slips and access

- Every www.cisco.com WebFetch of this chapter was alone in its message. No refusal, no instruction addressed to an AI, no git, no sub-agent.

## Chapter to complete / correct

- Chapter `46-policies-wlc-dashboard`, section "policy-profile", sentence "Disable the policy profile before you change it: all clients that use it are disconnected, on every WLAN and in every policy tag that contains it.": the extracts read don't contain this wording. The guide says that a mapping whose WLAN profile or policy profile is disabled isn't pushed to the access point. The sentence could cite this mechanism. Source: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_config_model.html
- The corrections listed in `Q-wlcor-4e.md` remain valid; no question of this quiz rests on them.
