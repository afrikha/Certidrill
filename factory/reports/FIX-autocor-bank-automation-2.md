# FIX-autocor-bank-automation-2 — report (batches 1c, 1d, 1f)

Date: 2026-12-22. 165 questions read, all still `status: draft`. 20 questions rewritten, 7 corrected, reference titles or URLs corrected in 27 files. Ids, objectives, types and difficulty unchanged; counts per type and level are the same as before.

Checks: `content:validate -- --cert autocor --prefix autocor-1c- / 1d- / 1f-` gives 55 files, 0 problem(s), 0 warning(s) each; `factory/validate.ts` gives 0 problem(s). Python, YAML and XML exhibits of the rewritten questions were run in the scratch folder where the answer depends on their behaviour.

## Wrong fact corrected

- `1f-urllib3-forcelist-429`: the old key was wrong. urllib3 already retries a 413, 429 or 503 that carries `Retry-After`, even when the status is not in `status_forcelist` (a local test with urllib3 2.8.0 sent 3 requests with `total=2`). The API in the stem now answers 429 without `Retry-After`, a case the same test confirms is not retried. https://urllib3.readthedocs.io/en/stable/reference/urllib3.util.html

## Duplicates rewritten (new decision, same id, objective, type, difficulty)

| File | Was the same as | Now tests | Source |
| --- | --- | --- | --- |
| `1c-secure-client-multi` | `1d-py-secure-script` | `Content-Type` and `Accept` are independent (JSON sent, XML error wanted) | https://www.rfc-editor.org/rfc/rfc8040.html |
| `1d-rc-ietf-ip-augment` | `1c-ietf-ip-body` | reading `ietf-ip:ipv4` from a GET reply without `KeyError` | https://www.rfc-editor.org/rfc/rfc7951.html |
| `1d-rc-device-prereq` | `1c-enable-restconf-multi` | set difference between configured and intended VLANs | https://docs.python.org/3/library/stdtypes.html |
| `1d-rc-format-json` | `1c-format-restconf-json` | OSPF wildcard with `ipaddress` `hostmask` | https://docs.python.org/3/library/ipaddress.html |
| `1d-rc-put-lost-leaves` | `1c-put-ospf-result`, `4c-put-replaces-entry` | logging the RESTCONF error body from `err.response` | https://requests.readthedocs.io/en/latest/api/ |
| `1d-rc-post-conflict` | `1c-409-then-patch` | `ThreadPoolExecutor` for an I/O-bound run | https://docs.python.org/3/library/concurrent.futures.html |
| `1d-rc-method-facts` | `1c-patch-statements-multi`, `1c-put-201-204` | result of a read-compare-PATCH function on the VLAN container | https://www.rfc-editor.org/rfc/rfc8040.html |
| `1d-rc-list-array` | `1c-json-fixes-multi` | hand-built JSON string broken by a double quote | https://requests.readthedocs.io/en/latest/user/quickstart/ |
| `1d-rc-json-types` | `1c-dd-json-types`, `1c-identityref-loopback` | lock, discard and per-device errors in an ncclient loop | https://ncclient.readthedocs.io/en/latest/manager.html |
| `1d-rc-headers` | `1c-415-content-type`, `4e-restconf-media-type` | indexing intent data loaded with `yaml.safe_load` | https://pyyaml.org/wiki/PyYAMLDocumentation |
| `1d-rc-patch-description` | `1d-dd-restconf-method`, `1c-409-then-patch` | reading the value back after a 204 | https://www.rfc-editor.org/rfc/rfc8040.html |
| `1d-rc-quote-slash` | `4c-quote-interface-key` | XML namespaces in ElementTree `findall()` | https://docs.python.org/3/library/xml.etree.elementtree.html |
| `1d-rc-acl-uri` | `1c-qualified-nodes-multi`, `1c-uri-vlan-module` | treating only 404 on DELETE as already clean | https://www.rfc-editor.org/rfc/rfc8040.html |
| `1d-rc-vlan-native` | `1c-uri-vlan-module`, `1c-json-fixes-multi` | CSV strings converted to a `uint16` JSON number | https://docs.python.org/3/library/csv.html |
| `1d-nc-confirm-two-calls` | `1d-or-nc-transaction`, `1d-nc-confirmed-commit` | `persist` and `persist_id` across two sessions | https://www.rfc-editor.org/rfc/rfc6241.html |
| `1d-cc-pagination-fix` | `1f-cc-offset-loop` | asset rows lost by a dictionary key, several serials in one record | https://developer.cisco.com/docs/catalyst-center/get-device-list/ |
| `1d-mk-acl-replace` | `1d-or-meraki-acl` | access port with data and voice VLAN | https://developer.cisco.com/meraki/api-v1/update-device-switch-port/ |
| `1f-dnacentersdk-handling` | `1d-cc-sdk-features` | `single_request_timeout`, 60 seconds by default | https://dnacentersdk.readthedocs.io/en/latest/api/quickstart.html |
| `1f-tight-loop-429` | `1f-meraki-429-sleep` | a 400 is not retried | https://www.rfc-editor.org/rfc/rfc9110 |

The method semantics, `raise_for_status` and timeout points now appear once each in 1d and once from another angle in 1c or 1f. Some ids no longer describe their question (ids were to be kept).

