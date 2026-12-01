# QZ-gcp-pcne-65-network-appliances — report

File: `content/gcp-pcne/quizzes/65-network-appliances.yaml` (10 questions, 2 multi in positions 6–10). Check: `npx tsx factory/check-quiz.ts gcp-pcne 65-network-appliances` → 0 problem(s), 0 warning(s).

Objectives: 6.4.1 (Q1, Q7), 6.4.2 (Q2, Q6), 6.4.3 (Q3, Q8), 6.4.4 (Q5, Q9), 6.4.5 (Q4, Q10).

## Pages fetched (2026-12-01)
- docs.cloud.google.com/vpc/docs/multiple-interfaces-concepts (Multiple network interfaces)
- docs.cloud.google.com/load-balancing/docs/internal/ilb-next-hop-overview (Internal passthrough Network Load Balancers as next hops)
- docs.cloud.google.com/vpc/docs/policy-based-routes (Policy-based routes)
- docs.cloud.google.com/network-security-integration/docs/out-of-band/out-of-band-integration-overview (Out-of-band integration overview)
- docs.cloud.google.com/vpc/docs/packet-mirroring (Packet Mirroring)

## Chapter issues
- **Wrong: `L3_DEFAULT` next hop.** The ILB-next-hop page says forwarding rules that use the `L3_DEFAULT` protocol (or a shared IP) are not supported as next hops and that traffic sent to them is silently dropped. The chapter's section "Internal passthrough Network Load Balancer as next hop" says forwarding rules use "the protocol the design needs (`L3_DEFAULT` on the backend service handles TCP, UDP and other IP protocols)", and its `gcloud compute forwarding-rules create ngfw-trust-fr ... --ip-protocol=L3_DEFAULT` example is the configuration the docs say fails. Fix with a TCP and/or UDP forwarding rule (and the matching backend service protocol). Q6 uses this as a distractor.
- **Health check ranges.** The chapter lists 35.191.0.0/16 and 130.211.0.0/22; the current Health checks overview lists only 35.191.0.0/16 (IPv6 2600:2d00:1:b029::/64) for internal passthrough NLBs (see the 62 report).
- **ILB next hop details worth adding:** symmetric hashing supports TCP and UDP with `CLIENT_IP`, `CLIENT_IP_PROTO` or `CLIENT_IP_PORT_PROTO` (not `CLIENT_IP_NO_DESTINATION`); both load balancers need the same affinity, connection tracking, idle timeout and failover settings; if all backends fail the route stays and traffic is still sent; GKE node backends are not supported; next hop by IP works for a forwarding rule in a peered VPC.
- **Policy-based routes details worth adding:** no port matching; routes can't be updated (delete and recreate); the all-resources scope also covers Cloud VPN tunnels; only VLAN attachments on Dataplane v2 support them; the forwarding rule needs a dedicated (non-shared) IP. The chapter's `--next-hop-other-routes=DEFAULT_ROUTING` flag matches the SWP next hop page wording.
- **NSI out-of-band:** chapter matches the page (endpoint group association required, one association per VPC, ingress firewall first then mirroring, egress mirroring first, Geneve UDP 6081, broker mode Preview, no source secure tags, no Firewall Rules Logging of mirrored packets). The page also says Google doesn't recommend mirroring on 3rd-generation and later machine families (slower packet processing); not in the chapter.
- **Packet Mirroring:** the page doesn't mention `--is-mirroring-collector` (the chapter's command uses it; not tested here) nor NSI-vs-VPC precedence ("NSI takes precedence" in the chapter is unverified). Duplicate copies when two mirrored VMs talk to each other (Q10) is on the page but not in the chapter.
- **Multiple interfaces:** max vNICs table in the chapter matches; the page doesn't give the launch stage of Dynamic NICs; additional vNICs in one network require nic0 to be in that network too (chapter says NICs "normally" attach to different networks).

## Unverified facts used
- Q7: that the Compute Engine internal DNS name of the VM is not usable from `mgmt-vpc` follows from "records only for nic0's primary internal IPv4 address"; the private-zone fix is standard Cloud DNS behaviour, not checked on a fetched Cloud DNS page.
- Q4 distractor d: that Compute Network Viewer lacks the permission to use a collector is from role naming, not a fetched page.
