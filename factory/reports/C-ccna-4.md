# C-ccna-4 — course report (2026-12-07)

## Output
- `content/ccna/course/chapters/32-static-routing.en.md` (~2,070 words; 3.2.1–3.2.4)
- `content/ccna/course/chapters/33-ospf.en.md` (~2,060 words; 3.3.1–3.3.4)
- `content/ccna/course/chapters/34-fhrp.en.md` (~1,650 words; 3.4.1)
- `content/ccna/course/chapters/41-management-access.en.md` (~1,590 words; 4.1.1, 4.2.1)
- English only, no `.fr.md`. Checks: `npx tsx factory/check-cert.ts ccna 32-static-routing 33-ospf 34-fhrp 41-management-access` → 0 problems; `npm run content:validate -- --cert ccna --course --chapters ...` → 0 problem(s), 52/52 objectives covered.

## Sources fetched (cisco.com)
- Tech note "Specify a Next Hop IP Address for Static Routes" (118263): interface-only routes on Ethernet, recursion, floating AD, AD 255.
- IOS XE 17.x IP Routing guide, "IPv6 Routing: Static Routing": directly attached / recursive / fully specified, floating, AD table, recursive IPv6 static not resolved through `::/0` by default.
- Catalyst 9300 17.15 "Configuring OSPF": defaults (priority 1, 0–255; hello 10; dead 4× hello; reference bandwidth 100 Mbps; AD 110), router ID from loopback/highest IP.
- Tech note 13685-13 "OSPF Neighbor States".
- IOS XE 17.x "IPv6 Routing: OSPFv3": `router ospfv3` recommended, conversion of `ipv6 router ospf`, `show ospfv3 neighbor`.
- Catalyst 9300 17.15 "Configuring HSRP" and "VRRPv3 Protocol Support": defaults, syntax, sample output lines.
- Catalyst 9300 17.15 "Configuring TACACS+", "Configuring RADIUS", "Configuring SSH File Transfer Protocol"; Catalyst 9300 17.17 "Secure Copy".

## Facts from memory or standards, not fetched (please review)
- RFC values not refetched: VRRP MAC `0000.5e00.01XX`, priority 255 owner, VRID 1–255 (RFC 5798); OSPFv3 FF02::5/FF02::6, link-local neighbors, no mask in hellos (RFC 5340); RADIUS UDP 1812/1813 and password-only hiding (RFC 2865/2866); TACACS+ TCP 49 (RFC 8907); HSRP states Initial…Active (RFC 2281); HSRP UDP 1985 and v2 group range 0–4095 (v2 MAC `0000.0c9f.fXXX` is confirmed by a Cisco sample).
- `show standby`, `show standby brief`, `show ip ospf neighbor`, `show ip ospf interface brief`, `show ip route` and IPv6 route entry layouts were written from known IOS XE formats; only some lines were confirmed on the fetched pages ("State is MASTER", "Virtual MAC address is 0000.5E00.0103", "Master Router is … (local), priority is …", "Preemption enabled"). The VRRP outputs keep only those confirmed line types. `show vrrp brief` columns not verified, so no brief output is shown.
- OSPF: point-to-point vs broadcast mismatch "neighbors Full but routes missing" and the OSPFv3 "no router ID without IPv4" behaviour are well known but not confirmed on a fetched page. Priority 0 shown in `show ip ospf neighbor` for a point-to-point neighbor and `DR 0/0` for a passive LAN interface are from memory.

## Doubts and deviations
- RADIUS default ports: the Catalyst 9300 17.15 RADIUS chapter gives 1645/1646 in one section and 1812/1813 in another. The chapter configures ports explicitly (1812/1813) and mentions 1645/1646 as older deployments; no "default" stated.
- SFTP page shows `ip sftp username`/`ip sftp password` with a `Device#` prompt; the chapter puts `ip sftp username` in global configuration (`R1(config)#`), which is the usual mode. The page's copy URL uses `//filepath`; the chapter uses a plain file name relative to the server's default directory to avoid the ambiguity. SFTP server not supported on Catalyst 9300 (page restriction) is stated for that platform only; ISR/Catalyst 8000 SFTP server support not checked.
- SCP from a workstation (`scp file user@host:flash:/file`) is the common form; the fetched page gives no scp:// or workstation example.
- `standby 10 track 1 decrement 20` uses the object-tracking form; the fetched HSRP page shows the older `standby track type number [priority]` form.
- Chapters 32 and 33 are near the upper length (about 2,050–2,070 words with code), still under 2,200.
