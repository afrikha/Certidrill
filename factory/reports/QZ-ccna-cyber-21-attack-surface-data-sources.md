# QZ-ccna-cyber-21-attack-surface-data-sources — report

File written: `content/ccna-cyber/quizzes/21-attack-surface-data-sources.yaml` (10 questions, English only).
Check: `npx tsx factory/check-quiz.ts ccna-cyber 21-attack-surface-data-sources` → 0 problem(s), 0 warning(s) (run before and after the candidate reread).

## Plan

| # | Obj. | Diff. | Type | Decision tested |
|---|---|---|---|---|
| 1 | 2.1.1 | 1 | single | Attack surface (entry points, counted) vs vulnerability (weakness, CVSS) |
| 2 | 2.2.1 | 1 | single | tcpdump flag letters: `[R.]` = RST + ACK |
| 3 | 2.1.1 | 2 | single | Hardening does not replace patching: remaining services can receive new vulnerabilities |
| 4 | 2.2.1 | 2 | single | Reading an ALLOW proxy entry (plain HTTP, no hash, reputation is not a verdict) |
| 5 | 2.2.1 | 2 | single | Source choice driven by retention and path: NetFlow (13 months) vs PCAP (72 h), proxy not on path |
| 6 | 2.2.1 | 3 | single | HTTPS: path visible only where the proxy decrypts; tcpdump holds ciphertext; passthrough = tunnel entry |
| 7 | 2.1.1 | 3 | dragdrop | Change → grow / shrink / remove vulnerability / detection only |
| 8 | 2.1.1 | 3 | multi (2 of 5) | Exhibit: fewer findings but larger surface; MFA does not remove an entry point |
| 9 | 2.2.1 | 3 | ordering | Pivot email gateway → proxy → PCAP (hash) → endpoints |
| 10 | 2.2.1 | 3 | multi (3 of 6) | ASA 302013/302014 with PAT: outbound, mapped port, duration/FINs; bytes have no direction; port ≠ app |

All 50 mock-exam questions of 2.1.1 and 2.2.1 were read first; the quiz avoids their decisions (no NAT-to-host lookup as the sole point, no SYN timeout, no NetFlow template/active timeout, no "which two NGFW fields", no surface-category matching, etc.).

## Sources fetched

csrc.nist.gov glossary (attack surface, vulnerability); tcpdump.org man page (flag characters, `.` = ACK, `-w`/`-r`, default snapshot 262144); OWASP Attack Surface Analysis cheat sheet; Cisco ASA syslog 302003–342008 (302013 inbound/outbound meaning, 302014 duration = lifetime, bytes = "data transfer of the connection", reason "TCP FINs" = normal close); RFC 3954 (flow definition, cumulative TCP_FLAGS, no payload field, unidirectional flows); Cisco "NGFW vs traditional firewall"; Cisco "Understand HTTPS Accesslog Format in Secure Web Appliance" (passthrough = CONNECT/TCP_CONNECT tunnel entry; "Full URL in transparent mode is only visible if SWA decrypts the traffic"); Cisco "Understand Secure Web Appliance Accesslogs" (fields).

## Doubts and unverified points

- **Q9, email gateway logs the URLs in the message body**: stated by the chapter; not checked on a Cisco Secure Email page in this task. The question depends on it (step 1).
- **Q9 and Q4, no file hash in proxy logs**: the Secure Web Appliance access log can carry a "File SHA" (SHA-256) field from the Secure Endpoint group. The chapter's proxy field list omits it. Q9 therefore states explicitly that the proxy logs record no file hash; Q4 only claims that the exhibit entry has no hash field. Suggest adding a sentence to the chapter's web filtering section: some proxies also log the file hash when file reputation is enabled.
- **Log formats**: the ASA lines use the short format of the chapter (and of the mock questions). The current 302014 format in Cisco's guide also has optional fields (teardown initiator, idfw user, rx ring, max-rate), and the reason table spells resets "TCP Reset - I/O" with spaces; the quiz uses only "TCP FINs", so nothing depends on that. The proxy line in Q4 is the chapter's key=value normalized format (titled "as normalized by the SIEM"), not the native SWA access log format.
- **Chapter**: the chapter's NetFlow table shows one record per connection with bidirectional-looking flags; RFC 3954 defines flows as unidirectional (one record per direction). Not wrong for the exam, but the chapter could say so. Not used by any quiz answer.
- Q2 exhibit: `win 0` on an RST segment is typical but the exact values are illustrative.
