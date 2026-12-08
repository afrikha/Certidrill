# Q-ccst-cyber-2b: questions, CCST Cybersecurity, domain `network` (2026-12-08)

## Result

62 standalone questions in `content/ccst-cyber/questions/network/`, prefix `ccstcyber-2b-`, English and French, all `status: draft`.

| Objective | Count | Types |
|---|---|---|
| 2.3.1 | 21 | 15 single, 3 multi, 2 dragdrop, 1 ordering |
| 2.4.1 | 7 | 6 single, 1 multi |
| 2.4.2 | 7 | 5 single, 1 multi, 1 dragdrop |
| 2.4.3 | 7 | 6 single, 1 multi |
| 2.5.1 | 5 | 4 single, 1 multi |
| 2.5.2 | 5 | 4 single, 1 multi |
| 2.5.3 | 5 | 4 single, 1 multi |
| 2.5.4 | 5 | 2 single, 1 multi, 1 dragdrop, 1 ordering |

- Types: single 46, multi 10, dragdrop 4, ordering 2. The task asked for 45 single, which made 61 in total, so one single was added to reach 62.
- Difficulty: 22 easy, 31 medium, 9 hard (35 / 50 / 15 %).
- 20 questions have exhibits (32 %): IOS ACL configurations, firewall rule tables, an sshd log, an Apache access log, a `netsh advfirewall` command, a capture summary, topologies, tickets and NAC events.
- Correct option positions of the singles: a 12, b 13, c 12, d 9. Options are shuffled at display anyway.
- No NOTE sentence (all or nothing). Multi stems end with "(Choose two.)" / « (Choisissez deux réponses.) ».

## Checks

- `CERT=ccst-cyber npx tsx factory/validate.ts --prefix ccstcyber-2b-`: 62 files, 0 problem(s).
- `npm run -s content:validate -- --cert ccst-cyber --prefix ccstcyber-2b-`: 62 files, 0 problem(s), 0 warning(s).
- A script checked French spacing before `: ; ? !` and the absence of curly quotes. It also flagged correct options that were clearly longer than the others, and those options were rebalanced.

## Sources fetched (WebFetch, 2026-12-08), used as references

- Cisco, "Configure IP Access Lists", tech note 23602. It confirms:
  - ACL number ranges;
  - the implicit deny and top-down, first-match processing;
  - wildcard bits, `host` and `any`;
  - `ip access-group … in|out`;
  - "apply close to the source".
- Cisco, "WPA3 Deployment Guide". It confirms that SAE limits offline dictionary attacks and gives forward secrecy. It also confirms transition mode (WPA3 clients use SAE, WPA2 clients use PSK; use it "only when necessary"), PMF being mandatory, OWE and SuiteB-192.
- Wi-Fi Alliance, "Security". WPA3 is mandatory for Wi-Fi CERTIFIED devices, and Enhanced Open gives unauthenticated encryption.
- Meraki documentation:
  - "Wireless Fundamentals: Encryption and Authentication": WEP is insecure, TKIP is vulnerable, and a hidden SSID is revealed by probe requests and association frames.
  - "How to Configure Hidden SSIDs": no security, blank SSID in beacons, manual profile needed, SSID and passphrase case sensitive.
  - "MAC-Based Access Control Using Cisco ISE": MAC spoofing, and no wireless encryption.
  - "Wireless Access Control": MAC-based access control through RADIUS, layer 2 client isolation, and randomized MACs described as locally administered.
  - "Air Marshal": spoofs, meaning APs that impersonate your SSID.
