# Q-ccna-auto-6c — report

54 standalone questions in `content/ccna-auto/questions/network/`, prefix `ccnaauto-6c-`, English only, `status: draft`.

- Per objective: 6.7.1 = 18 (`port-*`), 6.8.1 = 18 (`conn-*`), 6.9.1 = 18 (`cons-*`).
- Types: single 39, multi 9 (8 "Choose two.", 1 "Choose three."), dragdrop 4, ordering 2. No scoring NOTE.
- Difficulty: 16 easy / 27 medium / 11 hard (30 / 50 / 20 %).
- Exhibits: 18 of 54 (ss, nc, ip route, nslookup, show ip nat translations, IOS XE ACL, curl -v, tracebacks, code, measurement tables, an assistant recommendation).
- Checks: `CERT=ccna-auto npx tsx factory/validate.ts --prefix ccnaauto-6c-` → 54 files, 0 problem(s); `npm run content:validate -- --cert ccna-auto --prefix ccnaauto-6c-` → 0 problem(s), 0 warning(s).

## Sources fetched (2026-12-08) and used as references

RFC 6335 (port ranges), RFC 6242 (NETCONF over SSH, port 830, `netconf` subsystem only on 830 by default), RFC 4253 (SSH port 22), RFC 854 (Telnet port 23), RFC 9110 (default ports 80/443; 407, 502, 504; CONNECT 2xx tunnel), RFC 1035 (DNS TCP/UDP 53, 512-byte UDP limit), RFC 3417 (SNMP UDP 161/162), RFC 768 (UDP no delivery guarantee), RFC 3022 (traditional NAT outbound only, static maps for inbound), RFC 5382 (TCP NAT idle timeout ≥ 2 h 4 min), RFC 5681 (loss as congestion signal), RFC 7323 (64 KiB window without scaling), RFC 6585 (429, 511); IOS XE 17.17 NETCONF and 17.12 RESTCONF configuration guides; requests "Advanced Usage" (proxies, `no_proxy`, `socks5` vs `socks5h`, timeouts per IP address, no retries by default, Session keep-alive); Cisco tech notes on PMTUD/MSS with GRE and IPsec, split tunneling (Secure Client on ASA), jitter, and delay (6 µs/km); Meraki "How to Use the Cisco Meraki Dashboard API" (10 calls/s per organization, Retry-After) and "Upstream Firewall Rules for Cloud Connectivity" (outbound tunnel, UDP 123 to pool.ntp.org).

Not usable: `developer.cisco.com/meraki/api-v1/rate-limit/` (404); the old URL of the split-tunnel tech note (404, the current one is under `anyconnect-secure-mobility-client/`).

## Doubts for the reviewer

- **Tool outputs written from experience, not from a fetched page**: `nc -zv` messages of netcat-openbsd ("timed out: Operation now in progress", "failed: Connection refused", "succeeded!"), `nslookup` NXDOMAIN layout, `ss -tn` columns, `ip route` lines, the requests `ConnectionError` traceback (shortened with "..."), `show ip nat translations` header. Kept short and consistent with the stems.
- `requests` raising `ProxyError` when a proxy refuses the CONNECT tunnel (`conn-no-proxy-internal`): known behaviour, not stated on the fetched page.
- `conn-order-proxy-connect`: that requests tunnels HTTPS through an HTTP proxy with CONNECT is from knowledge of urllib3; RFC 9110 only confirms the CONNECT/2xx tunnel semantics.
- IOS XE: a closed port (NETCONF not enabled) answers with a TCP reset, so "refused" means "not listening" (`port-check-model-driven`, `conn-multi-mgmt-ports`). Standard TCP behaviour, not confirmed on a Cisco page. The IOS ACL keyword `www` = port 80 and "first match" ACL processing (`port-acl-restconf-entry`) were not re-fetched.
- `cons-mtu-mss-value`: the tech note recommends a 1400-byte tunnel MTU for GRE + IPsec and states MSS = MTU − 40; the value 1360 is derived, the note's own example is `ip tcp adjust-mss 1460`.
- Weak references: the bandwidth arithmetic questions (`cons-bw-transfer-time`, `cons-bw-local-image-server`, `cons-polling-bandwidth`) and `cons-lat-upgrade-no-help` cite the Cisco "Understanding Delay in Packet Voice Networks" note (serialization delay tied to clock rate, propagation delay); no fetched page states the "size × 8 / rate" estimate in those words. `cons-lat-bulk-endpoint` describes a generic API (rate limit and bulk endpoint stated in the stem) and cites RFC 6585 for 429.
- `cons-jitter-buffer`: the Cisco jitter note describes the playout buffer and discards of out-of-range packets; the "larger buffer adds delay" trade-off is implied, not written.
- Overlap with existing questions, checked by grep: NETCONF on 830 (`3c-md-netconf-facts`, `2c-ts-restconf-port-830`), TLS-inspecting proxy and `verify` CA bundle (2b/2d), webhooks behind NAT (`2a-webhook-no-inbound`), Session benefits and concurrency (2d), 6b topology/firewall questions. The 6c questions test other decisions (which rule/port, the cause of a given symptom, the arithmetic), but a reviewer may want to compare `conn-webhook-private-target` with `2a-webhook-no-inbound`, and `port-acl-restconf-entry` with `6b-topo-fw-rule-wrong-port`.
