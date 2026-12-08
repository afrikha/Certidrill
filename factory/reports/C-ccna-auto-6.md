# C-ccna-auto-6 — report (course, CCNA Automation)

Chapters written (English only, `status` unchanged in `course.yaml`):

| Chapter | Objectives | Prose words (code excluded) |
| --- | --- | --- |
| `55-yang-netconf-restconf` | 5.10.1, 5.11.1 | about 2,200 |
| `56-diffs-reviews-sequence-diagrams` | 5.12.1, 5.13.1, 5.14.1 | about 1,990 |
| `61-addressing-vlans-routes` | 6.1.1, 6.2.1 | about 1,840 |
| `62-network-components-planes` | 6.3.1, 6.4.1, 6.5.1 | about 1,670 |

Checks: `npx tsx factory/check-cert.ts ccna-auto <4 chapters>` → 0 problems for these chapters; `npm run content:validate -- --cert ccna-auto --course --chapters ...` → 0 problem(s).

## Sources fetched (2026-12-08)

- RFC 8040 (RESTCONF): status codes for GET/POST/PUT/PATCH/DELETE, 404 on a missing resource, 409 on POST of an existing resource, error-tag to status table, `ietf-restconf:errors` structure, media types, `content`/`depth` parameters and defaults, list key encoding, `/.well-known/host-meta`.
- RFC 6241 (NETCONF): base namespace, `message-id`, `ok`, `rpc-error` children and values, base operations, `get` vs `get-config`, `edit-config` operations and default `merge`, `create`/`data-exists`, datastores and capabilities.
- RFC 8340 (tree diagram symbols), RFC 8343 (`ietf-interfaces` tree, `enabled` default true, `interfaces-state` deprecated), RFC 7951 (JSON encoding: module-qualified names, lists as arrays, 64-bit types as strings, `[null]` for `empty`, identityref prefix).
- git-scm.com `git-diff` (extended headers, `/dev/null`, `-U` default 3, `git diff` / `--cached` / `HEAD`); GNU diffutils "Detailed Unified" (hunk header, omitted count, line prefixes).
- developer.cisco.com Catalyst Center "Getting Started" and the cisco.com tech note "Use Catalyst Center APIs with Python" (POST `/dna/system/api/v1/auth/token` with Basic auth, `Token` in the JSON body, `X-Auth-Token` header, 1-hour token).
- docs.python.org `ipaddress` (strict default, `hosts()`, `ip_interface`, `in`, attributes).
- Catalyst 9300 configuration guides found by search (CoPP: three planes as Cisco describes them, ingress `system-cpp-policy`; MAC aging default 300 s). IOS XE programmability guide via search: `restconf` + `ip http secure-server`, `Cisco-IOS-XE-native:native` paths.
- VLAN/802.1Q, longest prefix match and administrative distance facts reuse the verified CCNA chapters (`content/ccna/course/chapters/21-trunks-etherchannel.en.md`, `31-routing-table.en.md`).

## Doubts and choices

1. **RESTCONF GET of a single list entry**: RFC 8040 examples return the entry inside a JSON array (`"module:list": [ {...} ]`), while IOS XE outputs commonly seen show an object. To avoid teaching either as exam fact, chapter 55 shows a GET of the `interfaces` container (list as array, unambiguous). Question writers should avoid a question that depends on this detail.
2. **`ietf-ip` address on IOS XE**: the example shows `"netmask"` (IOS XE answers with the netmask form of the RFC 8344 `subnet` choice). Not re-fetched; plausible but unverified on a current IOS XE page.
3. **Catalyst Center asynchronous tasks** (202 + `taskId`/`executionId` and the polling endpoint) could not be verified (developer.cisco.com pages returned 404 or did not cover it). The async sequence diagram in chapter 56 therefore uses a fictional orchestrator API (`/v1/jobs`), not Catalyst Center paths; only the token flow is shown for Catalyst Center. The status code of the token POST (200 OK) is shown as commonly returned; the pages fetched say "successful" without the code.
4. **ARP and Neighbor Discovery placed in the control plane** (chapter 62): common classification, Cisco CoPP classes treat it as CPU-bound control traffic, but some sources put ARP elsewhere. Avoid making it the deciding detail of a question.
5. **Firewall rule before or after NAT** (chapter 62 topology): stated as "depending on the firewall" on purpose; do not write a question on it.
6. **Code review** (5.13.1): no Cisco page defines the principles; the section is general software-engineering practice (pull/merge requests, small changes, automated checks first). No vendor-specific claims.
7. **Chapter 55 length**: about 2,200 prose words including tables, at the upper limit.
8. `show` outputs (`show mac address-table`, `show vlan brief`, `show ip route`) are short reconstructions consistent with IOS XE formats, not captures.
