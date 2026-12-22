# FIX-ssca-course-3: chapters 41 to 46 and their quizzes

Date: 2026-12-22. Part of FIX-ssca-course. Ids, objectives, types, difficulty, section markers and `status: draft` are unchanged.

Checks: `npx tsx factory/check-cert.ts ssca` → 0 course problem; `npx tsx factory/check-quiz.ts ssca` → 0 problem(s), 0 warning(s); `npm run -s content:validate -- --cert ssca` → 0 problem(s), 0 warning(s).

`olh/N` = `https://securitydocs.cisco.com/docs/csa/olh/N.dita`, the text of the Secure Access help. `CSAH/` = `https://www.cisco.com/c/en/us/td/docs/security/secure-access/secure-access-help/CiscoSecureAccessHelp/`.

**Marked (bank)**: this pass did not open the source again; the fact comes from a bank question or from the Q- and FIX- reports of the bank, which read the page named.

## Changed files: chapters

- `41-dns-security.en.md`: **corrected**, the status table: port 443 is normally UDP (the page also lists TCP 443 and 53), "Disabled while you are on a trusted network" concerns the trusted network of the VPN; added Reserved, Disabled, Not Required, Agent Unavailable (olh/121554). Added: the five DNS backoff settings (olh/120351); import of DNS suffixes and `noAutoSuffix`, asked by FIX-ssca-bank-access-1 (olh/121532, olh/121484); no support on Windows Server (olh/121567); isolated sites and at least two appliances (olh/121798); NAT in front of the appliances (olh/121796, olh/121789); DNSCrypt dropped by an IPS (olh/121790; the exemption itself: bank, CSAH/virtual-appliances-intro/get_started_with_virtual_appliances.html); DNS64 resolvers; confirmation link of a new network (bank, CSAH/basic-network-setup-intro/manage-registered-networks.html); DNS over TLS on TCP 853 (bank, `ssca-4a-dns-bypass-match`).
- `42-secure-web-gateway.en.md`: **corrected**, Disable Decryption for Specific Sources concerns the IPS only (olh/119694); custom Do Not Decrypt lists act on the gateway only, and the system-provided list applies to all IPS profiles and, according to Cisco, also stops the decryption of the gateway, asked by FIX-ssca-bank-access-1 (https://www.cisco.com/c/en/us/support/docs/security/secure-access/226535-configure-sse-do-not-decrypt-for-ips.html, olh/120111, olh/118787); names of the entries **Bypass web proxy only** and **Bypass Secure Access** (olh/120355, olh/122165); client certificates need a bypass (tech note 225927); 50 MB sentence (olh/118727); Microsoft 365 Compatibility limited to Optimize and Allow (olh/119708). Added: Configuration Error, trusted networks (olh/121555), SWG backoff (olh/120360), fail open (bank, tech note 222351), profile missing (bank), sandbox region and size (olh/120206, olh/119009), limits of isolation, geolocation destinations (bank, CSAH/internet-access-rules-intro/get_started_with_internet_access_rules.html), Client Resolved Domain list (olh/168611), "Continue" on the Warn page (olh/119695). One sentence of the introduction removed to save length.
- `43-data-loss-prevention.en.md`: **corrected**, Revoke Access by platform, in the table, the trap and the key points: named users on Google Drive and Dropbox only (olh/168772 and the platform options quoted in the Q- and QZ- reports); IDM levels "60 % or more" and "20 % or more" (olh/120041); binary executables only (olh/161419). Added: Monitor as the only action of some platforms (olh/168772), thresholds and proximity (olh/119429), indexer monitor mode (olh/120058), file size alone (olh/161419), no email for network identities (olh/161433), fail mode per channel, file name search, machine learning and form data, Event Actor (bank).
- `44-casb.en.md`: **corrected**, the conditions of the advanced application controls (named applications or application list, not a whole category) (olh/120249, olh/120315). Added: 3 to 10 packets (bank, CSAH/internet-access-rules-intro/add_an_internet_access_rule.html); Microsoft sign-in domains still decrypted; conditions for a Microsoft 365 tenant; Outlook with Monitor only (olh/118888, olh/119788); guests (bank, https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/tenant-restrictions); YouTube (olh/168300).
- `45-resource-connectors-ipsec-backhaul.en.md`: **corrected**, "no ECMP with NAT" for private access only, in the text, the table and the key points (olh/154996); default AS numbers 32644 and 64512 (olh/122504); the DPD timeout concerns the Secure Access side; statuses Inactive and Active, Connected no longer overlaps Warning (olh/120415, olh/120440). Added: connector updates and certificate (olh/169985, olh/120729), group statuses (olh/154921), alternate DNS servers and reachability test (help pages on connectors), translated and original CIDR, /22 parts, summary subnets, 10,000 routes (questions `ssca-4c-*` and their pages), AWS and Azure (olh/169185, olh/121326).
- `46-branch-connectivity.en.md`: **corrected**, internal networks are a source of internet access rules, asked by FIX-ssca-bank-access-1; a private access rule takes a CIDR block instead (olh/120226, olh/120262, olh/119997); name of **Fail Back to Routing**; default tracker. Added: email identity behind NAT (olh/121335), BGP route filters (olh/172937, olh/172941), traffic between Meraki hubs (bank, https://documentation.meraki.com/SASE_and_SD-WAN/MX/Integrations/SASE/Getting_Started/Cisco_SASE:_Sites_Connectivity), internal network before the bypass option.

## Changed files: quizzes

- `44-casb.yaml`, question 4: the rule it rested on (API functions need a tenant that its administrator authorizes) is now in the stem.
- Quizzes 41, 42, 43, 45 and 46: read again, no change. No answer was wrong, and none is contradicted by the corrected chapters.
- No bank question was changed: none depends on a corrected sentence.

## Not confirmed / left as is

- **Method**: twice, a WebFetch of www.cisco.com (tech notes 226535, second reading, and 225927) was sent in the same message as a shell command. Never curl on this host. No access refused, except one wrong address of my own (404).
- **System-provided list and the gateway**: 226535 says that it stops both decryptions, 222492 says so only if the list is attached to the security profile. The chapter writes "according to Cisco".
- **50 MB**: olh/118727 says "scans only the first 50 MB" and also "does not scan any content of files greater than 50 MB". The chapter says that larger files are not fully scanned.
- **Revoke Access**: the general sentence of olh/168772 (all external and internal users) contradicts the options listed for OneDrive. The chapter follows the options.
- **ECMP and NAT**: olh/120415 excludes ECMP with NAT, olh/154996 only for private access. The more precise page is followed.
- **Internal networks as a source**: olh/120333 omits them, olh/120226 and olh/120262 name them.
- **Delete in SaaS API DLP**: "Webex Teams only" in the text of olh/168772, Slack and Webex in its table. The chapter keeps "some messaging platforms only".
- **Bypass name**: tech note 225927 writes "Bypass Secure Proxy"; the name of the help page is used.
- **Left out**: number and distance of the proximity keywords (10 or 20 terms by page), Meraki's secondary tunnel (its pages disagree), the limit of Google Drive to organizations with one domain.
- **Length**: the chapters have about 2,040 to 2,230 words when the table bars are not counted (up to 2,510 with `wc -w`).

## Priority for the human review

1. Chapter 42: the table of the Do Not Decrypt lists and Disable Decryption for Specific Sources.
2. Chapter 43: Revoke Access, to check in a OneDrive tenant.
3. Chapter 45: default AS numbers (November 2025) and ECMP with NAT, which can change.
4. Chapter 46: internal networks as a source, to check in the form of an internet access rule.
