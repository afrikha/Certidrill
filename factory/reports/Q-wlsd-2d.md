# Q-wlsd-2d — questions 2.4.2, 2.4.3 and 2.5.1 (2026-12-23)

54 questions in `content/wlsd/questions/infrastructure/`, prefix `wlsd-2d-` (`vv-` = 2.4.2, `loc-` = 2.4.3, `hd-` = 2.5.1).

- Per objective: 2.4.2 = 16, 2.4.3 = 15, 2.5.1 = 23.
- Types: single 39, multi 9, dragdrop 4, ordering 2. Difficulty: 13 easy, 28 medium, 13 hard.
- Exhibits: 21 (39 %), 15 lines at most. Right answers of the `single` questions: a 7, b 12, c 10, d 10. The right answer is the longest option in 6 of 39.
- `CERT=wlsd npx tsx factory/validate.ts --prefix wlsd-2d-`: `54 files, 0 problem(s)`. `content:validate` with the same prefix: 0 problem, 0 warning.

## Access and rules

- **Rule slip, once**: the WebFetch of the page "Configure a WLAN for Voice with the 8821" (www.cisco.com) went out in the same message as a local Bash command. The 14 other WebFetch calls on www.cisco.com were alone in their message. No `curl` on that site.
- Meraki pages were read with plain `curl`, whole text. No refusal (401, 403, 429). No instruction addressed to an AI was seen.
- The phone guide (PDF) wasn't readable through WebFetch. WebFetch stored a copy outside the repository, and I extracted its text into the private scratch folder.
- No git command, no sub-agent, no page saved in the repository.

## Sources read

`CG/` = https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/ . WebFetch returns extracts: check the wording before quoting.

| Page | Used for |
|---|---|
| Design Guide CX - Wireless for Large Public Networks (both parts) | 2.5.1: antennas, 6 m, 20 MHz, one width, DFS, 6 GHz never alone, 24 Mbps, power range, coverage hole detection, load balancing, band select, DHCP x 3, one large subnet, mDNS, rate limit, containment, peer-to-peer blocking and ACLs, 802.11r, NAT, about 10 % in Web Auth Pending, SSO plus N+1 |
| Cisco Wireless 9179F Access Point Deployment Guide | Estimated area by distance |
| Cisco Wireless Phone 9821 guide (whole text) | DFS, power per band, WMM, session timeout, signal, SNR, utilization |
| Catalyst 9800 best practices (0 to 300,000 of 324,861 characters) | DHCP Required, peer-to-peer blocking, band select, metal profile as a ceiling, multicast at the lowest mandatory rate |
| `CG/m_ewlc_videostream.html`; note 214863 (voice with the 8821) | Media Stream; admission control |
| `CG/m_ss-location-anylocate-capabilities.html` | UWB: models, countries, density, four anchors, connector, uplink and downlink |
| Cisco Spaces: Auto Location; location hierarchy; controllers (first 100,000 characters, not cited) | Site tag per floor, default site tag; access points assigned to a site |
| Catalyst Center 2.3.7 maps (first 100,000 characters) | Placement around the device |
| Meraki: location, high density, VoIP guides | Third access point, offset, height, scanning radio, 4.1 m test; airtime; 48 hours, uplink, passphrase without fast roaming |

## Doubts and points to compare

- **Admission control** (`vv-thirteenth-call`): note 214863 says that the controller checks the bandwidth and accepts the call. It doesn't say what happens to a refused call. The stem says that a refusal is accepted by the customer.
- **UWB countries** (`loc-first-site-for-uwb`) and models: the list can change. The exhibit gives the country as a yes or no; the models (9176, 9178, 9179) are knowledge. Read them again before publishing.
- **Area of a beam** (`hd-longest-distance-to-seats`): the guide calls its own calculation an order of magnitude. The values are in the exhibit and called estimates.
- **Fast roaming between site tags in FlexConnect** (`loc-site-tag-against-calls`): the rule is in the stem, from A-wlsd and the course. My extract of the best practices guide didn't show this sentence.
- **Cisco and Meraki differ on client balancing in high density**: Meraki recommends it, Cisco's large venue guide disables load balancing. The stems of the two questions concerned (`hd-office-profile-in-arena`, `hd-review-of-an-auditorium`) name Cisco's guide.
- **Airtime of a stream** (`vv-picture-for-four-viewers`): simple division, said in the stem.
- **Neighbors to compare in the correction pass**: `hd-every-channel-is-used` and `2c-unused-six-ghz-radios` (6 GHz as relief; mine adds full channels and WPA2); `hd-two-halls-one-channel-list` with `1a-ballroom-channel-plan` and `2b-rrm-width-for-one-hall`; `hd-basketball-or-congress` with `1a-stadium-share-of-seats`; `vv-visitor-template-for-phones` with `1b-badges-peer-blocking`; `vv-calls-cut-at-10-02` with `1a-headsets-near-a-radar`; `vv-picture-for-four-viewers` with `1b-overflow-room-live-picture` (opposite answers, different numbers of viewers).
- Three first drafts repeated a decision of the batches 2b and 2c (mixed channel widths, RX-SOP in an empty hall, weak uplink). They were replaced before the end.

## Chapter to complete / correct

- `28-high-density-design.en.md`, optional additions from https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/222000-design-guide-cx-wireless-for-large-pub.html : four questions use facts of this guide that the chapter doesn't give. (1) no rate limit, block the unwanted applications instead; (2) mDNS off, or on for the WLANs that need it only; (3) about 10 % of clients in Web Auth Pending isn't uncommon; (4) peer-to-peer blocking doesn't cover clients on different WLANs, so add ACLs. Existing sentence to extend for (4): "Peer-to-peer blocking, broadcast forwarding off". The chapter has about 35 words left: cut before adding.
- Same chapter, "SSO pair; access points and clients well under the limits of the model": the guide also advises a separate N+1 controller for tests (question `hd-controllers-for-a-fairground`).
- No false sentence found in chapters 26, 27 and 28.
