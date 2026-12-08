# QZ-ccna-auto-64-application-connectivity — report

File written: `content/ccna-auto/quizzes/64-application-connectivity.yaml` (10 questions, `ccnaauto-qz-64-01` to `-10`, English only).
Check: `npx tsx factory/check-quiz.ts ccna-auto 64-application-connectivity` → 0 problem(s), 0 warning(s) (run before and after the candidate reread).

## Layout

| # | Obj. | Diff. | Type | Decision tested |
|---|---|---|---|---|
| 1 | 6.8.1 | 1 | single | Meraki devices work behind PAT because the tunnel is initiated outbound |
| 2 | 6.9.1 | 1 | single | requests has no default timeout (call hangs) |
| 3 | 6.8.1 | 2 | single | `ss -tln` shows the service bound to 127.0.0.1: refused remotely, rebind |
| 4 | 6.8.1 | 2 | single | TLS-inspecting proxy: trust the enterprise CA (`REQUESTS_CA_BUNDLE`), not `verify=False` |
| 5 | 6.9.1 | 2 | multi (2 of 5) | Which calls are safe to retry after a read timeout (GET, PUT) |
| 6 | 6.8.1 | 3 | multi (2 of 5) | Webhook through static PAT on 8443 while the URL uses the default 443: two fixes |
| 7 | 6.9.1 | 3 | dragdrop | Situation → design response (Session, Retry-After, push, local image server) |
| 8 | 6.8.1 | 3 | single | Split tunneling moves internet egress to home ISP → SaaS allow list returns 403 |
| 9 | 6.9.1 | 3 | ordering | Reading the chapter's retry loop: sleeps 1, 10, 4, 8 s |
| 10 | 6.8.1 | 3 | dragdrop | Which calls requests sends through `HTTPS_PROXY` vs directly (`NO_PROXY` name suffix, CIDR, http scheme) |

All 36 mock-exam questions of 6.8.1 and 6.9.1 were read first; none of their decisions is reused with the same answer (Q6 combines two mock topics — static PAT and default port — into a different decision; Q8 differs from the mock allow-list question, which was private vs public address).

## Sources fetched

- requests "Advanced Usage" (timeouts, no default timeout, no default retry, `verify`/`REQUESTS_CA_BUNDLE`, proxy env variables, Session connection reuse).
- RFC 9110 (§9.2.2 idempotent methods and "SHOULD NOT automatically retry" non-idempotent requests; §10.2.3 Retry-After syntax), RFC 5789 (PATCH neither safe nor idempotent), RFC 3022 (traditional NAT, inbound only through static maps).
- Meraki "Upstream Firewall Rules for Cloud Connectivity" ("the tunnel is always initiated outbound from the managed device").
- Cisco "Configure Secure Client with Split Tunneling on an ASA" (split tunnel vs tunnel all).
- man7 `ss(8)` (options -t, -l, -n).

## Verified locally rather than in documentation

- Q10: proxy selection of requests 2.34.2 (installed locally) tested with `requests.utils.resolve_proxies`/`select_proxy`: `https://api.meraki.com` → proxy; `cc.corp.example.com` → direct with `.corp.example.com`; `https://10.10.20.30` → direct with `10.10.0.0/16` (CIDR entries are honoured for IP URLs); `https://10.30.4.7` → proxy; `http://…` URL → direct when only `HTTPS_PROXY` is set. The requests documentation shows the variables and the scheme-keyed `proxies` dict but does not state the CIDR support explicitly (the chapter's own example uses a CIDR in `NO_PROXY`).
- Q9: the retry loop was run with mocked responses: sleeps `[1, 10, 4, 8]`; `ConnectTimeout` subclasses both `ConnectionError` and `Timeout`, `ReadTimeout` subclasses `Timeout`.
- Q3: the `ss -tln` output layout was copied from a real run of iproute2 6.1 (header `Peer Address:PortProcess` is printed that way).

## Doubts

- Meraki "Meraki Cloud Architecture" page says the cloud "is the initiator" (of requests inside the tunnel) while the firewall page says the tunnel is initiated outbound by the device; Q1 is written to be consistent with both (device opens the tunnel, cloud requests come back inside it).
- Q7 relies on the chapter's teaching that push (webhooks, model-driven telemetry) replaces frequent polling; no separate reference was fetched for telemetry.
- Chapter and mock questions: nothing found wrong or out of date. Minor: the chapter's retry loop does `int(r.headers.get("Retry-After", ...))`, which would raise `ValueError` if an API sent the HTTP-date form that RFC 9110 allows; the chapter's comment says "seconds form", so it is not wrong, just worth knowing.
