# QZ-encc-24-cloud-security-policies

Quiz of chapter `24-cloud-security-policies` (objective 2.4.1), 10 questions, 2026-12-22. `check-quiz.ts`: 0 problem, 0 warning.

## Content

| Position | Type | Decision tested |
|---|---|---|
| 01 | single | Recognize an east/west flow |
| 02 | single | Rule that project teams can't override (Google Cloud) |
| 03 | single | Number of a deny rule in a network ACL (AWS) |
| 04 | single | Publish a TCP service that isn't web (Azure) |
| 05 | single | A shared exit doesn't work through VPC peering (AWS) |
| 06 | dragdrop | Symptom to cause, on three clouds |
| 07 | ordering | Evaluation order with `BEFORE_CLASSIC_FIREWALL` (Google Cloud) |
| 08 | multi (2) | Subnets whose default route really leads to the data center (AWS) |
| 09 | single | Reply to an inbound session, network ACL (AWS) |
| 10 | single | One design for the three traffic patterns (AWS) |

The correct answer is the only longest option in 2 of 7 single questions.

## Sources (fetched on 2026-12-22)

- AWS: VPC guide (security group rules, network ACLs, route priority, NAT gateways), VPC peering, transit gateway, AWS WAF.
- Microsoft Learn: NSG, service tags, traffic routing, Azure Firewall DNAT, Virtual WAN internet access.
- Google Cloud: Cloud NGFW overview, evaluation order, hierarchical policies, VPC firewall rules.

## Doubts

- 07: the regional system firewall policies and the regional network firewall policies also have a place in the order. They aren't in the list of elements, so the order of the five elements stays unique.
- 08: the data center advertises the default route in every case, so the static route to `vgw-1` of subnet D leads to an accepted path. The page read gives the preference between static and propagated routes; the behavior without any default route is general routing.
- 10: "appliances don't share their sessions" is in the stem, because this is what makes appliance mode necessary.
- Close pairs in the bank, with another decision: `encc-2b-nacl-outbound-sessions` (sessions opened by the servers; 09 is the opposite direction), `encc-2b-gcp-hierarchical-ssh` (evaluation of given rules; 02 asks where to create the rule), `encc-5b-aws-static-beats-propagated` (repair of one route; 08 compares five tables), `encc-2b-appliance-mode-attachment` (one criterion of 10).

## Chapter to complete / correct

- **Chapter 24 (`24-cloud-security-policies`)**, "by default, hierarchical policies, then VPC firewall rules, then global and regional network firewall policies": the page places the regional system firewall policies after the hierarchical policies, in both enforcement orders. Source: https://docs.cloud.google.com/firewall/docs/firewall-policies-rule-eval-order
- **Chapter 24**, "VPC peering: not transitive": could add that a VPC can't use the internet gateway, the NAT device, the VPN connection or the Direct Connect connection of its peer. Question 05 depends on it. Source: https://docs.aws.amazon.com/vpc/latest/peering/vpc-peering-basics.html
- **Chapter 24**, "The [order can be changed]": could name the two values, `AFTER_CLASSIC_FIREWALL` (default) and `BEFORE_CLASSIC_FIREWALL`. Question 07 uses the second one. Same source as the first point.
- The points already listed in `Q-encc-2b.md` for chapter 24 remain valid.

## Access

No refusal. Microsoft Learn pages contain a pointer to an index for AI tools (`llms.txt`), ignored. No page of www.cisco.com was needed.
