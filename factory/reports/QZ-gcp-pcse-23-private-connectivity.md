# QZ-gcp-pcse-23-private-connectivity — notes

`content/gcp-pcse/quizzes/23-private-connectivity.yaml`: 10 questions, English only, `draft`. Checker: `0 problem(s), 0 warning(s)`.
Objectives: 2.3.1 (q2, q4, q7), 2.3.2 (q1, q6, q10), 2.3.3 (q3, q8), 2.3.4 (q5, q9). Positions 6–10: single ×3, multi ×2 (q8 choose two, q10 choose three).

## Chapter vs current docs (fix in the chapter, not done here)

- **HA VPN over Cloud Interconnect** (2.3.2 section). The chapter is right but incomplete on points the exam can use. These facts come from "Create VLAN attachments", "Configure HA VPN over Cloud Interconnect" and "Deploy HA VPN over Cloud Interconnect":
  - The deployment has two tiers with **two Cloud Routers**. The Interconnect tier uses a router created with `--encrypted-interconnect-router`, which can't be used for unencrypted attachments or for VPN tunnels. A separate Cloud Router handles the BGP sessions of the HA VPN tunnels. The chapter says only "dedicated Cloud Router for the attachments".
  - Encrypted VLAN attachments are always IPv4-only: no dual-stack and no custom MTU.
  - The same Cloud Interconnect connection can carry both encrypted and unencrypted VLAN attachments.
  - The API reference for `encryption: IPSEC` says that VMs can't send traffic directly to such an attachment.
  - The "HA VPN over Cloud Interconnect overview" page doesn't use the `IPSEC_INTERCONNECT` address purpose that the chapter's code block uses. It just says "assign internal IP ranges to HA VPN gateway interfaces", an optional step. I didn't fetch the dedicated page, so the flag is unverified, not wrong.
- **PSC endpoints for Google APIs** (2.3.3). Add the fact from "Access global Google APIs through endpoints": VMs without an external IP address must use a subnet with Private Google Access enabled to use an endpoint. The chapter's table can suggest that PSC replaces PGA.
- **Network Connectivity Center** (2.3.1). VPC spokes support include/exclude export filters, which peering doesn't. Spokes can be in other projects and organizations, but a hub admin must approve the proposal. Two VPC spokes can't also be peered with each other. The chapter has only one table line on NCC. q7 relies on export filters, so a sentence would help the learner.
- The 2.3.1 section of the chapter doesn't state that **overlapping subnet ranges prevent peering**, which q2 tests. The "VPC Network Peering" page says it plainly. A one-line addition is recommended.

## Doubts / not verified on a fetched page

- The page title "Organization policy constraints" (q4) comes from the repository's other references. The hourly fetch limit hit before I could read the title on the redirected page. The `compute.restrictVpcPeering` text and its `under:organizations/…` format were read on the page itself.
- q9: "a gateway serves only subnets of its own region" rests on two pages. "Public NAT" says each gateway is associated with a single VPC network, region and Cloud Router, and serves VMs whose interfaces use a subnet in the region. The overview says to create the gateway in the region of the subnets. Neither page says in so many words that NAT IPs must be in the gateway's region; they say NAT IPs are regional external addresses.
- Not re-verified in this session, so not used in questions: Classic VPN "static routing only", HA VPN IKE/cipher details, circuit sizes, and the claim that tunnels or attachments for PGA for on-premises hosts must be in the region where requests enter.
- I didn't use Shared VPC peering in a question (who creates the peering of a host network), because no fetched page states it.

## Design notes

- The bank already has 42 questions on 2.3.x, plus related ones under 2.1.3 and 2.2.x. I avoided their decisions: SLA tunnels, MACsec, NAT drain and logging, restricted VIP DNS, the PSC bundle choice, Shared VPC IAM and liens, cross-org peering, the PSC producer, and NCC Private NAT.
- New decisions: Interconnect unencrypted by default; peering refused for overlapping ranges; PSC endpoint unreachable from peered networks; `restrictVpcPeering` with `under:organizations/`; Cloud Run static egress through Direct VPC egress `all-traffic` plus manual NAT IP; encrypted plus unencrypted attachments on one connection; NCC export filters; on-premises access to a PSC endpoint (route advertisement plus inbound DNS forwarding); per-region NAT gateways for a fixed address list; and the two-router build of HA VPN over Interconnect.
- No Preview or deprecated feature is a correct answer.
