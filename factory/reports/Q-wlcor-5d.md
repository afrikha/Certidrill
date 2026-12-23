# Q-wlcor-5d — QUESTIONS, WLCOR (350-101 v1.0), domain clients, 2026-12-23

## Result

- 44 questions in `content/wlcor/questions/clients/`, prefix `wlcor-5d-`, objective 5.4.1 (roaming).
- Types: 32 single, 7 multi, 3 dragdrop, 2 ordering. Difficulty: 11 easy, 22 medium, 11 hard. 18 questions have an exhibit.
- `CERT=wlcor npx tsx factory/validate.ts --prefix wlcor-5d-` → 0 problem(s); `content:validate` → 0 problem(s), 0 warning(s).
- Singles: right answer a 7, b 8, c 10, d 7. It is the only longest option in 5 of 32.
- Calculations are simple sums and were checked by hand (roam durations 890 ms, 9 dB gain, 60-minute cache, 3 full authentications).

## Sources (read 2026-12-23)

`www.cisco.com` was read with WebFetch, which returns extracts and paraphrases.

- 17.18 configuration guide: 802.11r, OKC, assisted roaming, 802.11v, mobility, client roaming across policy profiles, optimized roaming, aggressive load balancing.
- 9800 best practices (characters 0 to 300,000 of 324,861), roaming primer, notes 221671 (802.11r/k/v), 213913 (mobility), 221707 (mobility with NAT).
- documentation.meraki.com (curl): roaming technologies, 802.11k and 802.11r overview, PMK and OKC, seamless roaming, layer 3 roaming best practices, access control, client balancing.
- Apple deployment guide, "Wi-Fi roaming support": it answered normally today (C-wlcor-7 had received a 429).

## Doubts and choices

- **Exhibits are illustrations.** No page read shows a sample of the mobility history. `read-mobility-history` lists three fields; the primer confirms the names of the roles and the value `802.11i Fast`. The other roam type values aren't confirmed and aren't shown. `tunnel-state-blocked-port` is a shortened output with the state names of note 221707.
- **`vlan-persistent-result`**: the text of the 17.18 guide says that the client keeps its address and that all attributes except the VLAN are applied. Its sample output shows VLAN 43 on one line and 42 on another. The question follows the text.
- **`accepted-profile-differences`**: the guide lists the accepted differences and excludes FlexConnect and fabric; the best practices exclude different anchors. The switching mode is wrong because local switching is a FlexConnect function.
- **Spelling**: the best practices write `vlan-persistant` in one place; the 17.18 guide and the primer write `vlan-persistent`, used here.
- **`no-eapol-after-reassociation`, `order-ft-over-ds`**: the frame order comes from the primer (2021). The 17.18 guide confirms the two paths, not the order.
- **`beacon-reveals-ft-mode`**: from the primer (adaptive: no FT type in the RSN element, mobility domain announced).
- **`cached-key-expired`**: the page gives the 60 minutes for PMKSA caching; the question applies it to the key that OKC reuses.
- **`count-full-authentications`**: states that the tablet supports PMKSA caching only.
- **`three-apple-devices`**: Apple's values are shown in the exhibit.
- **Not used**: default of FT over the DS (the 17.18 guide and the primer disagree), OKC with distributed layer 3 roaming, 802.11r with a layer 3 concentrator, mobility keepalive ranges, number of refusals of client balancing by firmware, load balancing defaults, CCKM, "optimized roaming" as a right answer (Cisco advises against it).

## Overlap

- 4a `slow-roam-between-floors` asks for one policy profile. Here, `vlan-persistent-result` and `accepted-profile-differences` test the command that allows two, and `dd-symptom-to-cause` has the default behavior as one of its four pairs.
- 2a `ieee-dd-amendment-need` matches 802.11k and r to needs. Here, `where-the-gap-comes-from`, `fewer-channels-scanned` and `help-to-choose` (all easy) start from measured evidence or from the phase of the roam; the correction pass may drop one if it finds them too close.
- 5c `cart-never-roams` is a client profile locked to one BSSID: no overlap.
- WLSI chapter 12 has the case of two FlexConnect site tags; the WLSI questions should use another one than `flex-one-corridor-slow`.

## Access

- **One slip**: the WebFetch of the 802.11v chapter (`www.cisco.com`) went out with a local shell command in the same message. All the others were alone, and there was no `curl` on that site.
- One guessed address of `www.cisco.com` and some old Meraki addresses answered 404. No refusal. No page gave an instruction to an AI (learn.microsoft.com shows a pointer to `llms.txt`, not followed). No git, no sub-agent, no page saved in the repository.

## Chapter to complete / correct

- **55**, "Give all access points of a roaming area the same policy profile for that SSID." Add: if the profiles must differ, `wireless client vlan-persistent` allows a seamless roam when they differ only by certain settings (VLAN, ACL, session timeout…). The client keeps its first VLAN and address and gets the other new attributes. Not with FlexConnect, a fabric or different anchors. Source: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_client_roaming_policy_profile.html
- **55**, "A **mobility group** shares a name and client context, and holds up to 24 members." Add that fast roaming (802.11r) between controllers needs the same group name, and that the WLAN profiles must match. Sources: https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/213913-building-mobility-tunnels-on-catalyst-98.html and https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_vewlc_mobility.html
- **55**, "802.11r isn't available with NAT mode or distributed layer 3 roaming." Add WPA3-Enterprise with 192-bit security. Source: https://documentation.meraki.com/Wireless/Design_and_Configure/Architecture_and_Best_Practices/802.11k_and_802.11r_Overview
- **55**, "If each change takes a full 802.1X authentication, the voice call breaks up." No change. Section "k-and-v" could add two facts used here: status 17 in an association response comes from aggressive load balancing, which can be disabled for a voice WLAN (https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_client_load_balance_ewlc.html); a client has its own trigger, for example -70 dBm for an iPhone and -75 dBm for a Mac (https://support.apple.com/guide/deployment/wi-fi-roaming-support-dep98f116c0f/web).
- **55**, "Two settings can spoil this". Add that cells must overlap (15 to 20 % according to Meraki): no roaming function replaces coverage. Source: https://documentation.meraki.com/Wireless/Design_and_Configure/Architecture_and_Best_Practices/Seamless_Roaming_with_MR_Access_Points
- **55**, "`show wireless mobility summary` shows the state of each peer: `Up`, or the path that is down." Add the reading of the history: role `Local` after a layer 2 roam between controllers, `Foreign` after a layer 3 roam, and `802.11i Fast` for OKC. Source: https://www.cisco.com/c/en/us/products/collateral/wireless/catalyst-9800-series-wireless-controllers/cat9800-ser-primer-enterprise-wlan-guide.html
