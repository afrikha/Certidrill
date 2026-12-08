# Q-ccna-auto-6b — CCNA Automation questions, domain `network` (6.4.1, 6.5.1, 6.6.1)

54 standalone questions in `content/ccna-auto/questions/network/`, prefix `ccnaauto-6b-`, English only, `status: draft`.

| Objective | Count | single | multi | dragdrop | ordering | easy / medium / hard |
|---|---|---|---|---|---|---|
| 6.4.1 (topology diagrams) | 18 | 13 | 3 | 1 | 1 | 5 / 9 / 4 |
| 6.5.1 (planes) | 18 | 13 | 3 | 2 | 0 | 5 / 9 / 4 |
| 6.6.1 (DHCP, DNS, NAT, SNMP, NTP) | 18 | 13 | 3 | 1 | 1 | 6 / 9 / 3 |
| Total | 54 | 39 | 9 | 4 | 2 | 16 / 27 / 11 |

Exhibits (`text` blocks: topology diagrams in text, firewall policies, load-balancer status, assistant answers, OSPF syslog line, monitoring summary, `nslookup` output, zone record, `show ip nat translations`) in 22 questions; 16 of them are in 6.4.1, whose topic is reading diagrams. Correct single positions: a 9, b 9, c 10, d 11. No NOTE sentence (all or nothing).

Check: `CERT=ccna-auto npx tsx factory/validate.ts --prefix ccnaauto-6b-` gives `54 files, 0 problem(s)`; `npm run content:validate -- --cert ccna-auto --prefix ccnaauto-6b-` gives 0 problems, 0 warnings.

## Sources fetched (2026-12-08)

- Cisco IOS XE 17.x NAT guide ("Configuring NAT for IP Address Conservation"): inside/outside local/global definitions, static vs dynamic, PAT keeps port numbers to tell connections apart, dynamic translations created by the inside host's first packet, static translation for inbound access.
- Catalyst 9300 17.12 SNMP guide: manager/agent/MIB, get, get-next, get-bulk (v2+), set, traps not acknowledged, informs acknowledged (not in v1), UDP 161 polling and UDP 162 notifications, v1/v2c communities without encryption, v3 noAuthNoPriv / authNoPriv / authPriv.
- Catalyst 9300 17.12 CoPP guide: the three planes as Cisco words them, CoPP protects the CPU, `system-cpp-policy` ingress only, policy map and system classes cannot be modified or deleted (policer rates can), OSPF in the routing-control queue, ICMP/SSH/SNMP in the forus class.
- Catalyst 9300 17.12 "Administering the Device": NTP stratum, lowest stratum chosen, no synchronization to unsynchronized devices, NTP over UDP; DNS commands.
- Catalyst 9300 17.12 "Configuring Interface Characteristics": SVIs route between VLANs, interface naming (stack/module/port, uplink module 1, TenGigabitEthernet), port-channel interfaces.
- RFC 2131 (DORA, ports 67/68, server identifier in the broadcast DHCPREQUEST, unselected servers treat it as a decline, DHCPNAK/DECLINE/RELEASE, relay agent and giaddr), RFC 5905 (UDP 123, strata 1/2–15/16, poll in log2 seconds), RFC 1035 (A, NS, CNAME, PTR, MX, TXT, TTL, port 53 UDP and TCP, 512-byte UDP limit, TC/RD/RA/AA bits).
- "What Is a Firewall? - Cisco" (stateful inspection, rules on addresses, ports, protocols); Cisco IOS SLB guide "Information About Cisco IOS SLB" (virtual server, real servers in a farm, weighted round robin / least connections, sticky, probes, failed servers removed); "Software-Defined Networking (SDN) Definition - Cisco" (control plane abstracted from data forwarding, northbound/southbound APIs); IOS XE 17.17 programmability guide, NETCONF (SSH, default port 830) and RESTCONF (HTTPS, `restconf` + `ip http secure-server`, root `/restconf`).

## Doubts and choices

- **Load-balancer reference.** No current Cisco load-balancer product page was found; the questions cite the old Cisco IOS SLB guide for the concepts (VIP, pool, algorithms, probes). TLS termination on a load balancer (`topo-tls-offload-capture`, `topo-assistant-8080`) and source NAT by the load balancer (`topo-server-port-from-lb`, stated in the exhibit) are general knowledge, not on a fetched page.
- **`show ip nat translations` column layout** (`svc-nat-translations`): not visible in the fetched part of the NAT guide; layout copied from the CCNA bank (`ccna-4b-*` questions), which uses the same format.
- **From knowledge, not fetched**: AAAA record (RFC 3596) in the DNS drag-and-drop; DHCP gateway and DNS server options (RFC 2132) in `svc-dhcp-lease-params`; `ip helper-address`; Windows 169.254.0.0/16 autoconfiguration; `nslookup` NXDOMAIN output format; NXDOMAIN vs empty answer for a name with only AAAA; DNS client retry over TCP after TC; inbound interface ACL filtering OSPF hellos and the 40 s dead timer; static route not advertised by OSPF without redistribution.
- **Planes.** ARP was not used as a deciding detail (see C-ccna-auto-6 doubt 4). LACP, BGP and Spanning Tree are placed in the control plane, syslog and model-driven telemetry in the management plane (common classification; the CoPP page lists STP in the L2 control queue and BGP/OSPF in routing control).
- **CoPP question** (`plane-copp-purpose`): the stem asks only that OSPF stays up, because SSH, ICMP and SNMP share one CPU class on Catalyst 9300; RESTCONF's class was not checked.
- **Overlap with sibling batches**: 6a (6.3.1 components) may also have load balancer/firewall questions; the 6b questions test reading addresses and ports at each hop, not component definitions. 6c (6.7.1 ports, 6.8.1 NAT problems) may cover the SNMP 161/162 and NETCONF 830 ports; `svc-snmp-trap-port` and `topo-mgmt-fw-rules` use them in a topology or service context.
- Invented illustration values: addresses, ports, load-balancer status page, monitoring summary (not a real `show` output), assistant answers.
