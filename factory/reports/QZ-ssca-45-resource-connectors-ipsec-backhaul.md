# QZ-ssca-45-resource-connectors-ipsec-backhaul — 10 questions, objective 4.5.1, English only

Check: `npx tsx factory/check-quiz.ts ssca 45-resource-connectors-ipsec-backhaul` → 0 problem(s), 0 warning(s).

- Types: single 7, multi 1, dragdrop 1, ordering 1. Exhibits: 4. The correct option is the longest in none of the 7 `single` (all equal in question 2); positions c, c, b, d, a, c, b.
- `shuffle: false` on questions 2 (numbered proposals) and 7 (ascending numbers).

## Sources

Cisco Secure Access Help on securitydocs.cisco.com, `https://securitydocs.cisco.com/docs/csa/olh/<id>.dita`, read as full text with curl and its own User-Agent: 118900 (Network Tunnel Groups), 120410 (Comparison of Network Connection Methods), 120415 (Add a Network Tunnel Group), 120419 (Establish an IPsec Tunnel), 120435 (Supported IPsec Parameters), 120664 (Capacity Requirements), 120706, 120723 (Guidelines for Connector Groups), 120759 (Provisioning Keys), 120766 (Requirements and Guidelines for Connectors), 122504 (Dynamic Routing with BGP), 154996 (ECMP Support). Titles are those of the pages. No access refused, no instruction addressed to an AI seen.

## Doubts

- Correction of the pipeline notes followed: question 7 says "without NAT", and no question states that NAT always excludes ECMP. The two pages differ: 120415 says that ECMP isn't supported with NAT mappings, 154996 limits this to private access and describes stateful ECMP for outbound NAT.
- Question 8: 32644 is the default AS number of new organizations; older ones keep 64512. The exhibit gives the number of the tunnel group.
- Question 10: the page says "at least" the shorter timer, so the stem says "about". The other documented remedy (end the tunnel when a failure is detected) is excluded by the stem.
- Question 5: the page calls the setting "client-reachable prefixes"; with static routing, the prefixes are entered in the routing step of the tunnel group.

## Close pairs to compare

- Question 4 with `ssca-4c-reachable-group-no-fallback`: opposite case on purpose (all connectors unreachable, so the tunnel is used).
- Question 9 with `ssca-4c-system-pool-return-route` and `ssca-4c-two-origin-addresses`: other ranges and another cause of the fall back to TLS.
- Question 7 with `ssca-4c-nat-blocks-ecmp` and `ssca-4c-connector-count`.

## Chapter to complete / correct

- Chapter 45, "Routing and the return path", row "**NAT** | The site's addresses overlap with another network | Replaces static and BGP routing; without destination mappings, outbound traffic only; no ECMP", and the key point "NAT in the tunnel group solves overlapping addresses, but removes static and BGP routing and ECMP.": limit "no ECMP" to private access. https://securitydocs.cisco.com/docs/csa/olh/154996.dita
- Chapter 45, "Routing and the return path", row "Dynamic routing (BGP) | … | Different AS numbers on each side": add the default AS number of Secure Access, 32644, or 64512 for organizations created before November 2025. https://securitydocs.cisco.com/docs/csa/olh/122504.dita
- Chapter 45, "Redundancy, detection and capacity", row "Silent failure": add that the DPD timeout of the customer device has no effect on the Secure Access side, and that only the hold timer can be shortened. https://securitydocs.cisco.com/docs/csa/olh/118900.dita
- Chapter 45, "Reading the status": add **Inactive** and **Active** (120415), as in `factory/reports/Q-ssca-4c.md`, which lists the other additions.
