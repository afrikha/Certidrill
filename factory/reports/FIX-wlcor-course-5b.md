# FIX-wlcor-course-5b — correction pass, chapters 54, 55, 56 and their quizzes (350-101 WLCOR v1.0), 2026-12-23

`check-cert.ts wlcor`, `check-quiz.ts wlcor` and `content:validate -- --cert wlcor`: 0 problems, 0 warnings. No bank question changed: no correction makes one wrong.
Words (`wc -w`): 54 2,155 → 2,480; 55 2,076 → 2,339; 56 2,014 → 2,464. All three are above the 2,200 words of the guide. Almost all the additions are facts that a bank or quiz question uses.

Short names: CG = `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/`; SD = `https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/`; BP = `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/c9800-best-practices.html`; PR = `https://www.cisco.com/c/en/us/products/collateral/wireless/catalyst-9800-series-wireless-controllers/cat9800-ser-primer-enterprise-wlan-guide.html`; MK = `https://documentation.meraki.com/`; EAP = `https://learn.microsoft.com/en-us/windows-server/networking/technologies/extensible-authentication-protocol/network-access`.

## Changed files

| File | Change | Source |
|---|---|---|
| `chapters/54` | Windows: several server names with `;`, regular expression with `*`; identity privacy; use of the Windows logon name | EAP |
| | `netsh wlan`: `nonBroadcast`, `randomization=daily`, filter that blocks one SSID | `https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/netsh-wlan` |
| | Mac: System+User mode; Login Window mode after sleep; modes that need a management service | `https://support.apple.com/guide/deployment/connect-to-8021x-networks-depabc994b84/web` |
| | Apple: when a Fixed address changes; return to the hardware address on a known network | `https://support.apple.com/en-us/102509`, `https://support.apple.com/en-us/102076` |
| | Apple: one SSID name for all bands | `https://support.apple.com/en-us/102285` |
| | Android: persistent random address by default | MK`Platform_Management/Dashboard_Administration/Troubleshooting_and_Support/Troubleshooting/Meraki_and_MAC_Address_Randomization` |
| | Linux: `pmf`, `bssid`, `band`, `channel`; `;` in the suffix match | `https://networkmanager.dev/docs/api/latest/nm-settings-nmcli.html` |
| | 9800: check of `local-admin-mac deny` | CG`m_knob_disable_random_mac_clients.html` |
| `chapters/55` | **Corrected:** the roaming anchor is the controller that the client left at its layer 3 roam, not always "the first controller of the client" | PR; CG`m_vewlc_mobility.html` |
| | **Removed:** "A WLAN that offers only fast transition keys doesn't use OKC" (on no page read) | CG`m_okc.html`, CG`m_fast_transition_ewlc.html`, SD`221671-understand-802-11r-11k-11v-fast-roams-on.html` read without finding it |
| | 802.11r not supported with WPA3-Enterprise 192-bit on the dashboard | MK`Wireless/Design_and_Configure/Architecture_and_Best_Practices/802.11k_and_802.11r_Overview` |
| | `wireless client vlan-persistent`: accepted differences and limits | CG`m_client_roaming_policy_profile.html`; BP (different anchors) |
| | Same mobility group name for 802.11r; WLAN profile match; `data-link-encryption` on both sides | SD`213913-building-mobility-tunnels-on-catalyst-98.html`; CG`m_vewlc_mobility.html` |
| | Role and roam type in the mobility history | PR |
| | Aggressive load balancing, status 17 | CG`m_client_load_balance_ewlc.html` |
| | `bss-transition disassociation-imminent`; `no assisted-roaming dual-list` | SD`221671-…`; CG`m_assisted_roam_9800.html`; BP |
| | Overlap of the cells, 15 to 20 % | MK`Wireless/Design_and_Configure/Architecture_and_Best_Practices/Seamless_Roaming_with_MR_Access_Points` |
| | FlexConnect local switching: one controller for a roaming area; distributed layer 3 roam that times out | CG`m_vewlc_mobility.html`; MK, page "Wireless Layer 3 Roaming Best Practices" |
| `chapters/56` | **Made precise:** a CWA SSID usually has no WPA key, but PSK + CWA is supported | CG`m_pol_guest_foreign_vewlc.html` |
| | "If user not found" = Continue | CG`m_vewlc_central_web_authentication.html` |
| | Faults added: each ISE node as CoA client, order of the ISE rules, name of the portal in the DNS of the guests; certificate on ISE only | SD`220852-troubleshoot-central-web-authentication.html` |
| | Anchors with the same priority share the guests; TCP segment size | SD`226071-understand-traffic-flow-in-foreign.html` |
| | Black hole VLAN on the foreign controller | BP |
| | Client states on both controllers | SD`216500-catalyst-9800-central-web-authenticati.html`; SD`226071-…` |
| | Lobby ambassador | CG`m_lobby_admin.html` |
| | Dashboard: HTTP and HTTPS before sign-on, firewall rules, Session-Timeout, cloud unreachable, self-registration, RADIUS from the cloud, access to ISE after the login | MK Splash Page Overview, Wireless Access Control, RADIUS with a sign-on page, Troubleshooting Splash Page Appearance Frequency, Self-Registration, CWA with Cisco ISE |
| `quizzes/54` | Title of one reference completed | CG`m_knob_disable_random_mac_clients.html` |
| `quizzes/55` | Question 05: the stem now says that the two systems exchange neither client entries nor keys (it was a deduction); explanation adapted. Title of one reference completed | Fact given in the stem |
| `quizzes/56` | Titles of the references completed; no question changed | — |

