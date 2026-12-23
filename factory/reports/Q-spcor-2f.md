# Q-spcor-2f — 55 questions, SPCOR domain `networking` (2.7.1 to 2.8.4), 2026-12-23

Files: `content/spcor/questions/networking/spcor-2f-*.yaml`, English only, all draft.

| Objective | 2.7.1 | 2.7.2 | 2.7.3 | 2.8.1 | 2.8.2 | 2.8.3 | 2.8.4 |
|---|---|---|---|---|---|---|---|
| Questions | 8 | 6 | 8 | 9 | 7 | 9 | 8 |

- Types: single 40, multi 9, dragdrop 4, ordering 2. Difficulty: 13 easy, 28 medium, 14 hard. 29 questions have an exhibit (more than the third asked for: tables of facts, configurations).
- Right answers of the singles: a 9, b 11, c 10, d 10. The right answer is the longest option in 6 of 40 singles.
- Check: `CERT=spcor npx tsx factory/validate.ts --prefix spcor-2f-` → `55 files, 0 problem(s)`.

## Sources read

- RFC 6888, 6598, 7422, 6302, 6052, 6146, 6147, 6333, 7599, 7597, 3623, 4724, 5880, 5881, 5882, 5883, 7130 (`curl`, www.rfc-editor.org).
- IOS XR (ASR 9000): Implementing BFD, IS-IS, OSPF, BGP, MPLS LDP, Configuring Link Bundling, CGv6 over VSM; command references for BGP and link bundling.
- IOS XE: Bidirectional Forwarding Detection, BGP NSF Awareness, OSPF Nonstop Routing, BGP NSR with SSO, IEEE 802.3ad Link Bundling, Carrier Grade NAT, Stateful NAT64.
- `www.cisco.com` was read with WebFetch, which returns extracts. Several long pages were read in part only. Page titles follow the title that the tool returned, completed with the pattern of the same book used elsewhere in the bank when it returned only the chapter name (IOS XE BFD, NSF awareness, NSR with SSO, 802.3ad; LDP).

## Calculations

- `cg-block-count`: 64,512 / 2,016 = 32; 10,000 / 32 = 312.5 → 313.
- `cg-abuse-log-lookup`: 14:30:00 UTC+1 = 13:30:00 UTC, block held from 13:10:44 to 13:40:02.
- `n64-synthesized-address`: 203.0.113.70 = cb00:7146. `n64-which-flows`: 198.51.100.40 = c633:6428.
- `mt-psid-bits`: 50,000 / 4,096 = 12.2 → 16 = 2^4.
- `gr-restart-time-owner`: 10:00:00 + 90 s = 10:01:30.
- `bfd-detection-time`: R1 4 × max(300, 100) = 1,200 ms; R2 3 × max(150, 200) = 600 ms.
- `lag-minimum-for-load`: 3 × 10 = 30 ≥ 26 > 20.

## Doubts (priority for the human review)

