# FIX-wlsd-bank-mobility-ab — correction pass, `mobility`, questions 3a and 3b (2026-12-23)

All 97 questions read (49 + 48), 8 files changed. Checks: `factory/validate.ts --prefix wlsd-3a` and `wlsd-3b`: 0 problem; `content:validate -- --cert wlsd`: 0 problem, 0 warning.

Right answers of the singles: 3a a 7, b 12, c 9, d 8; 3b a 9, b 10, c 10, d 6. Strictly longest option: 6 of 36 in 3a; ties included, 5 of 35 in 3b.

Addresses: BP = https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/c9800-best-practices.html ; CG = https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/ ; TN = https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/

## Changed files

- `wlsd-3a-grp-place-the-border`: same decision as 3c `move-the-busy-border`. Now the busiest passage has no Wi-Fi, so the border there costs no roam (170 / 230 access points). Answer b. BP ("only controllers that have APs in the area where a client can physically roam"; same RF space on one controller).
- `wlsd-3b-hospital-areas-two-controllers`: same decision as the two above. Now a diagnosis: a full authentication only between two policy profiles on one controller. Answer a. CG`m_client_roaming_policy_profile.html`, CG`m_vewlc_mobility.html`.
- `wlsd-3a-role-eighty-stores-one-anchor`: the stem now gives the rule that was a deduction (one entry of its own per store controller); the limit of 72 entries is confirmed. Option d replaced. CG`m_vewlc_mobility.html`, BP.
- `wlsd-3a-role-port-of-the-anchor`: had the same sum as 3c `link-load-in-one-direction` (600 + 100 = 700). Now a decision on a 1 Gbps port with 20 % growth: 960 + 144 = 1,104 Mbps in each direction. TN`213912-configure-mobility-anchor-on-catalyst-98.html`, TN`226071-understand-traffic-flow-in-foreign.html`.
- `wlsd-3a-role-read-two-client-roles`: same reading as 3c `dd-observation-to-conclusion` and quiz 32. Now the anchor is missing in the policy profile of one foreign controller. Answer b. TN 213912 and 226071.
- `wlsd-3b-plant-of-240-access-points`: same decision as 3d `clinic-changes-to-flexconnect`. Now the limit of 3,000 clients decides (3,600 clients, 240 access points). BP ("300 APs and 3000 clients").
- `wlsd-3b-laptops-that-should-support-it`: the Microsoft reference, outside the accepted paths, is replaced; the explanation now rests on Cisco's sentence on old drivers. CG`m_fast_transition_ewlc.html`, and the roaming primer https://www.cisco.com/c/en/us/products/collateral/wireless/catalyst-9800-series-wireless-controllers/cat9800-ser-primer-enterprise-wlan-guide.html
- `wlsd-3b-questions-before-choosing-a-method`: Microsoft reference removed; the primer supports the answer.

## Notes settled without a change

- `3b-sound-lost-at-regular-times`: the best practices guide recommends 28,800 seconds for all SSIDs. 86,400 seconds is the maximum, set automatically since 17.4.1 when an 802.1X WLAN has a value from 0 to 300. The two values don't contradict each other, and the explanation is right.
- `3b-template-against-best-practices`: over the DS is on by default in a new WLAN (17.18 chapter) and the best practices guide recommends disabling it. The primer gives the opposite default, but the question doesn't ask for it.
- `3b-review-source-filter`, `3b-bridge-between-laboratories`, `3b-branch-floors-two-profiles`: rules confirmed (source-based firewalls, "only the VLAN matters", not supported on FlexConnect).
- `3a-role-hardware-already-owned`, `3a-role-two-wishes-that-conflict`, `3a-role-subnet-for-each-town`: support table and foreign map confirmed.
- `3a-grp-alternate-aps-for-availability` / 4c `floors-mixed-after-a-failure` and `3b-random-join-after-power-cut` / 4c `hotel-unexpected-controllers`: left as they are, the 4c questions belong to the availability task.
- `every-second-access-point`, `leased-line-tunnel-share`, `differences-before-opening` (named in the notes) no longer exist in 3b.
- Compared and different enough: `3a-grp-three-things-to-align` / 3c `only-the-new-building`; `3b-borders-on-the-courier-route` / 3d `calls-cut-at-the-bridge`; `3b-dd-symptom-to-origin` / 3d `dd-observation-to-tag-flaw`; `3b-settings-to-remove-for-voice` / 2d `vv-*`; `3a-role-guests-cross-two-anchors` / 4b `an-two-anchors-one-room`.

## Not confirmed / left as is

- `3b-scales-with-typed-address`, `3b-wlans-open-to-static-clients`: page not read again. They use only WPA2-Personal and Open, as before.
- `3b-branch-floors-two-profiles`: the policy profile chapter says that the client must authenticate again; the new address comes from another source and doesn't decide the answer.
- Pages not read again in this pass: WPA3 guide, Meraki, Apple, assisted roaming, load balancing, access point modes, N+1 white paper, notes 213913 and 221671. The end of the best practices guide (from character 300,000) and of note 226071 weren't read either.

## Priority for the human review

- `3a-role-read-two-client-roles`: no page shows the client list of a foreign controller that has no anchor in its profile. The answer follows from the documented place of the setting and from the address in the exhibit.

## Chapter to complete / correct

- Chapter 32, optional: an `Export Anchor` policy profile isn't broadcast, so it must serve only the anchor function (TN 213912). An anchor that also has access points needs another policy profile for them.
- Chapter 34, `mixed-clients`: the sentence on over the DS can stay (17.18 chapter).

## Access and rules

Every www.cisco.com WebFetch was alone in its message. No refusal, no instruction addressed to an AI, no git command, no sub-agent, no page saved.
