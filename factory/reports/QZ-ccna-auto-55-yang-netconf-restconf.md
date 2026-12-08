# QZ-ccna-auto-55-yang-netconf-restconf — report

File written: `content/ccna-auto/quizzes/55-yang-netconf-restconf.yaml` (10 questions, `ccnaauto-qz-55-01` to `-10`, English only).
Check: `npx tsx factory/check-quiz.ts ccna-auto 55-yang-netconf-restconf` → 0 problem(s), 0 warning(s) (run again after the reread).

## Layout

| # | Obj. | Diff. | Type | Decision tested |
|---|---|---|---|---|
| 1 | 5.11.1 | 1 | single | `namespace` (not prefix or module name) gives the XML `xmlns` |
| 2 | 5.10.1 | 1 | single | `rpc-reply` + `message-id` → NETCONF over SSH, port 830 |
| 3 | 5.11.1 | 2 | single | `ipv4!` presence container: an empty one is stored and enables IPv4 |
| 4 | 5.10.1 | 2 | single | Use the root found in `/.well-known/host-meta` (`/top/restconf`), `data` not `operations`, qualified top node |
| 5 | 5.10.1 | 2 | single | `Accept` chooses the response encoding (not `Content-Type`, not a file extension) |
| 6 | 5.10.1 | 3 | multi | `create` → `data-exists`; default `merge` would succeed; `replace` never fails on existing data |
| 7 | 5.10.1 | 3 | dragdrop | PUT 201 vs 204, POST on existing → 409, GET on missing → 404 |
| 8 | 5.11.1 | 3 | ordering | URI from tree diagrams: qualified top node, `%2F` in key, `ietf-ip:` prefix on augmented node, no prefix on same-module child |
| 9 | 5.11.1 | 3 | single | Multi-key list: values in `key` statement order (not leaf declaration order), one segment, no partial key |
| 10 | 5.11.1 | 3 | multi | `PUT` on an interface entry removes left-out children: `enabled` reverts to default `true`, augmented `ietf-ip:ipv4` removed |

Mock-exam questions of 5.10.1 and 5.11.1 (32 files in `questions/automation/ccnaauto-5d-*`) were read first; none of their decisions is repeated (they cover get-config vs state, delete vs remove, lock-denied, in-use, 403, 400 tags, DELETE then 404, query parameters, counter64, identityref, augment path in Python, leaf-list, choice, leafref, mandatory, config false, default, typedef range, grouping, list key, tree symbols, if-feature...).

## Sources fetched (2026-12-08)

RFC 8040, 6241, 6242, 7950, 7951, 8340, 8343, 8344 (www.rfc-editor.org, text and HTML); Cisco IOS XE 17.18 Programmability Configuration Guide, RESTCONF Protocol and NETCONF Protocol pages. Facts checked there: host-meta discovery and use of the discovered root; module-name qualification in URIs (top-level node, node from another module than its parent); multi-key encoding in `key`-statement order, one segment, no partial keys; percent-encoding of reserved characters; POST 201 / 409, PUT 201 / 204, GET on missing instance 404; `Accept` vs `Content-Type`, file extensions not used for encoding; `create` / `merge` (default) / `replace` semantics and `data-exists`; `error-type` layers; port 830; `enabled` default `true` (RFC 8343); `ipv4!` / `ipv6!` presence containers and their tree (RFC 8344); `namespace` statement = XML namespace (RFC 7950); IOS XE native namespace `http://cisco.com/ns/yang/Cisco-IOS-XE-native`.

## Doubts and remarks

- **Chapter, POST on an existing resource.** The chapter's status table says "409 Conflict (`data-exists`)". RFC 8040 §4.4.1 says the error-tag for that case is `resource-denied` (the 409 is correct). IOS XE (ConfD-based) returns `data-exists` in its YANG Patch "create" example, so devices may differ. The quiz uses only the 409 and does not name the tag. Suggest the chapter say "409 Conflict (RFC 8040 names `resource-denied`; some servers return `data-exists`)".
- Q3 and Q10 rely on standard semantics (presence container, PUT replace, YANG default). The stems state that R1 follows RFC 8040 and the IETF models; I did not verify how IOS XE maps an empty `ietf-ip:ipv4` container or a `PUT` that drops `ietf-ip:ipv4` onto its CLI configuration.
- Q4 uses `/top/restconf` as the discovered root, as in the RFC 8040 example, on a fictional non-IOS XE controller (IOS XE uses `/restconf`).
- Q5: the exact exception class raised by `requests` is not shown on purpose (not verified on its documentation); the stem says "a JSON decoding error".
- Q8: a `GET` on a list without key with JSON output is allowed by RFC 8040 (XML output of several instances would be a 400), which is why the stem sets `Accept: application/yang-data+json`.