- `gr-ldp-sync-lost`: Cisco says that LDP and IS-IS synchronization "is supported with IS-IS NSF only if LDP graceful restart is also enabled over the interface". The symptom (maximum metric after a restart) is given in the stem; no page describes this exact fault.
- `nsr-wait-for-sync`: Cisco asks to verify that all BGP neighbor states are synchronized on the standby, because BGP can report NSR ready before that. The exhibit is a table of facts, not a command output.
- `nsr-only-where-needed`, `nsr-redundancy-mode`: the IOS XE page "BGP Support for NSR with SSO" asks for SSO mode and describes NSR toward customer routers, but its restrictions also contain the sentence "The combination of BGP Nonstop Routing (NSR) and Stateful Switchover (SSO) is not supported", which contradicts the rest of the page (perhaps limited to one address family). The state of the RPR standby is given in the exhibit.
- `bfd-one-bad-member`: the members use the mode `on`. RFC 7130 allows member sessions with or without LACP; the Cisco extract read doesn't say it.
- `lag-no-partner-packets`: the port lines are the sample of the command reference with another port number and system ID. The legend is shortened.
- `gr-xe-neighbor-not-ready`: the line `Graceful Restart Capability: advertised` was read on the IOS XE page; the two other capability lines follow the output already used in ENARSI chapter 18.
- `lag-xe-standby-port`: the stem says that the priorities of R1 decide (the system priority isn't tested).
- `mt-rule-mismatch`: the counter of the relay in the stem gives the cause; no port set is calculated.

## Possible overlap

- `spcor-3a-sync-during-graceful-restart` (IOS XE, metric during an LDP restart) is near `gr-ldp-sync-lost` (IOS XR, missing line). Different decisions.
- SPRI batches 1c and 1d cover the same functions. The decisions here are different, except a close pair: `nsr-add-to-nsf` is the reverse of `spri-1d-nsr-isis-process-restart`.

## Chapter to complete / correct

No error found. Facts that this batch tests and that the chapters don't state (optional additions):

**212-ipv6-transition**
- `ports-logs`: "By default, a CGNAT uses the same public address for all the sessions of one subscriber (paired pooling)." https://www.rfc-editor.org/rfc/rfc6888.txt (REQ-2)
- `ports-logs`: "A server on the Internet should record the source port and a time accurate to the second." https://www.rfc-editor.org/rfc/rfc6302.txt
- `nat44-cgnat`: "Addresses of 100.64.0.0/10 must not appear in public DNS zone files." https://www.rfc-editor.org/rfc/rfc6598.txt (section 4)
- `nat64`: "Stateful NAT64 is defined for TCP, UDP and ICMP only; IPsec ESP without UDP encapsulation doesn't cross it." and "By default, DNS64 builds no AAAA record for a name that has a real one." https://www.rfc-editor.org/rfc/rfc6146.txt (section 1.1), https://www.rfc-editor.org/rfc/rfc6147.txt (section 5.1.1)
- `ds-lite`: "If the MTU can't be raised, the B4 fragments the IPv6 packet after the encapsulation, never the IPv4 packet." https://www.rfc-editor.org/rfc/rfc6333.txt (section 5.3)

**213-high-availability**
- `graceful-restart`: "The helper uses the restart time announced by the router that restarts. The stale path time, configured on the helper, limits the wait for End-of-RIB." https://www.rfc-editor.org/rfc/rfc4724.txt (section 4.2), https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/routing/command/reference/b-routing-cr-asr9000/bgp-commands.html
- `graceful-restart`: "An OSPF helper needs a full adjacency, an unchanged topology and must not be restarting itself." https://www.rfc-editor.org/rfc/rfc3623.txt (section 3.1)
- `graceful-restart`: "On IOS XR, LDP and IS-IS synchronization works with IS-IS NSF only if LDP graceful restart is enabled too." https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/routing/configuration/guide/b-routing-cg-asr9000-26xx/implementing-is-is.html
- `nsr`: "BGP can report NSR as ready although some neighbors aren't synchronized: check each neighbor." https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/routing/configuration/guide/b-routing-cg-asr9000-26xx/implementing-bgp.html
- `nsr`: "OSPF NSR uses more memory: on a router with little memory, prefer NSF." https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/ip-routing/b-ip-routing/m_iro-nsr-ospf-0.html
- `bfd-configuration`: "On an interface with uRPF, disable echo mode (`bfd`, `interface`, `echo disable`)." https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/routing/configuration/guide/b-routing-cg-asr9000-26xx/implementing-bfd.html
- `bfd-configuration`: "On IOS XE, `bfd all-interfaces` registers OSPF everywhere, and `ip ospf bfd disable` excludes one interface." https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/ip-routing/b-ip-routing/m_irb-bi-fwd-det-0.html
- `link-aggregation`: "A lower port priority number is better; the ports beyond the maximum wait in standby." and the port states Standby, Configured, Negotiating, BFD Running. https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/application-services/b-application-services/m_ce-ieee-link-bndl-xe.html, https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/interfaces/command/reference/b-interfaces-hardware-component-cr-asr9000/link-bundling-commands.html

## Access and rules

- **One slip**: the first WebFetch of the BGP command reference (`bgp-commands.html`) was sent in the same message as a local `grep` of a SPRI chapter. Every other `www.cisco.com` WebFetch was alone in its message. No `curl` on that site.
- No refusal (401, 403, 429), no instruction addressed to an AI in the extracts. No git, no sub-agent, no page saved in the repository.
