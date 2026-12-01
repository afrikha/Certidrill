# C-gcp-pcse-2 — course chapters 14, 21, 22, 23 (English only)

## Result
- Files: `content/gcp-pcse/course/chapters/14-authorization.en.md`, `21-perimeter-security.en.md`, `22-boundary-segmentation.en.md`, `23-private-connectivity.en.md` (no `.fr.md`).
- `npx tsx factory/check-cert.ts gcp-pcse 14-authorization 21-perimeter-security 22-boundary-segmentation 23-private-connectivity` → course problems (your chapters): 0 (all chapters: 0).
- `npm run content:validate -- --cert gcp-pcse --course --chapters ...` → 0 problem(s) in these chapters; 70/70 objectives covered (the only warning is on another agent's question file, `gcppcse-1b-2sv-sso-idp-mfa.yaml`, reference host).
- Objectives: 14 → 1.4.1–1.4.8; 21 → 2.1.1 (two sections), 2.1.2–2.1.7; 22 → 2.2.1–2.2.3; 23 → 2.3.1–2.3.4.

## Length (deviation)
Prose words (code blocks excluded, tables included): 14 ≈ 2,560; 21 ≈ 2,560; 22 ≈ 1,740; 23 ≈ 1,970. Chapters 14 and 21 carry 8 and 7 objectives and stay above the 2,200 guideline after two trimming passes; cutting further would drop exam-relevant decision tables.

## Sources fetched (docs.cloud.google.com unless noted), 2026-11-30
IAM: deny-overview, conditions-overview, roles-overview, principal-identifiers, principal-access-boundary-policies, groups-in-cloud-console, using-iam-securely, troubleshooting-access, deny-permissions-support. PAM: pam-overview, pam-permissions-and-setup, pam-create-entitlements. Policy Intelligence: overview, role-recommendations-overview, policy-analyzer-overview. Access Context Manager: overview, access-level-attributes, access-control. Cloud Storage: uniform-bucket-level-access. Firewall: about-firewalls, firewall-policies-rule-eval-order, firewall-policies-rule-details, tags-firewalls-overview, about-intrusion-prevention, about-tls-inspection, about-firewall-endpoints, firewalls; cloud.google.com/firewall/pricing. IAP: concepts-overview, using-tcp-forwarding, signed-headers-howto. Cloud Armor: cloud-armor-overview, security-policy-overview, armor-enterprise-overview, waf-rules, rate-limiting-overview. Secure Web Proxy: overview, initial-setup-steps, policies-overview. CAS: ca-service-overview, tiers. Load balancing: ssl-policies-concepts. DNS: dnssec, dnssec-config, best-practices-dns, manage-response-policies, threat-detection, monitoring, release-notes. Org policy: restricting-resources, org-policy-constraints. API keys: docs/authentication/api-keys. VPC: subnets, vpc-peering, shared-vpc, multiple-interfaces-concepts, configure-private-google-access, configure-private-google-access-hybrid, private-service-connect, configure-private-service-connect-apis; compute ip-addresses; encryption-in-transit. VPC SC: overview, ingress-egress-rules, service-perimeters, vpc-accessible-services, share-across-perimeters. Connectivity: vpn overview, interconnect overview, macsec-overview, ha-vpn-interconnect. NAT: overview, public-nat, private-nat.
All gcloud commands and flags were checked against the local Google Cloud SDK 570 help (`gcloud ... --help`).

## Doubts and unverified points
- PAM: the docs don't say whether a requester can approve their own grant; the chapter doesn't claim either way. Max duration 30 min–7 days is from the create-entitlements page. Inheritance, scope customization, multi-level approvals, scheduling, SA approvers and grant withdrawal are listed as Preview.
- Cloud NGFW tier of geolocation objects: the tier/pricing pages don't list it explicitly; placed in Standard because the pricing page speaks of "a Standard geo-location rule". TLS inspection placed in Enterprise (it only works through firewall endpoints).
- Cloud Armor Standard: "rate limiting" listed under Standard from general knowledge; the tier page only lists WAF rules, L3/L4 DDoS and Adaptive Protection alerting for Standard.
- Firewall endpoints: the docs say organization- or project-level; GA gcloud 570 shows only `--organization`, so the example uses the organization form.
- PSC backends: the chapter only says they put Google API traffic behind a load balancer you manage; specific use cases (custom domains, Cloud Armor) were not verified and are not claimed.
- Policy Troubleshooter command: current docs and gcloud use `gcloud policy-intelligence troubleshoot-policy iam` (the gcp-ace chapter 41 still shows the older `gcloud policy-troubleshoot iam`; not changed, outside this task).
- `constraints/compute.restrictCloudNATUsage` described as "restrict which subnets may use Cloud NAT" from the constraint's display name; its exact semantics were not re-read.
- Default key algorithm for Cloud DNS DNSSEC not stated (not verified).
- Security Health Analytics detector names for API keys were not verified and are not mentioned.
