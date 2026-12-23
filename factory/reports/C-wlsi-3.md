# C-wlsi-3 — report (2026-12-23)

Certification WLSI, role COURSE, English only. Four chapters, all draft.

| Chapter | Objectives | Words |
|---|---|---|
| `23-avc` | 2.3.1 | 2143 |
| `31-multicast-components-airtime` | 3.1.1, 3.2.1 | 2162 |
| `32-multicast-wlan-media-stream` | 3.3.1, 3.5.1 | 2113 |
| `33-mdns-gateway` | 3.4.1 | 1979 |

Check: `npx tsx factory/check-cert.ts wlsi 23-avc 31-multicast-components-airtime 32-multicast-wlan-media-stream 33-mdns-gateway` → `course problems (your chapters): 0`.

## Sources read

`CG/` = `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/`; `SD/` = `https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/`.

- 23: `CG/m_avc_ewlc.html`; `CG/m_wireless_qos_cg_vewlc1_from_17_3_1_onwards.html`; `SD/222242-understand-avc-on-the-catalyst-9800-wire.html`; `SD/215441-configure-qos-rate-limiting-on-catalyst.html`; best practices `https://www.cisco.com/c/en/us/products/collateral/wireless/catalyst-9800-series-wireless-controllers/guide-c07-743627.html` (30 %, one AVC profile per AP). `SD/222241-…` was read and has nothing on AVC.
- 31: `CG/m-vewlc-multicast-cg.html`; `SD/225203-troubleshoot-multicast-on-c9800.html`; `SD/222000-design-guide-cx-wireless-for-large-pub.html`; best practices; `https://www.rfc-editor.org/rfc/rfc9119.txt`.
- 32: `CG/m-vewlc-multicast-cg.html`; `CG/m_ewlc_videostream.html`; `SD/215859-video-stream-on-catalyst-9800-wireless-c.html`; FlexConnect branch guide `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/cat-9800-flexconnect-branch-deployment-guide-og.html`.
- 33: `CG/m_mdns_gateway.html`; `CG/m_link_local_bridging.html`; `SD/215352-configure-and-troubleshoot-mdns-on-catal.html`; `SD/222239-configure-flexconnect-mdns-in-9800-wirel.html`; best practices; RFC 6762.

All www.cisco.com pages were read with WebFetch, which returns extracts chosen by a tool, not the full text. A question writer must check a quote or an output on the page.

## Doubts (no question may depend on them)

1. **AVC, IPv6 with local switching.** The 17.18 guide excludes IPv6 classification in FlexConnect and fabric; note 222242 lists it as supported. The chapter follows the guide and says so.
2. **AVC in a QoS policy.** Note 222242 says "NBAR-based QoS policy configuration is allowed only on wired physical ports", while the QoS chapter and note 215441 use `match protocol` in wireless policies. The chapter follows the last two.
3. **`match-all` in note 215441.** Its generated example puts YouTube and Netflix in one `match-all` class. The chapter teaches `match-any` (used by the QoS chapter). No question on that note's example.
4. **Per-flow or per-client policing in FlexConnect.** Note 215441 says per client from 17.6; the 17.18 QoS chapter says per flow when the policy map has another class than the default one. Always state the classes of the policy map. The "three flows, 6 Mbps" example is arithmetic on that rule, not an example of Cisco.
5. **Multicast over unicast by model.** The guide contradicts itself on the 9800-L. The chapter only says that several models don't support it.
6. **Rate of multicast frames.** Lowest mandatory rate (best practices) or one of the mandatory rates, set in the RF profile (note 222000). The chapter says "one of the mandatory rates".
7. **FlexConnect with central switching.** The guide says that the multicast traffic reaches the controller, and that IGMP snooping "takes place at the AP"; it isn't clear whether this covers both switching modes. The chapter gives AP snooping for local switching only.
8. **Status `MC2UC_ALLOWED` and `MC_ONLY`.** Both appear in Cisco outputs, but no page read defines them; the chapter reads them from their names. A question must give their meaning.
9. **Media Stream in FlexConnect.** A note of the guide says that a configuration step (message settings, perhaps also the global command) doesn't affect flex and fabric. No question on whether the global command is needed in FlexConnect.
10. **Refused stream in best effort.** No page says whether it is then sent as unicast or as multicast. The chapter names the queue only.
11. **mDNS mode of a WLAN, spelling.** `mdns-sd-interface gateway` in note 222239; `mdns-sd interface {gateway | drop}` in the 17.18 guide (WLAN), with the hyphen for a remote LAN; `mdns-sd gateway` in the older note 215352. The chapter uses the hyphen. No question whose options differ only by this spelling.
12. **Attaching the mDNS flex profile.** `mdns-sd profile <name>` in note 222239; `mdns-sd <name>` in the guide. The chapter follows the note.
13. **Wireless multicast link-local.** The state and its effect are documented; no page read prints the command that disables it. The chapter gives none.
14. **No command returns a WLAN to bridging** on the pages read. The chapter gives none.

General knowledge, not quoted from a page of the list: a missing querier lets the membership expire (chapter 31), and the session after mDNS discovery needs routing and ACLs (chapter 33).

## Figures and exhibits

- Airtime table: payload only, stream divided by rate (5/12 = 41.7 %, 5/24 = 20.8 %, 5/240 = 2.1 %). The rates are examples.
- `show wireless multicast`, `show wireless media-stream multicast-direct state`, `show wireless multicast group` and `show mdns-sd summary` follow Cisco's layout, with invented values. MGID values are examples.
- No sample was found for `show avc wlan … top …`: the chapter names the command without an output, and no exhibit should invent one.

## Access and rules

- **Rule slip, once**: the first www.cisco.com fetch of the QoS chapter went in the same message as a local shell command. Every other www.cisco.com fetch was alone. No `curl` on that site.
- The session was interrupted during one fetch (FlexConnect branch guide); the page was read again.
- No refusal, and no instruction addressed to an AI was seen in the extracts. `curl` was used for the two RFCs only.
- No git, no sub-agent, no page saved in the repository. `course.yaml` not edited.

## Chapter to complete / correct

None known. If doubts 11 to 13 are settled on a device or in a command reference, chapter 33 is the one to update.
