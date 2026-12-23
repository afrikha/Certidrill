# C-encc-6 — course chapters 44, 45, 46, 51 (ENCC)

Files: `content/encc/course/chapters/44-security-policies.en.md` (4.3.1), `45-routing-policies.en.md` (4.3.2), `46-application-policies.en.md` (4.3.3), `51-diagnose-ipsec-aws.en.md` (5.1.1). All under 2,200 words (`wc -w`). Written with C-encc-8 (chapter 56), which diagnoses the same example.

Checks: `check-cert.ts encc` on the four chapters: 0 problem in these chapters. `content:validate --course --chapters`: 0 problem.

## Common example (chapters 44, 45, 46, 56)
Branches = sites 100-199, Edge1 = site 110 (VPN 10 corporate 10.10.110.0/24, VPN 30 partners 10.30.110.0/24). Hub1 = site 10, 10.255.0.10. Cloud gateway = site 301, Cloud1 10.255.3.1 and Cloud2 10.255.3.2 (Catalyst 8000V). Colors `mpls` and `biz-internet` everywhere. Workloads 10.100.0.0/16 (portal 10.100.20.0/24, ERP 10.100.10.0/24, backup 10.100.200.0/24). Policies: BRANCH-TO-CLOUD, SHARE-PORTAL, BRANCH-APPS, AAR-CLOUD, SLA-ERP. The example gives the cloud routers an `mpls` color: it is a design given to the reader, not something that Cloud OnRamp is said to automate.
Chapter 51 uses the connection of chapter 32: R1 198.51.100.10, AS 65010; AWS 203.0.113.11 and .12, AS 64512, inside 169.254.10.0/30 and 169.254.11.0/30; AES-256, SHA2-256, group 19; `ip mtu 1399`. Chapter 52 uses other addresses for R1.

## Sources
- docs.aws.amazon.com/vpn/latest/s2svpn/: Cisco_Troubleshooting, Generic_Troubleshooting, CGRequirements, FirewallRules, cgw-best-practice, tunnel-configure, VPNTunnels, initiate-vpn-tunnels, vpn-route-priority, vpn-limits, monitoring-cloudwatch-vpn, monitoring-logs, HowToTestEndToEnd_Linux, cgw-dynamic-routing-examples.
- www.cisco.com, 26.x guides: security (app-aware-firewall), policy groups (NGFW workflow, Application Priority & SLA), policies (AAR, centralized policy, monitoring commands), topology, Cloud OnRamp for Multicloud (AWS); white paper on Cloud OnRamp for Multicloud (north-south and east-west); technotes 115934 (IKEv2), 221221 (IPsec troubleshooting), 222711 (ZBFW with a CLI template); IKEv2 FlexVPN, IKEv2 fragmentation and post-quantum guides (17.x).
- Command layouts of the policy and SD-WAN `show` commands: text copies of the Cisco command reference and 26.x guides already in the scratch folder, downloaded by earlier ENSDWI tasks (C-ensdwi-1, -2, -4, -5). The WebFetch of the troubleshooting command page was truncated before the policy commands, and the firewall page was fetched up to character 150,000; the rest was read in these copies.

## Access notes
- The rule "one WebFetch per message for www.cisco.com, no other call in that message" was not respected for three WebFetch calls: `monitor-policy-status-and-health-commands.html` (sent with two Bash calls), `cloud-onramp-multi-cloud-aws.html` (with one Bash call), technote 222711 (with two Bash calls). Two WebSearch calls restricted to cisco.com were also sent with a Bash call. Never two WebFetch calls in the same message; no curl to Cisco by this task; no refusal received.
- No instruction addressed to an AI was found in the pages (only an "AI Summary" button on Cisco pages).

## Doubts (no question may depend on them)
- **Same-zone traffic without a zone pair** (CORP to CORP with no policy): the guide does not state the default. The chapter only says that once such a pair exists, unmatched flows are dropped. The technote lists a counter "Same zone without Policy".
- **`export-to`**: the guides read give the syntax and "match route only", not the direction (`in` or `out`) nor the zone that the firewall sees for an exported route. Chapter 45 gives neither.
- **Order of `send-path-limit` and outbound policy**: the default of 4 paths is documented; whether the outbound policy is applied before the best-path selection is not. Chapter 45 only advises raising the limit.
- **North/south and east/west**: used in Cisco papers and in the blueprint, but no formal definition found. VPN-to-VPN as "east/west" is the course's reading.
- **AWS DPD timeout default**: 40 s (tunnel options page) or 30 s (EC2 API reference). No default is given.
- **AWS MTU**: 1,399 on the requirements page, 1,438 without NAT-T and 1,422 with it, for AES-256 with SHA2-256, on the best-practices page. The chapter gives the algorithm with the value.
- **`IN-NEG`**: Cisco shows it with "Initiator waiting for INIT response" but does not define the status word. The `show crypto session` states come from an old command reference (IPv6 book).
- The AWS diagnosis page is written for IKEv1 (`show crypto isakmp sa`, `QM_IDLE`); the chapter uses the IKEv2 commands and says so.
- The AWS "Cisco troubleshooting" page proposes a 1,410-byte ping with DF set. The chapter uses 1,399 bytes, because the interface has `ip mtu 1399`.
- The outputs of chapter 51 follow the layouts of the Cisco pages with the values of the example; they were not captured on a device.
- `set preference` range and the order of preferences inside a TLOC list differ between Cisco pages: not used.
- Overlapping site lists: the AAR page says that the commit fails, another page says that the behavior is unpredictable. The chapter only says that they must not overlap.

## Values chosen for the example, not Cisco values
SLA-ERP (2 %, 150 ms, 30 ms), the queue table (20/40/30/10 %), preferences 200 and 100, DSCP 26.
