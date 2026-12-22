# Q-enauto-2a — questions report (2026-12-22)

50 English-only questions in `content/enauto/questions/device/`, prefix `enauto-2a-`, all draft.

| Objective | Files | single | multi | dragdrop | ordering |
| --- | --- | --- | --- | --- | --- |
| 2.1.1 (Netmiko, `enauto-2a-nm-*`) | 25 | 19 | 4 | 1 | 1 |
| 2.2.1 (ncclient, `enauto-2a-nc-*`) | 25 | 18 | 4 | 2 | 1 |

Difficulty: 12 easy, 25 medium, 13 hard. 26 questions have one or two exhibits.

## Checks

- `CERT=enauto npx tsx factory/validate.ts --prefix enauto-2a-` and `content:validate`: 0 problem.
- **No real device was used.** Netmiko 4.8.0 ran against a local SSH server that imitates an IOS prompt: unsupported `device_type`, `autodetect`, `enable()`, TextFSM with and without a template, `error_pattern`, `configure terminal` with `send_command()`, `[confirm]` with and without escaping, `save_config()`, authentication and connection errors, `ssh_strict`.
- ncclient 0.7.2 ran against a simulated NETCONF session: XML of `commit` (`confirmed`, `persist`, `persist_id`), `cancel_commit`, `save_config` with both handlers, XPath filter tuples, `server_capabilities`, `TimeoutExpiredError`, `err.info`.
- The Python results shown as answers (`difflib`, VLAN loop, CRC script) were computed by running equivalent code on sample data.
- `file_transfer`, `read_timeout_override`, the thread pool and `session_log_file_mode` were checked in the documentation and source only.

## Doubts

- **`nc-save-config-handler`**: with the default handler, ncclient 0.7.2 sends a `save-config` element in the NETCONF base namespace instead of `cisco-ia` (seen in the simulation). That IOS XE rejects it with an `rpc-error` is deduced from the standard, not observed.
- **`nc-in-use-session-zero`**: the Cisco guide documents `in-use` with session ID 0 for a CLI configuration lock. The text layout of `err.info` comes from ncclient, not from a router.
- **`nc-operation-prefix`**: the stem says only that the unprefixed attribute doesn't delete the interface. The exact reaction of IOS XE (ignored or rejected) isn't documented.
- **`edit-config` results** (`replace`, `remove`, default operation `none`, `create` and `delete` errors) follow RFC 6241; they were not run on IOS XE.
- The title of the ncclient pages contains a development version (`0.7.1.dev3+gc024b8a4f`), as in the AUTOCOR bank; it will change.

## Doubtful course points avoided

No answer depends on `hostkey_verify` with the `iosxe` handler, YANG Patch, unqualified JSON names, the error returned when a script edits running while the candidate is enabled, or whether edits survive the release of a lock (RFC 6241 discards them; chapter 22 lists `discard_changes()` as the protection).
