# Q-autocor-1d — report (questions, 350-901 AUTOCOR v2.0, objective 1.4.1)

Date: 2026-12-22. 55 standalone questions, English only, all `status: draft`, in `content/autocor/questions/automation/autocor-1d-*.yaml`.

- Types: single 40, multi 9 (8 "Choose two.", 1 "Choose three."), dragdrop 4, ordering 2.
- Difficulty: 14 easy, 28 medium, 13 hard (25 / 51 / 24 %).
- Exhibits: 18 of 55 (Python code, payloads, a YANG tree in RFC 8340 notation, an XML `<config>`, an ncclient traceback).
- Correct single answers: a 10, b 11, c 9, d 10.
- Checks: `CERT=autocor npx tsx factory/validate.ts --prefix autocor-1d-` gives 55 files, 0 problems. `npm run -s content:validate -- --cert autocor --prefix autocor-1d-` gives 0 problems, 0 warnings. Every Python exhibit parses with `ast.parse`, run in the scratch venv.

## Coverage of 1.4.1

- RESTCONF with `requests` (24): key percent-encoding (`quote(name, safe='')`), lists as arrays, module qualification (augmentations `ietf-ip:ipv4`, `Cisco-IOS-XE-vlan:vlan-list`, `Cisco-IOS-XE-ospf:process-id`, `Cisco-IOS-XE-acl:extended`), `empty` → `[null]`, RFC 7951 number, string and identityref encodings, PATCH vs PUT vs POST (409), 201 and 204, `json=` vs `data=`, timeouts, `verify` with a CA bundle, `raise_for_status()`, `JSONDecodeError` on a 204, read-compare-write idempotence, `enabled: false`, `show running-config | format restconf-json`, the `restconf` and `ip http secure-server` prerequisites.
- NETCONF with `ncclient` (17): the candidate datastore makes running read-only, confirmed commit (default 600 s, string timeout, `cancel_commit` trap), `in-use`, `locked()`, `default_operation="replace"` risk, `remove` vs `delete`, the host key check, `cisco-ia:save-config`, dry run with validate and discard, XML namespace, subtree filter, `edit_config` arguments, ordered transaction.
- Catalyst Center `dnacentersdk` (5): serial filter, `DNA_CENTER_*` variables, token and rate-limit handling, 1-based offset and limit of 500.
- Meraki library (6): `simulate=True`, the switch ACL list is replaced, trunk `vlan` = native VLAN, `total_pages="all"`, client defaults, ACL insertion order.
- Script practice (3 + parts of others): `yaml.safe_load`, the logging level (root logger at WARNING), secrets from the environment, per-device exceptions.

## Sources fetched (WebFetch)

IOS XE 17.18.x Programmability Configuration Guide (RESTCONF and NETCONF chapters); RFC 8040, 7951, 6241, 8343; ncclient `manager`, `operations`, `transport`; dnacentersdk Quickstart; Catalyst Center 3.1.6 Get Device list; Meraki Update Device Switch Port and Update Network Switch Access Control Lists; github.com/meraki/dashboard-api-python (README, `meraki/config.py`, `meraki/api/organizations.py`); requests Quickstart and Advanced Usage; PyYAML Documentation; Python `logging` and `urllib.parse`; YangModels `vendor/cisco/xe/17181/Cisco-IOS-XE-vlan.yang` and `Cisco-IOS-XE-ospf.yang` (the GitHub page shows only the start of each file, so I read the full files from the raw copy on raw.githubusercontent.com). Library behaviours were also checked against the installed packages in a scratch venv: ncclient 0.7.2, dnacentersdk 2.11.5, meraki 4.7.0, requests 2.34.2, PyYAML 6.0.5.

## Doubts and deviations

1. **409 error tag**: chapter 14 writes POST of an existing resource as "409 Conflict (`data-exists`)". RFC 8040 §4.4.1 says the error-tag is `resource-denied`, while its §7 table maps `data-exists` to 409. The questions give only the 409 status, never the tag. The FIX pass should align the chapter.
2. **Native YANG paths** (VLAN, OSPF, ACL), which chapter 14 left out (C-autocor-2 doubt 5), come from the 17.18.1 models in YangModels: `native/vlan/Cisco-IOS-XE-vlan:vlan-list` (key `id`, uint16), `native/router/Cisco-IOS-XE-ospf:router-ospf/ospf/process-id` with `network` keyed `ip wildcard`, and `native/ip/access-list/Cisco-IOS-XE-acl:extended` (key `name`). I wrote no ACE body: the `ace-rule` structure is too complex to show safely. The OSPF exhibit is a tree I derived from the model in RFC 8340 notation, not a pyang output.
3. **Reference titles**: the NETCONF and RESTCONF guide titles are written without the " [Cisco IOS XE 17] - Cisco" suffix, as other batches do. The ncclient `transport` title ("transport – Transport / Session layer — ncclient 0.7.1.dev3+gc024b8a4f documentation") is inferred from the page heading and breadcrumb.
4. **ncclient device handler `iosxe`**: the ncclient docs list only `junos` and `nexus`. The installed package has `devices/iosxe.py`, and the chapter uses it. It appears in exhibits only, and no answer depends on it.
5. **Meraki 429 handling and defaults** (`wait_on_rate_limit`, `maximum_retries` 5, `output_log` True, `simulate` False) come from `meraki/config.py` on GitHub. The developer.cisco.com rate-limit and pagination pages redirected to the DevNet home page.
6. **YANG-Patch on IOS XE**: the 17.18 RESTCONF page both lists YANG Patch as unsupported and documents RFC 8072 support. No question depends on it; `application/yang-patch+json` appears only as a distractor for plain data bodies.
7. Possible overlap with batches 1c (RESTCONF) and 1f (REST APIs), which were not on disk when I wrote these questions: method semantics, `raise_for_status()` and timeouts are framed here as Python code-completion or diagnosis items. A later dedup pass should compare them.
