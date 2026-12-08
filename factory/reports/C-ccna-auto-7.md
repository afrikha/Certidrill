# C-ccna-auto-7 — report

Chapters written (English only, `status: draft` in course.yaml unchanged):

- `content/ccna-auto/course/chapters/63-ip-services-ports.en.md` — sections dhcp, dns, nat, snmp, ntp (6.6.1), ports (6.7.1), key-points. About 1,880 words outside code.
- `content/ccna-auto/course/chapters/64-application-connectivity.en.md` — sections layered-diagnosis, nat-problems, blocked-ports, proxies, vpn (6.8.1), network-constraints (6.9.1), key-points. About 2,040 words outside code.

Checks: `npx tsx factory/check-cert.ts ccna-auto 63-ip-services-ports 64-application-connectivity` → 0 problems for these chapters; `npm run content:validate -- --cert ccna-auto --course --chapters 63-ip-services-ports,64-application-connectivity` → 0 problem(s).

## Verified (fetched 2026-12-08)

- IOS XE 17.12 Programmability Configuration Guide, NETCONF chapter: SSH transport, default port 830, `netconf-yang`.
- Same guide, RESTCONF chapter: HTTPS (RFC 8040), port 443 in examples, `restconf` + `ip http secure-server`, root `/restconf`, `application/yang-data+json|xml`.
- Same guide, ZTP chapter: boot without startup configuration → DHCP, option 67 = path of the Python script on HTTP/TFTP server, Guest Shell.
- Meraki "Upstream Firewall Rules for Cloud Connectivity": tunnel always initiated outbound, UDP 7351 with HTTP/HTTPS fallback.
- requests docs (Advanced Usage, API): proxy env vars (lower and uppercase), `proxies`, proxy basic auth syntax, `verify`, `REQUESTS_CA_BUNDLE`/`CURL_CA_BUNDLE`, `verify=False` risk, no default timeout, connect/read tuple, Session keep-alive, `ConnectTimeout`/`ReadTimeout`/`Timeout`, `SSLError`.
- libcurl error list (curl.se, not an accepted reference host, used only to check facts, not linked): exit codes 5, 6, 7, 28, 35, 56, 60.

## From memory, not fetched (standard facts; worth a reviewer's glance)

- RFC facts: DHCP UDP 67/68 (RFC 2131), DNS 53, SNMP 161/162 and v3 security levels, NTP UDP 123 and stratum 16 = unsynchronized (RFC 5905), NETCONF over TLS 6513 (RFC 7589), port ranges (RFC 6335), syslog UDP 514, TFTP 69. Consistent with the CCNA chapters already in the repository (DHCP, SNMP).
- `requests.exceptions.ProxyError` exists (not visible in the truncated API page). Behaviour "HTTPS through a proxy answering 407 → `ProxyError` in requests, curl exit 56": from experience, not from a fetched page. Doubt: if a reviewer prefers, simplify that table row to "the proxy answers 407".
- `requests` honoring CIDR entries in `NO_PROXY` (example `10.0.0.0/8`): from knowledge of the library's code, not stated on the fetched page.
- `Test-NetConnection -Port`, `nc -zv`, `ss -tln`, `ip tcp adjust-mss`: standard, not fetched.
- Meraki API `Authorization: Bearer` header in the proxy example: not re-fetched (Meraki v1 accepts Bearer).

## Deviations / notes

- Webex developer pages load with JavaScript: no Webex-specific webhook fact was used (the chapter speaks of webhooks generically).
- No `references` added to course.yaml (task forbids editing it); no links in the chapters.
- No numeric voice targets (latency/jitter/loss budgets) were given, since none was verified.
