# QZ-ccna-auto-62-network-components-planes — report

File: `content/ccna-auto/quizzes/62-network-components-planes.yaml`, 10 questions (`ccnaauto-qz-62-01` to `-10`), English only.
Check: `npx tsx factory/check-quiz.ts ccna-auto 62-network-components-planes` → 0 problem(s), 0 warning(s) (run before and after the candidate reread).

## Layout

| # | Objective | Difficulty | Type | Decision tested |
|---|---|---|---|---|
| 1 | 6.5.1 | 1 | single | Northbound (app to controller) vs southbound (controller to devices) |
| 2 | 6.4.1 | 1 | single | Diagram label `Te1/1/2` on a Catalyst 9300 stack (member/module/port, module 1 = uplinks) |
| 3 | 6.3.1 | 2 | single | Weighted round robin for a fixed 2:1 capacity ratio |
| 4 | 6.5.1 | 2 | single | Meraki devices that lose the cloud keep forwarding with their last known configuration |
| 5 | 6.3.1 | 2 | multi (2 of 5) | Edge router functions (routing between networks, NAT) vs switch / load balancer |
| 6 | 6.5.1 | 3 | single + AI-assistant exhibit | CoPP does not police transit traffic (flood to a server behind the switch) |
| 7 | 6.4.1 | 3 | dragdrop | Addresses and ports at each hop with firewall static NAT and load-balancer client NAT |
| 8 | 6.3.1 | 3 | single + config exhibit | Stateless router ACL drops the replies of outbound HTTPS (vs stateful firewall) |
| 9 | 6.5.1 | 3 | dragdrop (reuse) | Plane depends on the device: BGP/RESTCONF are data plane on a transit router |
| 10 | 6.4.1 | 3 | multi (2 of 5) + exhibit | Internal firewall must permit the LB's client-NAT source and the health-check port |

All decisions differ from the mock-exam questions of 6.3.1, 6.4.1 and 6.5.1 (`content/ccna-auto/questions/network/ccnaauto-6a-*`, `ccnaauto-6b-*`), which I read first: e.g. the mock CoPP items test deletion/direction (here: transit scope), the mock stateful-firewall item tests that no return rule is needed (here: a stateless ACL does need one), the mock host-firewall item tests one port (here: two combined faults on an intermediate firewall).

## Sources fetched (2026-12-08)

- Harden IOS Devices (13608-21) — plane definitions; data plane excludes traffic sent to the device.
- Catalyst 9300 17.12 Configuring Control Plane Policing — CPU-bound traffic only, ingress only, no user-defined class maps, `system-cpp-policy` cannot be deleted.
- Catalyst 9300 17.12 Configuring Interface Characteristics — type, stack member, module (0 downlink, 1 uplink), port.
- Software-Defined Networking (SDN) Definition — northbound/southbound APIs.
- Meraki Cloud Architecture — user data not through the cloud; last known configuration on cloud loss.
- Cisco IOS SLB — Information About Cisco IOS SLB — weighted round robin, probes, server NAT, client NAT.
- Configure Commonly Used IP ACLs — implicit deny, numbered extended ACL syntax, `established` for return traffic.
- What Is a Firewall? — stateful inspection tracks connections.
- What is a Switch vs a Router? and the IOS XE 17.x NAT configuration guide — router role, NAT at the edge, static NAT.

## Doubts and points to review

- Q8: no fetched page says in so many words that an extended ACL is "stateless"; the claim rests on the ACL tech note (each packet compared with the entries, implicit deny, `established` keyword needed to let replies of inside-initiated TCP sessions in) and the firewall page (stateful inspection tracks connections). Standard networking knowledge, but flagged.
- Q8 uses a numbered extended ACL (`access-list 110 ...`, `ip access-group 110 in`) because that is the syntax shown on the fetched page; I did not fetch a page for named ACL syntax.
- Q4: the Meraki page calls its cloud an "out of band control plane" that separates management data from user data, while the chapter (and Q4's explanation) treat the Meraki dashboard as centralizing the management plane. The question avoids naming the plane, but the chapter's wording and Meraki's differ; a reviewer may want a sentence in the chapter.
- Q3 and Q7/Q10 rely on the Cisco IOS SLB guide (a legacy IOS feature) for generic load-balancer concepts (weighted round robin, client NAT, probes). No product is the correct answer; the concepts are vendor-neutral. The mock bank uses the same page.
- Q6/Q9 cite the 17.12 Catalyst 9300 CoPP guide (not the newest release); the facts used (ingress only, CPU-bound traffic, no user-defined classes since 16.8.1a) are stated there. The page contradicts itself slightly on whether system-defined classes can be "modified" (police rates can be changed); the question does not depend on that point.
- Chapter: no error found. Small gap: the chapter does not mention load-balancer client NAT (source NAT), which Q7 and Q10 state explicitly in their exhibits; the mock item `ccnaauto-6b-topo-server-port-from-lb` relies on the same behaviour.
