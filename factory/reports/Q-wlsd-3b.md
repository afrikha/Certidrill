# Q-wlsd-3b — question report (2026-12-23)

48 standalone questions in `content/wlsd/questions/mobility/`, prefix `wlsd-3b-`, objective 3.2.1, English only, all `draft`.

| | |
|---|---|
| Types | single 35, multi 8, dragdrop 3, ordering 2 |
| Difficulty | easy 12, medium 24, hard 12 |
| Exhibits | 15 (31 %) |
| Right answer in `single` | a 8, b 10, c 10, d 7; longest option (ties included) in 6 of 35 |

Check: `CERT=wlsd npx tsx factory/validate.ts --prefix wlsd-3b-` → `48 files, 0 problem(s)`. Every calculation is redone in its explanation.

## Sources read

WebFetch returns extracts, often paraphrased: check a sentence before quoting it.

- www.cisco.com: best practices guide (characters 0–300,000 of 324,861), 17.18 chapters Mobility, Static IP Client Mobility, 802.11r, Client Roaming Across Policy Profile, Assisted Roaming, Aggressive Client Load Balancing, Access Points Modes (characters 0–200,000), roaming primer, note 221671, WPA3 deployment guide.
- With curl: Microsoft Learn (fast roaming in Windows), Meraki voice guide, Apple (Wi-Fi roaming support). With WebFetch: Meraki Roaming Technologies.

## Choices

- Between controllers, a fast roam always comes with the same mobility group name and WLAN profile. No question on a third controller or on a return to the anchor.
- Round trips, limits, capacities, session timeouts and Apple thresholds are in the stem or the exhibit, except in `walk-test-with-a-mac`, where the thresholds are only in the explanation.
- Adaptive 802.11r and WPA3-Enterprise 192-bit aren't used.
- Four drafts were replaced because batches 3a and 3c already tested the same decision (alternate access points, two releases in one group, tunnel load on a leased line, different client VLANs in one group).

## Neighbors to compare at the correction pass

- `hospital-areas-two-controllers` with `3a-grp-three-floors-two-controllers` and `3c-move-the-busy-border` (closest: same kind of distribution, here with a table of crossings).
- `acceptance-walk-foreign-role` with `3a-role-read-two-client-roles`; `borders-on-the-courier-route` with `3a-grp-clinic-phones-list-only`.
- `settings-to-remove-for-voice` with `2d-vv-visitor-template-for-phones` and `2d-vv-review-with-phone-guide`.
- `plant-of-240-access-points`, `random-join-after-power-cut` with the batches of 3.4.1 and 4.2 (no file of `3d-` existed at the time of the comparison).

## Doubts

- `bridge-between-laboratories`: the best practices guide says that only the VLAN counts; the loss of traffic is a symptom given in the stem.
- `sound-lost-at-regular-times`: 28,800 seconds comes from the best practices guide. Search extracts of another version of the guide give 86,400 seconds since 17.4, and the guide of the Phone 9821 asks for 24 hours or more. No question asks for the value alone.
- `scales-with-typed-address`, `wlans-open-to-static-clients`: the list of supported security in the 17.18 page looks wrong ("802.11ax"), so only WPA2-Personal and Open are used.
- `laptops-change-band`: the WPA3 guide says that two profiles always give a full roam. It doesn't say that a single WLAN makes the change of band fast, so the question asks only for the cause.
- `laptops-that-should-support-it`: the Microsoft page speaks of Windows 10; the stem says "Windows".
- `upper-floor-access-list`: the rule "all the new attributes except the VLAN" is documented; that the ACL then refuses the old address follows from the values of the exhibit.

## Chapter to complete / correct

- Chapter 33, section `what-breaks-it`, "If the floors need different VLANs, `wireless client vlan-persistent` accepts a difference such as the VLAN, and the client keeps its first VLAN and address." Add: not supported on FlexConnect, and the other attributes of the new policy profile (ACL included) apply after the roam. https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_client_roaming_policy_profile.html
- Chapter 33, same section: add that a client that changes controller during web authentication is treated as a new client. https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_vewlc_mobility.html
- Chapter 34, section `mixed-clients`, "Cisco recommends over the air: disable over the DS, which is on by default in a new WLAN." The primer says that over the air is the default and that over the DS must be selected. Settle it or remove the default. https://www.cisco.com/c/en/us/products/collateral/wireless/catalyst-9800-series-wireless-controllers/cat9800-ser-primer-enterprise-wlan-guide.html
- Chapter 34, section `mixed-clients`: add the case of one SSID with two WLAN profiles (WPA2 at 5 GHz, WPA3 at 6 GHz): always a full roam between the bands; one WLAN for all the bands since 17.12.1. https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/wpa3-dg.html
- Chapter 34, section `k-v-settings`: add the prediction list for clients without 802.11k, which disables load balancing on the WLAN (https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_assisted_roam_9800.html), and Apple's roaming thresholds (https://support.apple.com/guide/deployment/wi-fi-roaming-support-dep98f116c0f/web).

## Access and rules

- **Rule slip, once**: the WebFetch of the Aggressive Client Load Balancing chapter (www.cisco.com) went out in the same message as a WebSearch. Every other www.cisco.com fetch was alone in its message, including one that returned 404 (a wrong address for the assisted roaming chapter). No `curl` on that site.
- No refusal (401, 403, 429). The Microsoft page contains a pointer to an `llms.txt` index, not followed. No git command, no sub-agent, no page saved in the repository.
