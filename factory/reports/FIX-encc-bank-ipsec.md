# FIX-encc-bank-ipsec: correction pass, ENCC question bank, domain `ipsec`

Date: 2026-12-22. All 171 questions (`encc-3a-` 62, `encc-3b-` 52, `encc-3c-` 57) read; ids, objectives, types, difficulty and `status: draft` unchanged. 30 files changed. Two questions were rewritten because they were near duplicates, and their answer changes: `encc-3b-c8k-encapsulation-differs` (a → b) and `encc-3b-c8k-proposal-commands` (a, c, e → b, d, f).

## Changed files

Near duplicates rewritten:

- `encc-3b-c8k-encapsulation-differs`: same decision and answer as `encc-3a-aws-vti-mode`. Now the opposite situation: the partner uses GRE protected by IPsec, R23 has a VTI, answer `tunnel mode gre ip`. https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/sec-vpn/b-security-vpn/m_sec-ipsec-virt-tunnl-0.html
- `encc-3b-c8k-proposal-commands`: same decision as `encc-3a-az-gcm-prf`. Now a proposal with AES-CBC, which needs an integrity algorithm; the PRF defaults to it. https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/sec-vpn/b-security-vpn/m_sec-cfg-ikev2-flex.html

Rule added to the stem, because two official pages differ:

- `encc-3b-sig-same-hub-second-tunnel`: the stem now says that R61 does not support two VTIs with the same source and destination. https://www.cisco.com/c/en/us/support/docs/security/secure-access/222485-configure-network-tunnel-between-cisco-s.html
- `encc-3a-az-apipa-passive`: the stem now says that Azure does not initiate the BGP session with APIPA addresses (https://learn.microsoft.com/en-us/azure/vpn-gateway/configure-bgp). Second reference added, a 17.x page with `transport connection-mode {active | passive}`: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_bgp-support-mtr.html

Text or reference corrected:

- `encc-3b-c8k-isis-gre`: explanation and reference now rest on the 17.x tunnel guide, whose example runs IS-IS over a GRE tunnel, instead of RFC 2784. https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_ir-impl-tun-xe.html
- `encc-3c-bgp-local-as-merger`: option b said "the transit gateway", which the stem doesn't name; now "the AWS side". https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irg-dual-as.html
- `encc-3c-static-track-delay`: router guide 17.x instead of the Catalyst 9600 guide; the sentence on the range 1 to 180 removed, because the router guide gives no range. https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-addressing/b-ip-addressing/m_iap-eot-xe.html
- `encc-3c-static-track-state-threshold`: same change of reference. https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-addressing/b-ip-addressing/m_iap-eot-xe.html
- `encc-3c-static-order-failover`: same change of reference. https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-addressing/b-ip-addressing/m_iap-eot-xe.html
- `encc-3c-static-failover-missing-parts`: same change of reference, and the 17.x IP SLA guide for `ip sla schedule`. https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-addressing/b-ip-addressing/m_sla_icmp_echo.html
- `encc-3c-static-floating-behind-ibgp`: reference to the 17.x guide, which gives the distance of iBGP and says that 255 is ignored. https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_iri-iprouting.html
- `encc-3c-ospf-backup-route-distance`: the same 17.x page added as second reference. https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_iri-iprouting.html
- `encc-3c-bgp-prefix-list-lengths`: 17.x guide instead of the Catalyst 3850 reference (IOS XE 3SE). https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irg-external-sp-0.html
- `encc-3c-bgp-review-backup-tunnel`: same change of reference. https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irg-external-sp-0.html
- `encc-3c-bgp-soft-clear-out`: same change of reference. https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irg-external-sp-0.html

Full page title only:

- `encc-3a-aws-vti-mode`: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/sec-vpn/b-security-vpn/m_sec-ipsec-virt-tunnl-0.html
- `encc-3a-az-gcm-prf`: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/sec-vpn/b-security-vpn/m_sec-cfg-ikev2-flex.html
- `encc-3a-az-match-policy`: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/sec-vpn/b-security-vpn/m_sec-cfg-ikev2-flex.html
- `encc-3a-az-policy-group`: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/sec-vpn/b-security-vpn/m_sec-cfg-ikev2-flex.html
- `encc-3b-c8k-azure-plain-gre`: https://learn.microsoft.com/en-us/azure/virtual-network/virtual-networks-faq
- `encc-3b-c8k-azure-second-nic`: https://learn.microsoft.com/en-us/azure/virtual-network/virtual-network-network-interface ; https://learn.microsoft.com/en-us/azure/virtual-network/virtual-networks-udr-overview
- `encc-3b-c8k-dd-route-target`: https://learn.microsoft.com/en-us/azure/virtual-network/virtual-networks-udr-overview
- `encc-3b-c8k-new-subnet`: https://learn.microsoft.com/en-us/azure/virtual-network/virtual-networks-udr-overview
- `encc-3c-bgp-azure-routes-to-branch`: https://learn.microsoft.com/en-us/azure/vpn-gateway/vpn-gateway-vpn-faq
- `encc-3c-bgp-branches-same-asn`: https://learn.microsoft.com/en-us/azure/vpn-gateway/vpn-gateway-vpn-faq
- `encc-3c-bgp-default-to-azure-only`: https://learn.microsoft.com/en-us/azure/vpn-gateway/vpn-gateway-vpn-faq
- `encc-3c-bgp-only-local-routes`: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irg-external-sp-0.html
- `encc-3c-bgp-prepend-backup-router`: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irg-external-sp-0.html
- `encc-3c-bgp-route-map-other-prefixes`: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irg-external-sp-0.html
- `encc-3c-static-azure-extra-prefix`: https://learn.microsoft.com/en-us/azure/vpn-gateway/vpn-gateway-vpn-faq

## Specific points of the task

- `encc-3c-bgp-multipath-two-asns`: no change. The page already cited is a 17.x page: it lists `bgp bestpath as-path multipath-relax` from Cisco IOS XE Release 17.2.1r. The command is not in the 17.x IP routing pages that were read. https://www.cisco.com/c/en/us/td/docs/routers/sdwan/command/iosxe/qualified-cli-command-reference-guide/m-bgp-commands.html
- `transport connection-mode passive`: syntax on the 17.x page "BGP Support for MTR" (above); the meaning is in the general BGP command reference: https://www.cisco.com/c/en/us/td/docs/ios/iproute_bgp/command/reference/irg_book/irg_bgp4.html
- `esp-sha256-hmac` (unused item of `encc-3a-az-match-policy`): `esp-aes 256 [esp-sha384-hmac | esp-sha256-hmac]` is on a 17.x page. https://www.cisco.com/c/en/us/td/docs/routers/sdwan/configuration/security/ios-xe-17/security-book-xe/configure-security-param.html
- `responder-only`: no question of this domain uses it. For the domain `operation` (`encc-5a-azure-nat-responder-only`), a 17.x page shows it in an IPsec profile after `set ikev2-profile`. https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-13/configuration_guide/sec/b_1713_sec_9300_cg/configuring_gre_over_ipsec.html
- Prefix lists: `encc-3c-bgp-prefix-list-lengths` (lengths /20 to /24, `ge 20 le 24`), `encc-5b-prefix-list-exact-match` (an exact entry misses the longer prefixes, `le 24`) and `encc-5c-prefix-list-exact` (SD-WAN control policy) test different decisions, and the answers agree with the 17.x guide. In 3c, `le 24` alone is wrong because the /14 itself would match. No change.
- Close pairs of the reports QZ-encc-31 to QZ-encc-37 (for example QZ-31-10 and `encc-3b-c8k-overlapping-profiles`, QZ-35-05 and `encc-3b-sig-public-source-prefix`, QZ-33-10 and `encc-3a-az-apipa-*`, QZ-36-09 and `encc-3a-aws-weight-hides-med`, QZ-32-03 and `encc-3b-sig-shared-elements`): different facts or decisions. No change.

## Doubts of the Q- reports settled without a change

- `encc-3c-bgp-backdoor-private-link`: the BGP case studies name OSPF (110) and RIP (120) against eBGP (20). https://www.cisco.com/c/en/us/support/docs/ip/border-gateway-protocol-bgp/26634-bgp-toc.html
- `neighbor` `weight`, `timers`, `update-source`: in the general BGP command reference (irg_bgp4, above).
- `encc-3a-az-bgp-source`: without `update-source`, BGP uses the address of the interface that leads to the peer. https://www.cisco.com/c/en/us/support/docs/ip/border-gateway-protocol-bgp/13751-23.html
- `encc-3c-static-dd-ip-route-options`: `distance`, `permanent`, `track`, `tag` and `name` read in the reference already cited.
- `match` options that accumulate: the redistribution article says that a new command is added to the previous one. https://www.cisco.com/c/en/us/support/docs/ip/border-gateway-protocol-bgp/5242-bgp-ospf-redis.html

## Not confirmed / left as is

- `encc-3b-c8k-dpd-idle`: the 17.x IKEv2 guide gives the keywords `on-demand` and `periodic` without the difference. The page cited for it does not name IKEv2.
- `encc-3b-sig-pmtud-acl`: the ACL keyword for IPv4 was not looked for again. The stem gives type 3, code 4, so the answer doesn't depend on it.
- `encc-3a-gcp-gre-over-vpn`: Google doesn't say in one sentence that the gateway is not a GRE endpoint.
- `encc-3c-static-failover-missing-parts`: that an operation does not run before `ip sla schedule` was read only for the older command `ip sla monitor schedule`. The 17.x guide makes scheduling a step of the configuration.
- `encc-3b-c8k-encapsulation-differs`: the transport line is written `ipsec/ip`, as WebFetch gave it from the 17.x guide. The case can differ on a router.
- Configurations and outputs are extracts; none was run on a router. The wording of Cisco pages comes from WebFetch: reread before quoting.

## Priority for the human review

1. `encc-3b-sig-same-hub-second-tunnel`: the Secure Access page on ISR (121341) says that a text identity allows several tunnels from one device with one address, while article 222485 says that IOS XE doesn't support two VTIs with the same source and destination. The stem gives the second rule.
2. `encc-3a-az-apipa-passive`, `encc-3a-az-apipa-design`, `encc-3a-az-bgp-source`: one sentence of the Azure FAQ says that gateways initiate BGP sessions also with APIPA; the next one and the BGP page say that the on-premises device must do it. The first and third stems give the rule. In the second, the answer "R72 starts the BGP sessions" follows the instruction that both pages give.
3. The two rewritten questions: `encc-3b-c8k-encapsulation-differs` and `encc-3b-c8k-proposal-commands`.
4. `encc-3b-c8k-dpd-idle` (see above).

## Chapter to complete / correct

- **Chapter 36** (`36-bgp-cloud-networks`), completes the Q-encc-3c note on `multipath-relax`: name the release, "from Cisco IOS XE Release 17.2.1r", and the condition that the AS paths have the same length. https://www.cisco.com/c/en/us/td/docs/routers/sdwan/command/iosxe/qualified-cli-command-reference-guide/m-bgp-commands.html
- **Chapter 37** (`37-ospf-redistribution-static-routes`), "`show track brief` the state of the tracked objects": the 17.x router guide shows `show track` with the object number; `brief` was not found there. Suggested: `show track 100`. https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-addressing/b-ip-addressing/m_iap-eot-xe.html
- **Chapter 37**, `track 100 ip sla 100 reachability`: for the difference with `state` and for `delay`, cite this router guide instead of the Catalyst 9600 page proposed in Q-encc-3c.

## Access

- Rule slips, twice: a `www.cisco.com` WebFetch was sent in the same message as a shell command (article 222485, with a download from securitydocs.cisco.com; the `ip route` reference, with a local read). The others were alone. No `curl` on `www.cisco.com`.
- No site refused access. Pointers for AI readers on provider pages (documentation index, markdown version) were ignored.

## Checks

- `CERT=encc npx tsx factory/validate.ts --prefix encc-3`: 171 files, 0 problems.
- `npm run -s content:validate -- --cert encc`: 683 files, 0 problems, 0 warnings.
- The correct answer is the longest option in 20 of the 112 shuffled single questions whose options were measured.
