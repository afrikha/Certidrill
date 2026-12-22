# Q-ensld-3b — QUESTIONS, ENSLD, domain `wan`, objectives 3.2.4 to 3.2.6 and 3.3.1 to 3.3.4

46 files `ensld-3b-*` in `content/ensld/questions/wan/`: 3.2.4: 6, 3.2.5: 6, 3.2.6: 6, 3.3.1: 7, 3.3.2: 7, 3.3.3: 7, 3.3.4: 7. `CERT=ensld npx tsx factory/validate.ts --prefix ensld-3b-`: 0 problem(s). `content:validate` with the same prefix: 0 problem, 0 warning.

- Types: single 33, multi 8, dragdrop 3, ordering 2 (the target).
- Difficulty: easy 12, medium 22, hard 12.
- 22 questions have an exhibit (more than a third: site inventories and design tables, as the profile asks).
- Correct letters of the 33 single questions: a 7, b 9, c 8, d 9. The correct option is never the longest one.

## Sources

- Cisco pages were read with WebFetch, whose answers are extracts made by a small model, and long pages are read in part only. The Traditional WAN Design Summary (PDF, 2017) was read as text (`pdftotext`). RFC 8200 was read with `curl`.
- No page refused access.
- **Deviation from the rules**: pages of www.cisco.com should be read one at a time. Several WebFetch calls were sent together, with up to three Cisco pages in one batch. No error followed.

## Doubts

1. **Fail-close mode and local traffic** (`getvpn-restart-exposure`): the Cisco page warns that SSH and routing protocols such as OSPF need exceptions. That BGP needs one too is deduced from this warning.
2. **Gradual GET VPN migration** (`getvpn-gradual-migration`): the receive-only procedure is Cisco's. That all sites must be registered before the two-site test is deduced: the test sites encrypt what they send to every site, as the stem says.
3. **Tunnel interface and dead peer detection** (`ipsec-silent-branch`): the page says that the security associations are deleted. That the tunnel interface then goes down is general knowledge, so the stem states it.
4. **Separate VRF against recursive routing** (`gre-recursive-routing`): Cisco's note proposes a more specific static route. The VRF comes from chapter 32 and from the `tunnel vrf` text of the DMVPN guide. The static route isn't among the options.
5. **Crypto map modes**: the IPsec page says that, from 17.10, crypto maps support only transport mode, which looks wrong or badly extracted. No question uses it. The same page says that IPsec protects only unicast, while the VTI page says that a VTI encrypts multicast: the questions apply the first statement to crypto maps only.
6. **Physical diversity** (`multi-shared-risk`): no Cisco page found lists ducts and building entries. The answer follows from the table of the question.
7. **Track delay** (`failover-unstable-return`): the range of 1 to 180 seconds comes from a Catalyst 9300 guide. The value used, 180, is the maximum.
8. **EIGRP over GRE** (`gre-dead-hub`): a hold time below one minute on a point-to-point GRE tunnel is general knowledge (15 seconds by default). It was not read on a page for this task.
9. **Close topics**: `ipsec-design-review` and `ensld-3a-dm-stolen-router` both lead to certificates instead of a shared key, with a different format and a second fault to find here.

## Chapter to complete

- Chapter 32:
  - a static VTI can use an access list with several selectors instead of "any to any", for a partner that has a policy-based firewall;
  - on-demand and periodic dead peer detection: the on-demand mode sends nothing when there is no traffic;
  - IPsec through address translation: ESP in UDP, and AH incompatible with translation (RFC 3948);
  - algorithms that Cisco no longer recommends (DES, 3DES, MD5);
  - GRE keepalives don't work when both ends use IPsec tunnel protection;
  - TCP MSS for IPv6: MTU minus 60 bytes (RFC 8200, section 8.3);
  - GET VPN: receive-only security associations for a gradual migration, and exceptions to fail-close mode.
- Chapter 33:
  - with addresses assigned by each provider, the source address must match the exit, because of ingress filtering (RFC 3704, section 4.3);
  - local services (DHCP, DNS, authentication) for a site that has no possible second path;
  - why routers with a common user VLAN need a transit VLAN is only mentioned in one sentence.
