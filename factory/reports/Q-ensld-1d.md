# Q-ensld-1d — QUESTIONS, ENSLD, domain `routing`, objectives 1.5.4, 1.5.5, 1.6.1, 1.6.2, 1.6.3

44 files `ensld-1d-*` in `content/ensld/questions/routing/`: 1.5.4: 9, 1.5.5: 8, 1.6.1: 9, 1.6.2: 9, 1.6.3: 9. `CERT=ensld npx tsx factory/validate.ts --prefix ensld-1d-`: 0 problem(s). `content:validate` with the same prefix: 0 problem, 0 warning.

- Types: single 31, multi 8, dragdrop 3, ordering 2 (target 32 / 7 / 3 / 2).
- Difficulty: easy 10, medium 23, hard 11.
- 14 questions have an exhibit.
- Correct letters of the 31 single questions: a 8, b 7, c 9, d 7. The correct option is never the longest one (three questions have options of equal length: values, requirement numbers, profile numbers).

## Sources

- RFCs: read as text on www.rfc-editor.org with `curl`. The references point to the `.html` edition of the same RFC.
- Cisco pages: read with WebFetch, whose answers are extracts made by a small model, not the page itself. No page refused access. Four guessed URLs answered 404; the right ones came from the table of contents of the BGP Additional Paths page and from searches.
- **Deviation from the rules**: pages of www.cisco.com should be read one at a time. One batch of four WebFetch calls and then a few batches of two were sent together. No error followed.
- IPv6 over DMVPN: the 17.x URL returned only a table of contents, so the reference is the IOS XE 16 page.

## Doubts

1. **Different cluster IDs** (`rr-crossed-session-loss`, `rr-shared-id-one-session`): Cisco's guide asks for one shared ID in a cluster. That different IDs survive crossed session failures is deduced from the CLUSTER_LIST rule of RFC 4456. The stem of the first question states the failure requirement and says that memory is ample.
2. **IS-IS over GRE** (`ovl-isis-over-tunnel`): Cisco's page says that GRE also carries CLNS and that manual tunnels carry only IPv6. That IS-IS therefore needs GRE is deduced from these two statements.
3. **Diverse path** (`rr-shadow-second-path`): Cisco says that the function is configured on the reflector only. It doesn't say in so many words that clients need no upgrade; that part comes from chapter 16.
4. **Two stateful translators** (`xl-two-stateful-translators`): separate prefixes come from RFC 6052, section 3.4. Separate IPv4 pools for the return traffic are deduced.
5. **FTP with stateful NAT64**: the Cisco page contradicts itself (FTP gateway function "not supported", then enabled automatically). No question uses it. Chapter 17 says "not available for FTP": to check in FIX.
6. **Asymmetric routing with stateful NAT64**: the Cisco page describes support with redundancy groups. The questions concerned say that the translators exchange no state.
7. **IPv6 over protected mGRE**: the page on IPv6 over IPv4 GRE protection excludes mGRE, while the IPv6 over DMVPN page describes it with IPsec. The first restriction is read as specific to that feature.

Avoided as asked: `multipath-relax`, ICMP with stateful NAT64, ULA or IPv4 preference, 6to4 and ISATAP as "retired".

## Chapter to complete

- Chapter 16: routes from peers of the same confederation are treated as internal in best-path selection (RFC 5065, section 5.3), used by `confed-path-choice`.
- Chapter 17:
  - default Neighbor Discovery detection of a failed router in about 38 seconds, against about 3 seconds for VRRPv3 (RFC 7381, section 4.2);
  - separate monitoring of a service over IPv4 and over IPv6 (RFC 7381, section 3.3);
  - a proxy can pass the client's IPv6 address in an HTTP header (RFC 7381, section 3.4);
  - one NAT64 prefix per stateful translator when they share no state (RFC 6052, section 3.4);
  - GRE also carries CLNS, so an IS-IS adjacency can cross it.
