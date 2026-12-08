# Q-ccst-cyber-4a — questions, CCST Cybersecurity (100-160), domain `risk`, prefix `ccstcyber-4a-`

## Result

- 44 standalone questions in `content/ccst-cyber/questions/risk/ccstcyber-4a-*.yaml`, English and French, all `status: draft`.
- Objectives: 4.1.1 = 11, 4.1.2 = 11, 4.1.3 = 11, 4.2.1 = 6, 4.2.2 = 5.
- Types: single 32, multi 7 ("Choose two."), dragdrop 3 (matching, `reuse: true`), ordering 2. No scoring NOTE.
- Difficulty: 15 easy / 22 medium / 7 hard. Correct single answers: a 6, b 7, c 10, d 9. 13 questions have an exhibit.
- `CERT=ccst-cyber npx tsx factory/validate.ts --prefix ccstcyber-4a-` → 44 files, 0 problem(s).
- `npm run -s content:validate -- --cert ccst-cyber --prefix ccstcyber-4a-` → 0 problem(s), 0 warning(s).

## Sources read (2026-12-08)

- NIST SP 800-115 (nvlpubs, downloaded): passive vs active network discovery (sniffer, no probe, misses silent hosts), port and service identification, banner grabbing, open/closed/filtered, port scanners do not identify vulnerabilities, credentialed vs network scanning, internal/external viewpoints, external testing starting with public registration data and DNS, scanner signature updates, false positives, DoS checks and after-hours scanning, scanner-specific risk levels (FTP example), penetration test phases (planning, discovery, attack, reporting), root causes, mitigation recommendations, reporting audiences, testing a remediation before production.
- NIST SP 800-40 Rev. 4 (text already downloaded by another agent, same official PDF): risk responses, vulnerability management life cycle, verification, emergency mitigation, unpatchable assets.
- CISA KEV catalog page (WebFetch; curl gets "Access Denied"): "authoritative source of vulnerabilities that have been exploited in the wild", use "as an input to their vulnerability management prioritization framework".
- FIRST CVSS v3.1 specification (cached text) and v3.1 User Guide (WebFetch): severity scale, base/temporal/environmental groups, metric values (AV:N/A/L/P, PR:N/L/H, UI:N/R), "should not be used alone to assess risk".
- Cisco Security Vulnerability Policy (WebFetch): CVSS v3.1 base score from Cisco, "End users are encouraged to compute the Environmental score", Cisco is a CNA.
- MITRE ATT&CK Reconnaissance tactic page (WebFetch): passive sources vs Active Scanning. Used only as a reference; no question depends on a tactic count, a tactic name or a technique ID.
- CSRC glossary pages (curl): port scanning, vulnerability scanning, banner grabbing, false positive, penetration testing, CVE, National Vulnerability Database.
- RFC 9293 (curl): a closed port answers a SYN with RST.
- nmap.org reference guide (WebFetch, verification only, not cited because the host is not in `lib/vendors.ts`): output layout of the three `nmap` exhibits ("Nmap scan report for…", "Host is up (…s latency).", "Not shown: N closed ports", PORT/STATE/SERVICE).

## Doubts and choices

- **Nmap output wording**: the exhibits copy the layout of the reference guide's example ("Not shown: 995 closed ports"). Recent Nmap releases print "Not shown: N closed tcp ports (reset)"; I could not run Nmap here (installing it was refused), so I kept the documented form. Service names msrpc, netbios-ssn, microsoft-ds, vnc, ssh, http, https, mysql are Nmap's usual names (from memory).
- **SSH banner** `SSH-2.0-OpenSSH_8.9p1` (`ccstcyber-4a-recon-ssh-banner`): format from RFC 4253 knowledge, not refetched.
- **Filtered state with ICMP "administratively prohibited"** (`ccstcyber-4a-dd-tcp-port-states`): taught by chapter 41 and Nmap's documentation; the fetched Nmap page was truncated on that sentence.
- **Remediation vs mitigation** (`ccstcyber-4a-dd-remediate-mitigate`): chapter 41 vocabulary. NIST SP 800-40 Rev. 4 puts patching under "Mitigate" and uninstalling under "Avoid", so each item defines its category ("vulnerability removed" / "remains, risk reduced") and I left out the ambiguous "uninstall" case.
- **Overlap with batch 4b** (written at the same time, objective 4.3.1): `ccstcyber-4b-workaround-vuln-remains` and my dragdrop both say a mitigation leaves the vulnerability in place; `ccstcyber-4b-same-vuln-two-servers` / `-cvss-severity-not-risk` and my `ccstcyber-4a-vm-prioritize-exposed` all say the base score is not the priority. I changed my F1 from an isolated lab to an internal file server, so that the question turns on KEV exploitation plus exposure. I replaced a planned "CVE vs CVSS" question with "what NVD adds" (`ccstcyber-4a-db-nvd-enrichment`) because 4b already asks about the CVE identifier.
- NVD (nvd.nist.gov) and cve.org pages only render with JavaScript: NVD facts are cited from SP 800-115 and the CSRC glossary instead.
- Fictional products and scanner layouts: "FileShare Server", "Database server 15.x", "web server software 2.4.57", and the scan summaries are invented and tied to no real product. No CVE identifier is used.
- `ccstcyber-4a-m-policy-from-findings` shows no deadline value in the options. The explanation describes "a maximum remediation time per severity" without a number.
