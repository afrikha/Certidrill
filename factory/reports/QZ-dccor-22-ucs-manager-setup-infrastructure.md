# QZ-dccor-22 — end-of-chapter quiz, 22-ucs-manager-setup-infrastructure

File: `content/dccor/quizzes/22-ucs-manager-setup-infrastructure.yaml`, 10 questions, English only, all `draft`. Check: `npx tsx factory/check-quiz.ts dccor 22-ucs-manager-setup-infrastructure` reports 0 problems and 0 warnings.

- Objectives: 2.2.1 (q1, q3, q7, q10), 2.2.2 (q2, q4, q5, q6, q8, q9).
- Types: single 6 (q1, q2, q4, q5, q9), multi 3 (q3 "Choose two.", q6 and q10 "Choose three."), ordering 1 (q7), dragdrop 1 (q8). Positions 6–10 use multi, ordering and dragdrop.
- Difficulty: 1, 1, 2, 2, 2, then 3 for positions 6–10.
- Exhibits: only q10, which shows a written plan in prose. It is not command output. No `show` output is used.

## Sources fetched (2026-12-15, cisco.com)

- UCS Manager Getting Started Guide 6.0, Initial Configuration
- Infrastructure Management Guide 6.0: Overview, Equipment Policies, Power Management in Cisco UCS
- Network Management Guide 6.0: LAN Connectivity, LAN Ports and Port Channels
- Storage Management Guide 6.0: index, Overview, SAN Ports and Port Channels

curl gets "Access Denied" (Akamai) from cisco.com. I read everything through WebFetch, which returns paraphrases and short quotes, not whole pages.

## Not repeating the mock exam

I read the 19 bank questions for 2.2.1 and 2.2.2 (dccor-2a-*, dccor-2b-*). The quiz avoids the decisions they test: the VIP address and its subnet, the IPv6 address type, TACACS+ on join, the GUI express setup, the setup defaults and required items, primary-first unified ports, `show cluster state`, the 2-Link policy for an under-wired chassis, acknowledging IOMs, link grouping on 6536, N+2 on 5108, the reboot list, decommissioning, IOM cabling, the appliance VLAN, and the port-role matching.

Points that are close but test a different decision:
- **q9** tests a chassis wired with *more* links than the policy, which needs a re-acknowledgment.
- **q8** matches switching modes to upstream designs. The bank's dragdrop matches port roles.
- **q7** orders the whole bring-up. The bank's single asks only which FI to configure first for unified ports.

## Doubts and Cisco contradictions (no answer depends on them)

- **Unified ports on 6454/64108.** The 6.0 LAN Ports page contradicts itself:
  - The 6454 procedure says "the first 16 ports are unified ports and can be configured as FC ports in groups of 4 or 8 ports", with a slider dragged from left to right. That means FC comes first.
  - The generic "Guidelines for Configuring Unified Ports" say Ethernet ports form a block starting at the first port, and FC ports follow up to the end of the module (the older rule).
  - Chapter 22 teaches "FC ports form a contiguous block starting at port 1", which matches the 6454 procedure.
  - I dropped a planned question on choosing an FC port range. q6 names no port numbers.
- **FC switching mode change in a cluster.** The LAN Connectivity page gives two accounts:
  - the subordinate reboots first, and the primary reboots after it is acknowledged in Pending Activities;
  - a Note says both fabric interconnects reload at the same time (about 10–15 minutes of downtime).
  - No answer depends on the reboot order.
- **Second FI setup prompt.** C-dccor-3 doubted what the prompt "Peer Fabric interconnect Mgmt0 IPv4 Address" asks for. Step 6 of the CLI procedure settles it: "Enter the IP address for the management port on the subordinate fabric interconnect", so it is FI-B's own address. Chapter 22 could say so. The quiz does not rely on the prompt label: q7 says "the mgmt0 address of FI-B", taken from the step text.
- **Chassis/FEX discovery table.** WebFetch returned the table flattened. These cells were read individually and are reliable:
  - 2-link policy with 4 links: "discovered … as a chassis wired with 2 links", then re-acknowledge to use the extra links;
  - 4-link policy with 2 links: not discovered;
  - Platform Max with 2 links: not discovered.
  - The Platform Max cells for 4 and 8 links were unclear, so no answer uses them.
- **Rack server discovery policy.** The 6.0 page describes "immediately" versus "explicit user acknowledgement" and scrubbing, but does not show the GUI value labels. q4 names only the policy, not its action values.
- **Not verified on 6.0 pages, so not used:**
  - whether link grouping is configurable on the 6600 Series (the page lists 6400, 6500 and X-Series Direct as not configurable);
  - the rack management connection policy;
  - any statement about which FI forwards data traffic. Chapter 22 says each FI carries its own fabric's traffic; the 6.0 Infrastructure Overview only says the management and data planes are designed for high availability.
- **Chapter 22 wording.** "the L1 and L2 ports of the two FIs are cabled together before the setup" is reasonable. However, the guide states only the troubleshooting check (L1/L2 connections if the peer is not detected), not a required cabling order. q7's stem says the L1/L2 cabling is already done, so cabling is not one of the steps to order.
