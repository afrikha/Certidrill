# FIX-encc-bank-operation: correction pass, ENCC question bank, domain `operation`

Date: 2026-12-22. All 137 questions (`encc-5a-` 40, `encc-5b-` 49, `encc-5c-` 48) read. Ids, objectives, types, difficulty and `status: draft` unchanged. 11 files changed. The answer letter changes in one file (`encc-5a-sse-client-prefix`, d to a). The correct option is the longest in 8 of 29, 11 of 36 and 7 of 35 `single` questions.

Checks: `factory/validate.ts --prefix encc-5` (and 5a, 5b, 5c): 0 problems. `content:validate -- --cert encc`: 0 problems, 0 warnings.

## Changed files

- `encc-5a-azure-health-probe-nsg`: VpnGw2 becomes VpnGw2AZ, because Microsoft says that VpnGw1 to 5 are slated for migration and must not be used for new gateways. https://learn.microsoft.com/en-us/azure/vpn-gateway/about-gateway-skus
- `encc-5a-sse-client-prefix`: rewritten, it repeated `encc-3b-sig-public-source-prefix`. It now asks what to do after the prefix was added to an established tunnel (disconnect for at least ten seconds). https://securitydocs.cisco.com/docs/csa/olh/120419.dita
- `encc-5a-sse-mtu-mss`: rewritten, it repeated `encc-3b-sig-tunnel-mtu`. The faults are now a reduced MTU on the physical WAN interface and a wrong MSS value. https://securitydocs.cisco.com/docs/csa/olh/120419.dita
- `encc-5a-sse-policy-route-interface`: rewritten, it repeated half of `encc-3b-sig-traffic-bypasses`. The fault is now a wildcard mask that covers a quarter of the /22 LAN. https://securitydocs.cisco.com/docs/csa/olh/121341.dita
- `encc-5b-ospf-forwarding-address`: the former case (next hop in a network that is only redistributed) would normally give a forwarding address of 0.0.0.0. Rewritten on the documented case: the summary of the area border router hides the internal route, and the correction is to remove `area range`. https://www.cisco.com/c/en/us/support/docs/ip/open-shortest-path-first-ospf/13682-10.html and https://www.cisco.com/c/en/us/support/docs/ip/open-shortest-path-first-ospf/7112-26.html
- `encc-5b-prefix-list-exact-match`: second reference added, which states the exact match without `ge` and `le`. https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9200/software/release/17-9/command_reference/b_179_9200_cr/ip_routing_commands.html
- `encc-5c-bgp-beats-omp`: the exhibit now shows an OMP route with its distance, 251, so the answer doesn't depend on a value that the candidate has to know. Sample output: https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/security/security-configuration-guide/omp-prefixes.html
- `encc-5c-default-action-count`: new story (a policy written with the wrong prefix), because `encc-5c-new-subnet-class-default` also had an ERP server that moved. Decision and sources unchanged. https://www.cisco.com/c/en/us/td/docs/routers/sdwan/command/iosxe/qualified-cli-command-reference-guide/m-troubleshooting-commands.html
- `encc-5c-prefix-list-exact`: `originator 10.254.7.1` added to the match. Without it, the corrected policy would have given the preference to the routes of all the gateways. https://www.cisco.com/c/en/us/td/docs/routers/sdwan/command/sdwan-cr-book/config-cmd.html
- `encc-5c-topology-replaced`: it repeated `encc-4d-cp-second-topology-activation`. It now asks for the repair (both sets of rules in one custom topology). https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/network-topology/network-topology/topology-support/activate-the-topology.html and https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/network-topology/network-topology/topology-support/create-topology.html
- `encc-5c-vpn-membership-reject`: two wrong options also gave VPN 75 its routes. The stem now requires that the VPNs of all the sites in the list stay limited. One reference replaced with the page that says that the Controller doesn't send the routes of a VPN that isn't allowed. https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/policies/policies-configuration-guide/policy_overview_12221/cisco_policy_framework_basics_12219.html

## Doubts and orchestrator notes settled without a change

