# QZ-ccna-auto-61-addressing-vlans-routes — report

File: `content/ccna-auto/quizzes/61-addressing-vlans-routes.yaml`, 10 questions (`ccnaauto-qz-61-01` to `-10`), English only.
Check: `npx tsx factory/check-quiz.ts ccna-auto 61-addressing-vlans-routes` → 0 problem(s), 0 warning(s) (run before and after the candidate reread).

## Layout

| # | Objective | Diff. | Type | Decision tested |
|---|---|---|---|---|
| 1 | 6.2.1 | 1 | single | `169.254.0.0/16` = link-local, DHCP did not answer |
| 2 | 6.1.1 | 1 | single | Valid 48-bit MAC among notations (byte count, hex digits) |
| 3 | 6.1.1 | 2 | single | Default trunk: all VLANs allowed, native VLAN 1 untagged |
| 4 | 6.2.1 | 2 | single | IPv6 shortening (`::` once, leading zeros only) |
| 5 | 6.2.1 | 2 | single | Same prefix from static and OSPF: lower AD installed |
| 6 | 6.1.1 | 3 | ordering | Inter-VLAN path through SVIs (ARP for gateway, routing, frame rewrite) |
| 7 | 6.2.1 | 3 | dragdrop | Classify addresses against a /20 given as a dotted mask (reuse) |
| 8 | 6.2.1 | 3 | single | `ip_interface().network`, `num_addresses`, `hosts()` on /25, /31, /32 |
| 9 | 6.1.1 | 3 | multi (3 of 6) | Allowed VLAN lists differing at the two trunk ends; hairpin inter-VLAN routing |
| 10 | 6.2.1 | 3 | multi (2 of 5) | AI-assistant subnet plan: overlap and off-subnet gateway among plausible non-problems |

All subnet arithmetic and the Python output of Q8 were checked by running Python 3.13 `ipaddress`.

## Sources fetched

docs.python.org `ipaddress` (hosts() on /31 and /32, ip_interface, strict), Cisco "Configure Route Selection for Routers" (AD 0/1/110, lowest AD installed, longest match among installed routes), Cisco "Configure IP Addresses and Unique Subnets for New Users", Catalyst 9300 17.12 "Configuring VLAN Trunks" (all VLANs 1–4094 allowed by default, removed VLANs do not pass, native VLAN untagged, VLAN 1 default) and "Configuring VLANs", RFC 3927, RFC 4291 §2.2, RFC 9542, RFC 826.

## Doubts and notes

- Overlap with the mock exam, kept deliberately different but worth a look: Q7 uses the same "usable host?" arithmetic as `ccnaauto-6a-valid-hosts-22` (different prefix, dotted mask, four categories, `.0`/`.255` traps); Q10 contains an off-subnet gateway as in `ccnaauto-6a-gateway-off-subnet`, combined with overlap detection across a plan.
- Q6 assumes the switch already has the server's ARP entry, to avoid the question of whether the triggering packet is dropped while ARP resolves.
- Q4 relies on "only leading zeros can be dropped"; the chapter shows shortened addresses but does not state this rule explicitly (RFC 4291 §2.2 does). Suggest adding one sentence to the chapter.
- Q9's exhibit is a site summary in text, not device output.
- Chapter: the statement "Trunk ports are not listed in `show vlan brief`" could not be verified on the fetched Catalyst 9300 pages (no sample output there); not used in the quiz. The pages also say an access port assigned to a VLAN that does not exist creates it; not in the chapter, not used.
- No error found in the chapter or the mock-exam questions read.
