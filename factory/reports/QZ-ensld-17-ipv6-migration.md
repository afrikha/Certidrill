# QZ-ensld-17-ipv6-migration — report

File: `content/ensld/quizzes/17-ipv6-migration.yaml`. 10 questions, English only.
Objectives: 1.6.1 (02, 04, 06, 08), 1.6.2 (01, 05, 10), 1.6.3 (03, 07, 09).
Types: 7 single, 1 ordering (07), 1 multi (08), 1 dragdrop (09). Difficulty: 1, 1, 2, 2, 2, then 3 for 06 to 10. Correct letters of the singles: a 1, b 2, c 2, d 2.
`npx tsx factory/check-quiz.ts ensld 17-ipv6-migration`: 0 problem(s), 0 warning(s).

## Overlap with the mock exam

The 27 bank questions on 1.6.1, 1.6.2 and 1.6.3 (`ensld-1d-ds-*`, `ovl-*`, `xl-*`) were read first. The nearest pairs:

- 03 and `xl-which-apps-fail`: the bank uses an IPv4 literal and an external resolver; the quiz uses DNSSEC validation on the host.
- 05 and `ds-hidden-ipv6-failure`: removing the AAAA record is a wrong option there (the need is detection) and the right one here (the need is a rollback).
- 07 and `xl-ipv6-mostly`: the bank asks which design to choose; the quiz asks for the order of the migration.
- 08 and `ovl-gre-mtu-value`: the bank asks for one MTU value; the quiz compares five groups with the 1,280-byte minimum.
- 09 and `ds-dd-strategy`, `xl-stateless-two-ways`: target 2 rests on the same mechanism as the second one. The static mapping (target 1) is a correct answer only in the quiz.
- 10 and `xl-well-known-prefix`: the prefix error is one of three faults in the quiz, not the answer.

## Sources (fetched 2026-12-22)

- All pages were read with WebFetch, which returns extracts made by a small model, not the full text. www.cisco.com: one call per message, no refusal.
- RFC 4213, 6052, 6146, 6147, 6877, 7381, 7676, 7915, 8305, 8683, 8781, 8925 (the last pages of 6146, 7381 and 8683 were not read).
- Cisco IOS XE 17.x: Implementing Tunnels, GRE IPv6 Tunnels, Stateful Network Address Translation 64.
- draft-ietf-v6ops-6mops-16 (IPv6-mostly networks, in the RFC Editor queue, no RFC number): read to confirm the order of question 07, not used as a reference.
- The MTU values, the number of tunnels, the size of the /22 and the prefixes were recomputed with Python.

## Doubts

- 05: that removing the AAAA record is a rollback comes from the chapter. RFC 7381 describes only the addition of these records. The effect is deduced from RFC 8305 (the client uses the A addresses when there is no AAAA answer).
- 06: the Cisco page says that GRE over IPv6 delivers packets of other protocols and shows a tunnel with an IPv4 address. No page read describes this exact plant scenario.
- 07: the order "prefix in router advertisements, then option 108" is in the draft; translator first and renumbering last are deduced from the rules in the stem and from RFC 8925.
- 08: the 73 bytes of IPsec overhead are given as a fact of the exhibit. The real value depends on the algorithms and the mode, and it was not checked on a Cisco page.
- 10: the sight of the firewall on each side of the tunnel endpoint is deduced from the encapsulation. Not tested on a device.
- Not used, as the pipeline notes ask: ICMP and FTP with stateful NAT64, ULA or IPv4 preference.

## Chapter to complete / correct

Chapter `17-ipv6-migration`:

1. Section `translation-boundaries`, sentence: "Stateful NAT64 covers unicast TCP, UDP and ICMP. On IOS XE, multicast isn't supported, and protocols that carry addresses in their payload need a specific gateway function, not available for FTP." The IOS XE 17.x page says that only TCP and UDP are supported for header translation. For FTP it contradicts itself: the gateway function is "not supported" in the restrictions, then "automatically enabled when Stateful NAT64 is enabled". Say that ICMP comes from RFC 6146, and remove "not available for FTP". Source: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-addressing/b-ip-addressing/m_iadnat-stateful-nat64.html
2. Same section, sentence: "It works for client-to-server traffic only." Complete it: the server must have a global IPv4 address, and inbound and peer-to-peer IPv4 connections aren't supported (question 06). Source: https://www.rfc-editor.org/rfc/rfc6877.html
3. Same section, sentence: "A client that validates signatures itself rejects a synthesized record." Complete it with the solution: the client learns the NAT64 prefix and synthesizes the address itself (question 03). Source: https://www.rfc-editor.org/rfc/rfc6147.html
4. Section `tunnel-options`, table row "GRE | Point-to-point | Few stable sites; IPv6 with a routing protocol and other protocols | Configuration per pair". Add that GRE can also use IPv6 as transport and carry IPv4. The table names no tunnel for the case "IPv4 only in the ends, IPv6 only in the middle" of the first section (question 06). Source: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_ir-gre-ipv6-tunls-xe.html
5. Same section, sentence: "Set the tunnel MTU explicitly (never below 1,280), adjust the TCP MSS and permit the message." Add the consequence: if the path MTU minus the headers is below 1,280, the encapsulation doesn't fit without fragmentation of the outer packets (question 08). Source: https://www.rfc-editor.org/rfc/rfc7676.html
6. Section `ipv6-only-access`, table row "Mixed devices | **IPv6-mostly** ...". Add the order: NAT64, then its prefix in router advertisements (RFC 8781), then option 108, and the smaller IPv4 subnet last. A host that already holds a lease keeps it for the time being (question 07). Sources: https://www.rfc-editor.org/rfc/rfc8781.html and https://www.rfc-editor.org/rfc/rfc8925.html
7. Section `dual-stack-design`, sentence: "A broken IPv6 path is therefore partly hidden from users, and must be found by monitoring." Add that Happy Eyeballs acts only while the connection is being established, so a path that fails afterwards isn't hidden (question 05). Source: https://www.rfc-editor.org/rfc/rfc8305.html

No error noticed in the 27 mock-exam questions. They were read to avoid repetition; their facts were not checked again one by one.
