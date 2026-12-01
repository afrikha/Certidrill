# QZ-gcp-pcse-22-boundary-segmentation

Quiz: `content/gcp-pcse/quizzes/22-boundary-segmentation.yaml` — 10 questions (8 single, 2 multi at positions 7 and 8), objectives 2.2.1, 2.2.2, 2.2.3 all tested. `npx tsx factory/check-quiz.ts gcp-pcse 22-boundary-segmentation` → 0 problem(s), 0 warning(s).

Facts checked on docs.cloud.google.com on 2026-12-01: service perimeters (one regular perimeter per project), VPC firewall rules (deny wins at equal priority), VPC Network Peering (custom route export/import off by default, no peering of two auto mode networks), auto-to-custom conversion keeps subnets and ranges, hierarchical firewall policies, VPC SC troubleshooting (unique ID, violationReason), encryption in transit, Shared VPC (one host per service project, no host+service), ingress/egress rules (cross-perimeter needs both rules, identityType values).

## Chapter issues (chapter not edited)

- **Access levels with internal IP addresses**: "Creating a basic access level" now offers Private IP with `vpcNetworkSources` (VPC networks and subnets). The chapter only presents access levels for public ranges and devices; it could add this option next to ingress rules with VPC network sources. Launch stage not verified (the "Use internal IP address in access levels" page didn't load).
- **Troubleshooting tool name**: the chapter says "VPC Service Controls troubleshooter"; the docs now call it the violation analyzer (page "Diagnose an access denial and view the classic report"). Its launch stage isn't stated; only "remediation suggestions" is marked Preview. The quiz answer uses the audit logs (unique ID + violationReason) to avoid depending on it.
- **Auto mode networks**: the VPC page also says auto mode networks can't be connected to each other with Cloud VPN, not only peering; worth adding to the chapter.
- **Interconnect encryption**: the "Encryption in transit" page excludes Interconnect from its scope; the chapter's "Cloud Interconnect isn't encrypted by default" is consistent with the Interconnect docs (MACsec / HA VPN over Interconnect options) but isn't stated on that page.

## Doubts / not verified

- Q3 explanation of option a (a static route's next-hop VPN tunnel must be in the route's own network) and option b (dynamic routing mode doesn't import peer routes): standard behavior, not re-fetched.
- Q10: assumes ingress rules with a project source match requests from that project's VMs with identityType ANY_SERVICE_ACCOUNT (consistent with the ingress/egress rules page).
