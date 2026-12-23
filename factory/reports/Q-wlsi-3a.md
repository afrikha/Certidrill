# Q-wlsi-3a — report (2026-12-23)

Certification WLSI, domain `multicast`, role QUESTIONS, English only. 37 standalone questions in `content/wlsi/questions/multicast/`, prefix `wlsi-3a-`, all draft.

| Objective | Questions | Types |
|---|---|---|
| 3.1.1 | 14 | 10 single, 2 multi, 1 dragdrop, 1 ordering |
| 3.2.1 | 9 | 6 single, 2 multi, 1 dragdrop |
| 3.3.1 | 14 | 11 single, 2 multi, 1 dragdrop |

Difficulty: 9 easy, 19 medium, 9 hard. 14 questions have an exhibit. Correct options of the `single` questions: a 6, b 7, c 8, d 6. The correct option is the longest one in 7 of 27.

Check: `CERT=wlsi npx tsx factory/validate.ts --prefix wlsi-3a-` → `37 files, 0 problem(s)`.

## Sources read

`CG/` = `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/`; `SD/` = `https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/`.

- `CG/m-vewlc-multicast-cg.html`, `CG/m_wlan_9800.html` (DTIM, peer-to-peer blocking);
- `SD/225203-troubleshoot-multicast-on-c9800.html`, `SD/225171-understand-vocera-broadcast-on-wlc-9800.html`, `SD/222000-design-guide-cx-wireless-for-large-pub.html`, `SD/215859-video-stream-on-catalyst-9800-wireless-c.html`;
- best practices `guide-c07-743627.html`; FlexConnect branch deployment guide; Catalyst 9300 "Configuring IGMP" (17.15), for the snooping querier;
- RFC 9119 (curl). RFC 2236 and RFC 4541 were consulted, not cited.

The www.cisco.com pages were read with WebFetch, which returns extracts chosen by a tool, not the full text.

## Points to reread at the correction

- `stops-after-some-minutes`: the 9800 pages say that snooping and the querier must both be enabled. That entries are deleted without reports, and that the querier is meant for a VLAN without a multicast router, comes from the Catalyst 9300 guide. No page read describes the symptom "stops after a few minutes" on a 9800.
- `ipv6-stream-ipv4-aps`: one IPv4 CAPWAP group for IPv4 and IPv6 clients comes from the best practices guide; MLD snooping disabled by default comes from the 17.18 chapter.
- `one-copy-in-branch`: the two limits (VLAN group in local mode only, no multicast VLAN in FlexConnect) are documented. The single client VLAN follows from them; no page read gives it as a recommendation.
- `break-even-viewers`: simple arithmetic, with the method given in the stem.
- Exhibits follow the layout of Cisco's samples, shortened, with invented values. The `show ip mroute` extract shows the (S,G) entry only. The `DOWN` state is quoted by note 225171, without a sample. Some exhibits are summary tables, not command output.
- Titles of notes 225171 and 225203 and of the 17.18 chapters come from the WebFetch extracts or from search results.

## Doubts avoided (no question depends on them)

- Lowest or highest mandatory rate for multicast: the questions say "a mandatory rate", or give a single one.
- Multicast over unicast on the 9800-L: only the 9800-40 (no) and the small 9800-CL (yes) are used; the pages agree on them.
- Where IGMP snooping takes place with FlexConnect central switching; meaning of `MC_ONLY` and `MC2UC_ALLOWED`.
- AAA override: only IOS XE 17.18 is used. The older FlexConnect guide says that it isn't supported.
- RFC 9119 says that DMS isn't implemented in products, while the 9800 guide documents it. The question on DMS follows the 9800 guide.

## Chapter to complete / correct

- `32-multicast-wlan-media-stream`, section `filter-broadcast`: "**Multicast filtering** makes the controller drop the membership requests of the clients (IGMP and MLD) for the WLANs of that policy profile". The 17.18 chapter says that **the access points** drop them, that the MLD reports concerned are those for a group scope greater than 3, and that link-local multicast is excluded. Source: `CG/m-vewlc-multicast-cg.html`.
- `32-multicast-wlan-media-stream`, same section, to complete: peer-to-peer blocking doesn't apply to multicast traffic. Source: `CG/m_wlan_9800.html`.
- `31-multicast-components-airtime`, section `snooping-mgid`: "Without snooping, multicast is treated much like broadcast." More exact: the access points send the stream on all the BSSIDs mapped to the client VLAN. Source: `SD/225171-understand-vocera-broadcast-on-wlc-9800.html`.
- `31-multicast-components-airtime`, sections `cost-on-air` and `configure-capwap-group`, to complete: DTIM values 1 and 2 are the only recommended ones (`CG/m_wlan_9800.html`); with IPv4 access points, one IPv4 CAPWAP group carries IPv4 and IPv6 client multicast (best practices guide); MLD snooping is disabled by default (`CG/m-vewlc-multicast-cg.html`).

## Access and rules

- Rule slip, once: one fetch of www.cisco.com (17.18 multicast chapter, third reading) went in the same message as a shell command that downloaded RFCs. Every other www.cisco.com fetch was alone. No `curl` on that site.
- No refusal, and no instruction addressed to an AI was seen in the extracts. No sub-agent, no page saved in the repository.
- Second slip: one read-only `git status --short` at the very start, sent together with the reading of the rules. No other git command.
