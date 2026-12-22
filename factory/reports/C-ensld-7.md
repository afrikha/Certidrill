# C-ensld-7: ENSLD course chapters 51, 52, 53 (English only)

Status: draft, three chapters written, each under 2,200 words (`wc -w`). `factory/check-cert.ts` and `content:validate`: 0 problems in these chapters on 2026-12-22 (the problems shown for "all chapters" belong to chapters of other tasks).

## Sources read (2026-12-22)

- **51**: RFC 6241 (operations, candidate, confirmed commit, appendix E on several devices), RFC 8040 (1.4 coexistence with NETCONF, 3.4 datastore and collision prevention), RFC 7950 (5.6.3 deviations); IOS XE 17.18.x Programmability guide, NETCONF and RESTCONF chapters; Cisco white paper "Catalyst Programmability and Automation" (first 100,000 characters); OpenConfig home page, README and style guide.
- **52**: RFC 8641; IOS XE 17.18.x Programmability guide, model-driven telemetry (first 100,000 characters) and gNMI chapters; gNMI specification and commit-confirmed extension (github.com/openconfig/reference), gNOI README; gRPC core concepts and "gRPC over HTTP2" (grpc.io and github.com/grpc: read, not linked, hosts or paths not accepted by `lib/vendors.ts`).
- **53**: AWS Direct Connect user guide (overview, dedicated, hosted, quotas, encryption, MACsec); ExpressRoute overview, connectivity models, encryption, circuits and peerings; Google Cloud Interconnect overview; Cisco Cloud OnRamp 26.x guide (Azure, SaaS, Megaport; Megaport partly read); Cisco cloud-first case study (4Dachs); NIST SP 800-145; Microsoft shared responsibility page (read, not linked: path not accepted).
- ENSDWI chapter 14, ENAUTO chapters 11 and 44 and ENCOR chapter 45 for consistency.

The Cisco pages, Google page and grpc.io were read through WebFetch, which returns quoted extracts and not the full text.

## Traps of the profile, checked

| Trap | Result |
|---|---|
| IETF, OpenConfig, native models | Confirmed (Cisco white paper: native complete, OpenConfig a subset) |
| NETCONF vs RESTCONF transactions | Confirmed, and made precise: neither gives a network-wide transaction (RFC 6241 appendix E); a RESTCONF edit can commit a shared candidate (RFC 8040, 1.4) |
| Periodic vs on-change | Confirmed. Nuance: RFC 8641 defines dampening, but IOS XE accepts only 0 for YANG push |
| gRPC transport, gNMI service | Confirmed. gRPC is a framework over HTTP/2; IOS XE also uses it without gNMI, for configured subscriptions |
| Direct connect, Cloud OnRamp, provider interconnect | Confirmed. Private connections are not encrypted by default (AWS, Microsoft, Google) |
| IaaS, PaaS, SaaS responsibilities | Confirmed (NIST; Microsoft matrix) |

No trap had to be corrected.

## Doubts and deviations

1. **YANG Patch over RESTCONF**: the IOS XE 17.18.x RESTCONF page lists it both as supported and in the restrictions. Not taught; avoid it in questions.
2. **gNMI encodings on IOS XE**: the telemetry chapter names only JSON_IETF for subscriptions, the gNMI chapter also PROTO. The course gives no list. Support of the gNMI heartbeat and of commit confirmed on IOS XE was not verified; the chapter tells the reader to check.
3. **Azure cloud gateway sizes**: the 26.x page contradicts itself on the supported SKU scale values. Not taught.
4. The case study says that an AWS hosted connection must be replaced to change its bandwidth; the current AWS page says that a partner may support a change. The chapter follows AWS and doesn't repeat the older statement.
5. Provider limits quoted in 53 (100 prefixes by default on AWS, 4,000 on Azure private peering, port speeds) change with time: recheck at each review. AWS accepts an increase up to 1,000.
6. Engineering judgment, not sourced: one owner per configuration item, delays "hours" and "weeks or months" to get a connection, periodic copies of 10 to 15 minutes, telemetry marked as management traffic, "don't assume that a device stores updates". Record rates (19,200 records ÷ period) and the 40 × 20 ms example are calculations.
7. The IOS XE statement that data access is not authorized per subscription comes from the 17.18.x telemetry page; recheck with newer releases.
8. No IOS XE extract is used: none made a design point. The worked examples are fictional.

## Access

- No refusal. One guessed page (www.openconfig.net/docs/models/) returned 404; the home page and the GitHub repository were used. Deviation: the Cisco pages were read one at a time, except the Cloud OnRamp for SaaS and Megaport pages, requested together at the end.
