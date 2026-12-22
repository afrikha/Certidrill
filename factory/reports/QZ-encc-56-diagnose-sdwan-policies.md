# QZ-encc-56-diagnose-sdwan-policies

10 questions, `content/encc/quizzes/56-diagnose-sdwan-policies.yaml`. Types: 8 single, 1 multi, 1 dragdrop. Objectives: 5.4.1 = 3 (02, 05, 07), 5.4.2 = 3 (03, 06, 09), 5.4.3 = 4 (01, 04, 08, 10). `check-quiz`: 0 problem, 0 warning.

## Sources

- www.cisco.com with WebFetch (extracts, not full pages; the firewall page and the centralized policy page only up to character 100,000): policy status and health monitoring, firewall 26.x, centralized policies 26.x, OMP route redistribution 26.x.
- One slip against the access rule: the second WebFetch of the page "OMP route redistribution" was sent in the same message as a local Bash call.
- docs.aws.amazon.com (security groups) read with curl on 2026-12-22, HTTP 200.

## Doubts

- 56-02: the meaning of the counter `no-zone-pair-present` comes from the chapter (technote 222711, not read again here). The firewall page confirms that traffic between two zones without a policy is dropped.
- 56-03: the page gives the default redistribution into OMP (connected, static, OSPF internal) and asks for an explicit configuration for BGP. The outputs are assembled.
- 56-05, 56-07: the statistics are summaries, not screens. No counter for asymmetric sessions is used.
- 56-08: the exhibit leaves out the line "Drop reason", because Cisco's sample shows it with a local color preference and doesn't link it to `restrict`. The effect of `restrict` comes from the chapters 46 and 56.
- 56-10: the extract of the page lists the directions (all, from-service, from-tunnel) without explaining them, so the exhibit explains the direction. The stem says that no firewall is configured, because the order between a data policy and the firewall wasn't checked.

## Chapter to complete / correct

- Chapter 56, table "Other routing symptoms": add the case of a backup path that a policy rejects (route of the second cloud router denied to "force" the first one), used in 56-09. https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/policies/policies-configuration-guide/sd-wan-centralized-policy/config-centralized-policies.html
- Chapter 56, "BGP routes are not advertised into OMP in that VPN": correct. Add that connected, static and internal OSPF routes are redistributed by default, which explains why only the cloud prefix is missing. Used in 56-03. https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/routing/routing-configuration-guide/OMP-routing-protocol-ref/omp-route-redistribution.html
- Chapter 56, "All VPN 10 traffic dropped after a policy for one application": add that the policy can be on the cloud gateway site, where `service-path` on the branch still shows `IPsec`. Used in 56-10. Same page as the first point.
