# Q-wlcor-4e — question report (2026-12-23)

33 questions in `content/wlcor/questions/operation/`, prefix `wlcor-4e-`: 17 on 4.5.1 (Catalyst 9800), 16 on 4.5.2 (Meraki dashboard).

- Types: 24 single, 6 multi, 2 dragdrop, 1 ordering. Difficulty: 8 easy, 17 medium, 8 hard. 12 exhibits.
- Correct answers of the 24 single questions: a 6, b 6, c 6, d 6. The correct option is strictly the longest one in 4 of 24, and one of the longest (tie) in 3 more.
- Check: `CERT=wlcor npx tsx factory/validate.ts --prefix wlcor-4e-` → 0 problem(s).
- One draft was replaced because batch 4a already tests the VLAN of a policy profile without a `vlan` line. `clients-in-real-vlan-one` now asks for `vlan default`.

## Pages read

- www.cisco.com with WebFetch, which returns extracts and paraphrases, not the full wording. 9800 guide 17.18: native profiling, configuration model (characters 0 to 100,000), IP theft, calendar profiles, IPv4 ACLs, VLAN groups, DHCP for WLANs. Best practices (characters 0 to 275,000). Note 213970.
- documentation.meraki.com with curl: group policies, block and allow, policies by device type, client isolation, Deny Local LAN, firewall processing order, SpeedBurst, global bandwidth limit, access control, VLAN tagging, NAT mode, identity PSK without RADIUS, SSID availability, RADIUS attributes, pre-configured clients.

## Doubts

1. **Session timeout under 300 seconds** (`short-session-timeout-dot1x`): the best practices guide says that, from 17.4.1, a value from 0 to 300 on an 802.1X WLAN becomes 86,400. The 17.18 guide wasn't checked on this point.
2. **VLAN ID 1 or name `default`** (`clients-in-real-vlan-one`): best practices guide only, read as a paraphrase.
3. **`show` outputs and `running-config` extracts**: the field names follow the guides, the values are mine. The column headings of `show wireless device-tracking database ip` are approximate.
4. **Clock icon** (`scheduled-policy-clock-icon`): the page says that elements without the icon are always in effect, but not which elements have it. The exhibit states it; the choice of the firewall (icon) and the VLAN (no icon) is mine. To check on a dashboard.
5. **Manual policy after a device type policy** (`manual-policy-replaces-device-policy`): based on "remains in effect until you manually override it" and "only one policy can be active". RADIUS against a manual policy isn't tested (doubt 10 of C-wlcor-5).
6. **ACL entries**: the 17.18 page says that new entries are always placed at the end and can't be inserted, although its examples use sequence numbers. `acl-entry-after-permit` only tests the order in the exhibit.
7. **Overlap to look at in the review**: `static-address-vlan-group` with `wlcor-4a-client-vlan-layer3-interface` (SVI and static addresses); one target of `dd-dashboard-client-settings` with `wlcor-4d-mandatory-dhcp-who-loses-access`.

## Access

- Every www.cisco.com WebFetch was alone in its message. No refusal, no instruction addressed to an AI. No git, no sub-agent, no page saved in the repository.

## Chapter to complete / correct

Chapter 46 (`46-policies-wlc-dashboard.en.md`):

- **Section `allow-block-firewall`, table line `| Visitors mustn't reach each other in the same VLAN | Layer 2 isolation, or NAT mode |`** and key point "Deny Local LAN protects internal subnets; Layer 2 isolation separates clients of the same VLAN": the Deny Local LAN page says that this rule also blocks "other wired and wireless client devices in the same subnet". The difference to teach: isolation still permits internal servers in other VLANs. Source: https://documentation.meraki.com/Wireless/Operate_and_Maintain/How_Tos/Firewall_and_Traffic_Shaping/'Deny_Local_LAN'_settings_in_Cisco_Meraki_MR_firewall
- **Same section, line of the allow list, "the limit per SSID remains"**: add that bandwidth limits sent by RADIUS also remain. Source: https://documentation.meraki.com/Platform_Management/Dashboard_Administration/Operate_and_Maintain/How-Tos/Blocking_and_Allowing_Clients
- **Same section, "Firewall rules of the SSID are read from top to bottom."**: add that a custom Layer 3 allow rule bypasses the Layer 7 rules on access points, while the default rule doesn't. Source: https://documentation.meraki.com/Platform_Management/Dashboard_Administration/Design_and_Configure/Configuration_Guides/Routing_and_Firewall/Layer_3_and_7_Firewall_Processing_Order
- **Section `group-policies`, "Changing the option of the SSID later doesn't correct clients that are already known: change their policy by hand."**: add that the policy is applied again at the next association while the SSID still has the entry for this device type. Source: https://documentation.meraki.com/Wireless/Design_and_Configure/Configuration_Guides/Group_Policies_and_Block_Lists/Applying_Policies_by_Device_Type
- **Section `policy-profile`**, to add: `idle-threshold`, `passive-client`, `no exclusionlist` (disables exclusion, unlike 0), the 86,400-second rule, VLAN ID 1 against the name `default`, VLAN groups with static addresses, `wireless client max-user-login`. Sources: best practices guide https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/c9800-best-practices.html, note 213970 and the 17.18 pages "IP Theft" and "VLAN Groups".
- **Section `allow-block-firewall`**, to add: SpeedBurst (four times the limit, five seconds) and traffic shaping expressions (`localnet` = source, `net` = destination). Sources: the SpeedBurst and "Global Bandwidth Limit Considerations" pages of documentation.meraki.com.
