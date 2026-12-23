# FIX-encc-course-4: chapters 51 to 56 of ENCC and their quizzes

Date: 2026-12-22. Six chapters corrected (each at most 2,200 words with `wc -w`), three quizzes changed. No bank question changed: none becomes wrong. To make room, sentences that repeated a fact were removed or shortened; no section was removed.

Checks: `check-cert.ts encc` 0 problem, `check-quiz.ts encc` 0 problem and 0 warning, `content:validate -- --cert encc` 0 problem and 0 warning. The right answer is the longest option in at most 2 of 7 `single` questions per quiz.

## Changed files

- `chapters/51-diagnose-ipsec-aws.en.md`: a `TunnelState` value between 0 and 1 means that at least one tunnel isn't up; separate BGP log. https://docs.aws.amazon.com/vpn/latest/s2svpn/monitoring-cloudwatch-vpn.html and https://docs.aws.amazon.com/vpn/latest/s2svpn/monitoring-logs.html
- `chapters/52-diagnose-ipsec-azure-google-cloud.en.md`:
  - PFS: the late failure is now limited to the IKEv2 mechanism, and the chapter says that the Azure FAQ describes a connection that can't be established. Key point changed too. https://learn.microsoft.com/en-us/azure/vpn-gateway/vpn-gateway-vpn-faq and https://learn.microsoft.com/en-us/azure/vpn-gateway/vpn-gateway-troubleshoot-site-to-site-disconnected-intermittently
  - Google status table: the second column gives Google's explanation, the third only a next step, without an invented cause. https://docs.cloud.google.com/network-connectivity/docs/vpn/support/troubleshooting and https://docs.cloud.google.com/network-connectivity/docs/vpn/how-to/checking-vpn-status
  - Source address of a ping from the router. Same troubleshooting page.
- `chapters/53-diagnose-secure-internet-gateway.en.md`:
  - Default tracker on automatic SIG tunnels only, tracker created and attached by hand on manual tunnels, last RTT of 4294967295 ms, name resolution in VPN 0, SLA profile modes and recovery times, `tunnel vrf multiplexing`. https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/security/security-configuration-guide/secure-internet-gateway.html
  - DNS and HTTPS from the self zone, now also a condition of the provisioning; search word "sse" removed (not on the page). https://www.cisco.com/c/en/us/td/docs/routers/sdwan/configuration/security/ios-xe-17/security-book-xe/m-cisco-secure-access-integration.html
  - After a change of the client-reachable prefixes: five minutes, then at least ten seconds of shutdown. https://securitydocs.cisco.com/docs/csa/olh/120419.dita
  - Complete rekey condition with PFS. https://securitydocs.cisco.com/docs/csa/olh/120435.dita
  - `deny` entry for private destinations in the access list of the route map. https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_iri-pbr.html
- `chapters/54-diagnose-routing.en.md`:
  - AWS route priority: longest prefix, then Direct Connect, static VPN route, BGP over VPN; exception of the local route of the VPC. https://docs.aws.amazon.com/vpn/latest/s2svpn/vpn-route-priority.html
  - Forwarding address: it must be known through an internal route; usual causes `area range` and type 3 filter. https://www.cisco.com/c/en/us/support/docs/ip/open-shortest-path-first-ospf/13682-10.html
  - `match external` alone, `nssa-external`, default route from OSPF into BGP. https://www.cisco.com/c/en/us/support/docs/ip/border-gateway-protocol-bgp/5242-bgp-ospf-redis.html
  - Solution for branches on one Cloud Router: Network Connectivity Center. https://docs.cloud.google.com/network-connectivity/docs/network-connectivity-center/concepts/overview
  - Floating static route: reason (weight) and distance above 110 with a second edge router. Facts already in the chapter, no new source.