- `encc-5a-azure-nat-responder-only`: a 17.x page exists. The IPsec chapter for IOS XE 17.15 (Catalyst 9300), which supports only IKEv2, tells the reader to configure responder-only on the responder device. It doesn't define the command, so the 15M&T page stays as the reference. https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/configuring_ipsec.html
- SLA profile of the SIG tracker: the CLI section gives the defaults 10 % loss, 300 ms latency and **20 ms jitter**. 80 ms is a value of the sample configuration, and 30 ms and 80 ms appear in sample outputs of the predefined modes. The sentence of chapter 42 is right. `encc-5c-sla-one-lost-probe` and `encc-5c-sla-dampening-recovery` depend on no default. https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/security/security-configuration-guide/secure-internet-gateway.html
- Prefix lists, 5b, 5c and 3c: no contradiction. 5b adds `le 24` to an IOS XE outbound list, 5c puts the advertised prefixes in an SD-WAN list, 3c chooses a range with `ge 20 le 24`.
- `encc-5c-inspect-to-pass-sessions`, `encc-5c-drop-to-inspect-flow`, `encc-5c-dd-zone-outcomes`, `encc-5c-data-policy-hits-ospf`, `encc-5c-aar-invalid-options`: the sentences of the guides were found again in local copies of the pages, and they agree.
- Close pairs compared, different decision or facts, no change: 5c with 4c, 4d, 5b and quiz 56; 5a with 1a, 3a, 3b and quizzes 51 to 53; 5b with 3c and quizzes 54 and 55. `encc-5c-local-tloc-list-sla` and `encc-4d-aar-dp-none-compliant` have opposite results; the measurements in the exhibits give the reason.
- Reference titles: the titles of all the non-Cisco pages were compared with the pages, no difference except double spaces. "Cisco Cisco Catalyst SD-WAN Controller policy operation" is the real title of the page.

## Not confirmed / left as is

- `encc-5c-tloc-unresolved`: the legend documents the flag U as "TLOC unresolved". No Cisco page read shows a TLOC rejected by a policy in the same example. The exhibits give both facts.
- `encc-5b-probe-follows-backup-path`, `encc-5b-branch-connect-second-wan`, `encc-5b-gcp-account-rejected`, `encc-5c-vrf-multiplexing-missing`, `encc-5a-aws-one-sa-pair`: the symptom comes from the stem or the exhibit, not from a page. The answer follows from the facts given.
- `encc-5b-bfd-firewall-controllers-only`: note 214510 is written for vEdge routers; the port comes from the port hopping page.
- Configurations and outputs were not run on a device.

## Priority for the human review

- `encc-5b-ospf-forwarding-address`: new scenario, read it completely once.
- `encc-5c-prefix-list-exact`, `encc-5c-vpn-membership-reject`: WebFetch serves only the first 250,000 characters of the command reference, and both sections come later. The syntax was read in a local copy of the page. The exact match was also confirmed on https://www.cisco.com/c/en/us/td/docs/routers/sdwan/configuration/policies/vedge/policies-book/control-policies.html (older release), and the effect of the VPN membership on the policy architecture page (26.x).

## Chapter to complete / correct

- Chapter 53 (`53-diagnose-secure-internet-gateway`), "Add the range to the **client-reachable prefixes** of the group; it must be unique in the organization": add that, on an established tunnel, you wait at least five minutes after the change, then disconnect the tunnel for at least ten seconds. Source: https://securitydocs.cisco.com/docs/csa/olh/120419.dita
- Chapter 54 (`54-diagnose-routing`), table row "External LSA present, route absent | Forwarding address known through an external route, or a distribute list | Correct the route or the list": besides the point of Q-encc-5b.md, name the usual causes, a summary (`area range`) or a type 3 filter on the area border router. Source: https://www.cisco.com/c/en/us/support/docs/ip/open-shortest-path-first-ospf/13682-10.html

## Access

- `www.cisco.com`: read with WebFetch only, never with curl. **One slip:** the reading of note 13682 was sent in the same message as a local shell command. All the other readings were alone. Two web searches limited to www.cisco.com were also sent with a local command. Long pages were read only in part.
- No site refused access. AWS, Microsoft Learn, Google Cloud and securitydocs pages were read with curl.
