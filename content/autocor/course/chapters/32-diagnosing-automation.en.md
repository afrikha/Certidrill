Topic 3.3 gives you logs and output from an automation run (a Python traceback, an HTTP or RESTCONF error body, an `ncclient` exception, Ansible task output, a controller task, device syslog) and asks what went wrong and what to change. The skill is reading evidence in the right order and placing the failure in the right layer, rather than retrying blindly. Python examples use `requests` 2.x, `ncclient` and Python 3.13 tracebacks; Ansible messages come from its network troubleshooting guide; device messages are IOS XE 17.18.x. Pipeline failures in GitLab CI are chapter 23, validation with pyATS chapter 33.

<!-- section: diagnosis-method | objectives: 3.3.1 -->
## A method: find the layer before the fix

Automation failures fall into layers. Each layer has its own evidence, and a fix in the wrong layer (raising a timeout to cure a certificate error) only hides the cause.

| Layer | Typical evidence | Usual causes |
| --- | --- | --- |
| Name resolution and reachability | `ConnectionError` (name resolution failure, `Connection refused`), `ConnectTimeout`; Ansible `[Errno -2] Name or service not known` | Wrong host or port, service not enabled (`restconf`, `netconf-yang`), ACL or firewall that drops the packets |
| Transport security | `SSLError ... CERTIFICATE_VERIFY_FAILED`; unknown SSH host key | Self-signed or unknown CA, name not in the certificate, host key not in `known_hosts` |
| Authentication | HTTP 401; `AuthenticationError`; Ansible `Authentication failed` | Wrong or expired credentials or token, wrong authentication scheme |
| Authorization | HTTP 403 (`access-denied`) | Account lacks the privilege or the API role |
| Request syntax and model | HTTP 400, 404, 405, 406, 415; RESTCONF `invalid-value`, `unknown-element` | Wrong URI or module name, payload not matching the YANG model (chapter 27), wrong method or media type |
| State conflict | HTTP 409 (`resource-denied`, `data-exists`, `data-missing`, `in-use`) | Object already there, missing, or datastore locked by another session |
| Rate and capacity | HTTP 429 with `Retry-After`, 503, timeouts | Too many calls, slow device or controller (chapter 16) |
| Asynchronous outcome | A successful response that returns a task, then a task with `status` `FAILURE` | The request was accepted, the job failed later |
| Device behaviour | Syslog, `show` output, telemetry | Change applied but with an unexpected effect |

The reading order:

1. **Locate the failing step and its time**: which device, which task, which request.
2. **Read the error from the bottom**: the last line of a traceback, `msg` of an Ansible failure, `error-tag` of a RESTCONF error.
3. **Find the first frame in your own code**: the line that made the call.
4. **Classify the layer**, then **correlate** with the other side: device syslog, controller task, telemetry, at the same timestamp.
5. **Reproduce the smallest failing call** (one `curl`, one task with `-vvvv`), fix, and rerun to confirm the run converges (`changed=0` on the second pass).

> **Exam trap.** "Increase the timeout" and "disable certificate verification" are the classic wrong answers. A timeout fixes only a slow but healthy target; `verify=False` removes the protection instead of installing the CA that signed the device certificate (chapter 34).

<!-- section: python-errors | objectives: 3.3.1 -->
## Reading Python tracebacks and requests exceptions

Python prints the most recent call **last**. With chained exceptions (`During handling of the above exception, another exception occurred`), read the final block first: it ends with the exception that stopped the script. That exception can be an error raised inside an `except` clause, so read the block above it too, which shows the original failure; `raise ... from None` hides that block.

