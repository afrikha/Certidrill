# Q-wlsi-3b — report (2026-12-23)

Certification WLSI, domain `multicast`, role QUESTIONS, English only. 31 questions, all draft.

| Objective | Questions | Types |
|---|---|---|
| 3.4.1 | 16 (`wlsi-3b-mdns-*`) | 12 single, 2 multi, 1 dragdrop, 1 ordering |
| 3.5.1 | 15 (`wlsi-3b-ms-*`) | 11 single, 3 multi, 1 dragdrop |

Difficulty: 8 easy, 15 medium, 8 hard. Exhibits: 14 questions. Right answers of the singles: a 6, b 6, c 5, d 6. The right answer is the longest option in 7 of 23 singles.

Check: `CERT=wlsi npx tsx factory/validate.ts --prefix wlsi-3b-` → `31 files, 0 problem(s)`.

## Sources read

`CG/` and `SD/` as in `C-wlsi-3.md`. All read with WebFetch, which returns extracts chosen by a tool.

- `CG/m_mdns_gateway.html`, `CG/m_link_local_bridging.html`, `CG/m_ewlc_videostream.html`
- `SD/215352-…` (mDNS), `SD/222239-…` (FlexConnect mDNS), `SD/215859-…` (VideoStream)
- FlexConnect branch deployment guide (VideoStream section); best practices guide `guide-c07-743627.html` (mDNS section)
- RFC 6762 (curl, rfc-editor.org): searched for the group address and the link-local scope only

## Facts given in the stem because no page states them, or to check in the correction pass

- `ms-declared-bandwidth`: the pages say that `max-bandwidth` is the expected bandwidth and that RRC checks the resources. The rule "sum of the declared bandwidths against the share" is stated in the stem, and so is the 20 Mbps figure.
- `ms-rrc-initial`: the guide says only that the evaluation is initial or periodic. That the violation action follows a failed periodic check comes from chapter 32. The guide doesn't explain `policy deny`.
- `ms-media-share-exhausted`: the failure message is the one of note 215859; the percentage and the layout are adapted. The meaning of `Auto` (no limit) is in the stem.
- `ms-min-phy-rate`: tests only the condition for unicast. No page read says what a slower client then receives, and the question doesn't ask.
- `mdns-session-acl`: rests on the ACL of the exhibit, not on a Cisco page about AirPlay ports.
- `mdns-lists-direction`: relies on the guide's definition of `query` ("To allow only a query from the client") for an IN list.
- Exhibit layouts: the fetch tool gives the `show` layouts in shortened form. The line `RRC re-evaluation` and the bandwidth line of `rrc` were described, not quoted: reread them on the page. The other tables are summaries written for the question, not command outputs.

## Doubts found on the pages (no question depends on them)

- The 17.18 mDNS chapter contradicts itself on the VLAN and MAC wired filter in local mode, and on the custom wired policy in FlexConnect (feature text against the limitations section). No question on either; `mdns-policy-filter-wired` says that no wired filter exists.
- Per-client limit: `client-max` in the 17.18 guide, `client-maximum` in note 215859. The second form is only in a wrong option of `ms-radio-maximum`, which doesn't rest on the spelling.
- Source of the answers: note 215352 (16.12) requires an SVI in each client VLAN; the best practices guide says that this ends with 17.9.1. `mdns-no-svi` follows the best practices guide and states 17.18.
- The doubts of `C-wlsi-3.md` were respected: no option differs only by the spelling of the WLAN mode command.

## Overlap

The 37 `wlsi-3a-` files appeared at the end of this batch. Their names were read, and the full text of the eight closest ones. No duplicate decision was found in these eight; the other 29 were compared by name only. Closest pair: `wlsi-3a-dd-command-for-check` and `wlsi-3b-ms-dd-commands` share one command (`show wireless multicast group` with a group and a VLAN).

## Access and rules

- **Rule slips, twice**: the second and third reads of the mDNS chapter went in one message, and the last read of note 215859 went with a local shell command. Every other www.cisco.com fetch was alone. No `curl` on that site.
- No refusal. No instruction addressed to an AI was seen in the extracts. No git, no sub-agent, no page saved in the repository.

## Chapter to complete / correct

- **Chapter 33-mdns-gateway**, section `flexconnect-guest`: "With a **guest anchor**, the client's VLAN is on the anchor controller. The **anchor** is the gateway: its WLAN is in gateway mode, and the WLAN on the foreign controller stays in bridging mode." To complete: the guide describes a second supported case. When the gateway is enabled on both controllers, the **foreign** controller learns the services and answers. Source: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_mdns_gateway.html
- **Chapter 33-mdns-gateway**, section `service-lists-policies`: add the meaning of `message-type` (`announcement`, `query`, `any`) in an IN list, tested by `mdns-lists-direction`. Same source.
- **Chapter 32-multicast-wlan-media-stream**, section `admission-control`: add the minimum PHY rate of the band (a slower client doesn't get the stream as unicast), tested by `ms-min-phy-rate`. Source: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_ewlc_videostream.html
