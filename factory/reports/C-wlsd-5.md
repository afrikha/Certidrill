# C-wlsd-5 — course chapters 28, 29, 210 and 31 of WLSD (2026-12-23)

Files in `content/wlsd/course/chapters/`: `28-high-density-design.en.md` (2.5.1), `29-mesh-ethernet-bridging.en.md` (2.6.1, 2.6.2), `210-workgroup-bridge-roaming.en.md` (2.6.3), `31-mobility-groups-lists.en.md` (3.1.1). English only, each under 2,200 words (`wc -w`; 28 has 2,164 and 29 has 2,149: cut before adding). `npx tsx factory/check-cert.ts wlsd` with the four ids: 0 problem.

## Access and rules

- 18 WebFetch calls on www.cisco.com, each alone in its message. No `curl` on that site, no git command, no sub-agent, no page saved.
- One guessed Meraki address (high-density guide) answered 404 and wasn't needed: chapter 13 already uses that guide. No refusal (401, 403, 429). No instruction addressed to an AI was seen.
- WebFetch returns extracts: check a quote before copying it.

## Sources (read 2026-12-23)

`CG/` = https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/ ; `SD/` = https://www.cisco.com/c/en/us/support/docs/wireless/

| Page | Used for |
|---|---|
| `SD/catalyst-9800-series-wireless-controllers/222000-design-guide-cx-wireless-for-large-pub.html` (whole length, in two parts) | 28: antennas, 6 m, widths, rates, power range, coverage hole detection, FRA, load balancing, band select, DHCP x 3, /16, site tags, 10 % without clients, containment, peer-to-peer blocking; 210: Aironet IE off |
| `SD/wireless-9179f-access-point/224989-cisco-wireless-9179f-access-point.html` | 28: beams, footprint 125, 281 and 1,124 m2, typical 30 m, 802.3bt, RRM |
| `CG/m_mesh_ewlc.html` (up to character 220,000 of 220,764) | 29: roles, children, 4 hops in the output, convergence, SSO, backhaul, bridging, multicast, daisy chaining |
| https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/c9800-best-practices.html (0–100,000 and 225,000–end) | 29: SNR 25 and 40, 40 MHz, DFS, several roots, background scanning; 31: group and list, borders, salt and pepper, releases, RF group |
| https://documentation.meraki.com/Wireless/Design_and_Configure/Deployment_Guides/Mesh_Deployment_Guide | 29: about 50 % per hop, one hop, Fresnel 60 to 70 % |
| `CG/m_ewlc_wgb.html` | 210: 20 clients, universal WGB, restrictions, security |
| https://www.cisco.com/c/en/us/td/docs/wireless/outdoor_industrial/iw9167/software/configuration/1718/b-iw9167-ap-scg-17-18/m-workgroup-bridges-9167e.html (0–198,000) | 210: adaptive 802.11r, roaming triggers and defaults, 802.11v, second radio and its times, anchor and foreign |
| `CG/m_vewlc_mobility.html` | 31: 24 and 72, WLAN and policy profiles, FlexConnect local switching, mobility MAC, hash, default name |
| https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/config-guide/ConfiguringIRCM/b-configuring-inter-release-controller-mobility-in-wireless-deployments-supporting-aireos-and-catalyst-9800-controllers/m-ircm-best-practices.html | 31: group name and shared keys, size, salt and pepper |
| `SD/catalyst-9800-series-wireless-controllers/213913-building-mobility-tunnels-on-catalyst-98.html` | 31: peers on both sides, same name for fast roaming |

Taken from other chapters or reports, not reread: 25, 12, 9 and 4 channels in 5 GHz (WLCOR 23); local traffic of Flex+Bridge and bridged traffic leaving at the root (WLCOR 31, 44); adaptive 802.11r as the default of a WLAN (WLCOR 55); same mobility group on an N+1 backup (R-cisco-35).

## Doubts (no question may depend on them)

1. **Clients per radio**: 75 (large public networks), about 25 (Meraki). Give the planning value in the stem.
2. **Footprint of the CW9179F**: an estimate of the guide; the page says that the real cell is larger. Give the area in the stem.
3. **SNR of 30 for a full venue**: the guide writes "30dBm"; not used in chapter 28. Same slip for the mesh link ("25 dBm or greater"): the chapter writes 25 dB.
4. **Loss of half per hop** is Meraki's rule, and the harbor calculation (200, then 100 Mbps) applies it. Name the rule or give the throughput per hop. The 4 hops come from a sample output, not from a stated design limit.
5. **Serial backhaul and daisy chaining**: the list of supported models is short (C9124, IW3702 for daisy chaining). Say in the stem that the model supports it.
6. **SSO and mesh**: the page says that MAPs disconnect and rejoin. It doesn't say whether bridged wired traffic stops during that time.
7. **Two roots in the same VLAN against multicast in in-out mode**: the best practices guide wants the same VLAN, the mesh chapter asks to partition the network so that a root doesn't resend the other's multicast. Don't oppose them.
8. **WPA2-Enterprise and WGB**: the 9800 guide says that it "works only if the uplink WLAN is enabled for FlexConnect local switching or Fabric enabled WLAN". The scope isn't clear (the WGB itself, or its wireless clients). Left out of chapter 210; no question.
9. **WGB defaults** (20 s, −70, 10 beacons, 64 retries) and **interruption times** belong to the guide of the IW9167E, which is an industrial access point. Give the values in the stem. The 9800 guide says, about the beacon count, that 10 or lower turns it off, which doesn't fit a default of 10: don't ask it.
10. **Adaptive 802.11r and WGB**: stated in the industrial guide only. Usable if the stem names an adaptive WLAN and a WGB; don't extend it to every WGB model.
11. **Period compared with speed and overlap** (chapter 210) is arithmetic and reasoning, not a quoted rule. Give speed, period and overlap.
12. **SSO pair in a mobility group**: no page read says whether it counts as one member. Don't count pairs against the 24.
13. **What exactly happens between two groups of one list**: the best practices guide says mobility, "NOT fast roaming". The full authentication with 802.1X is the consequence taught by the course; name 802.1X in the stem.
14. **Three tunnels to the DMZ, relation of the logistics center**: design reasoning on an invented case; a question must say where clients move.

## Figures (invented cases, recomputed)

- 28: 1,000 x 1.5 / 75 = 20; 4,000 / 281 = 14.2 -> 15; 4,000 / 75 = 53.3 -> 54 / 2 = 27; 3,000 / 75 = 40 / 2 = 20; 1,000 / 75 = 13.3 -> 14; 54 / 25 = 2.2; 1,124 / 2 = 562 per radio = 7.5 x 75; 3 x 16,000 = 48,000 addresses. The footprint agrees with a cone of 35 degrees (diameter 18.9 m at 30 m = 281 m2).
- 29: 12 x 6 = 72, 20 x 6 = 120, 400 / 2 / 2 = 100; Fresnel radius in the middle, 300 m, 5.5 GHz = 2.0 m; three hops = 1/8.
- 210: 2 m/s x 20 s = 40 m; 6 m / 2 = 3 s; 0.2 x 20 = 4 m; 210 ms against 150 ms.
- 31: n(n - 1) / 2 = 6, 28, 66; hospital 6 against 4 tunnels.

## Chapter to complete / correct

None found in other chapters.
