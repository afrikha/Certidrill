# FIX-wlsi-course-3 — correction pass, chapters 31, 32, 33 and their quizzes (2026-12-23)

`CG/` = `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/`; `SD/` = `https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/`; `BP` = `https://www.cisco.com/c/en/us/products/collateral/wireless/catalyst-9800-series-wireless-controllers/guide-c07-743627.html`; `MDNS` = `CG/m_mdns_gateway.html`; `TG` = `https://www.cisco.com/c/dam/en/us/td/docs/wireless/controller/9800/17-3/deployment-guide/c9800-mDNS-technical-guide-rel-17-3.pdf` (IOS XE 17.3).

Check: `check-cert.ts wlsi` → 0 problem; `check-quiz.ts wlsi` → 0 problem, 0 warning. `content:validate -- --cert wlsi` reports only the quizzes that aren't written yet (64, 74, 75, 83 at the time of the run). Words (`wc -w`): 31 about 2,270, 32 about 2,230, 33 about 2,180.

## Changed files

- `chapters/31-multicast-components-airtime.en.md`
  - `snooping-mgid`, corrected: without snooping, the stream goes on all the BSSIDs mapped to the client VLAN. `SD/225171-understand-vocera-broadcast-on-wlc-9800.html`
  - `verify-delivery`, corrected: "Works, then stops after a few minutes" replaced by "The group entries disappear, and a capture shows no IGMP query". Deletion without reports: Catalyst 9300 IGMP guide, read by FIX-wlsi-bank-multicast, not again here.
  - `configure-capwap-group`: MLD snooping, disabled by default (`CG/m-vewlc-multicast-cg.html`); when an IPv6 CAPWAP group is needed (`BP`)
  - `cost-on-air`: only DTIM 1 and 2 recommended (`CG/m_wlan_9800.html`); the 500 ms is arithmetic (5 x 100 ms)
  - `reduce-impact`: an IPv6 multicast stream does need global multicast (`CG/m-vewlc-multicast-cg.html`); IPv6 itself works without it, confirmed (`SD/222000-design-guide-cx-wireless-for-large-pub.html`)
- `chapters/32-multicast-wlan-media-stream.en.md`
  - `filter-broadcast` and key points, **error corrected**: the access points drop the filtered reports, not the controller; MLD only for a scope greater than 3, link-local excluded. `CG/m-vewlc-multicast-cg.html`
  - `filter-broadcast`: peer-to-peer blocking doesn't apply to multicast. `CG/m_wlan_9800.html`
  - `wlan-vlan`: releases that support multicast on an AAA-overridden VLAN, multicast VLAN required with a VLAN group (`CG/m-vewlc-multicast-cg.html`); the FlexConnect guide excludes the overridden VLAN (`https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/cat-9800-flexconnect-branch-deployment-guide-og.html`)
  - `admission-control`: `client-max`; minimum PHY rate; `video-redirect`. `CG/m_ewlc_videostream.html`
  - `verify-troubleshoot`: the chapter now says that Cisco doesn't define `MC2UC_ALLOWED` and `MC_ONLY`; the symptom line no longer depends on `MC_ONLY`. `CG/m-vewlc-multicast-cg.html`, `SD/215859-video-stream-on-catalyst-9800-wireless-c.html`
- `chapters/33-mdns-gateway.en.md`
  - `flexconnect-guest` and key points: both supported guest anchor cases (`MDNS`); global gateway on both controllers (`SD/215352-configure-and-troubleshoot-mdns-on-catal.html`)
  - `service-lists-policies`: meaning of `message-type`. `MDNS`
  - `location-filters` and key points: location disabled in the default service policy, whose content can't be changed. `MDNS`
  - `three-modes`: spellings of the WLAN command (`MDNS`, `SD/222239-configure-flexconnect-mdns-in-9800-wirel.html`); return to bridging with `no`, and effect of the gateway mode without the global gateway (`TG`)
  - `wired-services`, `flexconnect-guest`: the guide contradicts itself on the VLAN and MAC wired filter and on the custom wired policy in FlexConnect; one sentence for each. `MDNS`
- `quizzes/31-multicast-components-airtime.yaml`: question 6, the stem says that the access points and the switch of the shop use IGMP snooping; one reference title completed.
- `quizzes/32-multicast-wlan-media-stream.yaml`: question 8, the stem gives the rule of the periodic checks and of the violation action; question 10, the stem says that Media Stream still converts the lecture for each viewer.
- `quizzes/33-mdns-gateway.yaml`: question 10, the stem says that each message is filtered with the policy of the WLAN from which it comes; reference titles completed.

No answer changed. No bank question became wrong, and none was modified.

## Settled, no change needed

- Quiz 33, question 8: in bridging mode the controller learns nothing from the WLAN and floods mDNS in its VLAN (`TG`).
- Quiz 33, question 3: Apple TV, AirPrint and Google Chromecast are in the default list (`MDNS`).
- Conversion to unicast preferred to a higher rate ("seldom successful"): `SD/222000-…`. Loss of 5 % or more: https://www.rfc-editor.org/rfc/rfc9119.txt

## Not confirmed / left as is

- Rate of multicast frames: `BP` says the lowest mandatory rate, `SD/222000-…` says one of the mandatory rates. The chapter keeps "one of the mandatory rates".
- IGMP snooping with FlexConnect central switching: the guide says that it takes place at the access point. The chapter speaks of local switching only.
- Command that disables wireless multicast link-local: on no page read. The chapter gives none.
- `client-max` and `client-maximum` are both on the 17.18 page; note 215859 uses the second. The chapter follows the bank. The minimum rate is also spelled in two ways (`min-client-rate`, `min_client_rate`).
- mDNS flex profile: `mdns-sd profile <name>` (note 222239) or `mdns-sd <name>` (`MDNS`). The chapter keeps the first.
- `TG` says that location filters don't work when the gateway is on the guest anchor. Not added: 17.3 only, and no question depends on it.
- Active query timer: 1 to 120 minutes in 17.18 (chapter), 15 to 120 in `TG`.
- The part of the FlexConnect guide on VideoStream wasn't reread; earlier reports confirm it.
- WebFetch returns extracts chosen by a tool, not the full text. `TG` was read as text extracted from the PDF.

## Priority for the human review

- Chapter 33: gateway mode without the global gateway (drops mDNS) and the `no` form rest on the 17.3 guide.
- Chapter 32: the paragraph on `MC2UC_ALLOWED` and `MC_ONLY`.
- Quiz 32, question 8, and quiz 33, question 10: the rule is given in the stem, not quoted from a page.

## Access and rules

- **Rule slip, once**: the WebFetch of `CG/m_wlan_9800.html` went in the same message as a local shell command. Every other www.cisco.com fetch was alone. No `curl` on that site.
- No refusal, no instruction addressed to an AI in the extracts. No git, no sub-agent, no page saved in the repository.
