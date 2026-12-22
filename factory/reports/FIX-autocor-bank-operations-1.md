# FIX-autocor-bank-operations-1: correction pass, domain `operations`, batches 3a, 3b, 3c

Date: 2026-12-22. 111 questions read (37 per batch), all still `status: draft`; ids, objectives, types and difficulty unchanged. Check: `npm run -s content:validate -- --cert autocor --prefix autocor-3a-` (then `3b-`, `3c-`) → 37 files, 0 problem(s), 0 warning(s) for each batch.

## Changed files: content

- `3a-connection-refused`: the stem now says IOS XE 17.3 and the exhibit follows the tech note layout, whose CSR1000V runs 17.3.3. The 17.18 guide names `show telemetry connection` and gives no sample output. https://www.cisco.com/c/en/us/support/docs/ios-nx-os-software/ios-xe-17/217427-configure-model-driven-telemetry-on-cisc.html
- `3a-xpath-parse-error`: exhibit rebuilt from one page (field order, `Period: 1000`, empty source fields, `Notes` line); stem says IOS XE 17.3; the receivers section is marked as omitted. Same tech note.
- `3a-on-change-sync`: command changed to `show telemetry ietf subscription all detail`, the one the guide shows with this output. https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/prog/configuration/1718/b-1718-programmability-cg/model-driven-telemetry.html
- `3b-multi-ios-correlation`: log line in the documented form (`*Dec 21 ...`, `Configured from console by vty0`); the claim about output without `localtime` removed, since the guide does not state it; source added for `ntp server`. https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-12/configuration_guide/sys_mgmt/b_1712_sys_mgmt_9300_cg/administering_the_device.html
- `3b-multi-sysloghandler-facts`: the TCP `socktype` answer repeated `3b-syslog-tcp`; replaced by the Unix domain socket used with a string address. https://docs.python.org/3/library/logging.handlers.html
- `3b-multi-webhook-handler-fix`: "never wait more than 5 seconds" was wrong for `timeout=5`, which does not limit the total time, and contradicted `3c-read-timeout-between-bytes`; requirement and explanation rewritten. https://requests.readthedocs.io/en/latest/user/advanced/
- `3c-lock-denied-concurrency`: error-tag changed from `lock-denied` to `in-use`, which RFC 8040 section 1.4 requires when a NETCONF client holds the lock. https://www.rfc-editor.org/rfc/rfc8040.html
- `3c-cc-task-iserror`, `3c-cc-task-no-endtime`: moved from `GET /task/{taskId}` to `GET /tasks/{id}` with `status` PENDING, SUCCESS or FAILURE. The changelog lists the old call as deprecated and its page carries a "Sunset" banner. This also removes the unconfirmed `failureReason` and `progress` texts. https://developer.cisco.com/docs/catalyst-center/get-tasks-by-id/ and https://developer.cisco.com/docs/catalyst-center/api-changelog/
- `3c-multi-play-recap`: recap columns aligned as ansible-core 2.22.1 prints them (reproduced). https://docs.ansible.com/projects/ansible/latest/playbook_guide/playbooks_error_handling.html
- `3c-trap-level-alert`: rewritten. It made the same decision as `3b-ios-trap-warnings` (`logging trap warnings` drops severity 5). It now tests the syslog source address and `logging source-interface`. https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/esm/command/esm-cr-book/esm-cr-a1.html
- `3c-multi-correlation-time`: rewritten. It made the same decision as `3b-multi-ios-correlation` (NTP plus `msec`). It now asks which device messages match a run, across time zones and sources. https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sys_mgmt/b_1715_sys_mgmt_9300_cg/configuring_system_message_logs.html

## Changed files: reference titles only

- gNMI specification, now "gRPC Network Management Interface (gNMI)": `3a-dd-gnmi-modes`, `3a-gnmi-sample-interval`, `3a-gnmi-secure-server`, `3a-gnmi-sync-response`, `3a-gnmi-xe-stream-only`, `3a-multi-gnmi-rpcs`, `3a-suppress-heartbeat`. https://github.com/openconfig/reference/blob/master/rpc/gnmi/gnmi-specification.md
- Catalyst 9300 17.12 logging chapter, full title: `3b-facility-routing`, `3b-ios-trap-warnings` (and `3b-multi-ios-correlation`). https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-12/configuration_guide/sys_mgmt/b_1712_sys_mgmt_9300_cg/configuring_system_message_logs.html
- Ansible pages, full title: `3b-ansible-rescue-webhook`, `3b-ansible-syslog-json-server`, `3b-multi-ansible-logging`. https://docs.ansible.com/ansible/latest/playbook_guide/playbooks_blocks.html
- RESTCONF and NETCONF chapters of the 17.18 guide, full title: `3c-max-retries-refused`, `3c-nc-missing-capability`, `3c-nc-ssherror-causes`. https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/prog/configuration/1718/b-1718-programmability-cg/restconf_protocol.html

## Doubts settled without a change

