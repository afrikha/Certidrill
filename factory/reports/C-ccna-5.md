# C-ccna-5 — course chapters 42–45 (2026-12-07)

## Output
- `content/ccna/course/chapters/42-nat-pat.en.md` (4.3.1, ~2,030 words), `43-dns.en.md` (4.4.1, ~1,850), `44-ipsec-vpn.en.md` (4.5.1, ~1,400), `45-acls.en.md` (4.6.1, ~1,690). English only, no `.fr.md`.
- `npx tsx factory/check-cert.ts ccna 42-nat-pat 43-dns 44-ipsec-vpn 45-acls`: 0 problems for these chapters (49 for the whole course, other chapters not written yet). `npm run content:validate -- --cert ccna --course --chapters ...`: 0 problem(s).
- No questions written (task is COURSE only); `content/ccna/questions/` does not exist yet, so there were no stems to grep.

## Sources fetched
- IP Addressing Configuration Guide, IOS XE 17.x, "Configuring NAT for IP Address Conservation" (m_iadnat-addr-consv-xe): command syntax, address definitions, 24 h simple-entry timeout, NVI not supported on IOS XE, ACL rules (no `permit ip any any`), PAT limited to known-port protocols.
- Tech note "Understand the NAT Order of Operation" (6209-5): routing then NAT inside-to-outside, NAT then routing outside-to-inside.
- Security and VPN Configuration Guide, IOS XE 17.x, "Creating an IP Access List and Applying It to an Interface" and "Refining an IP Access List": number ranges, implicit deny, inbound/outbound vs routing lookup, outbound ACL ignores router-generated traffic, empty ACL permits all, sequence numbers 10/10, `ip access-list resequence`.
- IP Addressing Configuration Guide, IOS XE 17.x, "Configuring DNS" (via search extract): `ip domain lookup` default on, `ip name-server` up to six, `ip host`, `ip domain name`.
- Security and VPN Configuration Guide, IOS XE 17.x, "Configuring IKEv2" and "IPsec Virtual Tunnel Interfaces": keyring/profile prompts and syntax, smart defaults, `Device(ipsec-profile)#` prompt, sVTI tunnel mode only.
- Cisco Secure Client pages (search extracts): rename from AnyConnect, TLS 1.2/DTLS 1.2 and IKEv2, SSL default on ASA.

## Doubts (not verified by a fetch; written from well-established knowledge, or softened)
- NAT: `clear ip nat translation *`, `debug ip nat`, the exact column layout of `show ip nat translations` on IOS XE (no "Total number of translations" line shown to stay safe), the 24 h timeout applies to simple entries (TCP default reported as 7440 s by the page's extract was left out as ambiguous). PAT port preservation and ICMP query-ID translation were removed rather than asserted.
- ACLs: "one ACL per interface per direction" and the placement rules (standard near destination, extended near source) are classic Cisco guidance not found on the fetched pages; `no access-list 10 ...` deleting the whole list; editing numbered ACLs through `ip access-list standard 10`; `clear ip access-list counters`; `show ip access-lists` output format (ports shown as `eq 443` / `eq domain`).
- DNS: RFC section numbers (RFC 1034 §3.6.2, RFC 1035 §3.3 and §5.1, RFC 2181 §10.3, RFC 2308, RFC 3596, RFC 5321 implicit MX) cited from knowledge, no RFC fetched to save budget; `show hosts` and the EXEC typo-lookup behaviour not fetched. The `dig` output in the chapter is illustrative of the standard format.
- IPsec: IKEv1 message counts, AH/NAT incompatibility, crypto map unicast-only, "tunnel mode is the default on IOS XE" (only "VTI requires tunnel mode" was read on the page), `show crypto ikev2 sa` / `show crypto ipsec sa` (not on the fetched part of the pages). `pre-shared-key <key>` without `local`/`remote` used in the sVTI example (the page showed the `local` form; the syntax lists both as optional).
- `course.yaml` references for these chapters are still `[]` (not my file to edit); candidate references are the Cisco pages above.
