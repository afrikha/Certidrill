# C-wlsd-6 — course report (2026-12-23)

Chapters written, English only, in `content/wlsd/course/chapters/`:

| Chapter | Objective | Words (`wc -w`) |
|---|---|---|
| `32-mobility-roles-guest-anchor.en.md` | 3.1.2 | 2,169 |
| `33-layer2-layer3-roaming.en.md` | 3.2.1 | 2,147 |
| `34-fast-roaming-clients.en.md` | 3.2.1 | 2,098 |
| `35-mobility-control-path.en.md` | 3.3.2 | 1,980 |

Check: `npx tsx factory/check-cert.ts wlsd 32-… 33-… 34-… 35-…` → `course problems (your chapters): 0`.

## Sources read

`CG/` = `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/`; `SD/` = `https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/`; `BP` = `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/c9800-best-practices.html` (characters 0 to 300,000 of 324,861). WebFetch returns extracts: check the wording before quoting.

| Chapter | Point | Source |
|---|---|---|
| 32 | Point of attachment, point of presence, platforms, security and policy attributes that match, foreign map against guest roaming | `CG/m_pol_guest_foreign_vewlc.html`, `CG/m_vewlc_mobility.html` |
| 32 | Names and settings match except the VLAN; names sent by the foreign; central switching; Export Anchor / Export Foreign | `SD/226071-understand-traffic-flow-in-foreign.html`, `SD/213912-configure-mobility-anchor-on-catalyst-98.html` |
| 32 | Dummy VLAN on the foreign, different group names advised, no local policy profile on the anchor, no seamless roaming with different anchors | `BP` |
| 33 | "only the VLAN matters"; same subnet on the same VLAN is the administrator's duty; one controller for one RF space; salt and pepper; AireOS migration | `BP` |
| 33 | Entry moved or copied, WLAN profile mismatch, other policy profile names and VLANs allowed, FlexConnect local switching, source-based firewall | `CG/m_vewlc_mobility.html` |
| 33 | Static addresses | `CG/m_static_ip_client_mobility.html` |
| 34 | Typical times, frames, OKC, CCKM, adaptive clients | `https://www.cisco.com/c/en/us/products/collateral/wireless/catalyst-9800-series-wireless-controllers/cat9800-ser-primer-enterprise-wlan-guide.html` |
| 34 | Mixed mode, over the DS, CCKM deprecated, session timeout 28,800 s, dual list, load balancing, band select, site tags, 100 and 300 access points, group name as key cache discriminator | `BP` |
| 34 | FT and SAE, old drivers, over the DS on by default | `CG/m_fast_transition_ewlc.html`, `CG/m_wpa3.html` |
| 34 | Handsets with OKC but no 802.11r (model of the case) | `https://www.cisco.com/c/en/us/products/collateral/wireless/systems-inc-og.html` |
| 34 | 802.11v as a suggestion, optimized roaming and coverage | `SD/221671-understand-802-11r-11k-11v-fast-roams-on.html` |
| 34 | Driver support in Windows; no OKC gain with WPA2-Personal | `https://learn.microsoft.com/en-us/windows-hardware/drivers/network/fast-roaming-with-802-11k--802-11v--and-802-11r`, `https://documentation.meraki.com/Wireless/Design_and_Configure/Architecture_and_Best_Practices/Roaming_Technologies` |
| 35 | Ports, DTLS 1.2, same data encryption, keepalive, hash, mobility MAC | `CG/m_vewlc_mobility.html`, `SD/213913-building-mobility-tunnels-on-catalyst-98.html` |
| 35 | Four states, a packet capture, NAT | `SD/221707-configure-9800-wireless-lan-controller-m.html`, `CG/m_conf_mob_nat_support.html` |

Figures recomputed: 1,800 + 1,200 + 600 = 3,600; 20 % = 720; x 2 = 1,440 Mb/s; 1,200 x 0.70 = 840; x 0.5 = 420 Mb/s = 84 % of 500; 180 + 210 = 390; 10 x 45 + 30 = 480 ms; 10 x 5 + 30 = 80 ms; 12 h = 43,200 s = 24 x 1,800; 240 / 3 = 80; 6 + 8 = 14 tunnels, 28 entries.

## Doubts (no question may depend on them)

- **Third controller, or return to the anchor** after a Layer 3 roam: the mobility chapter says nothing. Not in chapter 33.
- **Same number, two subnets** (33): `BP` says that only the VLAN counts and that the subnet is the administrator's duty. "The client has no traffic" is the consequence that I draw. The stem must show the VLANs, the subnets and the symptom.
- **Same subnet, two VLAN numbers** (33): the roam is Layer 3. The mobility chapter also has a warning about a loop when anchor and foreign share a Layer 2 network. Don't ask whether it works.
- **Different group names, peers in a list**: the key cache isn't shared (`BP`). Whether the client keeps its address isn't said clearly. Ask only about fast roaming or guest anchoring.
- **Full authentication between controllers**: the mobility chapter says that 802.1X clients do a full authentication after a roam between controllers; `BP` and the primer say that the group name allows fast roaming. I follow `BP` and the primer. State "802.11r or OKC, same group name" in the stem.
- **Policy profile names**: must match for a guest anchor, may differ for roaming between controllers. Say which case it is.
- **Roaming times** (34): "typical" values of a primer of 2021. The measured value and the limit go in the stem. The 150 ms limit is a value of the case, not a Cisco rule.
- **Adaptive mode**: the primer also names Windows and Mac clients. Ask only about Apple, Samsung, WPA2, and "not with SAE".
- **802.11r with WPA3-Enterprise 192-bit on a 9800**: no page read is explicit. Not in the chapter.
- **NAT, first release**: note 221707 says 17.7.1, older guides already have the chapter. Don't ask.
- **Data encryption different on two sides**: the data path is disabled (mobility chapter); note 213913 also lists a refused peer. Ask about the cause, not the exact state.
- **Loss of the first controller after a Layer 3 roam**: what the client sees isn't described. The chapter only says that it depends on both controllers.
- **Priority numbers of anchors, keepalive range, maximum number of anchors**: not in the chapters.
- **Static address and authentication**: the list of the 17.18 page looks wrong ("802.11ax"). Don't ask which authentication is supported.

## For the question writers

33 and 34 share 3.2.1. FlexConnect between controllers and the policy profile appear in both: 33 tests the address and the traffic, 34 the length of the roam. Don't write the same decision twice.

## Chapter to complete / correct

None known. The chapters refer to 11, 31, 36, 37 and 44; 31, 36, 37 and 44 are written at the same time by other agents, so the correction pass checks that each one treats the subject named.

## Access and rules

- **Rule slip, once**: the second WebFetch of note 226071 (www.cisco.com, offset 100000) went out in the same message as a ToolSearch call. Every other www.cisco.com fetch was alone in its message. No `curl` on that site.
- Two PDF files of www.cisco.com weren't read: the wireless guide of the Desk Phone 9800 (too large for WebFetch) and the WPA3 deployment guide (404). Not tried with another client. Search extracts of the first give 802.11r times; they aren't used in the chapters.
- learn.microsoft.com and documentation.meraki.com read with `curl` and its own User-Agent (200), saved in the private scratch folder only.
- No instruction addressed to an AI appeared in the extracts. No git command, no sub-agent.