```text
Traceback (most recent call last):
  File "/opt/netauto/push_intf.py", line 21, in <module>
    resp = session.patch(url, data=json.dumps(body), timeout=30)
  File "/usr/local/lib/python3.13/site-packages/requests/sessions.py", line 740, in patch
    return self.request("PATCH", url, data=data, **kwargs)
  File "/usr/local/lib/python3.13/site-packages/requests/sessions.py", line 651, in request
    resp = self.send(prep, **send_kwargs)
  File "/usr/local/lib/python3.13/site-packages/requests/sessions.py", line 784, in send
    r = adapter.send(request, **kwargs)
  File "/usr/local/lib/python3.13/site-packages/requests/adapters.py", line 727, in send
    raise SSLError(e, request=request)
requests.exceptions.SSLError: HTTPSConnectionPool(host='198.51.100.10', port=443): Max retries exceeded with url: /restconf/data/ietf-interfaces:interfaces (Caused by SSLError(SSLCertVerificationError(1, '[SSL: CERTIFICATE_VERIFY_FAILED] certificate verify failed: self-signed certificate (_ssl.c:1035)')))
```

Line 21 of `push_intf.py` made the call; everything below it is library code. The last line names the layer: TLS verification failed because the device presents a self-signed certificate. "Max retries exceeded" is part of the wording of every connection-level failure, not a sign of retries to tune. The fix is a certificate the client trusts (or `verify="/path/to/ca.pem"`), not `verify=False`.

| Exception (all inherit from `requests.exceptions.RequestException`) | What it means | Look at |
| --- | --- | --- |
| `ConnectionError` ... `Failed to establish a new connection: [Errno 111] Connection refused` | The host, or a device in the path, answered with a refusal: usually nothing listens on that port | Service enabled (`ip http secure-server`, `restconf`), port |
| `SSLError` (a subclass of `ConnectionError`) ... `CERTIFICATE_VERIFY_FAILED` | TLS handshake failed: the server certificate was not accepted | CA bundle, certificate name |
| `ConnectTimeout` / `ReadTimeout` (both `Timeout`; `ConnectTimeout` is also a `ConnectionError`) | No connection, or no bytes received for `timeout` seconds | Routing, or an ACL or firewall that drops packets silently (connect); slow device or large request (read) |
| `HTTPError: 401 Client Error: Unauthorized for url: ...` | Raised by `raise_for_status()` for a 4xx or 5xx | The status table below |
| `JSONDecodeError` from `r.json()` | Body empty (for example a 204 No Content) or not JSON | Check `status_code` before decoding |

Two quiet bugs produce no exception at all: without `timeout`, `requests` waits indefinitely, so a hung device freezes the run; and without `raise_for_status()` (or a status check), a 4xx or 5xx response is processed as if it were data. A successful `r.json()` does not mean the request succeeded: error bodies are JSON too. A third bug hides in loops over devices: when the `except` clause only logs the error, `resp` still holds the response of the previous device and is processed again. End the clause with `continue`, or put the processing in an `else` clause.

<!-- section: http-restconf-errors | objectives: 3.3.1 -->
## HTTP status codes and RESTCONF error bodies

| Status | RESTCONF error-tag (RFC 8040) | Diagnosis in an automation run |
| --- | --- | --- |
| 400 Bad Request | `invalid-value`, `malformed-message`, `unknown-element` | Payload does not match the model: object instead of array, missing module prefix, wrong type |
| 401 Unauthorized | `access-denied` | Missing, wrong or expired credentials or token |
| 403 Forbidden | `access-denied` | Authenticated, but not allowed to do this |
| 404 Not Found | `invalid-value` | Wrong URI: module name, list key, unencoded `/` (`%2F`); or the resource does not exist |
| 405 Method Not Allowed | `operation-not-supported` | Method not supported on that resource |
| 406 / 415 | | `Accept` asks for an unsupported type / `Content-Type` of the body unsupported (for example `application/json` instead of `application/yang-data+json`) |
| 409 Conflict | `resource-denied`, `data-exists`, `data-missing`, `in-use`, `lock-denied` | `POST` of an existing entry (`resource-denied` or `data-exists`), missing data (`data-missing`), datastore locked by a NETCONF client (`in-use`) |
| 429 Too Many Requests | | Rate limit: wait for `Retry-After`, then retry (RFC 6585) |
| 500, 503 | `operation-failed` (500) | Server-side failure or overload: retry later, check the device or controller logs |

`PATCH` never creates the target resource: a `PATCH` on a list entry that does not exist fails (a server may answer 404 with `invalid-value`), while `PUT` would create it. A RESTCONF error body names the node and the reason:

```json
{
  "ietf-restconf:errors": {
    "error": [
      {
        "error-type": "protocol",
        "error-tag": "data-exists",
        "error-path": "/ietf-interfaces:interfaces/interface[name='Loopback100']",
        "error-message": "object already exists"
      }
    ]
  }
}
```

Read it as: the script used `POST` to create Loopback100, which already exists. RFC 8040 names the tag `resource-denied` for this case, while its own error example shows `data-exists`, so do not make a script depend on one of the two. If the intent is "make sure it exists with these settings", `PATCH` (merge) or `PUT` (replace) on the entry is the idempotent choice.

<!-- section: netconf-ansible-errors | objectives: 3.3.1 -->
## ncclient and Ansible output

`ncclient` raises transport errors when the session cannot be built and `RPCError` when the device answers with `rpc-error`:

| Exception | Diagnosis |
| --- | --- |
| `AuthenticationError` | Credentials rejected by SSH |
| `SSHUnknownHostError` | Host key not in `~/.ssh/known_hosts`; `hostkey_verify` defaults to `True` |
| `SSHError` / refused connection | NETCONF not enabled (`netconf-yang`) or port 830 filtered |
| `TimeoutExpiredError` | A synchronous RPC waited longer than its timeout |
| `MissingCapabilityError` | The RPC needs a capability the server did not announce (for example `commit` without the candidate datastore) |
| `RPCError` | Device error: read its `tag`, `severity`, `path` and `message` (`lock-denied`, `data-missing`, `invalid-value`) |

Ansible marks each host `ok`, `changed`, `failed`, `skipped` or `unreachable`, and summarizes in the recap:

```text
PLAY RECAP *********************************************************************
SW1                        : ok=1    changed=1    unreachable=0    failed=0    skipped=0    rescued=0    ignored=0
SW2                        : ok=0    changed=0    unreachable=0    failed=1    skipped=0    rescued=0    ignored=0
```

`failed` counts only the failures that nothing handled. A failure recovered by the `rescue` section of a block is counted in `rescued`, and one covered by `ignore_errors: true` in `ignored`: the play goes on, and the run can end with exit code 0. A green job with `rescued=1` or `ignored=1` still contains a task that failed.

Network connection messages and their causes, from Ansible's network troubleshooting guide:

| Message | Cause and fix |
| --- | --- |
| `unable to open shell` | Catch-all: `ansible-connection` could not talk to the device, usually authentication; enable logging to see why |
| `Authentication failed` | Credentials rejected; Paramiko may try SSH keys first (`ANSIBLE_PARAMIKO_LOOK_FOR_KEYS=False`) |
| `Unable to enter configuration mode` | Task needs privileged mode: `connection: ansible.netcommon.network_cli` with `become: true` |
| `command timeout triggered, timeout value is 30 secs` | A command ran longer than `ANSIBLE_PERSISTENT_COMMAND_TIMEOUT` (default 30 s): raise `ansible_command_timeout` for that task |
| `persistent connection idle timeout triggered` | `ANSIBLE_PERSISTENT_CONNECT_TIMEOUT` (default 30 s) reached |
| `No authentication methods available` | No password or key supplied |
| `[Errno -2] Name or service not known` | Host name in the inventory does not resolve |

For detail, set `ANSIBLE_LOG_PATH` and `ANSIBLE_DEBUG=True` and run with `-vvvv`; device interaction is logged only with `ansible_persistent_log_messages: True` (or `log_messages` under `[persistent_connection]`), and that log can contain passwords in plain text, so enable it briefly and protect the file.