`factory/profiles/wlcor.md`: nothing outdated for these chapters.

## Not confirmed / left as is

- **Country code on Red Hat Enterprise Linux** (chapter 54): the page confirms it, but its path isn't accepted by `lib/vendors.ts`. The sentence stays, without a link; no question uses it.
- **Android, required validation:** Meraki page only, not a Google page.
- **PEAP with `phase2-auth mschapv2`:** in the Red Hat guide; the text of the NetworkManager reference doesn't list this pair. The chapter keeps it.
- **FT over the DS by default:** the 17.18 guide says enabled, the primer says otherwise. The chapter gives only the recommendation.
- **Status `Data Path Down`:** from note 221707, read by Q-wlcor-5d, not opened again here. Note 213913 shows only `Up`.
- **`Webauth Pending` on the anchor:** in the logs of note 226071; the summary tables there are images. `No entry` is deduced from "would not be exported to the anchor".
- **Mobility group name:** note 213913 asks for the same name for a fast layer 2 roam with FT or CCKM; the 17.18 page doesn't speak of fast roaming.
- **Numbers of the anchor priority, DNS lines and port 443 in the redirect ACL:** pages unclear or in disagreement; nothing added, no question depends on them.
- **CoA from an address that isn't configured:** no page says that the controller ignores it. The chapter says only that each node must be listed.
- **TCP segment size:** note 226071 describes the fragmentation, the extract gives no recommended value.
- **Quiz 56, question 05:** the guide requires the ACL in the flex profile; the exact symptom without it isn't described. Unchanged.
- **Quiz 55, question 10:** rests on the exhibit and on the two rules of the primer. Unchanged.
- Meraki, Microsoft, Apple and NetworkManager facts were checked on the text copies that the earlier tasks downloaded the same day.

## Priority for the human review

1. Chapter 55, exam trap on the roaming anchor, and the paragraph on `vlan-persistent`.
2. Chapter 56, table of client states and "After sign-on" on the dashboard.
3. Chapter 54, table of the Mac modes.

## Access

- Every WebFetch of `www.cisco.com` was alone in its message; no `curl` on that site. One WebFetch of `networkmanager.dev` went with a local command.
- No refusal, no instruction addressed to an AI seen. No git, no sub-agent, no page saved in the repository.
