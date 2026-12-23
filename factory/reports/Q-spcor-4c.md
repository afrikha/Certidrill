# Q-spcor-4c — questions, SPCOR, domain `services` (2026-12-23)

58 questions in `content/spcor/questions/services/`, prefix `spcor-4c-`, all `draft`, English only.

- Per objective: 4.3.1 23, 4.3.2 12, 4.4.1 23.
- Types: single 42, multi 10, dragdrop 4, ordering 2. Difficulty: 15 easy, 29 medium, 14 hard. 29 questions have an exhibit, 15 lines at most.
- Right answers of the `single` questions: a 10, b 12, c 11, d 9. The right answer is the only longest option in 8 of 42.
- Check: `CERT=spcor npx tsx factory/validate.ts --prefix spcor-4c-` gives `58 files, 0 problem(s)`.

## Sources read

Pages of www.cisco.com were read with WebFetch, which returns extracts and summaries, so the sentences weren't compared word for word with the pages.

- IOS XR: ASR 9000 guides 26.x (L3VPN, BGP, routing policy, multicast); ASR 9000 command references (PIM, multicast routing and forwarding); Cisco 8000 BGP command reference and sham link page; NCS 5500 multicast guide 26.x; tech note 218336 (route leak).
- IOS XE and IOS: basic IP multicast, IPv6 PIM-SM, bidirectional PIM, OSPF sham link, VRF CLI for IPv4 and IPv6, MPLS L3VPN (two pages); tech notes 24508 (Internet access), 216541 (VRF leaks), 220921 (L3VPN forwarding), 16450 (multicast troubleshooting).
- RFC 3956, 4364, 4577, 4607, 5015, 7761, 9776 (text from rfc-editor.org).

## Doubts

1. **`pim-v6-static-over-embedded`**: the IOS XE page says that the embedded range must be in the access list of the static RP. The case of a static RP *without* a list (option a) follows from the word "explicitly" in the extract, not from a separate sentence. To read first in the human review.
2. **`shr-xr-target-replaced`**: the exhibit gives the evidence (the route has 64500:77 only). The page documents `additive`; it wasn't seen to say what happens between an export policy without `additive` and the `export route-target` list.
3. **`shr-gateway-still-chosen`**: from an IOS tech note (24508). It supposes that no other global route covers 10.0.67.1; the stem says only that the prefix has left the global table.
4. **Questions that rest on an RFC only**, without a Cisco page for the behavior: `pim-who-prunes-shared-tree`, `pim-assert-three-routers`, `pim-join-reaches-tree`, `pim-rp-two-copies`, `pim-v6-access-list`, `vpn-order-new-import`, `vpn-two-sites-one-pe`, `vpn-ospf-three-sites`, `shr-manage-customer-routers`.
5. **`vpn-xe-targets-per-family`** and **`vpn-xe-address-refused`** cite the IOS XE 3S page, the only one read with these two rules.
6. **`allowas-in`**: the text of the ASR 9000 L3VPN guide, as extracted, contradicts the BGP command reference. `vpn-hub-routes-come-back` follows the command reference.
7. **Internet access with the global table**: the tech note doesn't recommend it for customers with private addresses only. The stems use public prefixes.
8. **Page titles**: the titles of 218336 and 24508 come from search results. The title of the ASR 9000 L3VPN guide and the one of the IPv6 PIM-SM page were rebuilt from the book title and the chapter title.
9. **Exhibits**: no command was run on a router. Most are tables of facts. `vpn-read-local-label` follows the layout of chapter 41.

## Overlap

Compared with the stems of the `spcor-4a-`, `spcor-4b-` and `spcor-4d-` files present at the end (49, 62 and 52), and of ENARSI, SPRI and ENCOR on L3VPN and multicast. Nearest neighbors: `spcor-4d-igmp-mld-box-support` (which box can use SSM) and `pim-ssm-four-reports` (which report builds the tree); ENARSI hub and spoke route targets and `vpn-branches-through-firewall` (here, transit through the firewall); ENARSI route distinguisher with a reflector and `vpn-second-path-hidden`; SPRI assert (shared tree bit) and `pim-assert-three-routers` (distance, metric, address); SPRI PIM-SM order and `pim-order-ssm`.