> **Exam tip.** A second run of a correct playbook reports `changed=0`. If every run reports `changed` on the same task, the task is not idempotent (raw commands, a template that differs from the device's normalized output); if a run reports `ok` but the device is wrong, the task's data, not the connection, is the problem.

<!-- section: controller-device-evidence | objectives: 3.3.1 -->
## Controller tasks and device-side evidence

Controllers run long operations asynchronously. Catalyst Center answers such a request with a **task** to follow, not with the result:

```json
{
  "response": {
    "taskId": "85c95140-50fc-4a57-994d-db58d3afe6b3",
    "url": "dna/intent/api/v1/task/85c95140-50fc-4a57-994d-db58d3afe6b3"
  },
  "version": "1.0"
}
```

This answer does not mean that the operation succeeded. Call `GET /dna/intent/api/v1/tasks/{id}` with the `taskId` until its `status` is no longer `PENDING`: `SUCCESS` or `FAILURE` is the outcome. After a failure, `GET /dna/intent/api/v1/tasks/{id}/detail` returns the `failureReason` and the `progress` text. A script that logs "done" when it receives the `taskId` reports success for work that may fail. Older scripts call `GET /dna/intent/api/v1/task/{taskId}`, wait for `endTime` and read `isError`: this call is deprecated.

On the device, IOS XE system messages follow `seq no:timestamp: %facility-severity-MNEMONIC:description`, with severity 0 (emergencies) to 7 (debugging):

```text
*Mar  1 18:48:50.483 UTC: %SYS-5-CONFIG_I: Configured from console by vty2 (10.34.195.36)
```

`%SYS-5-CONFIG_I` (severity 5, notifications) records a configuration change and its source, which is how you confirm that a change reached the device, and when. `service timestamps log datetime msec` adds the milliseconds needed to line messages up with automation logs; NTP makes the clocks comparable.

Correlating the sources settles most cases:

| Automation side | Device or controller side | Conclusion |
| --- | --- | --- |
| `ReadTimeout` on a large `PATCH` | Configuration change logged shortly after | The change was applied; the client gave up waiting. Check state before retrying a non-idempotent call |
| Playbook `ok`, no change logged | Running configuration differs from intent | Wrong variables or host targeted: check the inventory and the source of truth (chapter 26) |
| Repeated 401 after about an hour of success | Nothing | Token expired; refresh it before expiry (chapter 16) |
| 409 `in-use` | Another NETCONF session holds a lock | Concurrent jobs: serialize changes per device |
| Task `status` `FAILURE` | `failureReason` in the task detail | The request was valid; the operation failed for the reason given |
| Telemetry shows interface down right after the push | `%LINEPROTO-5-UPDOWN` at the same time | The change worked as written but the intent was wrong: roll back, fix the data |

<!-- section: key-points -->
## Key points

- Classify before fixing: reachability, TLS, authentication, authorization, request and model, state conflict, rate, asynchronous outcome, device behaviour.
- Tracebacks: read the last block, last line first, then the first frame in your own code, then the earlier block if exceptions are chained; "Max retries exceeded" wraps every connection failure.
- `requests`: `ConnectionError` (refused, DNS), `SSLError` (certificate), `Timeout` (`ConnectTimeout`, `ReadTimeout`), `HTTPError` only through `raise_for_status()`; no timeout means waiting forever; `r.json()` fails on 204.
- RESTCONF: 400 model mismatch, 401/403 access, 404 URI or missing resource, 406/415 media type, 409 `resource-denied` or `data-exists` (already there) / `in-use` (locked), 429 rate limit; `PATCH` never creates.
- ncclient: `AuthenticationError`, `SSHUnknownHostError` (`hostkey_verify=True`), `TimeoutExpiredError`, `MissingCapabilityError`, `RPCError` with tag, severity, path and message.
- Ansible: `unable to open shell` is a catch-all, `command timeout triggered` means raise `ansible_command_timeout` (default 30 s), `Unable to enter configuration mode` means `become: true`; debug with `ANSIBLE_LOG_PATH`, `ANSIBLE_DEBUG` and `-vvvv`; a correct rerun shows `changed=0`; `rescued` and `ignored` count failures that the exit code hides.
- Catalyst Center returns a `taskId`, not a result: poll `GET /dna/intent/api/v1/tasks/{id}` until `status` is `SUCCESS` or `FAILURE`, then read `failureReason` in `/detail`. Device syslog `%SYS-5-CONFIG_I` with msec timestamps and NTP confirms when a change landed.
