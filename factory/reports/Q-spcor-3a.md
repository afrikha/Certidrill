# Q-spcor-3a — 58 questions, SPCOR domain `mplssr`, objectives 3.1.1 to 3.1.4 (2026-12-23)

Files: `content/spcor/questions/mplssr/spcor-3a-*.yaml`, English only, `status: draft`.
Check: `CERT=spcor npx tsx factory/validate.ts --prefix spcor-3a-` → 58 files, 0 problem(s).

| Objective | Count | Ids |
|---|---|---|
| 3.1.1 LDP sync | 13 | `sync-*` |
| 3.1.2 session protection | 10 | `prot-*` |
| 3.1.3 LDP neighbors | 19 | `nbr-*` |
| 3.1.4 unified MPLS | 16 | `uni-*` |

Types: single 42, multi 10, dragdrop 4, ordering 2. Difficulty: 16 easy, 29 medium, 13 hard. Exhibits: 24.
Right answers of the `single` questions: a 10, b 11, c 11, d 10. The right answer is the longest option in 7 of 42. Six questions with values have `shuffle: false`: hello hold time, protection duration, router ID, MPLS MTU, label sent to the PE, number of loopbacks.

## Sources read

- www.cisco.com, WebFetch: LDP guide for ASR 9000 26.x (whole page, two parts); LDP command reference for ASR 9000 (to `show mpls ldp forwarding`); LDP command reference for Cisco 8000 (second part: `igp sync`, `neighbor detail`, `discovery`, `backoff`); IOS XE 26 synchronization, session protection and LDP overview; IOS XE 17 autoconfiguration; the two unified MPLS notes (118846 and 119191); LDP note 222219 for ASR 9000 (one memory fault, not used as a reference).
- RFC 5036, 5443, 8277 (text versions on www.rfc-editor.org; the references give the HTML address of the same documents).

WebFetch returns extracts: outputs keep the field names of the Cisco samples, with our addresses and values. No command was run on a device.

## Calculations

- `sync-path-around-link`: 16777214 + 10 = 16777224; 10 + 30 = 40; 20 + 10 = 30.
- `prot-duration-timeline`: 14:00:00 + 120 s = 14:02:00.
- `uni-mpls-mtu`: 1500 + 3 × 4 = 1512.
- `uni-count-igp-loopbacks`: 60 + 8 + 2 = 70; whole network 30 × 70 + 12 = 2112.
- `nbr-xr-router-id-source`: highest loopback is 192.0.2.5, the global router ID wins.

## Points for the human review

- `sync-lan-one-session-enough`: rests on the sentence of the IOS XR guide "LDP considers a link converged when at least one LDP session is up and running on the link", and on RFC 5443 section 2 (the cost applies to the link as a whole). The case of a LAN with one failed peer is the application of this rule; no Cisco page describes this exact case.
- `sync-during-graceful-restart`: IOS XE page only; the IOS XR guide words the same subject unclearly, so the stem names IOS XE.
- `sync-xe-default-route-trap`: the facts are in a table, because the output of an unsynchronized interface wasn't seen on the page. The unit of the holddown timer isn't on the page either and isn't tested.
- `nbr-loopback-mask-mismatch`: the exhibit gives the OSPF route and the bindings, so the answer doesn't depend on how OSPF advertises a loopback. Cisco asks for a /32 mask, and RFC 5036 section 3.5.7.1 asks for the exact match.
- `uni-redistributed-route-wins`: the note 118846 gives the tag 1000 and the `distribute-list` that refuses it, with the comment that labeled BGP prefixes are preferred. The distances are in the exhibit.
- `nbr-backoff-table`: the reference explains the table by incompatible configurations; the question asks only for the meaning of the table.
- Session protection on IOS XR: every stem gives `duration` or doesn't depend on it (default contradictory in the Cisco pages, as in C-spcor-6).

## Overlap

- SPRI `spri-4a-ldp-*` and `spri-4a-ubgp-*` treat the same mechanisms. Other decisions were chosen, but `uni-xe-send-label` and `nbr-wrong-loopback-in-igp` stay close to `spri-4a-ubgp-xe-one-side` and `spri-4a-ldp-loopback-requirement` (another exam).
- LDP filters and passwords are left to `spcor-1b-*` (1.5.4), LSP ping to `spcor-3b-oam-*`.
- `uni-stack-leaving-abr` and `spcor-1a-arch-unified-who-reads-label` use the same principle; here the stack after the border router is asked.

## Chapter to complete / correct

No error found. Optional additions, tested by the bank and absent from the chapters:

- Chapter `31-ldp`, section `ldp-igp-sync`:
  - "On IOS XR, LDP considers a link converged when at least one LDP session is up on it. On a LAN with several neighbors, one missing session therefore doesn't raise the metric." Source: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/mpls/configuration/guide/b-mpls-cg-asr9000-26xx/implementing-mpls-ldp.html
  - "A separate delay after a restart of the LDP process holds back all the reports to the IGP until most sessions have converged." Source: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/mpls/command/reference/b-mpls-cr-asr9000/mpls-label-distribution-protocol-commands.html
  - "On IOS XE, a session that graceful restart protects still counts as synchronized; tunnel interfaces and targeted sessions aren't supported." Source: https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/mpls/mpls/m_mp-ldp-igp-synch.html
- Chapter `31-ldp`, section `session-protection`: "When a link is moved to another neighbor for good, end the old session with `clear mpls ldp neighbor`." Source: https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/mpls/mpls/m_mp-ldp-sessn-prot.html
- Chapter `31-ldp`, section `ldp-neighbors`:
  - "Without `router-id` under `mpls ldp`, IOS XR takes the global router ID, then the highest loopback address." and "The hello hold time used is the lower of the two proposals." Sources: the command reference above and https://www.rfc-editor.org/rfc/rfc5036.html (section 3.5.2)
  - "`no mpls ldp igp autoconfig` excludes an interface; `mpls ip` and autoconfiguration are two independent sources of LDP." Source: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/mpls/b-mpls/m_mp-ldp-autoconfig.html
- Chapter `31-ldp`, sections `label-tables` and `read-neighbor`: explicit null (the last router keeps the label and its marking) and `show mpls ldp backoff` (setup slowed after failures, 15 to 120 seconds). Source: the command reference above.
- Chapter `32-unified-mpls-oam`, section `unified-mpls-configuration`: access without labels, where the pre-aggregation router redistributes into the access IGP only the loopbacks marked with a community, with a tag that the other pre-aggregation router refuses. Source: https://www.cisco.com/c/en/us/support/docs/multiprotocol-label-switching-mpls/mpls/118846-config-mpls-00.html

## Access and rules

- Every www.cisco.com WebFetch was alone in its message; no `curl` on that site. Two web searches limited to cisco.com, in a message without WebFetch.
- No refusal. No instruction addressed to an AI seen in the extracts. No git, no sub-agent, no page saved in the repository.
