# Q-encc-3b — ENCC questions, domain `ipsec`, objectives 3.1.4 and 3.2.1

Date: 2026-12-22. 52 questions in `content/encc/questions/ipsec/`, prefix `encc-3b-`: 18 on 3.1.4 (`encc-3b-sig-*`), 34 on 3.2.1 (`encc-3b-c8k-*`). All `status: draft`.

- Types: 37 single, 9 multi, 4 dragdrop, 2 ordering. Difficulty: 13 easy, 27 medium, 12 hard. 27 questions have exhibits.
- Correct answers of the `single` questions: a 9, b 10, c 9, d 9. The correct option is the longest one in 3 of 37.
- Check: `CERT=encc npx tsx factory/validate.ts --prefix encc-3b-`: 0 problem(s).
- Subjects of encc-1b (number of tunnels) and encc-2a (tunnel to the secondary hub) were not taken again.

## Sources

- IOS XE: IKEv2, VTI, IPsec, DPD, tunnel and policy-based routing guides 17.x; articles 222485 (Secure Access), 214728 (multi-SA VTI), 25885 (MTU), 118370 (GRE keepalives), 22327 (recursive routing); Catalyst 8000V guides for AWS, Azure and Google Cloud.
- Secure Access (securitydocs.cisco.com): 118900, 120415, 120419, 120435, 121341, 122504, 122508.
- RFC 7296, RFC 2784; AWS, Azure and Google Cloud pages on interfaces, routes, filters, addresses and MTU.

WebFetch returns a summary with short quotes, not the raw page. The IKEv2, VTI and IPsec guides were read up to character 100,000.

## Doubts

1. `sig-bgp-default-recursion`: the Cisco article on recursive routing describes GRE tunnels. The stem gives the symptom and the log, so the answer does not rest on the VTI behavior.
2. `c8k-policy-old-address`: the IKEv2 guide does not say what happens when no configured policy matches. The stem says which proposal the peer receives.
3. `c8k-dpd-idle`: the difference between periodic and on-demand comes from a page that does not name IKEv2; the IKEv2 guide only gives the two keywords.
4. `c8k-pfs-groups`: the stem gives the refusal at the CREATE_CHILD_SA exchange. That IKE_AUTH carries no Diffie-Hellman value is in RFC 7296, section 1.2.
5. `sig-same-hub-second-tunnel`: the ISR page says that a text identity allows several tunnels from one address; article 222485 says that IOS XE refuses two VTIs with the same source and destination. The question follows the article.
6. `sig-pmtud-acl`: no Cisco page read confirms the ACL keyword `packet-too-big` for IPv4, so the options use the numeric form (type 3, code 4), given in the stem.
7. `c8k-isis-gre`: no page names IS-IS over GRE for the Catalyst 8000V. The answer rests on "encapsulate IPv4 packets" (VTI guide) and on the protocol type of GRE (RFC 2784).
8. `c8k-dd-route-target` has three references, one for each cloud.
9. Configurations are extracts; none was run on a router.

## Chapter to complete / correct

- `31-ikev2-tunnels-catalyst-8000v`, hosting table, Google Cloud: "One VPC network per interface". Google now accepts several interfaces in the same VPC network, each in its own subnet, if that network also contains nic0: https://docs.cloud.google.com/vpc/docs/multiple-interfaces-concepts. The Cisco guide still says to create a VPC for each new interface. No question depends on it.
- `35-tunnels-to-secure-internet-gateway`: the sentence on client-reachable prefixes is missing. By default, Secure Access returns only RFC 1918 destinations through the tunnel; other source ranges must be declared: https://securitydocs.cisco.com/docs/csa/olh/120419.dita (tested in `sig-public-source-prefix`).

## Access

- Two rule slips: two WebFetch calls to www.cisco.com were sent in the same message as a shell command (the Catalyst 8000V guide for AWS, with an empty command; article 22327, with a download from rfc-editor.org). All the others were alone in their message.
- One 404 on an old address of the tunnel guide; the current address was used. No site refused access.
- AWS pages carry a line "View a markdown version of this page"; ignored.