- `chapters/55-diagnose-sdwan-cloud-connections.en.md`:
  - Orange **confirmed**, on the general page of the guide ("Intent Partially Realized", "Not all regions with tagged VPCs/VNets have connectivity"); rows blue and orange made more precise. https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/cloud-onramp/cloud-onramp-configuration-guide/cloud-onramp-for-multicloud.html
  - "The audit doesn't run while another cloud operation is in progress" **confirmed**, on the Azure page, and now attributed to Azure. AWS: all the regions are locked during an audit. Missing Azure objects are handled by an audit on demand only; an upgrade disables the periodic audit and auto-correct. https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/cloud-onramp/cloud-onramp-configuration-guide/cloud-onramp-multi-cloud-azure.html
  - 25 VPC peerings as a default limit. https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/cloud-onramp/cloud-onramp-configuration-guide/cloud-onramp-multi-cloud-google-cloud.html
  - Main route table only, hop limit of 2 with IMDSv2, manual routes of branch connect, lock during the audit. https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/cloud-onramp/cloud-onramp-configuration-guide/cloud-onramp-multi-cloud-aws.html
  - Return path, and more specific local prefix (used by 55-08 and 55-10): method and longest prefix match.
- `chapters/56-diagnose-sdwan-policies.en.md`:
  - Default redistribution into OMP. https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/routing/routing-configuration-guide/OMP-routing-protocol-ref/omp-route-redistribution.html
  - Backup path rejected by a policy; default drop at the gateway site; protocol 89 in a data policy. https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/policies/policies-configuration-guide/sd-wan-centralized-policy/config-centralized-policies.html
  - Change from Drop to Inspect, no NBAR toward the self zone, management interface in VPN 0. https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/security/security-configuration-guide/app-aware-firewall.html
  - AWS transit gateway: AS path, then MED. https://docs.aws.amazon.com/vpc/latest/tgw/how-transit-gateways-work.html
  - Row `invalid-zone` made neutral: the tech note shows the counter without explaining it.
- `quizzes/53-diagnose-secure-internet-gateway.yaml`: 53-04, the stem now says that the logs contain no request for Edge7, so the answer no longer rests on a deduction.
- `quizzes/55-diagnose-sdwan-cloud-connections.yaml`: "Releases 26.x and Later" in three reference titles (55-01, 55-03, 55-09).
- `quizzes/56-diagnose-sdwan-policies.yaml`: 56-02, second reference, which explains the counter `no-zone-pair-present`; the explanation of option b no longer depends on `invalid-zone`. https://www.cisco.com/c/en/us/support/docs/routers/isr-4000-series-ios-xe-sd-wan/222711-configure-zbfw-from-sd-wan-cli-template.html

Quizzes 51, 52 and 54 were read completely again: no change needed.

## Settled without a change

- `UP-IDLE` (51, 52): confirmed. The table of the command reference gives UP-IDLE for an active IKE SA without an IPsec SA. The page is old (IPv6 command reference); the current pages read don't contain the table. https://www.cisco.com/c/en/us/td/docs/ios/ipv6/command/reference/ipv6_book/ipv6_13.html

## Not confirmed / left as is

- `DNS_ERR` in `show endpoint-tracker history` (asked by Q-encc-5c): WebFetch didn't serve this section of the command reference, so it isn't in chapter 53. The bank question gives the legend in its exhibit.
- Not added for lack of space; the bank questions are self-contained: Zscaler and IPv6, port channels and interface zones, syslog on TCP 514, unified policy without an inspection profile.
- `policy-action-drop` and `insp-policy-not-present`: the meaning follows the names of the counters; the pages read don't define them.
- Chapter 51 keeps the late PFS failure for AWS, because it rests on the IKEv2 mechanism (RFC 7296) and note 115934.
- Cisco's two pages differ on the tracker of Secure Access tunnels: the SIG guide attaches a default tracker to automatic tunnels, the integration page calls it an option of the tunnel. The chapter asks the reader to check that it is enabled.
- Google's two pages describe "Waiting for full config" differently (routes being prepared, or full configuration received without a tunnel). The table follows the status page.
- Outputs were not run on a device.

## Priority for the human review

1. Chapter 52, Google status table and the PFS paragraph.
2. Chapter 55, audit paragraph (difference between the providers).
3. Quiz question 53-04 (new stem).

## Access

- www.cisco.com: WebFetch only, never curl. **One slip:** the first reading of `app-aware-firewall.html` was sent in the same message as a local shell command. All the other readings were alone. One web search was also sent with a local command. A guessed address of note 222711 returned 404; the right one came from a search.
- WebFetch gives extracts of the long pages. No site refused access.
- AWS, Microsoft Learn, Google Cloud and securitydocs.cisco.com pages were read with curl.
