# C-encc-5 — COURSE, ENCC (300-440 v1.0), English only (2026-12-22)

Files: `content/encc/course/chapters/37-ospf-redistribution-static-routes.en.md` (3.3.2, 3.3.3; 2,183 words), `41-cloud-onramp-multicloud.en.md` (4.1.1; 2,195), `42-sse-secure-internet-gateway.en.md` (4.1.2; 2,048), `43-cloud-onramp-saas.en.md` (4.2.1; 2,041), counted with `wc -w`.

Check: `npx tsx factory/check-cert.ts encc 37-… 41-… 42-… 43-…` → 0 course problems in these chapters. No configuration was run on a device. `course.yaml` was not edited (its `references: []` stay empty; candidates below).

## Access notes

- **Rule slip, twice:** two `www.cisco.com` WebFetch calls were sent in the same message as shell commands: "Configure traffic policy" (policy groups guide; the shell command read local files) and "Configuring Enhanced Object Tracking" (Catalyst 9300 26.x; the shell command ran `curl` on AWS, Microsoft and Google pages). All other Cisco fetches were alone. No `curl` on `www.cisco.com`. No fetch was refused; one guessed address returned 404.
- WebFetch answers are summaries: reread the page before quoting. Long pages were read in two parts, except the Azure page, the VTI guide, `ospf-a1` and the protocol-independent guide (first part only).
- Microsoft Learn pages point to an `llms.txt` index meant for AI tools. Ignored.

## Sources

Base A = `https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/`.

| Chapter | Pages |
|---|---|
| 37 | https://www.cisco.com/c/en/us/support/docs/ip/border-gateway-protocol-bgp/5242-bgp-ospf-redis.html (match defaults, iBGP, default route into BGP); https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/iproute_pi/command/iri-cr-book/iri-cr-a1.html (`ip route`); https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/iproute_ospf/command/iro-cr-book/ospf-a1.html; https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_iri-ip-prot-indep-0.html; https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/16-9/command_reference/b_169_9300_cr/unicast_routing_commands.html (`redistribute` defaults, tag); https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/26-x/configuration_guide/ip/b_26x_ip_9300_cg/configuring_enhanced___object_tracking.html; https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/sec-vpn/b-security-vpn/m_sec-ipsec-virt-tunnl-0.html; https://www.cisco.com/c/en/us/support/docs/ip/enhanced-interior-gateway-routing-protocol-eigrp/22327-gre-flap.html; AWS `vpn/latest/s2svpn/` (VPNRoutingTypes, vpn-static-dynamic, vpn-route-priority, vpn-edit-static-routes, vpn-limits, Cisco_Troubleshooting_NoBGP); AWS `vpc/latest/userguide/subnet-sizing.html`; Azure `vpn-gateway-vpn-faq`, `vpn-gateway-bgp-overview`, `tutorial-site-to-site-portal`; Google `network-connectivity/docs/vpn/concepts/choosing-networks-routing` |
| 41 | A`cloud-onramp/cloud-onramp-configuration-guide/` + `cloud-onramp-for-multicloud.html`, `cloud-onramp-multi-cloud-aws.html`, `cloud-onramp-multi-cloud-azure.html`, `cloud-onramp-multi-cloud-google-cloud.html`; https://learn.microsoft.com/en-us/azure/virtual-wan/about-nva-hub |
| 42 | A`policy-groups/policy-groups-configuration-guide/secure-internet-gateway-secure-service-edge/config-policy-groups-secure-service-edge.html`; A`policy-groups/policy-groups-configuration-guide/app-priority-sla/policy-sequence-generation-for-match-and-action-rules.html`; A`security/security-configuration-guide/secure-internet-gateway.html`; https://www.cisco.com/c/en/us/td/docs/routers/sdwan/configuration/security/ios-xe-17/security-book-xe/m-cisco-secure-access-integration.html; https://www.cisco.com/c/en/us/support/docs/security/secure-access/225416-configure-secure-access-with-sd-wan.html |
| 43 | A`cloud-onramp/cloud-onramp-configuration-guide/cloud-onramp-saas.html` (20.15.1 and later) and `cor-saas.html` (earlier releases) |

Not fetched again, taken from chapters already in the catalogue: OSPF network type and MTU mismatch symptoms (ENARSI 16 and 17, ENCOR 34), layout of `show ip route <prefix>` (ENARSI 11), end of sale of Umbrella SIG (R-cisco-23), `ip sla` and `track` prompts (ENARSI 44).

## Doubts: no question may depend on these

1. **Cloud OnRamp for SaaS, policy groups or templates.** Two Cisco pages disagree. Chapter 43 says nothing about it; it gives the workflow path and the decisions only.
2. **Default metric of `default-information originate`.** The OSPF command reference says 10 when no metric is given. Not in the chapter.
3. **Number of Secure Access tunnel pairs.** SIG guide: four active and four backup. Tech note 225416: 8 pairs in SD-WAN Manager, 10 in Secure Access. A search result for a newer page gives 10 active and 10 backup, and 4 Gbps per tunnel. Chapter 42 tells the reader to take the number from the question. The 1 Gbps figure is attributed to Cisco's documents; give it in the stem.
4. **DPD retries in the SSE page**: the table says 3 s by default, the note says 2 s, with five missed retries. Only the interval (10 s) is in the chapter.
5. **IKE group default for SSE tunnels**: not stated on the SSE page (14 for manual SIG tunnels).
6. **Traffic when all SSE tunnels are down without Fallback to Routing**: not described on the pages read. The chapter states only what the option does.
7. **Azure SKU scale edits.** The page lists 2 to 80, but its edit window says only 2, 4 and 10. No question on editing to 20 or more.
8. **AWS GovCloud**: the page contradicts itself. Not in the chapter.
9. **Google Cloud tags over several regions**: "can't span regions" and "edit it to add regions" on the same page. Not in the chapter.
10. **Default route on Google Cloud gateways**: not covered by the page; the cell is empty in the table of chapter 41.
11. **vQoE.** Both SaaS pages say that it doesn't influence the best path; another paragraph of `cor-saas.html` says that the best path is the one with the best vQoE. The chapter follows the first statement, repeated on both pages.
12. **Client site metric through a gateway site** (are the overlay loss and latency added?), **NAT as a general requirement on DIA interfaces**, probe protocol and probe interval: not stated in the parts read. Not in the chapter.
13. **BGP between the Catalyst 8000V and the AWS transit gateway, and redistribution into OMP**: the AWS page isn't explicit for the VPN-based type. Chapter 41 doesn't describe it.
14. **Button name**: "Add Secure Service Edge" (26.x guide), "Add Secure Internet Access" from 20.18 (tech note).

## Points for the other tasks

- Examples: chapter 37 names the cloud router `CLOUD1` and the VPC `10.100.0.0/16`; chapter 31 uses `C8KV1` and `10.20.0.0/16` for the cloud side, whereas `10.20.0.0/16` is the campus in chapter 37. Each chapter gives its own addresses.
- The recursive routing article describes a GRE tunnel; chapter 37 states the principle for a tunnel in general.
