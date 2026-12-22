# Q-enauto-2c — question report (2026-12-22)

48 English-only standalone questions for 300-435 ENAUTO v2.0, domain `device`, all `draft`, in `content/enauto/questions/device/enauto-2c-*.yaml`.

| Objective | single | multi | dragdrop | ordering | Easy / medium / hard |
| --- | --- | --- | --- | --- | --- |
| 2.4.1 | 17 | 4 | 2 | 1 | 6 / 12 / 6 |
| 2.5.1 | 18 | 4 | 1 | 1 | 6 / 12 / 6 |

24 questions have an exhibit (more than the third asked for: tasks, logs and scripts carry the question).

## Checks

- `CERT=enauto npx tsx factory/validate.ts --prefix enauto-2c-`: 0 problems. `content:validate`: 0 problems, 0 warnings.
- **No real device was used.**
- Run locally with ansible-core 2.22.1: `serial` with `max_fail_percentage`, `rescue` with and without a final `fail`, group variable precedence, and the message for a missing `ansible_network_os`.
- Run with the code of `cisco.ios` 12.0.0 on simulated running configurations: `ios_l2_interfaces`, `ios_interfaces`, `ios_acls`, `ios_ntp_global`, and the `ios_config` comparison (`match`, `replace`, abbreviations). The documentation pages describe version 11.7.1; the answers rely on the meaning of the states, not on the exact command list.
- The `InvalidURL` and `NoneType` messages were reproduced with Python 3 on a workstation, not in Guest Shell.
- The ZTP, `cli` module and Secure ZTP questions rest on the documentation only.

## Doubts of the course left out of the answers

Guest Shell state after ZTP, order of Guest Shell activation and script download, Python 2 syntax of Cisco's sample script, image upgrade inside a Day-0 script, `configure replace` after a failed change.

## Points for the reviewer

- `enauto-2c-ztp-enable-mode`: the effect of console input comes from messages in Cisco's boot log ("Autoinstall will terminate if any input is detected on console", "Entering enable mode will stop pnp-discovery"), not from a rule in the text.
- `enauto-2c-ztp-guestshell-storage`: the 1100 MB requirement is documented for Catalyst 9300 and 9500; the error message in the guide is an ISR 4000 sample, so the stem describes it without quoting it.
- `enauto-2c-ztp-execute-config-lines`: the statement that `clip` does not keep configuration mode between calls is deduced from "configuration commands must be in fully qualified form". It only supports a distractor.
- `enauto-2c-ztp-ipxe-forever`: iPXE is in the provisioning part of the 17.18 guide but not in course chapter 25. Add a short paragraph to the chapter, or retire the question.
- `enauto-2c-sztp-voucher-serial`: the decoded voucher follows RFC 8366; the way IOS XE reports the refusal is not documented, so the stem does not show a device message.
- `enauto-2c-ans-secrets`: since ansible-core 2.22, vaulted values are masked in the output. The stem asks for the complete result to be hidden, so `no_log` remains necessary.

## Outside this task

Nine Python wheels (`bcrypt`, `cffi`, `cryptography`, `invoke`, `lxml`, `ncclient`, `paramiko`, `pycparser`, `pynacl`, dated 10:09) are at the root of `content/`. They were not created by this task and were left in place; they should not be committed.
