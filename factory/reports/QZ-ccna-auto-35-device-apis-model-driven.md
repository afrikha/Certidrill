# QZ-ccna-auto-35-device-apis-model-driven — report

File: `content/ccna-auto/quizzes/35-device-apis-model-driven.yaml`, 10 questions (`ccnaauto-qz-35-01` to `-10`), English only, `status: draft`.
Check: `npx tsx factory/check-quiz.ts ccna-auto 35-device-apis-model-driven` → 0 problem(s), 0 warning(s) (run before and after the candidate reread).

## Layout

| Pos. | Objective | Type | Diff. | Decision tested |
| --- | --- | --- | --- | --- |
| 1 | 3.6.1 | single | 1 | NX-API is NX-OS only; IOS XE's HTTPS device API is RESTCONF |
| 2 | 3.8.1 | single | 1 | Abandon staged candidate edits: `<discard-changes>` |
| 3 | 3.8.1 | single | 2 | RESTCONF URI of one leaf: module prefix, `list=key`, `/restconf/data` (not `/operations`) |
| 4 | 3.8.1 | single | 2 | `edit-config` merges by default: omitting a leaf does not remove it (reply `ok`) |
| 5 | 3.6.1 | single | 2 | Telemetry direction: gNMI Subscribe is dial-in, `grpc-tcp` configured subscription is dial-out |
| 6 | 3.6.1 | dragdrop | 3 | Need → interface: NETCONF (stage/commit), NX-API CLI, MDT, Guest Shell (distractors RESTCONF, NX-API REST) |
| 7 | 3.6.1 | single | 3 | NX-API JSON-RPC batch response: list index vs `id`, `result`/`body` nesting |
| 8 | 3.8.1 | multi (2 of 5) | 3 | Broken `edit-config`: `<filter>` instead of `<config>`, native namespace on an `ietf-interfaces` payload |
| 9 | 3.8.1 | single | 3 | NETCONF payload → one RESTCONF request: PATCH (not PUT/POST), JSON member qualified by module name, not namespace URI |
| 10 | 3.8.1 | single | 3 | Shared candidate: another session's commit applies uncommitted edits of an unlocked session |

Mock-exam questions read first: the 36 files of 3.6.1 and 3.8.1 (`questions/platforms/ccnaauto-3b-*`, `ccnaauto-3c-md-*`) and, because they cover the same protocols, about 120 RESTCONF/NETCONF/NX-API/telemetry questions of other objectives (2.x, 5.x, 6.x). Decisions avoided: candidate makes running read-only, confirmed-commit timeout, kill-session, priv 15, nginx/`ip http secure-server`, `get` vs `get-config`, subtree filter call, native URI percent-encoding, `?fields=`, YANG library, NX-API ten-show limit, port 80, type matching, cookie reuse, PUT replace on a single interface, POST 409 reading, delete vs remove, telemetry periodic reading and persistence. Closest neighbours, with a different decision: `ccnaauto-5a-md-telemetry-persist` (configured vs dynamic for reload survival; Q5 decides on who opens the connection, with two gRPC options), `ccnaauto-2c-ts-restconf-put-replace` (PUT vs PATCH on one interface; in Q9 PUT is one distractor and the deciding point combines method and JSON naming on the container), `ccnaauto-5d-sd-netconf-candidate-order` / `ccnaauto-3c-md-order-candidate` (lock order; Q10 is a diagnosis of the shared candidate).

## Sources fetched (2026-12-08)

www.cisco.com: IOS XE 17.18 Programmability Configuration Guide — NETCONF Protocol, RESTCONF Protocol, Model-driven telemetry, Guest Shell; Nexus 9000 NX-OS 10.6(x) Programmability Guide — NX-API CLI, NX-API Developer Sandbox. www.rfc-editor.org: RFC 6241, RFC 8040, RFC 7951 (text and HTML).

## Doubts and notes

- Q7: the response format (a JSON array with one `{"jsonrpc", "result": {"body": …}, "id"}` object per command) is copied in structure from the Developer Sandbox page example for `show hostname` + `show clock`; the values are invented. The `id` vs list-index trap relies on that documented array.
- Q5: gNMI dial-in on IOS XE needs the gNMI server enabled (`gnxi`); the stem does not show the switch configuration, and the options compare approaches. The transport table of the MDT page gives NETCONF dial-in only, gRPC (`grpc-tcp`) dial-out only, gNMI dial-in only.
- Q8: the exact `error-tag` that IOS XE returns for `<filter>` in `edit-config` or for an unknown namespace was not verified, so the stem only says `<rpc-error>`.
- Q9: the correct body follows RFC 7951 (list as a JSON array inside the module-qualified container) and RFC 8040 §4.6.1 (plain patch merges and can create or update child resources). IOS XE's own acceptance of this exact body was not tested (no device).
- Q6: the Guest Shell target is worded without an EEM trigger, because the fetched Guest Shell page only lists an "EEM Python Module" chapter and an Embedded Event Manager library; the chapter's "triggered by an applet" was not checked further.
- Q1 explanation mentions NX-API REST paths under `/api` (seen as `api/mo/sys.json` in the Developer Sandbox page).

## Chapter remarks (not edited)

- RESTCONF Python example: the PATCH body for a single list entry is an object (`{"ietf-interfaces:interface": {...}}`), and the GET reads `r.json()["ietf-interfaces:interface"]["description"]`. RFC 7951/8040 encode a list instance as an array (`{"module:list": [ {...} ]}`); IOS XE's handling of the object form was not verified. Worth a note or an RFC-exact example.
- Symptom table: "`415` or `400` … `application/json` instead of `application/yang-data+json`" — the IOS XE RESTCONF page does not document the status returned for `application/json`; not used in the quiz.
- NX-API: the NX-API CLI page (10.6) is self-contradictory: "enabled by default on HTTPS port 443" from 9.2(1) and, in the Security section, "NX-API is disabled by default". The chapter follows the first statement, as the mock questions do.
- Not in the chapter but documented and exam-relevant: with JSON-RPC, several commands cannot be joined with ` ; ` in one `cmd` (error -32602 "Invalid params", Developer Sandbox page) — one object per command is needed; a JSON-RPC request without `id` is treated as a notification and gets no response; model-driven telemetry needs `netconf-yang` (or gNXI) configured even for gRPC dial-out (MDT page prerequisites); enabling or disabling the candidate datastore restarts confd and drops NETCONF/RESTCONF sessions (NETCONF page); a `<lock>` on the candidate is refused while it holds uncommitted changes (RFC 6241 §7.5, IOS XE NETCONF page, used in Q10's explanation only).
- The chapter's NX-API JSON-RPC example reads `r.json()["result"]` for a one-element batch; whether NX-API returns an object or a one-element array in that case is not documented on the pages fetched.
