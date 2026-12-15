# C-dccor-8 — course chapters 53 and 54 (350-601 DCCOR v1.2), English only

Date: 2026-12-15. Files written (English only, no `.fr.md`):

- `content/dccor/course/chapters/53-first-hop-security-keychain-macsec.en.md` (5.1.3, 5.1.4, 5.1.5; 7 sections + key points)
- `content/dccor/course/chapters/54-mds-port-security-fabric-binding.en.md` (5.3.2, 5.3.3; 6 sections + key points)

Word counts (`wc -w`, then without code blocks): 53 = 2,435 / 2,118; 54 = 2,189 / 2,055. Chapter 53 is above the 2,200 ceiling by `wc -w` (three topics, flagged as the heaviest chapter by A-dccor); its prose is under 2,200. Siblings are in the same range (11: 2,561; 13: 2,835).

Checks:
- `npx tsx factory/check-cert.ts dccor 53-first-hop-security-keychain-macsec 54-mds-port-security-fabric-binding` → referential OK, 0 course problems in these chapters (40 in all chapters: other agents' chapters still missing).
- `npm run -s content:validate -- --cert dccor --course --chapters 53-…,54-…` → 0 problems in these chapters.

## Sources fetched (2026-12-15, www.cisco.com, full pages downloaded and read)

- Nexus 9000 NX-OS Security Configuration Guide, Release 10.6(x) (`/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/security/cisco-nexus-9000-series-nx-os-security-configuration-guide-release-106x/`): `m-configuring-dhcp.html`, `m-configuring-dai.html`, `m-configuring-ipsg.html`, `m-configuring-ipv6-first-hop-security.html`, `m-configuring-keychain-management.html`, `m-configuring-macsec.html`, `m-configuring-port-security.html` (Ethernet port security, for the contrast in chapter 54), `m-configuring-ip-acls.html` (TCAM regions, reload requirement, ing-redirect use by DHCP).
- Nexus 9000 NX-OS Unicast Routing Configuration Guide 10.6(x): `m_configuring_ospfv2.html` (OSPFv2 key-chain authentication, key ID 0–255), `m-n9k-configuring-eigrp-93x.html`, `m_configuring_hsrp.html`, `configuring-bgp.html` (BGP authentication, TCP-AO, TCP keychains).
- MDS 9000 Security Configuration Guide, Release 9.x (`/c/en/us/td/docs/dcn/mds9000/sw/9x/configuration/security/cisco-mds-9000-nx-os-security-configuration-guide-9x/`): `configuring_port_security.html`, `configuring_fabric_binding.html`.
- MDS 9000 NX-OS Command Reference 9.x, `p_commands.html` (syntax of `port-security database vsan … {pwwn|nwwn|swwn|any-wwn} [fwwn | interface | swwn [interface]]`, confirming `pwwn <wwn> interface fc1/1`).

## Doubts and points for review

1. **IPv6 FHS page quality**: the 10.6(x) IPv6 First Hop Security chapter mixes prompts (`Device(config-snoop-policy)#` in the procedure, `Device(config-ipv6-snooping)#` in the example) and shows IOS-style outputs (`Et0/0`, "Building configuration..."). Chapter 53 uses only the policy prompts of the procedures (`config-raguard-policy`, `config-dhcpg-policy`), shows no IPv6 FHS `show` output and no IPv6 snooping prompt. Questions should not rest on those prompts or outputs.
2. **`feature dhcp` for IPv6 FHS**: the guide says "Use the feature dhcp command to enable the FHS features"; chapter 53 attributes this to the guide. No separate IPv6 FHS feature command was seen.
3. **IPv6 Snooping default security level** is not stated on the page; the chapter gives only the default device role (`node`).
4. **MACsec cipher-suite default**: GCM-AES-XPN-256 is read from the `show macsec policy` output for `system-default-macsec-policy` (and policies created without a cipher in the example); the procedure does not state a default for a user policy. The table labels it with the system default policy.
5. **MACsec `window-size` default** (148809600) only appears in show outputs; not put in the trimmed table.
6. **TCAM carving values**: the `arp-ether` region may need the `double-wide` keyword on some platforms (not stated on the fetched pages); the chapter gives the generic `hardware access-list tcam region <region> <size>` form only, with no size value.
7. **Keychain choice of send key**: the "latest start time / youngest key" rule is documented for MACsec and TCP-AO keychains only; the chapter does not state it for classic keychains.
8. **`ip arp inspection validate`**: shown in global configuration mode as in the guide example.
9. **MDS fabric binding and distribution**: the guide says fabric binding cannot be distributed by CFS and also that EFMD ensures the authorized lists are identical on all switches; chapter 54 states both as written.
10. **MDS merge limit**: the guide says the combined entries per VSAN must not exceed "2 K"; written as "2 K" (not converted to 2,000 or 2,048).
11. **Exhibits**: `show ip dhcp snooping binding` follows the layout of the 10.6(x) IPSG and DHCP chapters; `show macsec mka session interface` the 10.6(x) MACsec chapter (fallback example); `show port-security violations` and `show fabric-binding violations` the MDS 9.x guide. WWNs, addresses, dates and counts are invented; the MAC addresses use the 00:00:5E:00:53:xx documentation range; the MKA TxSCI value is the one on the Cisco page.
12. **TCP-AO**: available from NX-OS 10.4(2)F per the BGP chapter; the `ao` command is documented in neighbor configuration mode (and peer-session templates). The chapter's BGP example references keychain BGP-AO without showing its five key lines (trimmed for length; the required settings are listed in prose).
13. No links were added in the chapters; `course.yaml` references were not touched (not in scope).
