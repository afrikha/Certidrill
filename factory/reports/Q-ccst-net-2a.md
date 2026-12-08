# Q-ccst-net-2a: questions for CCST Networking, addressing, objectives 2.1.1 and 2.2.1 (EN + FR), 2026-12-08

## Output
- 44 files in `content/ccst-net/questions/addressing/ccstnet-2a-*.yaml`, all `status: draft`, English and French.
- 2.1.1: 22 questions (16 single, 3 multi, 2 dragdrop, 1 ordering). 2.2.1: 22 questions (16 single, 4 multi, 1 dragdrop, 1 ordering).
- Batch totals: single 32, multi 7, dragdrop 3, ordering 2. Difficulty: 15 easy, 23 medium, 6 hard (34 / 52 / 14 %).
- 14 questions (32 %) have exhibits: Windows `ipconfig` (6), Linux `ip -4 addr show` (2), a home router WAN status page, a camera settings page, a subnet calculator result, a ticket, an inventory sheet, and a topology written as text. There is no IOS `show` output: `show ip nat translations` is not among the 5.5 commands, so I left it out.
- No scoring NOTE sentence. Multi stems end with "(Choose two.)" / « (Choisissez deux réponses.) ».
- Checks:
  - `CERT=ccst-net npx tsx factory/validate.ts --prefix ccstnet-2a-` gives 44 files, 0 problem(s).
  - `npm run content:validate -- --cert ccst-net --prefix ccstnet-2a-` gives 0 problem(s), 0 warning(s).
- I checked existing stems first: `content/ccst-net/questions/` was empty when I started. The sibling batch 2b covers IPv6 (2.3.1) only.

## What is tested (one decision per question)
- **2.1.1.** Questions cover:
  - RFC 1918 ranges: the 172.16/12 boundary, the /12 prefix, the largest block, and why private traffic fails without NAT.
  - Address classes: the first octet of class B, the default mask of class C, and D/E addresses that cannot be host addresses.
  - Classless mask vs class.
  - APIPA is not RFC 1918.
  - CGNAT shared space 100.64.0.0/10.
  - Why "what is my IP" differs from ipconfig.
  - PAT: telling sessions apart by port, and its consequences.
  - NAT types: static NAT for a server with a dedicated public address, port forwarding with a single public address, static NAT being one to one, and an exhausted dynamic NAT pool.
  - Where NAT runs.
  - Cisco inside/outside local/global terms.
  - The PAT packet flow (ordering).
- **2.2.1.** Questions cover:
  - Network and host portions.
  - Usable hosts for /28.
  - Network address for /27, broadcast address for /29 (mask given dotted), and last usable address for /22.
  - Same subnet or not, and the gateway outside the subnet.
  - Mask sizing for 50 hosts, and /30 for a point-to-point link.
  - Reading a subnet calculator result (a valid host address ending in .0 in a /22), and calculator values for a /16.
  - Borrowed bits (/27 from a /24), and an invalid non-contiguous mask.
  - Prefix-to-mask matching.
  - The manual method (ordering).
  - Broadcast domains: a router stops broadcasts, counting domains, a VLAN as a broadcast domain, DHCP Discover not crossing a router, which devices forward broadcasts, and the benefits of smaller subnets.

## Sources fetched (2026-12-08) and used as references
- Cisco "Configure IP Addresses and Unique Subnets for New Users" (13788-3): classes and default masks, masks and slash notation, the 2^n host count excluding all-zeros and all-ones, worked examples, /31 and subnet zero.
- Cisco "Use Local and Global NAT Terms" (4606-8): definitions of the four terms.
- Cisco "Configure Network Address Translation" (13772-12): static, dynamic and overload; dynamic entries created by inside hosts and freed after an idle period; static NAT for servers; inside and outside interfaces.
- RFC 1918, RFC 3022 (Basic NAT pool limit, NAPT ports, sessions mostly outbound, static mappings for inbound), RFC 6598 (100.64.0.0/10), RFC 4632 (classless, prefix table), RFC 6890 (special-purpose registry: loopback, link local, 240.0.0.0/4 reserved), RFC 919 (limited broadcast is not forwarded by gateways).
- Catalyst 9300 IOS XE 17.12 "Configuring VLANs": broadcasts are flooded only within the VLAN, and traffic between VLANs must be routed.

## Doubts and points not verified on a fetched page
- **Class A range.** The Cisco page gives class A as 1–127. The course and these questions say 1–126 for hosts, with 127 kept for loopback. No question depends on whether 127 counts as class A.
- **Class D as multicast (224–239).** This is from standard knowledge. RFC 6890 does not list 224.0.0.0/4, and the Cisco page only calls D and E "reserved". It is used in `m-not-host-unicast` and in the explanations.
- **APIPA.** "Windows assigns 169.254.x.x when no DHCP server answers", and the label "Autoconfiguration IPv4 Address", are from the course chapter and standard knowledge. RFC 3927 was not fetched, and RFC 6890 only names the block "Link Local".
- **Exhibit formats written from known formats, not copied from a fetched sample:**
  - Windows `ipconfig`, in the same format as the course chapter.
  - Linux `ip -4 addr show`.
  - The router status page, camera page and calculator output, which are generic and not tied to any product.
- **DHCP relay.** The DHCP question's explanation names the fix as "DHCP relay on R1" with no command. The fact that relay is needed is standard knowledge, not fetched.
- **/30 point-to-point question.** /31 is left out of the options, and the explanation says Cisco devices also support /31.
- **/27 subnet count.** The stem says all subnets are used, including the first and the last, so no answer depends on the legacy subnet-zero rule.
- **Documentation addresses.** Public addresses in scenarios are documentation addresses (RFC 5737, not fetched; the ranges are listed in RFC 6890). Classification questions use real public ranges such as 172.32.x, 192.169.x and 11.x, but only as items to classify, never as hosts in a scenario.
