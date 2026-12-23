# Q-encc-3a — questions ENCC, domain `ipsec`, objectives 3.1.1, 3.1.2, 3.1.3

62 files `content/encc/questions/ipsec/encc-3a-*.yaml`, all `draft`, English only. Validator: `62 files, 0 problem(s). Types: multi=10 ordering=2 single=46 dragdrop=4`.

- Per objective: 3.1.1 = 24 (17 single, 4 multi, 2 dragdrop, 1 ordering), 3.1.2 = 20 (15 single, 3 multi, 1 dragdrop, 1 ordering), 3.1.3 = 18 (14 single, 3 multi, 1 dragdrop).
- Difficulty: 16 easy, 31 medium, 15 hard (3.1.1 6/12/6, 3.1.2 5/10/5, 3.1.3 5/9/4).
- Single answers spread: a 12, b 12, c 11, d 11. The right option is the longest (ties included) in 13 of 46 singles.
- Exhibits: 26 files. The cloud values are in a table, next to the partial or faulty IOS XE configuration (15 lines at most).
- Overlap: batches encc-1a, 2a and 5a were written at the same time. After a comparison with their files, 22 of my drafts with the same decision were replaced. Two remain close but ask something else: encc-3a-gcp-regional-routing (global routing mode for the subnets advertised over HA VPN; encc-2a-interconnect-routing-mode uses it for the failover of an Interconnect) and encc-3a-az-policy-group (translate ECP256 into a group; encc-5a-azure-policy-comparison finds this mismatch in a longer list). encc-3b and encc-3c did not exist yet: compare them with this batch.

## Sources fetched

- AWS Site-to-Site VPN and Transit Gateway guides, Azure VPN Gateway pages, Google Cloud VPN and Cloud Router pages: read with plain curl, all HTTP 200, no refusal.
- Cisco, read with WebFetch, one page per message: IKEv2 and IPsec VTI chapters of the IOS XE 17.x Security and VPN guide (first 100,000 characters of each), tech notes 25885 (MTU, MSS) and 13751 (eBGP with loopback), Catalyst SD-WAN qualified command reference (crypto commands, not cited), Configuring a Basic BGP Network (truncated before the useful part, not cited).
- Pointers to AI tools seen on pages and ignored: "Documentation index" (`llms.txt`) on Microsoft Learn, "View a markdown version of this page" on AWS.

## Not verified on a fetched page (review)

- `esp-sha256-hmac`: not in a transform table that was read. Used only in encc-3a-az-match-policy (unused item).
- `neighbor … transport connection-mode passive` (encc-3a-az-apipa-passive): well-known syntax, not found on a 17.x page. Azure documents the deciding fact (it does not initiate BGP toward an APIPA peer).
- `neighbor … weight`, `timers`, `default-originate`, `fall-over bfd`, route map `set metric`: stable BGP syntax, no page cited.
- encc-3a-az-bgp-source: the source address chosen without `update-source` is general IOS behavior. APIPA addresses are used on purpose, because Azure would otherwise also open the session to the loopback.
- encc-3a-gcp-gre-over-vpn: Google documents GRE to a VM through Cloud VPN and says that Cloud VPN external addresses accept only ESP and UDP 500 and 4500. The page does not say in one sentence that the gateway is not a GRE endpoint.
- encc-3a-gcp-config-review: Google requires both BGP addresses in one /30. The question asks for the corrections to the documented values and does not claim that a /24 mask stops BGP.
- encc-3a-gcp-crossed-tunnels: both tunnels use the same key, as the stem says, so that both IPsec tunnels can be up with exchanged destinations.
- Google refuses documentation addresses (RFC 5737) for a peer gateway. The questions use them as placeholders only, and no answer depends on them.
- No cloud provider page states the IKE identity to match on IOS XE. No question depends on it.

## Contradictions between sources

- Azure FAQ: one answer says that VPN gateways initiate BGP sessions to the peers of the local network gateway, APIPA or not. The next sentence and the page "Configure BGP for Azure VPN Gateway" say that the on-premises device must initiate with APIPA. The questions follow the second statement.
- Google: templates may use lifetimes of 28,800 and 3,600 seconds, while the defaults are 36,000 and 10,800. encc-3a-gcp-lifetimes states that the tunnels were created with the defaults.

## Chapter to complete / correct

- **Chapter 33, section `traffic-selectors`**, table row "Router with a VTI | Enabled | Mismatch: the VTI offers any to any". Microsoft asks for matching selectors with this option, but the FAQ adds: "The VPN gateway accepts whatever traffic selector the remote VPN gateway proposes, irrespective of what's configured on the VPN gateway." The result "Mismatch" is therefore not certain when the router initiates. Suggested text: "Not suitable: Azure proposes prefix pairs when it initiates". Source: https://learn.microsoft.com/en-us/azure/vpn-gateway/vpn-gateway-vpn-faq. No question tests this row.
- **Chapter 33, section `mtu-checks`** (to complete): the FAQ says "IP fragmentation is not supported for ESP packets or for any packets encapsulated within the site-to-site VPN tunnel." Same source.
- **Chapter 34**, sentence "Set your lifetimes to Google's values." (to complete): Google says that mismatched lifetimes cause intermittent drops, and that a downloaded template can use shorter values, which must then be kept. Sources: https://docs.cloud.google.com/network-connectivity/docs/vpn/concepts/supported-ike-ciphers and https://docs.cloud.google.com/network-connectivity/docs/vpn/concepts/best-practices.
- **Chapter 34, section "MTU and first checks"** (to complete): the table has no line for AES-CBC with SHA2-512, whose payload MTU is 1374 bytes over IPv4. Source: https://docs.cloud.google.com/network-connectivity/docs/vpn/concepts/mtu-considerations.
- **Chapter 34, section `active-active-passive`**, sentence "Active-active suits several gateways." (to complete): Google gives the reason. With an active and a passive tunnel on each of several gateways, the passive tunnels are used only after all the active tunnels have failed. Tested in encc-3a-gcp-passive-on-two-gateways. Source: https://docs.cloud.google.com/network-connectivity/docs/vpn/concepts/topologies.