- Apple Support, "Use private Wi-Fi addresses on Apple devices".
- Cisco, "What Is a Firewall?": packet filtering, stateful inspection and NGFW capabilities.
- Microsoft Learn, "Windows Firewall": default behaviour, host-based firewall and defense in depth. "Manage Windows Firewall With the Command Line": the `netsh advfirewall set allprofiles firewallpolicy blockinbound,allowoutbound` command.
- OWASP, "Web Application Firewall" (community.owasp.org): HTTP rules against SQL injection and XSS, deployed as a reverse proxy.
- VPN sources:
  - Cisco, "What Is a Virtual Private Network (VPN)?": remote access vs site-to-site, data in transit, endpoint posture checks.
  - Cisco, "Cisco RV Routers VPN Overview and Best Practices": IKE phase 1 authenticates the peers; certificates are preferred over a PSK; SSL VPN over HTTPS.
  - RFC 7296: IKE on UDP 500, and on 4500 for NAT traversal.
- NAC and 802.1X sources:
  - Cisco, "NAC explained…": posture checks, and blocking, quarantine or restricted access.
  - Catalyst 9300 IOS XE 17.18 security configuration guide, "Configuring IEEE 802.1x Port-Based Authentication". It confirms the roles, EAPOL/CDP/STP only before authentication, MAB with the MAC address used as identity, and dynamic VLAN assignment.
- Cisco Catalyst SD-WAN IPS guide (IDS mode alerts only; IPS mode acts) and snort.org (read but not cited).
- NIST sources:
  - Glossary entries for "demilitarized zone", "honeypot" and "proxy server".
  - SP 800-44 Ver. 2 (PDF text extracted): DMZ designs, the two-firewall DMZ, reverse proxies hiding banners, and IDPS. The PDF also says host-based IDPS are useful when traffic is encrypted, and that signatures are limited against zero-day attacks.
  - SP 800-125 (PDF text): bare-metal vs hosted virtualization, escape, inter-VM traffic invisible to physical monitoring, and snapshots holding RAM contents.
  - SP 800-145 (PDF text): the IaaS, PaaS and SaaS control boundaries, and the deployment models.

## Doubts and points to review

1. **Facts from established knowledge, not found on a fetched page:**
   - the WPS weakness (only an explanation says to disable it);
   - the "type 1 / type 2" labels (NIST uses "bare metal" and "hosted");
   - the rule "second hex digit 2, 6, A or E" for locally administered unicast MACs;
   - the access point answering directed probe requests for a hidden SSID (frame 3 of the capture exhibit);
   - the SaaS customer keeping account management and MFA (SP 800-145 only says that the consumer manages limited user-specific settings);
   - the IoT SSID mapped to a separate network: the Meraki page cited covers SSID settings and isolation, not this design in so many words.
2. **Exhibits written from known formats, not copied from a document:**
   - the OpenSSH `sshd` log lines;
   - the Apache combined log lines;
   - the generic firewall rule table, router MAC-filter status, capture summary, tickets and NAC event, which are fictional summaries and not a product's output.

   For Windows, only the documented `netsh` command is shown, with no output, because I could not verify the output of `show currentprofile`.
3. **Reference titles:**
   - The Cisco NAC page title is "NAC explained: Control who connects to your network [Guide] - Cisco". It may be a renamed page behind the old URL; curl gets 403 from Cisco, so I could not check for a redirect.
   - The IPS reference is product documentation (the SD-WAN guide), because no general Cisco IDS/IPS page was found.
   - SP 800-125 and SP 800-145 are cited through their nvlpubs PDF, with the document title.
4. **Not used on purpose:**
   - ESP as IP protocol 50 (not verified on a fetched page);
   - split versus full tunnel (no fetched source);
   - transparent proxies;
   - default SSID renaming (no source found; the course mentions it).
5. **Defensive scope:** two exhibits show attack traces (password guessing in a honeypot log and a URL-encoded SQL injection in a web log). The questions only ask the reader to interpret them or choose a control.
6. No question depends on CVSS, NIST SP 800-61, ATT&CK or PSI. Batch 2a covers other objectives (2.1, 2.2), so no overlap is expected.
7. The `ccstcyber-2b-zone-default-deny` question and course chapter 23 both use "least privilege between zones". The course's "Zero Trust" was not tested because no NIST SP 800-207 page was fetched.