- IOS XE gNMI: the 17.18 guide supports only `SubscriptionList` mode STREAM, with ON_CHANGE and SAMPLE. The questions are right.
- Dynamic subscription IDs are set by the publisher; configured IDs stay in 0 to 2147483647. Only the first valid receiver is used. `clear telemetry subscription dynamic <id>` is the documented command. "No listener on the remote port" is a documented cause.
- Telegraf MDT plugin: default `127.0.0.1:57000`, TLS only with `grpc`: confirmed.
- Reproduced with ansible-core 2.22.1: the `uri` 201 message, `ansible_failed_task.name` in `rescue`, `ignore_errors` not covering UNREACHABLE, `ignore_unreachable` keeping the host. The unreachable host came from a test connection plugin, not a real SSH failure.
- Unreachable-host exit code: 4 in that run; no question in these batches depends on it.
- Reproduced with Python 3.13: SysLogHandler priority mapping, `<156>`, the missing-field error, `Formatter(defaults=...)`, and the default arguments of the handlers.
- The Ansible and Paramiko messages of 3c (`[Errno -2]`, `No authentication methods available`, `unable to open shell`, idle timeout, look for keys) are on the Ansible network troubleshooting page. The two ncclient messages are in the ncclient source. No question in 3a, 3b or 3c uses a Netmiko message.
- Overlap with 2b and 1f: `3c-multi-play-recap` and `2b-recap-failed-host`, `3c-read-timeout-between-bytes` and `1f-timeout-tuple-meaning`, `3c-read-timeout-applied` and `1f-post-timeout-check` are close, but have different objectives and ask for different decisions. Kept.

## Not confirmed / left as is

- cisco.com answers curl with 403, so Cisco pages were read through WebFetch, which returns short quotes and summaries, not the raw page. The spacing of the Cisco exhibits could not be compared character by character.
- `3a-dynamic-after-sso` and `3a-kill-configured`: the guide's sample for `show telemetry ietf subscription all` lists only dynamic subscriptions. The `Configured` row in `3a-kill-configured` uses the same columns, but no page shows that exact mix.
- Process names `nginx`, `ncsshd` and `gnmib` were not rechecked; they appear only in wrong options and their explanations.
- `3c-no-shutdown-changed` was not run against a device; it rests on the `ios_config` documentation.
- `3a-gnmi-xe-stream-only` and `3a-multi-gnmi-xe-facts` share one fact (STREAM with SAMPLE or ON_CHANGE). Kept: the second also needs two other facts.
- The ids `3c-lock-denied-concurrency`, `3c-cc-task-iserror`, `3c-cc-task-no-endtime` and `3c-trap-level-alert` no longer describe their content exactly; ids may not change.
- Not re-run: the requests and ncclient tracebacks of 3c, which the Q-autocor-3c report describes as real runs.

## For FIX-autocor-course

- Chapter 31, "A `SubscriptionList` has a mode" (table STREAM / ONCE / POLL): add that IOS XE supports only STREAM, with SAMPLE or ON_CHANGE; ONCE, POLL and TARGET_DEFINED come from the specification. https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/prog/configuration/1718/b-1718-programmability-cg/model-driven-telemetry.html
- Chapter 31, Python example `logger.error("SW2: RESTCONF PATCH returned 409 data-exists")`: `data-exists` belongs to creating a resource that exists, not to PATCH; use `409 in-use`. https://www.rfc-editor.org/rfc/rfc8040.html
- Chapter 32, "409 `in-use` or `lock-denied` | Another NETCONF session holds a lock": RFC 8040 section 1.4 requires `in-use` for a lock held by a NETCONF client; keep `lock-denied` only as another tag mapped to 409. https://www.rfc-editor.org/rfc/rfc8040.html
- Chapter 32, 409 row and the `data-exists` example for a POST on an existing entry: RFC 8040 section 4.4.1 names `resource-denied`, while the RFC's own error example shows `data-exists`; mention both. https://www.rfc-editor.org/rfc/rfc8040.html
- Chapter 32, "Catalyst Center answers such a request with **202 Accepted**": the Start discovery page gives a body schema (`taskId`, `url`) only for 200; write "answers with a task". Also in the layer table, the key points and "after the 202". https://developer.cisco.com/docs/catalyst-center/start-discovery/
- Chapter 32, "`GET` the task URL until it has an `endTime`, then read `isError`": teach `GET /dna/intent/api/v1/tasks/{id}` and its `status` (PENDING, SUCCESS, FAILURE), and present `/task/{taskId}` with `isError` as the older, deprecated call. https://developer.cisco.com/docs/catalyst-center/get-tasks-by-id/
- Chapter 32, "`SSLError` ... TLS handshake done, certificate not trusted": the certificate is checked during the handshake, so write "TLS handshake failed: certificate not trusted". https://docs.python.org/3/library/ssl.html (page not fetched in this pass)
- Chapter 32, "read the final block: it starts at your script and ends with the exception that reached it": add that the final block can be an error raised inside an `except` clause, and that `from None` can hide the original exception. https://docs.python.org/3/tutorial/errors.html