## Other corrections

- `1f-meraki-action-batches`: confirmed. `vlan` is an integer (Update Device Switch Port), and a switch port update can go into a batch: the overview page shows such an action, and the library's `meraki/api/batch/switch.py` has `updateDeviceSwitchPort`. Explanation made precise (100 actions per asynchronous batch, so 4 calls for 400 ports), reference added. https://developer.cisco.com/meraki/api-v1/action-batches-overview/
- `1f-urllib3-post-allowed`, `1f-post-timeout-check`: the stems created Meraki networks and spoke of duplicate names, and the second one also said that names are unique, which contradicts a duplicate. Both now use a generic API that creates an object for every POST. `1f-idempotent-retry`: same example changed to a ticket. https://www.rfc-editor.org/rfc/rfc9110
- `1f-meraki-redirect-curl`: the option with the v0 header could work in practice; replaced by `-u`, which builds a Basic header. https://developer.cisco.com/meraki/api-v1/authorization/
- `1d-nc-confirm-timeout`: a crashed script could not keep its session open; it now hangs. https://www.rfc-editor.org/rfc/rfc6241.html
- `1c-put-datastore`: the question now asks for the effect according to RFC 8040, since the Cisco guide does not describe a PUT on the datastore. https://www.rfc-editor.org/rfc/rfc8040.html
- Titles: RESTCONF and NETCONF guide chapters now have the full page title ("… [Cisco IOS XE 17] - Cisco"); `dnacentersdk` Quickstart title is 2.11.5; the Get Device list URL uses `/docs/catalyst-center/` (the old path redirects there).

## Points settled without a change

- 409 error-tag: no question of the three batches gives a tag for this case; only the status is used.
- YANG-Patch: the 17.18 guide lists it as unsupported and also documents it; no answer depends on it.
- SD-WAN Manager sessions: 100 or 250 according to the page; `1f-sdwan-login-per-call` gives no number.
- urllib3 defaults (`allowed_methods`, `respect_retry_after_header=True`, 413/429/503): confirmed on urllib3.readthedocs.io 2.8.1.
- Meraki limits (10 per second per organization, burst of 10, 100 per source IP), key count and library defaults: consistent with the pages and `meraki/config.py`.

## Not confirmed / left as is

- `1c-save-config-rpc`: no Cisco page shows `cisco-ia:save-config` over RESTCONF. The RPC is in the 17.18.1 YANG module, and RFC 8040 fixes the path of an RPC, so the answer stands on those two sources. The Cisco guide shows it over NETCONF only.
- `1d-nc-confirm-two-calls`: whether IOS XE accepts `persist` was not found in the guide; the stem states that the router supports `:confirmed-commit:1.1`, and the answer follows RFC 6241.
- `1d-rc-verify-ca` (1.4.1) and `3f-au-verify-false` (operations) test the same decision, as do `1d-rc-raise-for-status` and `4a-code-raise-for-status` (ai). They are in different domains; left for an orchestrator decision.
- `1f-secrets-practices` shares one of its two answers with `1f-log-leaks-token`; kept, since the full answers differ.
- www.cisco.com refuses curl (403), so the Cisco guides were read with WebFetch only. GitHub pages were read through raw.githubusercontent.com; their titles were not rechecked.

## For FIX-autocor-course

1. Chapter 13, section `errors`, JSON example (`"error-tag": "data-exists"`): RFC 8040 section 4.4.1 says that a POST on an existing resource returns 409 with the error-tag `resource-denied`; the table of section 7 maps `data-exists` to 409 too. Use `resource-denied`, or drop the tag. https://www.rfc-editor.org/rfc/rfc8040.html
2. Chapter 14, section `restconf-requests`, "fails with 409 Conflict (`data-exists`)": remove the tag in parentheses, same reason and source.
3. Chapter 13, section `query-parameters`, "`content`, `depth` and `fields` apply only to GET (`content` and `depth` return 400 Bad Request with any other method)": RFC 8040 section 4.8.3 gives the same 400 rule for `fields`; the parameters are also listed for HEAD. https://www.rfc-editor.org/rfc/rfc8040.html
4. Chapter 13: add one line on saving the configuration (`POST /restconf/operations/cisco-ia:save-config`), tested by `1c-save-config-rpc`. https://github.com/YangModels/yang/blob/main/vendor/cisco/xe/17181/cisco-ia.yang
5. Chapter 16, section `rate-limiting`, paragraph after the `Retry` example: add that urllib3 also retries a 413, 429 or 503 that carries `Retry-After` when the status is not in `status_forcelist`; the list is needed for 429 responses without this header. https://urllib3.readthedocs.io/en/stable/reference/urllib3.util.html
6. Chapter 16, "100 concurrent sessions" (table and first exam trap): another page of the same API documentation says 250. Remove the number and keep the least-recently-used rule. https://developer.cisco.com/docs/sdwan/browsing-returned-results-sorting-results-filtering-results-and-rate-limits/
7. Chapter 14: consider one line each on topics that the rewritten questions use: `persist` / `persist_id` of `commit()`, a thread pool for many devices, `ipaddress` for wildcard masks, and namespaces when parsing NETCONF replies. https://ncclient.readthedocs.io/en/latest/operations.html
