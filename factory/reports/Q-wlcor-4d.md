# Q-wlcor-4d — QUESTIONS, WLCOR (350-101 v1.0), domain `operation` (2026-12-23)

38 questions in `content/wlcor/questions/operation/`, prefix `wlcor-4d-`, all on 4.4.1. Types: 28 single, 6 multi, 3 dragdrop, 1 ordering. Difficulty: 10 easy, 20 medium, 8 hard. Platforms: 23 on the Catalyst 9800, 15 on the Meraki dashboard. 17 questions have an exhibit. The right answer is the longest option in 7 of the 28 `single` questions; positions a 6, b 7, c 8, d 7.

Check: `CERT=wlcor npx tsx factory/validate.ts --prefix wlcor-4d-` → 0 problem(s).

## Sources read (2026-12-23)

- www.cisco.com with WebFetch, which returns extracts (`CG/` = the 17.18 configuration guide): `CG/m_wlan_9800.html`, `CG/m_wlan_security_9800.html`, `CG/m_client_load_balance_ewlc.html`, `CG/m_6-ghz_band_operations.html`, `CG/m_config_model.html` (characters 0 to 100,000); best practices guide (characters 0 to 300,000); notes 213911 (configuration model) and 226260 (SSID broadcast issues); configuration model guide, "Configuring WLANs".
- documentation.meraki.com with curl: access control, SSID availability, SSID modes, NAT mode, WPA3 guide, RF profiles, band steering, hidden SSIDs, enabling and renaming SSIDs, VLAN tagging, multi-SSID considerations, client isolation (client isolation and SSID renaming: background only).

## Doubts and choices

1. **Default policy tag.** Note 213911 says that it links the WLAN IDs 1 to 16. No page read says in words that a higher ID isn't announced: this is the direct consequence, and the course says it. The stem of `ssid-missing-on-one-ap` therefore states what the default tag contains.
2. **5 GHz slot** (`second-five-ghz-radio-only`): the guide says that the WLAN is broadcast only on the corresponding slot. That an access point without this slot doesn't announce the WLAN follows from it; no page read gives this case, so the stem states the rule.
3. **Refusal over the client limit** (`client-refused-which-limit`): the guide defines the three limits. That a client over any one of them is refused is in the course, not in the extracts read, so the stem states it.
4. **Denial count** (`denial-count-four`): the guide gives the example 10 refusals, 11th attempt. The question uses 4 and 5.
5. **Default of the SSID broadcast on the 9800**: disabled in the WLAN chapter, enabled in the best practices. No question depends on it.
6. **WPA2 and WPA3 on one WLAN in 6 GHz on the 9800** (pipeline note): not tested. The two 6 GHz questions use a WPA2 WLAN and two separate WLANs.
7. **PMF with Wi-Fi 7**: not mentioned. The table of `wifi7-group-with-open-ssid` says which SSIDs meet the requirements, and the reader only applies the rule of the groups of four.
8. **Aggressive load balancing**: the page says both that a refusal comes from the busy access point and, in one unclear sentence, from a less busy one. Not tested.
9. **Exhibits**: `show ap tag summary` and the radio band extract are shortened and have invented values. The tables without a command aren't device output.
10. **Overlap with `wlcor-4a-`**: two drafts (default policy tag and WLAN IDs, time zone of a schedule) were replaced because that batch tests the same decision. `which-ssids-announced-by-ap1` stays close to `wlcor-4a-ssid-not-on-air-status` (disabled policy profile) but combines three conditions. `wlcor-4b-`, `wlcor-4e-` and `wlcor-4f-` had no file yet: compare NAT mode and peer blocking with `wlcor-4e-` in the correction pass.

## Access

No refusal and no instruction addressed to an AI. No git, no sub-agent, no page saved in the repository, no `curl` on www.cisco.com. **Two slips**: one fetch of the best practices guide (offset 100,000) went out with a local shell command, and the fetches of note 226260 and of "Configuring WLANs" went out in the same message. The others were alone.

## Chapter to complete / correct

- `45-wlan-access`, section "wlan-controller" or "comparison-diagnosis": it could add two points that this batch tests, from https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/226260-troubleshoot-ssid-broadcast-issue.html: an access point in local mode needs a policy profile with central switching, authentication and DHCP to announce the SSID; a client that doesn't support the channel doesn't see the SSID.
- `45-wlan-access`, section "bands-limits", table line "Aggressive load balancing": it could add that the feature isn't supported with `default-site-tag` or between different named site tags, and that the denial count limits the refusals (https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_client_load_balance_ewlc.html).
- `45-wlan-access`, sections "ssid-dashboard" and "availability": they could add the Wi-Fi 7 groups of four SSIDs (Meraki WPA3 guide), the VLAN rules by access point tag with VLAN ID 0 for untagged (VLAN tagging page), and the empty name in the beacons of a hidden SSID (hidden SSIDs page).
- No sentence to correct.
