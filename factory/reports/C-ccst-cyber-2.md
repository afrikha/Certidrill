# C-ccst-cyber-2: course, CCST Cybersecurity, chapters 21–24 (2026-12-08)

## Files written

- `content/ccst-cyber/course/chapters/21-tcpip-vulnerabilities.en.md` / `.fr.md`: objective 2.1.1, 5 sections plus key points
- `content/ccst-cyber/course/chapters/22-addressing-segmentation.en.md` / `.fr.md`: objectives 2.2.1–2.2.6, 6 sections plus key points
- `content/ccst-cyber/course/chapters/23-network-infrastructure.en.md` / `.fr.md`: objective 2.3.1, 6 sections plus key points
- `content/ccst-cyber/course/chapters/24-wireless-secure-access.en.md` / `.fr.md`: objectives 2.4.1–2.4.3 and 2.5.1–2.5.4, 8 sections plus key points (`soho-checklist` covers 2.4.1–2.4.3 together, as an ordered setup list for ordering questions)

## Checks

- `npx tsx factory/check-cert.ts ccst-cyber 21-tcpip-vulnerabilities 22-addressing-segmentation 23-network-infrastructure 24-wireless-secure-access`: 0 problems in these chapters.
- `npm run -s content:validate -- --cert ccst-cyber --course --chapters …`: 0 problems in these 4 chapters. The 28 remaining problems belong to chapters that other agents have not written yet.
- French spacing before `: ; ? !` was checked by a script. No curly quotes are used.

## Length (deviation)

English prose words, not counting code, markers or table rules: 21 = 1,445, 22 = 1,298, 23 = 1,149, 24 = 1,498. Entry level means the fundamentals target of 600–1,200 words, so three chapters are over it. The reasons:
- 21: one objective that lists seven protocols.
- 22: six objectives.
- 24: two merged topics with seven objectives.

I trimmed each chapter once. If the reviewer wants 1,200, these are the cut candidates:
- 21: the overview table in the first section, which repeats the per-protocol sections.
- 24: the clientless VPN row and the NAC "typical results" paragraph.

## Sources fetched (WebFetch)

- Wi-Fi Alliance, https://www.wi-fi.org/discover-wi-fi/security. Confirms that WPA3 is mandatory for Wi-Fi CERTIFIED devices, that WPA3 requires PMF, and that Enhanced Open gives unauthenticated encryption.
- Cisco, "WPA3 Deployment Guide", https://www.cisco.com/c/en/us/products/collateral/wireless/catalyst-9100ax-access-points/wpa3-dep-guide-og.html. Confirms SAE, resistance to offline dictionary attacks, forward secrecy, the optional SuiteB 192-bit mode, PMF on all WPA3 connections, transition mode ("use only when necessary"), OWE, and AES/CCMP128.
- Cisco tech note "Configure and Filter IP Access Lists", https://www.cisco.com/c/en/us/support/docs/security/ios-firewall/23602-confaccesslists.html. Confirms:
  - ACL number ranges: 1–99 and 1300–1999 (standard), 100–199 and 2000–2699 (extended);
  - the implicit deny and top-down processing;
  - wildcard bit meaning;
  - `ip access-group … in|out`;
  - "apply close to the source".
- Cisco, "Security Configuration Guide, Cisco IOS XE Dublin 17.12.x (Catalyst 9300) – Configuring Dynamic ARP Inspection". Confirms that DAI validates ARP against the DHCP snooping binding database, that all interfaces are untrusted by default, and the ARP spoofing description.
- Microsoft Learn, "Windows Firewall", https://learn.microsoft.com/en-us/windows/security/operating-system-security/network-security/windows-firewall/. Confirms:
  - the Domain, Private and Public profiles (Public is the default for unidentified networks and the most restrictive);
  - the default behaviour (inbound blocked unless solicited or matching a rule, outbound allowed);
  - the `Get-NetConnectionProfile` and `Set-NetConnectionProfile` cmdlets.
- Cisco, "Secure Client (including AnyConnect)". Confirms the product name Cisco Secure Client.
- Cisco, "Cisco Identity Services Engine (ISE)". Confirms profiling, posture-based access and quarantine. The page does not mention 802.1X or MAB.
- snort.org. Confirms that Snort is an open-source IPS, that it is a Cisco trademark and that Talos writes the subscriber ruleset. I dropped the claim "Snort is the engine of Cisco Secure Firewall" because the fetched page does not state it.
- Failed: the Catalyst 9300 17.12 DHCP chapter (404). DHCP snooping is described at concept level only: trusted and untrusted ports, server messages dropped on untrusted ports, binding table.

## Facts written from established knowledge, not refetched (to spot-check)

- TCP and protocol facts:
  - SYN cookies (RFC 4987);
  - DHCP UDP 67/68; DNS 53; DoT TCP 853 (RFC 7858); DoH on 443;
  - HSTS; the `Secure` and `HttpOnly` cookie flags;
  - routers do not forward directed broadcasts by default.
- IPv6 and addressing:
  - ranges: `fe80::/10`, `fc00::/7`, `2000::/3`, APIPA `169.254.0.0/16`;
  - RA Guard; random or temporary interface IDs;
  - port security against MAC flooding;
  - RFC 1918 blocks.
- Cisco NAT terms (inside/outside local/global). The `show ip nat translations` exhibit is an illustration consistent with IOS output columns and was not copied from a doc.
- Exhibits written from known formats: the Windows `arp -a` output and the Linux `netstat -nat` output with `SYN_RECV`.
- VPN protocols: IKE UDP 500/4500, ESP as IP protocol 50.
- Wireless: WPS PIN brute force; TKIP deprecated (the Wi-Fi Alliance page does not name it); WEP RC4.
- Access control:
  - 802.1X roles (supplicant, authenticator, authentication server); MAB;
  - firewall types (packet filter, stateful, NGFW, WAF).
- Cloud: shared responsibility by IaaS/PaaS/SaaS, NIST deployment models, hypervisor types 1 and 2.

## Notes for question writers and review

- Topic 2.1 is one objective covering seven protocols, and topic 2.3 is one objective covering eight technologies. The chapters give each protocol or technology its own section, so questions can spread across them.
- I avoided placement rules for standard ACLs ("standard close to the destination") because the fetched Cisco page gives only the general "close to the source" guidance.
- The `references: []` in `course.yaml` are untouched, because I am not allowed to edit that file. Candidate references: the fetched pages above.
- French terminology choices to review:
  - « usurpation » (spoofing), « empoisonnement du cache » (cache poisoning), « homme du milieu », « connexion semi-ouverte », « épuisement DHCP (starvation) », « serveur DHCP non autorisé (rogue) »;
  - « masque générique (wildcard mask) », « refus implicite », « pare-feu avec état », « proxy de transfert / proxy inverse »;
  - « confidentialité persistante (forward secrecy) », « trames de gestion protégées (PMF) », « tunnel complet / partagé », « supplicant (demandeur) / authenticator (authentificateur) », « isolement physique (air gap) ».
  - Windows profile names are bolded as **Public**, **Privé** and **Domaine**.
- NIST SP 800-61 (topic 5.4) is not used in these chapters.
