# FIX-wlsi-bank-multicast — report (2026-12-23)

68 questions reread (37 `wlsi-3a-`, 31 `wlsi-3b-`), all still draft. 5 questions changed in substance, 27 files with a reference title corrected (some files are in both groups).

`CG/` = `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/`; `SD/` = `https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/`; `BP` = `https://www.cisco.com/c/en/us/products/collateral/wireless/catalyst-9800-series-wireless-controllers/guide-c07-743627.html`.

## Changed files

- `wlsi-3a-hardware-without-unicast-mode`: rewritten. The answer depended on the support of multicast over unicast by model (excluded by the pipeline notes) and repeated the decision of `wlsi-3a-two-steps-other-vlan`. The stem now gives the limit of the model, and the decision is to put the access points in the management VLAN with IGMP snooping. `SD/225203-troubleshoot-multicast-on-c9800.html`, `CG/m-vewlc-multicast-cg.html`
- `wlsi-3a-fewer-group-frames-hall`: the ARP proxy is no longer a right answer. By default, the controller already forwards ARP as unicast, so the proxy doesn't remove group frames (`BP`). Replaced by the mDNS drop mode, with "No visitor uses mDNS service discovery" in the stem. `SD/215352-configure-and-troubleshoot-mdns-on-catal.html`
- `wlsi-3a-stops-after-some-minutes`: the symptom "works, then stops after a few minutes" is on no page read. The stem now gives the rule (an entry is deleted without reports) and the evidence (no IGMP query). `https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/ip_mcast_rtng/b_1715_ip_mcast_rtng_9300_cg/configuring_igmp.html`, `SD/225171-understand-vocera-broadcast-on-wlc-9800.html`
- `wlsi-3a-one-copy-in-branch`: the rule "one copy for each client VLAN that has viewers" is now in the stem. `CG/m-vewlc-multicast-cg.html`
- `wlsi-3b-ms-radio-maximum`: `client-max` instead of `client-maximum` in option a, as in the 17.18 guide; the note that spells it differently is no longer cited. `CG/m_ewlc_videostream.html`
- Reference title only, "[Cisco Catalyst 9800 Series Wireless Controllers] - Cisco" added (`CG/m_mdns_gateway.html`): `wlsi-3b-mdns-ap-conditions`, `-custom-service-order`, `-dd-location-filters`, `-flex-wired-vlan`, `-guest-anchor-modes`, `-link-local-wired`, `-lists-direction`, `-no-svi`, `-policy-filter-wired`, `-regex-floor`, `-wlan-still-bridging`
- Reference title only, " - Cisco" added:
  - `BP`: `wlsi-3a-duplicate-packets-two-controllers`, `-four-copies-one-room`, `-ipv6-stream-ipv4-aps`, `-load-after-mode-change`, `-only-rate-raised-to-24`, `-pick-the-capwap-group`, `-snooping-turned-off`; `wlsi-3b-mdns-no-svi`, `-reduce-load`, `-single-vlan-need`
  - `SD/225171-understand-vocera-broadcast-on-wlc-9800.html`: `wlsi-3a-dd-command-for-check`, `-mom-down-one-vlan`, `-snooping-turned-off`, `-stops-after-some-minutes`
  - `SD/215352-configure-and-troubleshoot-mdns-on-catal.html`: `wlsi-3b-mdns-guest-anchor-modes`, `-hotel-guest-drop`, `-session-acl`, `-single-vlan-need`, `-wlan-still-bridging`
  - `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/cat-9800-flexconnect-branch-deployment-guide-og.html`: `wlsi-3b-ms-flex-branch-network`, `-flex-no-admission`

## Doubts of the Q- reports settled, question kept

- `ms-rrc-initial`: the CLI help of `violation` in the 17.18 guide says "Configure stream violation policy on periodic re-evaluation". The line `RRC re-evaluation : Initial` is in the sample.
- `ms-min-phy-rate`: a client below the minimum rate doesn't get the unicast flow (`CG/m_ewlc_videostream.html`).
- `ms-media-share-exhausted`, `ms-declared-bandwidth`: labels of the exhibits and range 5 to 85 % confirmed (same page); failure message confirmed (`SD/215859-video-stream-on-catalyst-9800-wireless-c.html`).
- `ms-flex-no-admission`, `ms-flex-branch-network`: admission control and IPv6 not supported, PIM, IGMP version 2 or 3 and snooping in the branch (FlexConnect guide).
- `mdns-lists-direction`: `query` permits only queries in an IN list; `airplay`, `printer-ipp` and `google-chromecast` are in the list of names of note 215352.
- `mdns-no-svi`: no client SVI from 17.9.1 (`BP`). `mdns-regex-floor` and `mdns-dd-location-filters`: syntax and result of the filters confirmed (`CG/m_mdns_gateway.html`).
- `ipv6-stream-ipv4-aps`: IPv4 CAPWAP group for IPv4 and IPv6 clients (`BP`); MLD snooping disabled by default (`CG/m-vewlc-multicast-cg.html`).
- `mom-down-one-vlan`: note 225171 links the state DOWN to multicast routing.
- Arithmetic redone: `break-even-viewers` (25 % against 2 % per copy), `count-the-mgids` (4), `load-after-mode-change` (900, then 6 Mbps), `ms-declared-bandwidth` (12, 60 and 4), DTIM 5 (about 500 ms).

## Not confirmed / left as is

- `ms-declared-bandwidth`: the sum of the declared bandwidths is a rule given in the stem, not on a page.
- `mdns-session-acl`: the ACL of the exhibit decides. No page read covers the AirPlay session after discovery.
- `show ip igmp snooping querier vlan` (unused item of `dd-command-for-check`): seen for Catalyst 9300 only, in search results on the 16.9 and 17.1 command references.
- Exhibits that are summary tables, not command outputs, keep their invented layout.
- The RFC 9119 and RFC 6762 references and the Link Local Bridging chapter weren't reread.
- WebFetch returns extracts chosen by a tool, not the full text.

## Priority for the human review

- `wlsi-3a-stops-after-some-minutes`: Catalyst note 222250 shows a switch that creates no entry at all without a querier, while the 9300 guide describes entries that are deleted. The stem now states the case, so the answer doesn't depend on it.
- `wlsi-3a-hardware-without-unicast-mode` and `wlsi-3a-fewer-group-frames-hall`: new content, not read by anybody else.

## Chapter to complete / correct

- Chapter `32-multicast-wlan-media-stream`, section `admission-control`, "`ap dot11 5ghz media-stream multicast-direct client-maximum`": the 17.18 guide writes `client-max`. Source: `CG/m_ewlc_videostream.html`
- Chapter `31-multicast-components-airtime`, section `verify-delivery`, "Works, then stops after a few minutes | No querier in the VLAN": no page read gives this symptom. Prefer "Group entries disappear, no IGMP query in the VLAN". Source: the Catalyst 9300 IGMP guide above.
- Chapter `33-mdns-gateway`, section `location-filters`, "The global filter is **`lss`** when you enable the gateway": confirmed. To complete: the location is disabled in the default service policy. Source: `CG/m_mdns_gateway.html`

## Access and rules

- Rule slips, twice: one fetch of the mDNS chapter and one of note 222000 went in the same message as a local shell command. Every other www.cisco.com fetch was alone. No `curl` on that site.
- No refusal, and no instruction addressed to an AI in the extracts. No git, no sub-agent, no page saved in the repository.
