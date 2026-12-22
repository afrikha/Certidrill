# Q-ssca-4c — 39 questions, SSCA domain `access` (4.5.1, 4.5.2)

- 39 files `content/ssca/questions/access/ssca-4c-*.yaml`: 4.5.1 = 25, 4.5.2 = 14. All drafts, English only.
- Types: single 28, multi 7, dragdrop 3, ordering 1. Difficulty: easy 10, medium 19, hard 10. Exhibits: 18 questions.
- `CERT=ssca npx tsx factory/validate.ts --prefix ssca-4c-`: 39 files, 0 problem(s). `content:validate` with the same prefix: 0 problem(s), 0 warning(s).
- Single questions: correct option a 6, b 7, c 8, d 7; it is the longest (ties included) in 6 of 28. `shuffle: false` on `connector-count`, `translated-address-in-resource`, `reachability-test-candidates`, `partner-route-filter`.

## Sources

- Cisco Secure Access Help on securitydocs.cisco.com (`/docs/csa/olh/<id>.dita`), read as full text with curl: connectors 120410, 120582, 120589, 120657, 120659, 120663, 120664, 120706, 120723, 120729, 120759, 120766, 120810, 147609, 154921, 169985; tunnels 118900, 118929, 120415, 120419, 120435, 121108, 121326, 121335, 121341, 122504, 154996, 168612, 168668, 168842, 169185, 170040, 170042, 170046, 172937, 172941; branches 119753, 120226, 130468, 160642, 160647, 160700, 160701, 161358.
- Meraki documentation, read as full text with curl: "Cisco SASE: Sites Connectivity" (used), "Cisco Secure Access Integration - Design Best Practices" (read only).
- www.cisco.com, one page, read with one WebFetch alone in its message: IOS XE 17.x, Policy-Based Routing. This is an extract given by the tool, not the raw page.
- No access refused. No instruction addressed to an AI seen.

## Doubts

1. `keep-local-traffic-out`: the page says that a packet denied by the route map is not policy routed and that normal forwarding is then used. `set interface` is not described there; the exhibit takes it from Cisco's ISR guide for Secure Access (121341). The explanation of the option `ip local policy route-map` was not confirmed by the WebFetch extract: check it on the page.
2. `printer-subnet-source`: page 120226 says that a policy rule can be applied to an internal network resource, but page 120333 (Reusable Sources in Internet Access Rules) does not list internal networks. Check in the product that the object can be selected in an internet access rule. This is the main doubt of the batch.
3. `bgp-route-limit`: the page says that the session is reset and that further BGP requests are blocked. It does not say how BGP is restored, so the question asks only for the change that addresses the cause.
4. `aws-transit-gateway-design`: the guide requires two Site-to-Site VPN configurations for each transit gateway, and also lists limits on redundant VPNs. The question keeps to the two stated prerequisites. The two AWS guides disagree with other pages on ECMP: not used.
5. `same-prefix-two-regions`: multi-region backhaul must be enabled by Cisco support. The stem does not mention it.
6. `tunnel-up-tracker-down`: the page shows a sample with both states Up. The Down state of the exhibit is a variation; the meaning of the tracker comes from the text of the page.
7. `one-child-sa`: the limit of one child SA is in the parameter table; that the firewall negotiates one per line is given in the stem.
8. `connector-count`: the figures are given in the stem, in case Cisco changes them.
9. Meraki with a manual static peer: Cisco's help and the Meraki documentation contradict each other. No question uses it.

## Neighbouring questions

- Compared with the bank and with 4b, 4d and 4e. The batch 4a was not in the folder yet: compare it when it arrives.
- A question on one FQDN in two data centers was dropped, because the stem of `ssca-4e-bb-two-locations` gives its answer.
- `system-pool-return-route` (missing route) is near `ssca-4d-unknown-radius-client` (wrong address in ISE); the decision differs.
- `spoke-uses-headquarters-exit` is near `ssca-3c-mx-default-route-hub-rules` (hub firewall rules); the decision differs.

## Chapter to complete / correct

Base of the URLs: `https://securitydocs.cisco.com/docs/csa/olh/`.

- Chapter 45, row "**NAT** | The site's addresses overlap with another network | Replaces static and BGP routing; without destination mappings, outbound traffic only; no ECMP", and key point "NAT in the tunnel group solves overlapping addresses, but removes static and BGP routing and ECMP.": limit "no ECMP" to private access. With outbound NAT for internet traffic, ECMP is supported and stateful. 154996.dita
- Chapter 45, row "Tunnel group **Unestablished** | Created, never deployed": add a row for **Inactive** (the group is created as Unestablished, then goes through Inactive to Active). 120415.dita
- Chapter 45, connectors, to add: the OS of a connector in a virtual machine is never upgraded automatically; a connector that is shut down in the two weeks before its certificate expires must be redeployed (120729.dita); statuses of the groups (154921.dita); alternate DNS servers, without wildcards or mDNS (120659.dita); conditions of the reachability test (120589.dita); upgrade windows (169985.dita).
- Chapter 45, NAT, to add: private resources and rules use the translated CIDR for Secure Access → Site, and the original CIDR for Site → Secure Access. 120415.dita
- Chapter 45, tunnels, to add: any change to a tunnel group interrupts it briefly (120421.dita); VPN pools are advertised in parts of at most /22, on demand (168668.dita); limit of 10,000 routes per BGP peer (122504.dita); summary subnets and overrides (170040.dita, 170046.dita); RFC 1918 BGP peers for Azure (121326.dita); BGP and two VPN configurations for AWS (169185.dita).
- Chapter 46, row "**Internal network** | A subnet, for example the guest or printer network | An internal network object associated with the tunnel group": see doubt 2, and compare 120226.dita with 120333.dita.
- Chapter 46, to add: BGP route filters for a tunnel group (172937.dita); email identity is the only option for Threat Defense behind NAT (121335.dita); the name of the SD-WAN fallback option on the page is **Fail Back to Routing** (160701.dita).
- Chapter 46, Meraki, to add: with hubs only, hub-to-hub traffic stays on the Auto VPN mesh and is controlled by MX firewall policies. https://documentation.meraki.com/SASE_and_SD-WAN/MX/Integrations/SASE/Getting_Started/Cisco_SASE:_Sites_Connectivity
