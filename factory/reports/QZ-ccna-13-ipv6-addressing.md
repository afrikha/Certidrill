# QZ-ccna-13-ipv6-addressing — report

Quiz: `content/ccna/quizzes/13-ipv6-addressing.yaml` (10 questions, all 1.4.1). `npx tsx factory/check-quiz.ts ccna 13-ipv6-addressing`: 0 problem(s), 0 warning(s).

Types: 1–4 single, 5 multi, 6 ordering, 7 single, 8 single, 9 multi (choose three), 10 dragdrop.

## Pages fetched (2026-12-07)
- RFC 4291 (solicited-node format, FF02::2 all-routers, routers must recognize it, modified EUI-64 in Appendix A).
- RFC 4862 (tentative address; join all-nodes and solicited-node groups before the NS; NS from :: to the solicited-node group; address assigned when no answer arrives within RetransTimer).
- RFC 6164 (routers MUST support /127 on inter-router links).
- Cisco IOS IPv6 Command Reference, ipv6 a to ipv6 g (`autoconfig`, `eui-64`, `link-local` overrides the automatic address, multiple addresses, `dhcp`).
- Cisco IOS IPv6 Command Reference, ipv6 mo to ipv6 ospf da (`ipv6 nd dad attempts`: a duplicate link-local address disables IPv6 processing on the interface; a duplicate global address is not used).
- IPv6 Addressing and Basic Connectivity (ASR 1000, IOS XE 16 guide): `eui-64`, `ipv6 enable`, `ipv6 unicast-routing`, one link-local per interface.

## Doubts and unverified points
- Q2: RFC 4291 requires routers to recognize FF02::2, and Cisco's sample output shows it on a routing interface; no fetched Cisco page says explicitly that IOS XE joins FF02::2 only with `ipv6 unicast-routing` (the chapter says so).
- Q8: the Cisco reference shows the message as `%IPV6-4-DUPLICATE: Duplicate address FE80::1 on Ethernet0`; IOS XE may log it as `%IPV6_ND-4-DUPLICATE`, so the stem only says "a duplicate address message". RFC 4862 says IP SHOULD be disabled only for a hardware-derived link-local duplicate; Cisco disables IPv6 for any duplicate link-local address, which is what the quiz relies on.
- Q5 assumes `ipv6 address autoconfig` works on a router interface (the command reference describes it as "the device"; mock ccna-1c-wan-autoconfig-default relies on the same).
- Arithmetic checked: Q3 low-order 24 bits 4d:91a6 → FF02::1:FF4D:91A6; Q4 MAC 0050.56a1.7c02 → 250:56ff:fea1:7c02; Q9 MAC a8b4.5610.0c3e → aab4:56ff:fe10:c3e; Q7 ::2/127 holds ::2–::3, ::1/127 holds ::0–::1; Q10 /52, /56, /60 ranges on the fourth group.

## Mock-exam overlap
1.4.1 has 50 mock questions. The quiz uses decisions the bank does not test: /127 (RFC 6164), FF02::2, solicited-node calculation, gateway ::1 against an EUI-64 router address, the internal steps of DAD, a /127 mismatch, a duplicate link-local address on one link (the complement of ccna-1c-ll-same-on-two-ints), and matching addresses to /52–/60 blocks. Q9 combines EUI-64, several global addresses and a manual link-local address; ccna-1c-multiple-gua and ccna-1c-eui64-gua-calc each test one of these.

## Chapter and mock exam
- The chapter says: "Cisco notes that its DAD does not verify the uniqueness of global addresses generated from 64-bit interface identifiers." This was not in the part of the command reference that was read (first 100,000 characters); not checked further.
- The chapter attributes the disabling of IPv6 after a duplicate link-local address to RFC 4862 without qualification; the RFC limits it to hardware-derived interface IDs (SHOULD), and the general behaviour is Cisco's. This is a minor nuance.
- Basic-connectivity references in the bank and this quiz point to an IOS XE 16 ASR 1000 guide; a current IOS XE 17 or 26 equivalent would be better.
