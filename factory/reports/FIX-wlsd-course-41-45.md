# FIX-wlsd-course-41-45 — correction pass, chapters 41 to 45 and their quizzes (2026-12-23)

Scope: 5 chapters and 5 quizzes (50 questions), all reread, sums of the quizzes checked. No bank question changed. Checks: `check-cert.ts wlsd` 0, `check-quiz.ts wlsd` 0, `content:validate -- --cert wlsd` 0 problem, 0 warning.

`CG/` = `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/`
`BP` = https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/c9800-best-practices.html (characters 0 to 300,000 of 324,861)
`WP` = https://www.cisco.com/c/dam/en/us/td/docs/wireless/controller/9800/17-4/deployment-guide/c9800-n-plus-1-high-availability-wp.pdf (text extracted by an earlier task)
`HA176` = https://www.cisco.com/c/dam/en/us/td/docs/wireless/controller/9800/17-6/deployment-guide/c9800-ha-sso-deployment-guide-rel-17-6.pdf (text extracted by an earlier task)

## Changed files

| File | Words | Change | Source |
|---|---|---|---|
| chapters/41 | 1,985 | LACP and static on an SSO pair: "physical controllers" added (the 17.6 guide excludes the virtual pair) | `HA176`, as read by C-wlsd-7 |
| chapters/42 | 2,100 | Standby monitored at its RMI address, no web interface there. Crash of a key process before the standby is hot: both restart. Application recognition: only the documented loss (flow states, local mode); the deduced "not recognized as voice" removed. Chassis priority explained (chapter 45 referred to it and it was missing). Client VLANs presented as a design consequence, no longer as a requirement of Cisco | `CG/m_vewlc_high_availability.html` ; `HA176` |
| chapters/43 | 2,178 | Licences: no second set **if the controllers report online**; exception of the offline reservation (SLR); example and key point adapted. Three sentences shortened | https://www.cisco.com/c/en/us/products/collateral/wireless/catalyst-9800-series-wireless-controllers/impl-catalyst-9800-wrls-lan-ctrlr-licens-faq.html ; `WP` |
| chapters/44 | 2,172 | Round robin ignores the size of the anchor. Each policy profile has its own list of anchors. Foreign and anchor: same **names** and settings | https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/226071-understand-traffic-flow-in-foreign.html ; `CG/m_pol_guest_foreign_vewlc.html` |
| chapters/45 | 2,194 | Cut first (introduction, other priorities, plan rules, traps, EWC). Low-priority access points pushed out: attributed to the white paper. Added: AP priming profile and override, primary discovery timeout, primed join timeout, arrival in waves, order kept when fallback is disabled | `CG/m_set_ap_priority.html` ; `BP` ; `WP` |
| chapters/45, embedded controllers | | 50 access points and 1,000 clients: release named (17.12.1 and later). Wave 2 and C9105AXW join but can't run the controller; Wi-Fi 6E can't join | https://www.cisco.com/c/en/us/products/collateral/wireless/catalyst-9800-series-wireless-controllers/q-and-a-c67-743152.html |
| chapters/45, form on switches | | Catalyst 9300, 9400, 9500; fabric SSIDs only; no RLAN | https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center/cisco-validated-solution-profiles/validated-profile-sda-deployment.html |
| quizzes/42, 42-09 | | Stem: the guest traffic can reach the network only through the mobility tunnel (was deduced) | `BP` (tunnel down after SSO) |
| quizzes/45, 45-05 and 45-08 | | Stem: when places are missing, the backup serves the levels strictly in order (Cisco says only "favored") | `CG/m_set_ap_priority.html` |
| quizzes/45, 45-09 | | Stem: an access point that loses its controller looks for another one in the usual order, with or without fallback (option d was a deduction) | `CG/m_set_ap_priority.html` ; `BP` |

Quizzes 41, 43 and 44: no change; answers and sums are right, and the rules they need are in the stems.

## Notes of the orchestrator settled

- Chapter 42: standby monitoring and process crash added. Chapter 44: list per policy profile and round robin added. Chapter 45: all the gaps of Q-wlsd-4c added; the sentence on fallback added after checking.
- Not taught and not asked: return of the guests to the first anchor, new web login, places among equal levels, switch that carries the redundancy link, exact failover times.
- Cross-references between chapters 41 to 45, and from or to 22, 23, 26, 31 to 36: checked, right.

## Not confirmed / left as is

- Internet link of the DMZ cut (44): reasoning on what the keepalives test; no Cisco page describes the case. The chapter says "can stay up".
- Round robin and size (44): note 226071 describes the turn and no criterion of size; it has no sentence that says "size is ignored".
- Order kept with fallback disabled (45): the guide gives the order after a loss, not this exact case.
- SLR (43): the FAQ covers releases before 17.3.2 only; the chapter says so. "N+1 is in the Essentials level" comes from `WP` (17.4).
- Not read again: LAG chapter 17.18, Catalyst 9500 guides, mobility chapter 17.18, EWC end-of-sale notice (facts of the C-, Q- and QZ- reports; nothing changed there except the word "physical").

## Priority for the human review

1. 43 `licences` (offline reservation) and 45 `embedded-controllers` (models and limits by release).
2. 45-09, 45-05, 45-08 and 42-09: new sentences in the stems.
3. 45 `detection` and `controller-order`: new text on the timers and priming profiles.

## Access and rules

- **Rule slip, once**: the WebFetch of the licensing FAQ (www.cisco.com) went out in the same message as a useless local command (`echo`). Each of the other www.cisco.com WebFetch calls was alone in its message. No `curl`.
- No refusal. No instruction addressed to an AI seen in the pages. No git command, no sub-agent. Scripts are in the private scratch folder only.
