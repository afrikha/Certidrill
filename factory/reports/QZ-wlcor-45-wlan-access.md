# QZ-wlcor-45-wlan-access — quiz report (2026-12-23)

`content/wlcor/quizzes/45-wlan-access.yaml`: 10 questions, objective 4.4.1. Types: 7 single, 1 dragdrop, 2 multi. Platforms: 6 on the Catalyst 9800, 4 on the Meraki dashboard. `check-quiz.ts`: 0 problem, 0 warning. The correct answer is never the longest option of a `single` question; positions d, b, a, c, b, d, b.

## Sources

- www.cisco.com with WebFetch (extracts): 17.18 guide, chapter "WLANs" (whole page) and "New Configuration Model" (characters 0 to 100,000); note 213911; best practices guide (characters 0 to 300,000).
- documentation.meraki.com with curl: SSID availability, SSID modes, NAT mode, RF profiles. Access control and multi-SSID considerations were downloaded but not used.

## Doubts

1. 05: no page read says in words that an access point has only one policy tag. The guide says that an access point is "directly mapped to a policy-tag, site tag, and RF tag". The stem states the rule.
2. 09: the guide gives the local switching rule (same access point only) and the multicast rule. For central switching, it says that the traffic is "dropped by the device"; that this includes two access points of the same controller follows from the chapter ("the controller drops traffic between two clients of the WLAN"). `wlcor-4d-forward-upstream-with-flexconnect` tests another action of the same feature, with local switching only.
3. 07 and 10: the exhibits are notes and summaries, not device output. Values are invented.
4. 06: the symptom is built from two documented facts (translation to the address of the access point; a gateway that decides by client address needs bridged mode).
5. Points left out because they are unsettled: WPA2 and WPA3 on one WLAN in 6 GHz, PMF with Wi-Fi 7, default of the SSID broadcast.

## Rule slips and access

- **Two slips**: two fetches of the best practices guide (www.cisco.com) went out with a local shell command in the same message (a `grep`, then an `echo`). The others were alone.
- No refusal, no instruction addressed to an AI, no git, no sub-agent, no `curl` on www.cisco.com.

## Chapter to complete / correct

- No wrong sentence found in chapter `45-wlan-access`.
- `45-wlan-access`, section "wlan-controller", paragraph "The default policy tag": it could add that a new policy tag replaces the default one on the access point, so the WLANs with IDs 1 to 16 must be added to it too. Source: https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/213911-understand-catalyst-9800-wireless-contro.html
