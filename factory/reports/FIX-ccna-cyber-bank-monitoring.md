# FIX-ccna-cyber-bank-monitoring — correction pass, `content/ccna-cyber/questions/monitoring/`

Scope: 276 questions (prefixes `ccnacyber-2a-` to `ccnacyber-2e-`). Ids, objectives, types, difficulty and `status: draft` kept. Checks: `npm run -s content:validate -- --cert ccna-cyber` → 1104 files, 0 problem(s), 0 warning(s); `CERT=ccna-cyber npx tsx factory/validate.ts --prefix ccnacyber-2` → 276 files, 0 problem(s).

All exhibits were reread: NAT/PAT tables, flow byte and packet ratios, protocol percentages, the three-sigma thresholds, DNS query lengths, tcpdump sequence and acknowledgment numbers, Wireshark extension lengths (key_share 36, supported_versions 2 and 5), the Base64 PowerShell command (decodes to the stated Invoke-WebRequest) and the dates. No subnet, wildcard or routing computation in this domain.

## Changed files

### References (titles and current documents)
- `ccnacyber-2e-cert-mutual-tls`, `-cert-passive-ecdhe`, `-cert-tls12-cert-visible`, `-kex-key-share`, `-kex-pfs-methods`, `-kex-psk-resume`, `-suite-tls13-name`, `-ver-downgrade`, `-ver-negotiated-12`, `-ver-tls13-changes`, `ccnacyber-2c-mitm-tls-protects`: RFC 8446 → RFC 9846 (it obsoletes RFC 8446; same facts checked: legacy_version 0x0303 and supported_versions, downgrade sentinel, static RSA/DH removed, handshake encrypted after ServerHello, key_share, CertificateRequest/CertificateVerify). https://www.rfc-editor.org/rfc/rfc9846
- `ccnacyber-2e-kex-psk-resume`: explanation reworded to RFC 9846's wording of the three key exchange modes (no longer the RFC 8446 labels). https://www.rfc-editor.org/rfc/rfc9846
- `ccnacyber-2a-as-cvss-local-vector`, `-as-patch-priority-exposed`: title "CVSS v3.1 Specification Document" (page `<title>`, as fetched for Q-ccna-cyber-5a). https://www.first.org/cvss/v3.1/specification-document
- `ccnacyber-2a-as-firewall-exposure`, `-ds-asa-no-connection`, `-ds-proxy-block-malware`, `-ds-proxy-log-fields`, `-ds-proxy-visitors`: SP 800-41 Rev. 1 title normalized to the document title "Guidelines on Firewalls and Firewall Policy". https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-41r1.pdf
- `ccnacyber-2e-evade-log-cleared`: full title "1102(S) The audit log was cleared. - Windows 10 | Microsoft Learn". https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-1102
- `ccnacyber-2d-se-lookalike-dmarc-pass`: RFC 8601 URL without `.html`, like the other citations. https://www.rfc-editor.org/rfc/rfc8601
- `ccnacyber-2c-sqli-time-delay`, `-sqli-error-quote` (reference added), `-sqli-comment-login` (replaces the Top 10 A05 reference): Cisco "Understanding SQL Injection" (sleep() delay, `--` comment removing the password check, SQL errors aid attackers), host now accepted. https://sec.cloudapps.cisco.com/security/center/resources/sql_injection.html

### Exhibit
- `ccnacyber-2c-syn-rst-backscatter`: exhibit title now names `tcpdump -n -S`. Without `-S`, tcpdump prints relative sequence numbers, so the RST would show `seq 1`, not `seq 2849111`, which the explanation relies on. https://www.tcpdump.org/manpages/tcpdump.1.html

