# Q-autocor-3c — AUTOCOR questions, domain operations, objective 3.3.1

## Output

37 standalone questions in `content/autocor/questions/operations/autocor-3c-*.yaml`, all `status: draft`, objective `3.3.1`, English only.

- Types: single 27, multi 6 (all "Choose two."), dragdrop 3, ordering 1 (the task's mix).
- Difficulty: 9 easy, 19 medium, 9 hard (25 / 50 / 25 %).
- Exhibits: 23 of 37. That is more than the third the brief aims for, because the objective is "given logs and output". Each exhibit stays at 15 lines or fewer.
- Checks: `CERT=autocor npx tsx factory/validate.ts --prefix autocor-3c-` gives 37 files, 0 problem(s). `npm run content:validate -- --cert autocor --prefix autocor-3c-` gives 0 problem(s), 0 warning(s).
- Option lengths were checked. Correct options that were much longer than the distractors were shortened. No model name and no retired product name appears.

## What the batch tests (kept apart from decisions already in the bank)

- **Tracebacks**
  - First frame in your own code.
  - An `HTTPError` hidden by an error-handler failure plus `from None`.
  - "Max retries exceeded" with no retries configured.
  - `ConnectTimeout` versus refused versus TLS.
  - `ReadTimeout` after the change was applied: the one case where a longer timeout is right.
  - The read timeout is not a total deadline.
  - `ProxyError` from `HTTPS_PROXY`, fixed with `NO_PROXY`.
- **RESTCONF**
  - 403 after a successful GET, evaluating an assistant's diagnosis.
  - `unknown-element` together with `error-path`.
  - `lock-denied` caused by concurrent jobs.
  - Multi: causes of 401.
  - Dragdrop: evidence to layer.
- **ncclient**
  - `MissingCapabilityError` raised locally while the edit to running is already applied.
  - `RaiseMode.NONE` hiding an `rpc-error`.
  - `err.path`.
  - Multi: `SSHError` "Could not open socket".
  - Dragdrop: exceptions.
- **Ansible**
  - `[Errno -2] Name or service not known`.
  - `unable to open shell`, then enable logging.
  - Paramiko trying keys first.
  - `No authentication methods available` caused by a `group_vars` file whose name matches no group.
  - Security of `ansible_persistent_log_messages`.
  - Grep for the PID.
  - Idle timeout versus command timeout.
  - `ignore_errors` versus unreachable hosts.
  - `no shutdown` in `ios_config` reporting `changed` on every run.
  - Multi: PLAY RECAP, logging variables.
- **Catalyst Center and devices**
  - A task with `isError` and `failureReason`, and a task read before `endTime`.
  - `%SYS-5-CONFIG_I` on the wrong switch, caused by a wrong `ansible_host`.
  - The change worked as written but the intent was wrong (`LINEPROTO`).
  - `logging trap warnings` filtering severity 5.
  - Multi: proof that a change landed; millisecond timestamps with NTP.
  - Dragdrop: syslog message fields.
  - Ordering: the diagnosis method of chapter 32.

The stems already in `content/autocor/questions/` were grepped first. The following decisions are already tested elsewhere and were not repeated: command timeout, `become` for configuration mode, host key unknown to ncclient, missing timeout hang, `r.json()` on 204, `raise_for_status()`, PATCH on a missing target, local issuer CA, `in-use` and locked candidate, POST timeout check, abbreviated `ios_config` lines, token expiry (401 after an hour), insufficient scope, `verify=False`.

## Sources fetched (2026-12-22)

- docs.ansible.com: Network Debug and Troubleshooting Guide; Error handling in playbooks; How to build your inventory; `cisco.ios.ios_config`; `cisco.ios.ios_interfaces`.
- requests.readthedocs.io: Quickstart, Advanced Usage (timeouts, proxies and `no_proxy`), Developer Interface (exceptions, `HTTPAdapter max_retries`).
- ncclient.readthedocs.io: operations (`RPCError`, `RaiseMode`, `RPCReply.ok/errors`, `DEPENDS`), transport (exception classes), manager (`timeout=30`, `raise_mode` ALL).
- docs.python.org: tutorial "8. Errors and Exceptions" (chaining, `from None`).
- www.rfc-editor.org: RFC 8040 (error-tag to status table, §4.4.1, §4.6, §5.2), RFC 6585, RFC 5424, RFC 8344 (ietf-ip address list: `prefix-length` / `netmask`, no `mask`).
- developer.cisco.com: Get task by Id and Start discovery (Catalyst Center API 3.1.6).
- www.cisco.com:
  - Catalyst 9300 17.15 system message logs (format, defaults, examples).
  - IOS XE 17.18 RESTCONF and NETCONF chapters (`netconf-yang`, port 830, candidate datastore, writable-running not enabled with candidate).

## Checks run in the scratch folder (never in the repository)

- With requests 2.34.2, urllib3 2.x, ncclient 0.7.2 and Python 3.13, against local servers. Hosts, ports and paths were then changed to documentation values. Outputs produced:
  - `ConnectionError ... [Errno 111] Connection refused` (urllib3 `MaxRetryError` with Requests' default of zero retries).
  - `NameResolutionError ... [Errno -2]`.
  - `ConnectTimeout ... (connect timeout=2)`, from a full listen backlog.
  - `ReadTimeout ... (read timeout=1)` with the frames used in `tb-own-frame`.
  - `HTTPError: 401 Client Error: Unauthorized for url`.
  - `ProxyError ... Tunnel connection failed: 502 Bad Gateway`.
  - `ncclient SSHError: Could not open socket to host:port`.
  - `MissingCapabilityError: Server does not support [:candidate]` raised by `Commit` when the hello lacks `:candidate`.
- Requests exception hierarchy checked: `SSLError` is a `ConnectionError`; `ConnectTimeout` is both a `ConnectionError` and a `Timeout`.
- `should_bypass_proxies` confirms that `NO_PROXY=.mgmt.example.com` bypasses `sw1.mgmt.example.com`.
- The `tb-hidden-http-error` traceback is a real run. The original `HTTPError` is not printed, because the decoder raises `from None` and that hides the context.

## Doubts and notes for FIX

1. **409 error-tag.** RFC 8040 §4.4.1 gives `resource-denied` for a POST on an existing resource. The error-tag table also maps `data-exists` to 409, and the IOS XE guide shows `data-exists` ("object already exists"). Chapter 32 uses `data-exists`, as the Q-autocor-1d note already reports for chapter 14. No answer here depends on the choice; `dd-evidence-layer` only lists 409 tags in an explanation.
2. **Catalyst Center async status.** The Start discovery page (API 3.1.6) documents 200 with the `taskId` body and 202 without a schema, while chapter 32 says 202 Accepted. The questions avoid the status code: "the POST returns a task".
3. **Exhibit values from chapter 32, not confirmed on a Cisco page.** In `cc-task-iserror`, `failureReason` "Discovery name is duplicate" and `progress` "Failed to create discovery" come from chapter 32. The field names are confirmed on Get task by Id, which gives no descriptions. The answer does not depend on the wording.
4. **IOS XE log message for RESTCONF and NETCONF changes.** The message these protocols log was not found in the 17.18 guides. The `%SYS-5-CONFIG_I` questions therefore use CLI changes (network_cli) only.
5. **`no shutdown` question.** `no-shutdown-changed` follows from the `ios_config` documentation (lines must match the running configuration exactly). It was not run against a device.
6. **Chapter 32, suggested addition for FIX.** The chapter says to "read the final block" of a chained traceback. The batch adds a nuance: with implicit chaining the final block can be an error raised inside an `except` clause, and `from None` can hide the original exception (`tb-hidden-http-error`). A sentence in chapter 32 would align them.
7. **ncclient behaviour.** ncclient checks capabilities locally only for RPCs with `DEPENDS` (commit, discard-changes, validate…). `edit_config(target="candidate")` is not checked locally and goes to the device. This is consistent with the chapter's example (commit without the candidate datastore).
8. **Two retry-timeout descriptions.** The Ansible guide's text on `ANSIBLE_PERSISTENT_CONNECT_RETRY_TIMEOUT` is partly inconsistent: its example sets `connect_retry_timeout`, while its text mentions the idle timeout. `idle-timeout-fix` relies only on the documented mapping "idle timeout message → `ANSIBLE_PERSISTENT_CONNECT_TIMEOUT` / `connect_timeout`".
