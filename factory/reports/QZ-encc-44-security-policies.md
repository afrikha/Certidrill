# QZ-encc-44-security-policies (2026-12-22)

10 questions, objective 4.3.1. Check: `0 problem(s), 0 warning(s)`. Types: single 7, dragdrop 1, multi 2. The correct option is the longest in 2 of 7 `single`.

Pages read on 2026-12-22: `app-aware-firewall.html` (security guide 26.x, first 100,000 characters) and `config-centralized-policies.html` (policies guide 26.x, first 100,000 characters) with WebFetch, one per message; "Security group rules" (AWS) with curl. No access was refused.

## Doubts

- No question depends on the default for traffic inside one zone without a zone pair. In 08, the pair OFFICE to OFFICE exists.
- 03: the stem says nothing about the traffic between the staff of two sites, so the doubt above isn't involved.
- 06: the control policy that hides the branch routes, and the connectivity matrix, follow the table of the chapter ("Requirement / Best tool").
- 07: that the VPC-to-VPC traffic doesn't cross the Catalyst 8000V routers is given in the stem.
- 09: the guide says that the firewall needs symmetric traffic (VRRP use case). That the two routers don't share their sessions is given in the stem.
- The exhibits are tables written for the questions, not screens or outputs.

## Chapter to complete / correct

Chapter `44-security-policies`. No sentence was found wrong. The six additions of Q-encc-4c.md remain to be made. Also useful, from https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/security/security-configuration-guide/app-aware-firewall.html:

- After "The **default zone** holds the VPNs and interfaces that have no zone.": it can't be both the source and the destination of a zone pair, and traffic between the default zone and the self zone passes without inspection unless the default zone is provisioned.
- After "The **self zone** is the router itself": it can be the source or the destination of a zone pair, not both.
