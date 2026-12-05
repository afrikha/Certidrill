# QZ-soa-c03-53-network-troubleshooting — report

Quiz: `content/soa-c03/quizzes/53-network-troubleshooting.yaml` (10 questions, 8 single + 2 multi). Check: 0 problem(s), 0 warning(s).

Coverage: 5.3.1 (q1, q5, q10), 5.3.2 (q3, q9), 5.3.3 (q2, q6), 5.3.4 (q4, q8), 5.3.5 (q7). The 50 mock-exam questions of 5.3.x were read; the quiz avoids their decisions (no flow-log NACL reading, no NAT port allocation, no TGW AZ/appliance/VPC-route, no Client VPN route, no NSM/IM/NFM service selection...).

## Pages fetched (2026-12-05)

How AWS Transit Gateway works; Transit gateway route tables; AWS PrivateLink concepts; Configure an endpoint service; Share your services through AWS PrivateLink; Overriding rule group actions in AWS WAF; Log fields for protection pack (web ACL) traffic; Using Network Flow Monitor; Add CloudFront request headers; CloudFront cache hit ratio page; Invalidate files to remove content; Troubleshoot your Application Load Balancers; AWS Client VPN authorization rules; Troubleshoot NAT gateways; Network ACL rules.

## Chapter issues

- **WAF logs (section service-logs, Exam trap)**: the chapter says to read `terminatingRuleId` to find the managed rule to override. Per the log-fields page, when a rule group terminates the request, `terminatingRuleId` holds the rule group's ID (`terminatingRuleType` GROUP / MANAGED_RULE_GROUP); the individual rule is in `ruleGroupList[].terminatingRule.ruleId`. Suggest: "read `terminatingRuleId` and, for a rule group, `ruleGroupList` → `terminatingRule`". q9 is worded to be correct either way.
- **Network Flow Monitor**: the fetched page does not list the NHI values; the chapter only states values (100 or 0) for Network Synthetic Monitor, which is consistent. No error found.
- **Client VPN**: authorization rules use longest prefix match and 0.0.0.0/0 is processed last (fetched page). The chapter does not mention this; it is a classic trap (a group rule for the VPC CIDR overrides an "all users" 0.0.0.0/0 rule) that could be added.

## Unverified / from general knowledge (not on a fetched page)

- q8 option d: VPC peering does not support overlapping CIDR blocks (stated in the chapter; the peering page was not fetched).
- q9 option b: ALB access logs record that a WAF action ran (`actions_executed`) but not the matching rule (ALB access log page not fetched).
- q4 option c: Client VPN source NAT to the endpoint ENI address (Client VPN "how it works" page not fetched); the stem states the data center already routes the VPC range back, so the answer does not depend on it.
