# Q-autocor-1c — report (questions, 350-901 AUTOCOR v2.0, objective 1.3.1)

Date: 2026-12-22. 55 questions written in `content/autocor/questions/automation/`, prefix `autocor-1c-`, all `status: draft`, English only.

## Counts and checks

- Objective 1.3.1: 55 questions.
- Types: single 40, multi 9 (8 "Choose two.", 1 "Choose three."), dragdrop 4, ordering 2.
- Difficulty: 14 easy, 27 medium, 14 hard.
- Exhibits (exhibit field: tree diagrams, HTTP exchanges, Python, YANG excerpts, JSON): 20 of 55; many others carry URIs or JSON bodies in their options.
- Correct position, single: a 8, b 12, c 12, d 8; multi answers spread over b to e.
- `CERT=autocor npx tsx factory/validate.ts --prefix autocor-1c-`: 55 files, 0 problem(s).
- `npm run -s content:validate -- --cert autocor --prefix autocor-1c-`: 0 problem(s), 0 warning(s).
- No model name, no retired product name (DNA Center, vManage) in the batch.

## Sources

- Fetched: RFC 8040 (whole text, in three parts), RFC 7951, RFC 8340, RFC 8343, RFC 8344 (www.rfc-editor.org); Programmability Configuration Guide, Cisco IOS XE 17.18.x, RESTCONF Protocol chapter (www.cisco.com); docs.python.org `urllib.parse` (`quote` default `safe='/'`); the github.com page of `Cisco-IOS-XE-acl.yang` (title format).
- YANG paths and types checked with `pyang -f tree` on a sparse clone of YangModels/yang `vendor/cisco/xe/17181` made in the scratch folder (nothing run in the repository): `vlan-list [id]` uint16 with `remote-span` and `name`; OSPF `process-id [id]`, `network [ip wildcard]`, `router-id`, `area` of type `ospf-area-type` (union uint32 / ipv4-address); native `GigabitEthernet [name]` (string) with `description`, `shutdown` (empty), `ip/address/primary` under the choices `address-choice`/`fixed-case`, `ip/access-group/in` with the choice `apply-type` (`apply-common`, `apply-intf` → `acl/acl-name`, `in` empty); `Loopback [name]` uint32; ACL `extended [name]`, `access-list-seq-rule [sequence]` uint64, `any`, `dst-any`; `snmp-server/ios-snmp:location`; `device-hardware/device-inventory` (`serial-number`, `part-number`) and `device-system-data/software-version`; `cisco-ia` RPC `save-config`; `Cisco-IOS-XE-rpc` RPC `default` (input choice `default-choice`, leaf `interface`); module namespaces `http://cisco.com/ns/yang/Cisco-IOS-XE-…`.
- References to github.com/YangModels/yang (accepted path) use the page title format "yang/vendor/cisco/xe/17181/<file> at main · YangModels/yang · GitHub", confirmed on the ACL page and already used by other batches; the other module pages were not opened one by one.

## Doubts and decisions

1. **IOS XE 17.18 ships the RFC 7223 version of ietf-interfaces** (operational data under the deprecated `interfaces-state`), not the RFC 8343 layout where `config false` nodes sit under `/interfaces`. No question reads operational data through ietf-interfaces; `content=` is tested on `/restconf/data` (config only) instead.
2. **POST conflict error-tag.** RFC 8040 §4.4.1 says a POST on an existing resource returns 409 with error-tag `resource-denied`, while chapter 13's example shows `data-exists` (also mapped to 409 in §7). No question depends on the error-tag of that case; only the 409 status is used. The FIX pass may want to align the chapter's example with the RFC wording or say it is the IOS XE reply.
3. **Status codes Cisco does not document.** In line with C-autocor-1 doubt 4: the PATCH on a missing target (`patch-missing-target`) and the PUT with a mismatched key (`put-key-rename`) give no status code; `415-content-type` shows 415 in its exhibit and asks only which header to fix; `ietf-key-full-name` and `dd-status-causes` use 404 for a GET of a missing instance, as the chapter does.
4. **`cisco-ia:save-config` over RESTCONF** (`save-config-rpc`): the RPC and its description come from the 17.18.1 YANG module; the Cisco RESTCONF chapter does not show this call. The chapter does not mention it either; the FIX pass may add one line to chapter 13 or check the question against a Cisco page.
5. **YANG-Patch.** The 17.18 guide both lists "YANG patch" as unsupported and has a "RESTCONF YANG-Patch Support" section (RFC 8072). The chapter does not teach it and no question uses it; `delete-one-instance` says "plain RESTCONF methods" so YANG-Patch is out of the answer set.
6. **`insert`/`point`** (`insert-point`) uses a generic appliance module: the Cisco-IOS-XE-acl revision history says "Removed ordered-by-user for acl lists", so the IOS XE ACL is not used for that question. The topic is not in chapter 13 (RFC 8040 §4.8.5–4.8.6).
7. **`with-defaults`** (`with-defaults-report-all`) is stated as advertised by the server in the stem; whether IOS XE 17.18 supports it was not confirmed.
8. **Switchport paths** were avoided: in 17.18.1 the native interface has `switchport-config/switchport`, an obsolete `switchport` container and `switchport-wrapper`, which change across releases.
9. Two simplified tree excerpts (`uri-choice-case`, `acl-access-group-body`) leave out sibling nodes but keep the real node names, types, choices and cases; the `rpc default` excerpt is verbatim except for removed sibling RPCs.
10. Overlap with other batches: `autocor-4c-quote-interface-key`, `autocor-4c-put-replaces-entry` and `autocor-4e-restconf-media-type` (domain ai) test related RESTCONF points from the AI-review angle; this batch avoids the `quote(safe='')` decision and tests PUT replacement on OSPF networks.
