# Q-enauto-2b — question report (2026-12-22)

25 standalone questions (objective 2.3.1, Python with RESTCONF) in `content/enauto/questions/device/enauto-2b-*.yaml`: single 18, multi 4, dragdrop 2, ordering 1; difficulty 6 / 13 / 6. Validator: 0 problem(s). All draft.

## Checked

- RFC 8040 (methods, status codes, URI encoding of list keys, query parameters, operations) and RFC 7951 (names, lists, 64-bit integers, `empty`): original text read.
- Requests 2.34.2 behaviour run locally without a device: `json=` with and without a session `Content-Type`, override of a header for one call, `JSONDecodeError` on a 204, exception hierarchy. `quote`, `urlencode` and the string comparison were also run.
- YANG nodes (native interface, static route, VLAN, NTP; interfaces-oper, cdp-oper, `cisco-ia` RPCs): checked with pyang on a copy of the 17.18.1 models already present in another scratch folder. The trees in the exhibits are shortened extracts, not full pyang output.
- `python` exhibits parse, `json` exhibits load.
- No request was sent to an IOS XE device.

## Points of the course reports that no answer depends on

YANG Patch, candidate datastore and confirmed commit with RESTCONF, `If-Match` / 412, unqualified JSON bodies, exact status code of a PATCH on a missing resource (the questions only use the RFC 8040 rule that PATCH never creates its target).

## Doubts

- The Cisco RESTCONF page (17.18.x) shows `fields` and `depth` but doesn't mention `content`. `enauto-2b-content-config-snapshot` relies on RFC 8040, which makes `content` mandatory for servers.
- `cisco-ia:save-config` is documented by Cisco as a NETCONF RPC. The RESTCONF form in `enauto-2b-save-config` follows the RFC 8040 rule for RPCs (`POST /restconf/operations/<module>:<rpc>`).
- Chapter 23 says that IOS XE doesn't support token-based RESTCONF authentication. The 17.18.x RESTCONF page, read with WebFetch, doesn't contain the word "token". The ordering question states HTTP basic authentication, so it doesn't depend on this claim; the chapter sentence needs a source.
- Python and Requests page titles contain a version number (3.15.3, 2.34.2) that will change.
