# FIX-wlsd-course, chapters 31 to 34 and their quizzes (2026-12-23)

`CG/` = https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/ ; `BP` = https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/c9800-best-practices.html ; `PRI` = https://www.cisco.com/c/en/us/products/collateral/wireless/catalyst-9800-series-wireless-controllers/cat9800-ser-primer-enterprise-wlan-guide.html ; `WPA3` = https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/wpa3-dg.html

Checks: `check-cert.ts wlsd` 0 problem, `check-quiz.ts wlsd` 0 problem, `content:validate -- --cert wlsd` 0 problem, 0 warning. Words (`wc -w`): 31 = 2,089; 32 = 2,177; 33 = 2,182; 34 = 2,192. Chapters 32 to 34 are full: cut before adding.

## Changed files

- `31-mobility-groups-lists.en.md`: removed controller: "they keep trying to reach it" isn't in the sources, replaced by Cisco's recommendation (BP). Buildings without Wi-Fi between them: "no relation" possible, as in the bank (the row disagreed with it). Border between groups: 802.1X named. N+1 backup: "should have" the same group, not "needs".
- `32-mobility-roles-guest-anchor.en.md`: 72 entries of the mobility list limit the foreign controllers of one anchor (CG`m_vewlc_mobility.html`). Export Anchor: such a policy profile can't serve a WLAN broadcast by the controller, and a local policy profile for the same WLAN is advised against (BP). Different anchors: a new full authentication (BP). The anchor is named in the policy profile of each foreign controller (BP).
- `33-layer2-layer3-roaming.en.md`: VLAN persistence: not in FlexConnect, first address kept, other settings and ACL of the new profile (CG`m_client_roaming_policy_profile.html`). New rows: roam during web authentication (CG`m_vewlc_mobility.html`), another SSID (used by `3b-merger-with-two-names`). AireOS: different VLAN numbers and subnets (BP).
- `34-fast-roaming-clients.en.md`: "Three designs" for a table of four, corrected. Adaptive is the default (BP, PRI). One SSID with two WLAN profiles: full roam between bands, one WLAN since 17.12.1; 802.11r in WPA2/WPA3-Enterprise transition mode (WPA3). Over the DS: default attributed to the 17.18 guide (CG`m_fast_transition_ewlc.html`). Prediction list and load balancing (CG`m_assisted_roam_9800.html`). Thresholds of Apple (https://support.apple.com/guide/deployment/wi-fi-roaming-support-dep98f116c0f/web). Optimized roaming not recommended (BP). 3,000 clients with PMK propagation (BP, confirmed by the two mobility bank passes, not read again). WPA2-Personal for devices without a fast method (used by `3b-handsets-without-any-method`). The sentence "SAE and FT + SAE together" is removed: no page read describes this mix.
- `quizzes/31-mobility-groups-lists.yaml`, 31-03: explanation and option c no longer say that the controllers look for the old peer; reference to BP added. Same answer.
- `quizzes/32-mobility-roles-guest-anchor.yaml`, 32-08: the stem now gives the rule (the anchor chooses the VLAN from the WLAN profile of the foreign controller), so design 4 no longer rests on a deduction. Same answer.

Quizzes 33 and 34: reread, not changed. Deduced facts are in their stems or only in wrong options. No bank question changed.

## Confirmed without a change

Static IP client mobility (CG`m_static_ip_client_mobility.html`); platforms, attributes that match and foreign map (CG`m_pol_guest_foreign_vewlc.html`); 28,800 seconds, CCKM deprecated (BP); times and frames (PRI); no OKC gain with WPA2-Personal (Meraki, Roaming Technologies); adaptive not with SAE (CG`m_wpa3.html`). Cross-references of the four chapters to 11, 24, 31 to 37 and 42 to 45, and those of other chapters to 31 to 34, agree.

## Not confirmed / left as is

- Over the DS: the 17.18 guide says on by default, the primer says over the air by default. The chapter names the guide; no question depends on it.
- 802.1X between controllers: the mobility chapter speaks of a full authentication, BP and PRI of fast roaming with one group name. Chapters follow BP and PRI.
- "No traffic" with one VLAN number on two subnets, and "new address" without peers, remain consequences drawn by the chapter; the questions give the symptom.
- The mobility chapter also asks for the same DHCP server on the peers (for the move counters): not added, no question uses it.
- New DHCP exchange between two policy profiles: BP characters 0 to 100,000 not read again; the policy profile chapter confirms only the new authentication. Note 213912 and the N+1 white paper weren't read again either.

## Priority for the human review

- Quiz 32-08: three foreign controllers, two of them with a common WLAN profile. The guide describes the two cases separately.
- Chapter 34, Apple's thresholds and the default of adaptive mode: they can change with a release.

## Access and rules

- **Rule slips, twice**: the WebFetch of `WPA3` went out in the same message as a ToolSearch call, and that of CG`m_assisted_roam_9800.html` in the same message as a local `grep`. The other www.cisco.com fetches were alone. No curl.
- No refusal, no instruction addressed to an AI, no git command, no sub-agent, no page saved.
