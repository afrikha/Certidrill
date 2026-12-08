# Q-ccna-4b — questions, CCNA, services, objectives 4.3.1 and 4.4.1 (2026-12-07)

## Output
- 66 questions in `content/ccna/questions/services/ccna-4b-*.yaml`, `status: draft`, English only (no `fr` key).
- 4.3.1 (NAT/PAT): 40 questions. 4.4.1 (DNS records): 26 questions.
- Types: single 48, multi 11 (10 "Choose two.", 1 "Choose three."), dragdrop 5, ordering 2. No scoring NOTE.
- Difficulty: 20 easy / 33 medium / 13 hard (4.3.1: 12/20/8; 4.4.1: 8/13/5).
- Exhibits: 20 questions use an `exhibits` block (`show` output, configuration, zone extract or `dig` output); 6 more show a short configuration or record set inline in the stem.
- AI-assistant evaluation stems: 4 (NVI on IOS XE, `permit ip any any` in a NAT ACL, `ip nat outside source` for an inside server, MX with an IP address).
- Check: `CERT=ccna npx tsx factory/validate.ts --prefix ccna-4b-` → `66 files, 0 problem(s)`; `npm run content:validate -- --cert ccna --prefix ccna-4b-` → `0 problem(s), 0 warning(s)`.
- Grep before writing: `content/ccna/questions/` had no NAT question and no DNS-record question; the DNS items under 1.6.1 (`ccna-1d-cli-*`) test client commands (flushdns, nslookup NXDOMAIN evaluation, timeout); this batch does not reuse those decisions.

## What is tested (one decision per question)
- NAT: the four address terms (read and definitions), interface roles, NVI unsupported on IOS XE, static NAT syntax and swapped local/global diagnosis, static PAT (HTTPS, 2222→22, read from output), dynamic NAT parts, pool syntax and size, NAT ACL wildcard (/23), `permit ip any any` unsupported, PAT on a DHCP-learned interface, PAT on a routed block, pool exhaustion from `show ip nat statistics`, 24-hour timeout of simple entries, missing inside role from statistics, inbound ACL on the outside interface sees inside global, routing before NAT inside-to-outside (no default route), ACL position vs address seen (dragdrop), outside-to-inside order (ordering), PAT port reassignment, static + PAT coexistence, pool containing the interface address, unrouted pool block, unmatched host forwarded untranslated, two-subnet troubleshooting, config with two errors, statistics fields (dragdrop), `clear ip nat translation *` vs static entries, `verbose`.
- DNS: record types (dragdrop), symptom → record (dragdrop), editing the A record behind CNAMEs, CNAME at the apex, MX → CNAME, MX with an address, missing final dot, MX preference, implicit MX, NODATA vs NXDOMAIN, negative caching TTL, SERVFAIL, lowering the TTL before a migration, lame delegation (REFUSED), wrong AAAA, reverse name, PTR held by the ISP, CNAME chain to a missing target, zone with two errors, CNAME rules, IOS XE `ip domain lookup` / `ip name-server` / `ip domain name` / stale `ip host`, which results prove a server answered, two alternative MX fixes, mail delivery steps (ordering).

## Sources fetched (2026-12-07)
- IP Addressing Configuration Guide, Cisco IOS XE 17.x: "Configuring NAT for IP Address Conservation" (definitions, syntax, NVI not supported, no `permit ip any any`, interface address not in the pool, simple entries time out after 24 h, packet dropped when the pool is exhausted), "Monitoring and Maintaining NAT" (`clear ip nat translation *` clears dynamic entries, `forced`, verbose output lines), "Configuring DNS" (lookup on by default, up to six name servers, `ip domain name` / `ip domain list`, `ip host`).
- Cisco IOS IP Addressing Services Command Reference: "show ip masks through vrf DHCP pool" (`show ip nat translations` columns and the port-change example, `show ip nat statistics` sample and field descriptions) and "accounting DHCP through clear ip route" (`clear ip nat translation` keywords).
- Tech notes "Configure Network Address Translation" (13772-12) and "Understand the NAT Order of Operation" (6209-5).
- RFC 1034, 1035, 2181, 2308, 3596, 5321 (CNAME exclusivity and restart, MX/NS not an alias, MX/NS/PTR data are names, relative names without a final dot, MX lower preference first, implicit MX preference 0, NXDOMAIN/NODATA and negative-cache TTL, AAAA and reverse names, RCODEs 2/3/5).

## Doubts and deviations (please review)
- `show ip nat statistics` exhibits follow the command-reference sample layout ("Outside interfaces: <if>" on one line, pool lines with `type generic, total addresses …, allocated … (…%), misses …`). Current IOS XE may print the interfaces on the next line and add more lines (for example "Total doors", "Appl doors", "Normal doors", "Queued Packets"); those were left out (trimmed output). The empty "Inside interfaces:" line and the `[Id: 1] access-list 1 interface GigabitEthernet0/0/0 refcount 0` mapping line (ccna-4b-stats-no-inside) are written from known formats, not seen on a fetched page.
- ccna-4b-no-route-no-nat states that statistics show 0 misses when the packets are dropped at the routing step: this follows from the order of operation (routing before NAT) but is not stated on a fetched page.
- ccna-4b-acl-unmatched-host (a host not permitted by the NAT ACL is forwarded untranslated) is standard IOS behaviour but not stated in these words on the fetched pages.
- ccna-4b-ios-ip-host-stale relies on IOS using a static `ip host` entry without querying DNS; the fetched page says only that `ip host` defines a static mapping in the host cache.
- ccna-4b-dns-cname-nxdomain: the NXDOMAIN status applying to the last name of a CNAME chain is RFC 6604 behaviour (not fetched); the `dig` outputs are illustrative of the standard format.
- ccna-4b-dns-lame-ns uses REFUSED as the answer of a server that does not hold the zone (typical of authoritative-only servers; some servers answer differently).
- The PAT port value 1024 in ccna-4b-pat-port-changed is modelled on the command reference example (port 10001 reassigned to 1025); the exact port IOS XE picks may differ.
- Reference titles for RFCs use the rfc-editor format "RFC NNNN: Title" as other CCNA batches do; the fetched text exposed only the document headings.
