# FIX-encc-bank-sdwan: correction pass, ENCC question bank, domain `sdwan`

Date: 2026-12-22. All 171 questions (`encc-4a-` 41, `encc-4b-` 61, `encc-4c-` 23, `encc-4d-` 46) read; ids, objectives, types, difficulty and `status: draft` unchanged. 84 files changed: 12 in their content, 72 in a reference title only. The answer letter changes in no file. Two questions have a new scenario and new options (`encc-4d-cp-vpc-to-vpc-scope`, `encc-4d-cp-second-topology-activation`).

Correct option strictly the longest, `single` questions: 4a 8/30, 4b 6/45, 4c 0/16, 4d 7/33.

## Changed files

Short names of the sources: MC = https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/cloud-onramp/cloud-onramp-configuration-guide/cloud-onramp-for-multicloud.html

- `encc-4a-aws-payg-solution`: the planned solution is now "Cloud WAN - VPN based (using TVPC)". Cisco's sentence, "PAYG is supported only on Transit Gateway - VPN based and Connect based solutions", could be read as accepting a Connect-based Cloud WAN solution. MC
- `encc-4a-gcp-site-to-site`: the gateways are now planned, not existing, because the settings of an existing gateway can't be edited. https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/cloud-onramp/cloud-onramp-configuration-guide/cloud-onramp-multi-cloud-google-cloud.html
- `encc-4a-az-region-conflict`: release named in the stem. The page still has the old sentence "Only one virtual hub per Azure region is supported" next to the limit of eight from 20.11.1. https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/cloud-onramp/cloud-onramp-configuration-guide/cloud-onramp-multi-cloud-azure.html (the VPN and NVA restriction is on MC)
- `encc-4a-gcp-one-vpn-many-tags`: explanations follow Cisco's words, "Only one service VPN can be mapped to one or more tags". Same Google Cloud page as above.
- `encc-4a-aws-connect-later`: release 20.18.1 named in the stem, the minimum for this option. MC
- `encc-4a-gcp-gateway-name`: Google's naming rule is now in the stem, and the Google reference is removed, because `lib/vendors.ts` doesn't accept this path for the certification (validator warning). The Cisco reference is now the page that asks for lowercase letters. MC
- `encc-4b-sig-policy-subnet-match`: the stem says that a packet accepted without another action follows the routing table of the VPN. The cited pages don't say it in one sentence. https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/policy-groups/policy-groups-configuration-guide/app-priority-sla/policy-sequence-generation-for-match-and-action-rules.html
- `encc-4b-sig-source-only-after-failure`: the explanations no longer say that all the sources are mapped again. Cisco says that a source may be sent over another tunnel than before. https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/security/security-configuration-guide/secure-internet-gateway.html
- `encc-4c-partner-two-parts`: direction confirmed. In the tech note, the router of the source site applies the zone pair from its own VPN to the VPN of origin of the shared route ("Input VPN ID 30, Output VPN ID 10", zone pair VPN_30 to VPN_10). The stem now says where the application is, how the site router learns the prefix, and that the zone pair is for this router. Full title of the reference. https://www.cisco.com/c/en/us/support/docs/routers/sd-wan/217758-cisco-sd-wan-zone-based-firewall-zbfw.html
- `encc-4d-cp-second-topology-activation`: the question now tests one VPN only and the moment of the change (creation, then activation). It no longer depends on what happens to the topology of another VPN, and it no longer repeats `encc-5c-topology-replaced`. https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/network-topology/network-topology/topology-support/activate-the-topology.html
- `encc-4d-cp-vpc-to-vpc-scope`: rewritten, same decision as `encc-4c-tag-isolation` and `encc-4c-gateway-visibility` (traffic between VPCs, tags left unmapped). It now asks how to hide one cloud prefix from some branches of a VPN with an outbound control policy. The id no longer describes the content. https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/policies/policies-configuration-guide/policy_overview_12221/vsmart-policy-operation.html
- `encc-4d-dp-dd-exit-behavior`: second reference replaced with the page that shows `sig-action fallback-to-routing`; the command reference doesn't contain it. https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/policies/policies-configuration-guide/sd-wan-centralized-policy/centralized_data_policy_configuration_examples_12228.html
- Reference titles, 72 other files and some of the above: the Cloud OnRamp guide is titled "Releases 26.x and Later", not "Release 26.x and Later" (pages Multicloud, AWS, Azure, Google Cloud, SaaS, SaaS up to 20.14.x, Application Lists). `encc-4b-sig-fallback-inspection`, `encc-4b-sig-policy-subnet-match`: full title of the policy group page. `encc-4a-aws-summarize-routes`: "- Cisco" added. The other titles were compared with the `<title>` of the pages.

## Doubts of the Q- reports settled without a change

