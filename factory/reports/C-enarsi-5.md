# C-enarsi-5 report (COURSE, ENARSI 300-410 v1.1, English only)

## Files written

| Chapter | Objectives | Sections | Words (prose / with code) |
| --- | --- | --- | --- |
| `content/enarsi/course/chapters/34-ipv6-first-hop-security.en.md` | 3.4.1 | fhs-overview, binding-table, ra-guard, dhcpv6-guard, source-prefix-destination-guard, fhs-troubleshooting, key-points | 1970 / 2163 |
| `content/enarsi/course/chapters/41-device-management.en.md` | 4.1.1, 4.1.2, 4.1.3 | lines-and-login, vty-troubleshooting, ssh, http-https, scp, tftp-ftp, key-points | 1839 / 1998 |
| `content/enarsi/course/chapters/42-snmp-logging.en.md` | 4.2.1, 4.3.1 | snmp-v2c, snmp-v3, snmp-troubleshooting, logging-destinations, debug-conditional, telemetry, key-points | 1563 / 1730 |
| `content/enarsi/course/chapters/43-dhcp.en.md` | 4.4.1 | dhcpv4-operation, ios-dhcp-server, dhcp-relay, dhcp-client, dhcp-options, dhcpv6, dhcpv6-relay, dhcp-troubleshooting, key-points | 2059 / 2221 |

No `.fr.md`, no `fr` keys, no change to `course.yaml` or `objectives.yaml`.

## Check

`npx tsx factory/check-cert.ts enarsi 34-ipv6-first-hop-security 41-device-management 42-snmp-logging 43-dhcp`: referential OK, course problems (your chapters): 0 (all chapters: 0).

## Sources fetched (Cisco and IETF)

- Catalyst 9300 IOS XE 17.15 Security guide: IPv6 First Hop Security and SISF (device tracking) chapters; SSH, SCP, HTTP/HTTPS, passwords/privilege, ACL chapters.
- Catalyst 9300 IOS XE 17.15 System Management / Network Management guides: SNMP, system message logs, Embedded Syslog Manager.
- IOS XE 17 IP Addressing configuration guide: DHCP server, DHCP client, DHCP relay option 82, DHCPv6 relay, DHCPv6 prefix delegation, stateless DHCPv6, broadcast packet handling; IP Addressing and IPv6 command references.
- IOS XE configuration-file and file-transfer chapters (copy scp/tftp/ftp, ip ftp/ip tftp commands).
- Model-driven telemetry white paper (running-config layout of a subscription).
- Tech notes 22920 (DHCP options, option 150), 224891 (SNMPv3, `show snmp user`), 226237 (DHCP server debug), 213272 (IPv6 dynamic address assignment: RA flags, no gateway in DHCPv6).
- RFC 8415 (DHCPv6 ports, multicast addresses, Rapid Commit), RFC 5426 (syslog over UDP 514).

Every exhibit copies a layout seen on one of these pages (FHS policy shows from the 9300 17.15 FHS page, `show snmp user` from 224891, `show ipv6 dhcp interface` relay and server modes from the IPv6 command reference, line consolidation from the Cisco line example, copy scp prompts from the Cisco copy example, telemetry from the white paper). Other outputs are described in prose.

## Doubts for review

1. **SNMP compliance shield (42).** The 9300 17.15 SNMP page is not consistent about what the crypto engine compliance shield blocks; the chapter only says MD5/DES/3DES users can be refused "depending on the compliance shield setting" (error text copied from the page) and recommends SHA and AES.
2. **`ip ssh timeout` vs `ip ssh time-out` (41).** The command reference writes `timeout`, one 9300 procedure step writes `time-out`; the chapter uses `ip ssh timeout`.
3. **Named ACL on vty lines (41).** The 9300 guide says named ACLs are not allowed on lines in one place; the chapter shows only a numbered `access-class` and does not claim either way.
4. **SSH version default (41).** Release notes around 17.10 changed SSH defaults (version 1 removal); the chapter says to set `ip ssh version 2` explicitly rather than stating a release-specific default.
5. **DHCP ping timeout (43).** The DHCP server guide says 2 seconds, the command reference 500 ms; the chapter gives only the default packet count (two) and omits the timeout.
6. **`show debug condition` exhibit (42).** Reuses the layout already used in the ENCOR chapter; the "flags triggered" line appears there without the matching debug shown.
7. **`show snmp user` spacing (42).** Copied from tech note 224891; the storage-type line spacing varies between Cisco pages.
8. **RA guard port vs VLAN precedence (34).** Not documented on the fetched pages; the example attaches policies to interfaces only and the chapter makes no precedence claim.
9. **`ip http authentication` default (41).** Not verified; only `ip http authentication local` from a Cisco running-config sample is shown, with no default stated.
10. **Telemetry periodic minimum (42).** No minimum period found; the chapter gives the unit (centiseconds) only.
11. **169.254 fallback (43).** Stated as typical host behaviour (APIPA), not from a Cisco page.
12. **DHCP snooping and option 82 (43).** The chapter says a snooping switch "can" insert option 82 with giaddr zero; the server-side fix (`ip dhcp relay information trusted` / `trust-all`) is from the IOS XE DHCP guide, the snooping default insertion itself was not verified on a fetched page.
13. **Option numbers 6 and 15 (43).** Not on a fetched Cisco page, so the options table lists DNS and domain name by pool command only, without numbers.

## Suggested `references` for course.yaml (not edited)

- 34: Catalyst 9300 17.15 Security guide, IPv6 First Hop Security and SISF chapters.
- 41: Catalyst 9300 17.15 Security guide, SSH, SCP and HTTPS chapters; IOS XE file-transfer chapter.
- 42: Catalyst 9300 17.15 SNMP and system message logs chapters; model-driven telemetry white paper.
- 43: IOS XE 17 IP Addressing guide, DHCP server, DHCP client and DHCPv6 relay chapters; tech notes 22920 and 213272.