## Chapter to complete / correct

No error found. Points that a question uses and that the chapters don't give:

- `41-l3vpn`, sentence "How many VPN labels does a PE use? By default, IOS XR gives one to each prefix.": add that traffic between two sites on the same PE has no label. Source: https://www.rfc-editor.org/rfc/rfc4364.txt (section 5)
- `41-l3vpn`, section "Route targets draw the topology", sentence "With two, you get a **hub and spoke**": add the `import route-policy` of IOS XR. The import route target is the first filter, the policy the second, and the policy has no effect without an import route target. Source: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/routing/configuration/guide/b-routing-cg-asr9000-26xx/implementing-routing-policy.html
- `41-l3vpn`, same section: add that on IOS XE the route targets under an address family replace the ones of the VRF for this family, that an address needs its family in the VRF, and that a changed VRF removes the addresses (on IOS XR, the change is refused while an address remains). Sources: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/mp_l3_vpns/configuration/xe-3s/mp-l3-vpns-xe-3s-book/mp-vpn-ipv4-ipv6.html and https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/l3vpn/configuration/guide/b-l3vpn-cg-asr9000-26xx/implementing-mpls-layer-3-VPNs.html
- `41-l3vpn`, sentence "A **route reflector** for VPNv4 needs no VRF and no customer interface.": add that a PE discards the routes that no VRF imports, and that a new import makes it ask for them again with a route refresh. Source: https://www.rfc-editor.org/rfc/rfc4364.txt (section 4.3)
- `41-l3vpn`, sentence "A sham link between the PEs makes the VPN path intra-area too, and the costs decide.": add that its endpoints are /32 addresses of the VRF, announced by BGP and not by OSPF. Source: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_iro-sham-link-0.html
- `42-shared-services-inter-as-csc`, sentence "The tool is the route target. Give the shared service **two** of them, one for each direction:": add the VPN that manages the CE routers, where only the PE-CE link gets the second route target, and `set extcommunity rt (…) additive` for one prefix on IOS XR. Sources: https://www.rfc-editor.org/rfc/rfc4364.txt (section 12) and the routing policy guide above
- `47-pim`, sentence "The highest priority wins, then the highest address.": add the default priority 1, the interface value that overrides the global one, and `sticky-dr` on IOS XR. Sources: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/multicast/command/reference/b-multicast-cr-asr9000/m-pim.html and https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/multicast/configuration/guide/b-multicast-cg-asr9k-26xx/Implementing-layer3-multicast.html
- `47-pim`, table line "PIM messages between neighbors | 224.0.0.13 | `ff02::d`, sent from the **link-local** address": add the IP protocol number 103, the Hello interval of 30 seconds with a hold time of 3.5 intervals, and `neighbor-filter` on IOS XR. Sources: https://www.rfc-editor.org/rfc/rfc7761.txt and the PIM command reference above
- `47-pim`, sentence "The RP itself must know its role: `embedded-rp` with its address and an access list on IOS XR, `ipv6 pim rp-address` on IOS XE.": add that a static RP is preferred only if its access list contains the embedded range. Source: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-multicast/b-ip-multicast/m_ip6-mcast-pim-sm-0.html
- `47-pim`: neither Assert (one forwarder when several routers send the same stream onto a LAN) nor the Prune (S,G,rpt) is in the chapter. The stems explain both in a few words. Source: https://www.rfc-editor.org/rfc/rfc7761.txt

## Access and rules

- Every www.cisco.com WebFetch was alone in its message. No `curl` on www.cisco.com. No refusal (401, 403, 429).
- No instruction addressed to an AI in the extracts. No git command, no sub-agent, no page saved in the repository; the course was not edited.
