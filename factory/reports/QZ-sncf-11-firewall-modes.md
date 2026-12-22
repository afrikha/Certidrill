# QZ-sncf-11-firewall-modes — quiz report (2026-12-22)

10 questions in `content/sncf/quizzes/11-firewall-modes.yaml`: 7 single (01–05, 07, 09), 1 dragdrop (06), 2 multi (08, 10). Objective 1.1.1: 02, 04, 08, 09. Objective 1.1.2: 01, 03, 05, 06, 07, 10. `check-quiz.ts sncf 11-firewall-modes`: 0 problem(s), 0 warning(s).

## Sources

Read with WebFetch on 2026-12-22, one call to www.cisco.com per message, no refusal. WebFetch returns answers written by a small model with short quotes, not the page.

- Device Configuration Guide 10.x: `get-started-tfw`, `interfaces-settings-ifcs-firewall` (three parts), `network-policies-nat` (first part), `routing-static`.
- Threat Defense command reference: `s_2` (`show bridge-group`), `s_4` (`show firewall`). `s_5` was read by mistake and isn't cited.

## Doubts and unverified facts

- 03: the Cisco sample shows `show bridge-group` without a number. The quiz uses `show bridge-group 1` (syntax confirmed) and leaves out the two global lines. That these lines are absent with a number wasn't seen. That "Management System IP Address" is the BVI address comes from the chapter.
- 07: the layout of `show arp-inspection` comes from the mock-exam question `sncf-1a-tr-arp-inspection-flood`; it wasn't read again.
- 09: the page says that regular interfaces of a routed device support dynamic routing and VPN. That hosts behind a named BVI can use a VPN terminated on a routed interface is deduced from this; no page says it in one sentence.
- 10: follows the Cisco example of NAT in transparent mode (route to the mapped address on the upstream router toward the address of the firewall, static route on the firewall for a remote real network). The failure through the default route is deduced from it.
- Points listed as unsettled in `cisco8-pipeline.md` (EtherChannel members, non-IP traffic other than ARP): no question depends on them.

## Chapter to complete / correct

Chapter `content/sncf/course/chapters/11-firewall-modes.en.md`. No error found; facts to add.

1. Sentence: "NAT, when the endpoint is at least one hop away." Add that the upstream router also needs a static route to the mapped addresses, toward the BVI address, when they aren't in the connected subnet (used by 10). Source: https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/device-config/100/management-center-device-config-10-0/network-policies-nat.html
2. Sentence: "It is not a next hop for users." Make it precise: correct for the hosts, but the BVI address is the next hop of the upstream router for NAT mapped addresses. Same source as 1.
3. Sentence: "it sends an ARP request or a ping to locate the destination, and the **original packet is dropped**." Add which one: ARP request if the destination is directly connected, ping if it is remote. Source: https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/device-config/100/management-center-device-config-10-0/interfaces-settings-ifcs-firewall.html
4. Sentence: "If you turn off **Enable MAC Learning** without adding static entries, no traffic passes." Add that a static ARP entry automatically creates a static MAC entry. Same source as 3.
5. Sentence: "The device still uses a route lookup for:" (list). Add the keepalives that the device originates for connections handled by the SSL policy. Source: https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/device-config/100/management-center-device-config-10-0/get-started-tfw.html

## Mock-exam question to correct

- `sncf-1a-tr-mac-learning-disabled`: option a, "Static ARP entries for the hosts of the bridge group", is marked wrong. The guide (source of point 3) says that a static ARP entry automatically adds a static MAC entry, so this option can be defended. Replace it with another distractor. The quiz avoids this point.