- `encc-4b-sig-throughput-design`, `encc-4b-sig-two-routers-nat`, `encc-4b-sig-api-key-scope`: tech note 225416 confirms 1 Gbps, loopbacks for ECMP, one tunnel group per router with NAT on the Secure Access side, and the four scopes.
- `encc-4b-sig-two-circuits-two-dcs`: the SIG chapter gives the roles (active tunnels to the primary data center, one backup per active tunnel to the secondary one).
- `encc-4b-sig-tracker-timing`, `encc-4b-sig-tunnel-type-request`, `encc-4b-sig-weights-two-circuits`, `encc-4b-sig-ike-suite-sha1`: defaults 60 s and 3, weights 1 to 255, IPsec only for Secure Access, and the four IKE suites are on the Secure Service Edge page.
- `encc-4b-saas-exchange-service-area`: Cisco's use case is the same (on-premises Outlook server, Exchange area excluded).
- `encc-4b-saas-hybrid-exits`, `-no-usable-exit`, `-pppoe-gateway`, `-load-balance-limits`, `-telemetry-sites`, `-order-sse-exit`, `-dns-policy-precedence`: the deciding sentences are on the two SaaS pages. CLI templates aren't supported for this feature.
- `encc-4c-change-window`: the table of the firewall chapter says Yes for a rule name change, and No for a rule added after, a protocol added to the same rule and the deletion of a rule before.
- `encc-4c-set-vpn-zone`, `-first-packet-fallback`, `-copy-to-unified`, `-wan-interface-zone`, `-ipsec-service-vpn`, `-policy-group-missing-vpn`, `-self-zone-permits`, `-dd-inspection-profile`, `-vrrp-symmetry`: confirmed in the firewall chapter and in the restrictions of the NGFW policy.
- `encc-4d-aar-dp-none-compliant`: "If no local-TLOC meets SLA, then choose equal-cost multi-path routing (ECMP) for the traffic over the local-TLOC-list".
- `encc-4d-aar-tloc-preference-return`, `-cp-advertise-network-summary`, `-cp-aspath-auto-translation`, `-cp-multi-eight-paths`, `-cp-aspath-neighbor-map`: confirmed in the OMP chapters.
- `encc-4d-cp-prefix-length-filter`, `-cp-transit-disjoint-underlay`, `-cp-dd-tloc-action`, `-dp-app-list-mixed`, `-dp-saas-interface-down`, `-dp-two-flows-restrict`: confirmed on the command reference, including "0.0.0.0/0: Match any prefix-length pair".
- `encc-4d-dp-one-limit-two-vaults`: "even if the same policer object is used in different sequences, each sequence is policed separately".
- `encc-4d-pg-rewrite-provider-class`: "Rewrite policies are not supported in policy groups. To use a rewrite policy, add it through the configuration groups CLI add-on."
- `encc-4d-aar-eaar-mode-choice`: values of the three modes confirmed.

## Close pairs compared

- 4d with 4c: one pair, rewritten (see `encc-4d-cp-vpc-to-vpc-scope`).
- 4d with 5c: one pair, rewritten (`encc-4d-cp-second-topology-activation`). `encc-4d-aar-dp-none-compliant` and `encc-5c-local-tloc-list-sla` have different results, and the measurements in each stem give the reason. `encc-4d-cp-prefix-length-filter` and `encc-5c-prefix-list-exact` agree on the matching rule.
- 4c with 4b: different facts, no change.
- Quizzes 41 to 46: the pairs named in the reports QZ-encc-41 to QZ-encc-45 ask different decisions. The report QZ-encc-46 names no pair; its quiz was compared directly. Quiz 44 question 4 and `encc-4c-enforce-before-wan` place the firewall differently, and each stem gives its reason.

## Not confirmed / left as is

- `encc-4b-saas-local-exits-choice`: Cisco doesn't publish how loss and latency are combined. The losses are equal in the exhibit, so only the latency differs.
- `encc-4a-gcp-apis`: the guide says "Network Connectivity Center Alpha API"; the question keeps "Network Connectivity API". The answer doesn't depend on the name.
- `encc-4d-pg-remove-stale-policy`: Cisco gives two methods, the empty policy group and the removal of the policy from the group followed by a deployment. Only the first is among the options and it alone concerns the six routers.
- No configuration was run on a router.

## Priority for the human review

1. `encc-4d-cp-vpc-to-vpc-scope`: new scenario and new options, never reviewed; the id describes the former content.
2. `encc-4d-cp-second-topology-activation`: new options; the page doesn't say what happens between the activation and the deployment, so the correct option doesn't separate them.
3. `encc-4a-gcp-one-vpn-many-tags`: Cisco's sentence can mean one VPN for the gateway or one VPN for each set of tags. The answer holds in both readings.
4. `encc-4b-sig-source-only-after-failure`: Cisco says that a source "may" use another tunnel after a failure, without saying which sources.

## Chapter to complete / correct

Only what the Q- reports don't already say.

- Chapters 44 and 45, doubt of Q-encc-4c on `export-to`: settled for the direction. The router of the source site applies the zone pair from the VPN of the sender to the VPN of origin of the route. https://www.cisco.com/c/en/us/support/docs/routers/sd-wan/217758-cisco-sd-wan-zone-based-firewall-zbfw.html
- Chapter 41, "A cloud gateway and an interconnect gateway must use the same configuration method, either templates or configuration groups.": the AWS page says that, from 20.15.1, a cloud gateway can't use configuration groups in the SDCI workflow. The sentence was already reported; the page confirms the limit but not the sentence. https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/cloud-onramp/cloud-onramp-configuration-guide/cloud-onramp-multi-cloud-aws.html

## Access

- Read again with WebFetch, one page at a time: tech notes 217758 and 225416, Policy groups, Configure a Secure Service Edge, Activate the topology, and Cloud OnRamp for Multicloud (first 100,000 characters).
- The other Cisco pages were checked on text copies of the 26.x pages saved during earlier tasks of this session, not read again on the site.
- securitydocs.cisco.com: WebFetch returned only the menu of page 160701. The five pages cited (121340, 160644, 160647, 160700, 160701) were checked on earlier text copies.
