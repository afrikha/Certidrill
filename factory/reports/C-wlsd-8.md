# C-wlsd-8 — course chapters 43, 44, 45 (WLSD), 2026-12-23

## Files

| Chapter | Objectives | Words (`wc -w`) |
|---|---|---|
| `content/wlsd/course/chapters/43-n-plus-1.en.md` | 4.1.3 | about 2,160 |
| `content/wlsd/course/chapters/44-anchor-redundancy.en.md` | 4.1.3 | about 2,130 |
| `content/wlsd/course/chapters/45-ap-priority-fallback-embedded.en.md` | 4.2.1, 4.2.2, 4.2.3 | about 2,150 |

Check: `npx tsx factory/check-cert.ts wlsd 43-n-plus-1 44-anchor-redundancy 45-ap-priority-fallback-embedded` → 0 problem for these chapters.

Split of 4.1.3: 43 = controllers with access points (SSO or N+1, size, equality, release, place, licences); 44 = anchors (levels, sharing, loss of the DMZ, capacity with one anchor less). Order of the controllers, fallback, detection and AP priority are only in 45.

## Sources read today (www.cisco.com with WebFetch, which returns extracts)

`CG/` = `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/`

- N+1 white paper (17.4), text of the PDF extracted locally from the copy WebFetch stored: https://www.cisco.com/c/dam/en/us/td/docs/wireless/controller/9800/17-4/deployment-guide/c9800-n-plus-1-high-availability-wp.pdf
- N+1 page of the configuration model guide (WLAN security must match on all N+1 controllers): https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/config-guide/newconfigmodel/b_catalyst-9800-configuration-model/m_n1-highavailability.html
- `CG/m_set_ap_priority.html`: 1 to 4, 4 highest, 1 default, only when requests exceed the capacity.
- `CG/m_config_model.html`: order of the five controllers; the two of the join profile aren't probed and aren't used for fallback.
- `CG/m_pol_guest_foreign_vewlc.html`: guests of a failed anchor are disconnected and join the next one; export request fails before the keepalive timeout; embedded controllers are neither anchor nor foreign.
- `CG/m_vewlc_mobility.html`: mobility MAC address for an SSO pair.
- Best practices, characters 0 to 300,000 of 324,861: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/c9800-best-practices.html (80 % of the scale; fallback to the primary only; fast heartbeat off by default, LAN only; group names may differ for an anchor; no anchored SSID on local access points; EWC switchover under 10 seconds, not stateful, clients not affected).
- Note 226071 (three levels, round robin, tertiary by default): https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/226071-understand-traffic-flow-in-foreign.html
- Licensing FAQ: https://www.cisco.com/c/en/us/products/collateral/wireless/catalyst-9800-series-wireless-controllers/impl-catalyst-9800-wrls-lan-ctrlr-licens-faq.html
- Data sheets CW9800M (3,000 access points, 32,000 clients) and CW9800L (500, 10,000): https://www.cisco.com/c/en/us/products/collateral/networking/wireless/wireless-lan-controllers/catalyst-cw9800m-wireless-controller-ds.html and https://www.cisco.com/c/en/us/products/collateral/networking/wireless/wireless-lan-controllers/cw9800l-wireless-controller-ds.html
- EWC end of life: https://www.cisco.com/c/en/us/products/collateral/wireless/embedded-wireless-controller-catalyst-access-points/wireless-ewc-access-point-eol.html ; FAQ: https://www.cisco.com/c/en/us/products/collateral/wireless/catalyst-9800-series-wireless-controllers/q-and-a-c67-743152.html ; white paper: https://www.cisco.com/c/en/us/products/collateral/wireless/embedded-wireless-controller-catalyst-access-points/white-paper-c11-743398.html
- EWC on switches (up to two per fabric site, small branches only): https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center/cisco-validated-solution-profiles/validated-profile-sda-deployment.html (first 100,000 characters)

## Doubts (no question may depend on them)

- **Anchor priority numbers**: the 17.18 guest chapter writes "priority (1,3)" for primary anchors, which settles nothing. Names only.
- **Return of the guests** when the anchor of the highest level comes back: no 9800 page read says whether they move or stay (an AireOS text says that they stay). Not in the chapter; do not ask.
- **New web login on the second anchor**: not documented on the pages read. The chapter says disconnected, new address, sessions lost, and that the portal must be reachable from each anchor. The new address is a consequence of "the VLAN and address come from the anchor": put it in the stem.
- **Internet link of the DMZ lost, tunnel still up**: reasoning from what a keepalive tests (one controller to the other), not a sentence of Cisco. A question must state that the anchor and its tunnel stay up.
- **Which access point of the same priority gets the last places**: not documented. The chapter says that nobody chose them.
- **Access points pushed out**: the sentence "even if they have to push out low priority APs" is only in the N+1 white paper (17.4); the 17.18 chapter says that higher priorities are favored. That the *own* access points of the backup can be pushed out is only my application of this sentence: the chapter just says to count them. Do not ask.
- **Backup controllers of the join profile and fast heartbeat**: a search result on the configuration guide says that fast heartbeat must be enabled for them to work; not confirmed on the page. Not in the chapter.
- **Default heartbeat**: no value on the pages read. No number in the chapter.
- **EWC scale**: the FAQ gives 50 access points and 1,000 clients for C9120, C9124 and C9130 from 17.12.1; the white paper and R-cisco-35 (§3.7) give 100 and 2,000 for C9120 and C9130 (older). The chapter says 50 and 1,000 "on current releases". Put the limit in the stem.
- **EWC on switches**: 200 access points (50 on 9300L) seen in search results only. Not in the chapter.
- **80 % of the scale**: general advice of the best practices, not a rule for the day of a failure. A question must say whether it applies.
- **N+1 licences**: the FAQ says that it covers releases before 17.3.2. Its sentence "not required to license the N+1 WLC if you keep it just for failover" belongs to its answer on offline reservation (SLR); §3.4 of R-cisco-35 quotes it without this context. The chapter follows the white paper: one licence per access point of the network. The same licence level for all access points of a controller comes from the same old FAQ: left out.
- **Times**: "about a minute", "under a second" only. "Less than ten seconds" for the EWC is in the best practices and the FAQ.

## Notes for the question writers

- Don't reuse the figures of the chapters (1,400/900/600; 1,800/1,600; 620 on 500; 12,000 guests; 38 + 30).
- Capacity of a controller model: in the stem.
- WLCOR 43 already teaches the order and "no primary, so no return"; WLSI 13 teaches missing tags with FlexConnect. Ask for the design decision (distribution per building, areas by priority, fallback at a 24-hour site), not for the rule alone.

## Chapter to complete / correct

- None in WLCOR or WLSI. For the chapters written at the same time: 42 must agree on "clients in the RUN state stay connected" and on the mobility MAC address; 23 on the licences of N+1.

## Access and rules

- **Rule slip, once**: the WebFetch of `CG/m_vewlc_mobility.html` (www.cisco.com) went out in the same message as a WebSearch. All the other www.cisco.com fetches were alone in their message. No `curl` on that site.
- No refusal met. No instruction addressed to an AI in the extracts. No git command, no sub-agent, no page saved in the repository. Scratch: private folder only.
