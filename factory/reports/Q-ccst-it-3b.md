# Q-ccst-it-3b — questions CCST IT Support, domain connectivity, objectives 3.3.1–3.3.9

Date: 2026-12-08. Files: 35 questions `content/ccst-it/questions/connectivity/ccstit-3b-*.yaml` (EN + FR), all `status: draft`.

## Result

- `CERT=ccst-it npx tsx factory/validate.ts --prefix ccstit-3b-`: 35 files, 0 problem(s).
- `npm run -s content:validate -- --cert ccst-it --prefix ccstit-3b-`: 0 problem(s), 0 warning(s).
- Per objective: 3.3.1–3.3.8 four each, 3.3.9 three.
- Types: single 26, multi 6 (five "Choose two.", one "Choose three."), dragdrop 2, ordering 1. All or nothing, no NOTE sentence.
- Difficulty: 12 easy / 18 medium / 5 hard (34 / 51 / 14 %).
- Exhibits: 11 of 35 (ipconfig ×3, ip address, ip route, tracert, technician notes ×2, ticket list, nslookup notes).
- Before writing, `content/ccst-it/questions/` held only helpdesk questions (1a); the 3a files in the same folder cover other objectives (directory, MFA…). No overlapping decision found.

## Sources fetched (2026-12-08)

learn.microsoft.com: ipconfig, ping, tracert, netstat, nslookup (windows-commands), What is DHCP Server in Windows Server?,
DNS in Windows and Windows Server, Windows Firewall, TCP/IP connectivity troubleshooting (not used as a reference).
support.microsoft.com: Fix Wi-Fi connection issues in Windows. rfc-editor.org: RFC 1918, 3927, 4291, 4861, 4862.
man7.org: ss(8), ip-address(8), ip-route(8). www.cisco.com: What Is a Firewall?, What Is Wi-Fi?.
documentation.meraki.com: How to Configure Hidden SSIDs.

## Doubts and choices (for the reviewer)

1. **Not on a fetched page, kept from general knowledge** (low risk): the `ipconfig` output labels
   ("Autoconfiguration IPv4 Address", "Link-local IPv6 Address", "IPv6 Address", "Wireless LAN adapter Wi-Fi:", an IPv6 and
   an IPv4 default gateway on two lines) and the `ip address` / `ip route` output lines. They follow the formats the course
   chapter 33 already uses. Also from knowledge: that `nslookup` queries the DNS server directly and does not use the
   Windows resolver cache (ccstit-3b-dns-flush-stale-cache); that one access point can broadcast several SSIDs
   (ccstit-3b-m-ssid-facts, ccstit-3b-ssid-guest-network).
2. **Wired vs Wi-Fi traits** (ccstit-3b-m-wired-traits): the Cisco "What Is Wi-Fi?" page does not compare wired and
   wireless performance; the stable-speed statement comes from the course chapter, not from a fetched page.
3. **Guest SSID question** cites the Meraki hidden-SSID page (which defines and handles SSIDs) because no fetched page
   covers guest SSIDs; a better Meraki page on guest/isolated SSIDs could replace it.
4. **APIPA wording**: RFC 3927 does not tie link-local configuration to DHCP failure; Microsoft's ipconfig page names
   APIPA. Questions keep "no DHCP answer → 169.254.x.x" as the Windows behavior (Windows client, set to obtain an address
   automatically).
5. **203.0.113.0/24** is used as "public" per BRIEF-CISCO rule 4 (documentation range); ccstit-3b-home-public-private
   says it "serves here as the router's public address".
6. **RFC 1918 wording**: the RFC says routing information about private networks is not propagated on inter-enterprise
   links; the questions say private ranges are "not used on the internet", which matches the chapter.
7. Hosts: all references are on hosts accepted by `lib/vendors.ts` (cisco entry); no host needed adding.
