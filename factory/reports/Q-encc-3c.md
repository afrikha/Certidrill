# Report Q-encc-3c — ENCC, domain `ipsec`, objectives 3.3.1, 3.3.2, 3.3.3

57 questions, prefix `encc-3c-`: 3.3.1 (25), 3.3.2 (17), 3.3.3 (15). Types: single 41, multi 10, dragdrop 4, ordering 2. Difficulty: 15 easy, 28 medium, 14 hard. Exhibits in 29 questions. The correct answer is the longest option in 12 of the 41 `single` questions. No configuration was run on a device.

## Doubts

1. **Releases of the references.** `summary-address`, `area nssa`, `network backdoor` and `aggregate-address` were read in the 17.x guides. `neighbor default-originate` and `ebgp-multihop` come from the general IOS BGP command reference, `ip prefix-list` and `clear ip bgp soft` from the Catalyst 3850 (IOS XE 3SE) reference, `ip route` from the general protocol-independent reference.
2. **`bgp bestpath as-path multipath-relax`** (encc-3c-bgp-multipath-two-asns) was read in the Catalyst SD-WAN qualified command reference for IOS XE, not in a 17.x routing guide.
3. **`backdoor` with OSPF** (encc-3c-bgp-backdoor-private-link): the 17.x guide shows EIGRP, and the BGP case studies speak of any IGP and give the distances 20 and 200. The question uses OSPF (110).
4. **`track … state`, `delay`** were read in the Catalyst 9600 guide for 17.14, not in a router guide.
5. The wording of Cisco pages comes from WebFetch summaries: reread the page before quoting.

## Chapter to complete / correct

- `36-bgp-cloud-networks`, table of the ECMP section, "Yes, with **BGP** VPN connections. Not with static routing": add that a transit gateway can't use ECMP over VPN connections with different customer ASNs, because AS-path relax isn't supported. Source: https://docs.aws.amazon.com/vpc/latest/tgw/how-transit-gateways-work.html
- `36-bgp-cloud-networks`, "This command concerns the traffic that R1 **sends**": two transit gateways with different ASNs also need `bgp bestpath as-path multipath-relax`. Source: https://www.cisco.com/c/en/us/td/docs/routers/sdwan/command/iosxe/qualified-cli-command-reference-guide/m-bgp-commands.html
- `36-bgp-cloud-networks`, "add `ip route 10.10.0.0 255.255.0.0 Null0`, or use `aggregate-address`": say that the aggregate disappears with its last component, whereas the static route keeps the prefix advertised, and name `summary-only`. Source: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irg-basic-net-0.html
- `36-bgp-cloud-networks`, not covered but tested: `local-as … no-prepend replace-as`, `network … backdoor`, `default-originate`, the filter list `^$`, and the routes that an Azure gateway passes between its BGP peers (all except the default route). Sources: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irg-dual-as.html ; https://www.cisco.com/c/en/us/support/docs/ip/border-gateway-protocol-bgp/26634-bgp-toc.html ; https://learn.microsoft.com/en-us/azure/vpn-gateway/vpn-gateway-vpn-faq
- `37-ospf-redistribution-static-routes`, "For the path from the campus to the cloud, the external type decides": add that type 1 always wins against type 2 for the same prefix. Source: https://www.rfc-editor.org/rfc/rfc2328.txt (section 16.4)
- `37-ospf-redistribution-static-routes`, not covered but tested: `summary-address`, stub area against NSSA for the edge router, `match` options that accumulate. Sources: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_iro-cfg-0.html ; https://www.cisco.com/c/en/us/support/docs/ip/border-gateway-protocol-bgp/5242-bgp-ospf-redis.html
- `37-ospf-redistribution-static-routes`, "A static route leaves the routing table when its interface goes down": true when the route names the interface. With a next-hop address only, the route stays while the address resolves through another route. Source: https://www.cisco.com/c/en/us/support/docs/dial-access/floating-static-route/118263-technote-nexthop-00.html
- `37-ospf-redistribution-static-routes`, `track 100 ip sla 100 reachability`: add the difference with `state` (threshold) and the `delay up … down …` command. Source: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9600/software/release/17-14/configuration_guide/ip/b_1714_ip_9600_cg/configuring_enhanced___object_tracking.html

## Access notes

- **Rule slip, twice:** two `www.cisco.com` WebFetch calls were sent in the same message as a shell command (8606-redist, with a download of two RFCs; default passive interfaces, with a read of AWS pages). The others were alone. No `curl` on `www.cisco.com`, and no page refused access. Two guessed addresses returned 404.
