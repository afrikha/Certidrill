# QZ-cbrcor-24: end-of-chapter quiz, CBRCOR chapter `24-segmentation-network-controls` (2026-12-22)

10 questions, `cbrcor-qz-24-01` to `-10`: 2.8.1 = 5 (01, 03, 06, 09, 10), 2.9.1 = 5 (02, 04, 05, 07, 08). Types: single 6, multi 2, dragdrop 1, ordering 1. The correct answer is the longest option in 0 of 6 single questions. Check: `npx tsx factory/check-quiz.ts cbrcor 24-segmentation-network-controls` gives 0 problem, 0 warning.

## Sources read

- Cisco, one WebFetch per message, read through extracts returned by the tool, not in full: Harden IOS Devices; Catalyst 9300 chapters on 802.1X (17.18), TrustSec overview (17.18) and dynamic ARP inspection (17.15); Operate and Troubleshoot DHCP Snooping; Troubleshoot DHCP in Enterprise Networks.
- PDF text read in part: CISA microsegmentation Part One, NIST SP 800-41 Rev. 1, NIST SP 800-215, PCI SSC scoping and segmentation guidance. The NIST landing pages are cited. No site refused access.

## Overlap with the mock exam

The 25 questions `cbrcor-2b-seg-*` and `cbrcor-2b-net-*` were read first. Nearest pairs, with the difference:

- 06 and `seg-match-design`: here the enforcement approach follows from the constraints of each system; there, terms are matched with definitions.
- 08 and `net-static-printer-arp` / `net-second-dhcp-server`: here the order of a deployment without interruption, not one repair.
- 09 and `seg-reported-violations`: here an existing rule set with an expired date, a zero counter and an open rule.
- 10 and `seg-pci-out-of-scope`: here a path through several zones, and the direction of the sessions.

## Choices and doubts

- 08 (ordering): the Cisco page enables DHCP snooping first and trusts the uplink next. The quiz puts the trust first because the stem forbids any interruption, and ports are untrusted by default. The order is a deduction from these two facts. No page read gives this order.
- 08: that an ARP packet without a binding and without an ARP list entry is dropped is deduced from the page, and agrees with the chapter.
- 04: the log line follows the layout used in the chapter. The need for the DHCP entry comes from the chapter and from the packet format on the Cisco page; that page has no example of an access list that blocks DHCP.
- 05: that SNMP communities and Telnet are readable on the path: the Cisco page calls Telnet clear text and says that only `priv` encrypts. No sentence on the community itself was found in the extracts.
- 06: "a private VLAN blocks everything or nothing at Layer 2" is a deduction from the description of isolated and community ports.
- 10: the PCI guidance dates from December 2016 (PCI DSS v3.2). It supports the principle (no access to the CDE through another system). The rule "a zone is compromised as soon as a session can be opened to it" is an assumption stated in the stem.
- 07 and 09: rule tables, hit counts and comments are composed for the questions, not the output of a product.

## Chapter to complete / correct

No contradiction found with the chapter or with the mock-exam questions of 2.8.1 and 2.9.1. Points worth adding to `24-segmentation-network-controls`:

- Section `filtering-controls`, table, row "Stateless ACL", limit "Doesn't follow sessions or see content": add below the table "A stateless line that permits replies from a server also permits a new session that uses the same ports; a stateful firewall accepts only packets of a session in its table." (https://csrc.nist.gov/pubs/sp/800/41/r1/final, section 2.1.2; question 07)
- Section `device-hardening`, table, row "Management", "SNMPv3 with `priv`": add "(`auth` authenticates the packets but doesn't encrypt them)". (https://www.cisco.com/c/en/us/support/docs/ip/access-lists/13608-21.html; question 05)
- Section `policy-exhibit`, "Line 10 lets clients request an address.": add "The source is `any` because a client without an address sends from 0.0.0.0." (https://www.cisco.com/c/en/us/support/docs/ip/dynamic-address-allocation-resolution/27470-100.html; question 04)
- Section `applying-segmentation`, after "A jump server or a patch server that connects to the CDE is therefore in scope.": add "Check indirect paths too: a shared service that both zones use must not give access from one to the other." (https://listings.pcisecuritystandards.org/documents/Guidance-PCI-DSS-Scoping-and-Segmentation_v1.pdf, sections 3.1 and 4.1; question 10)