### Near-duplicates across batches (same decision, same answer): one of each pair rewritten
- `ccnacyber-2e-cert-tls13-metadata` (same decision as `2b-enc-tls13-visible`: what a sensor sees in TLS 1.3). Now: why a self-signed-certificate rule goes blind with TLS 1.3, and what restores visibility (inspection proxy). Certificate Transparency is a distractor: logs refuse certificates without a chain to a known root. https://www.rfc-editor.org/rfc/rfc9846, https://www.rfc-editor.org/rfc/rfc6962
- `ccnacyber-2e-evade-tor-relay-list` (same decision as `2b-tor-detection`: find Tor users with the relay list). Now: limitation of blocking known anonymity networks (ATT&CK M1037 text: "may be circumvented by other techniques like Domain Fronting"). https://attack.mitre.org/techniques/T1090/003/
- `ccnacyber-2e-evade-masquerade-path` (same decision as `2d-ep-mw-masquerade-svchost`: svchost.exe in a user folder under explorer.exe). Now: which hunting-rule condition isolates masquerading copies (path or parent). https://attack.mitre.org/techniques/T1036/005/
- `ccnacyber-2e-evade-rootkit-crossview` (same decision as `2d-ep-mw-rootkit-hidden`: host tools versus network view → rootkit). Now: how a rootkit hides the session (hooking the OS calls that report system information, as T1014 states). https://attack.mitre.org/techniques/T1014/
- `ccnacyber-2b-trans-uri-hunt` (same decision as `2a-ds-proxy-visitors`: the web proxy log answers who requested a URL). Now: read proxy transaction records (status and size) to find which host actually received the file. https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-92.pdf
- `ccnacyber-2a-ds-asa-nat-host` (same decision as `2b-nat-pat-port-match`: find the inside host behind PAT). Now the reverse question: which mapped source address and port the partner saw (the mapped socket in 305011/302013, two hosts with the same real port). https://www.cisco.com/c/en/us/td/docs/security/asa/syslog/asa-syslog/syslog-messages-302003-to-342008.html

## Verified, left as is
- Titles confirmed by fetch: ASA syslog pages "…101001 to 199027…" (URL keeps 199021) and "…302003 to 342008…"; 106015 format and explanation; "SYN Timeout" teardown reason (30 s); Catalyst 9300 17.12 "Port Security" long title; NBAR guide title; "Understanding Denial-of-Service Attacks | CISA"; Talos "force multiplier" wording.
- Settled rules: CVSS questions all name v3.1, and no answer depends on a v3.1/v4.0 difference. No SP 800-61, PSI, ATT&CK tactic count, "Defense Evasion" or technique ID in any stem or option; the T1656 references were already updated to T1684.001. The "16 characters" password option (2c-mitm-tls-protects) is an unrelated distractor.
- `(Choose two.)` in parentheses (2c, 2d) is kept: it is the majority form across the ccna-cyber bank.

## Not confirmed / left as is
- Cisco "Understanding SQL Injection": the fetch gave the heading, not the `<title>`. The title follows the heading, as the bank already does for "Understanding Access Control List Logging".
- Talos blog: the `<title>` was not visible (heading only); the title is kept as the heading.
- `tcpdump -S` (absolute sequence numbers) is from the tcpdump man page as known, not re-fetched in this pass.
- Generic, vendor-neutral exhibit layouts (proxy, NGFW, email gateway, flow collector, IDS, EDR, sign-in logs, Wireshark detail lines, openssl certificate text, Linux segfault line, `ss`, `reg query`, `arp -a`, `ipconfig /all`) were checked for internal consistency, not against a vendor format page. No answer depends on a vendor-specific field.
- Facts from knowledge that the answers rely on but no page fetched in this pass confirms: genuine svchost.exe in System32 started by services.exe (2d-ep-mw-masquerade-svchost, 2e-evade-masquerade-path); Tor relay addresses being public (2b-tor-detection, 2b-tor-corporate-risk; torproject.org is not an accepted host); event 4624 logon type 3; the Windows hosts file being read before DNS.
- 2c-sqli-time-delay: MySQL short-circuiting `1=2 AND SLEEP(5)` (38 ms line) depends on the query plan; the question asks only for the technique, which that line does not change.
- Overlaps kept, because in each pair one side is a single target of a matching item: `2d-se-match-controls` t3 (callback for a supplier bank change) versus `2d-se-bec-supplier-account`, and `2b-tor-viewpoints` (web log shows the exit relay) versus `2e-evade-proxy-chain` (destination sees the last relay). A later pass can vary these targets if stricter deduplication is wanted.
