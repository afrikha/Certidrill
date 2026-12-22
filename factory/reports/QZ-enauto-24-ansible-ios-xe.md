# QZ-enauto-24-ansible-ios-xe — quiz report (2026-12-22)

10 questions in `content/enauto/quizzes/24-ansible-ios-xe.yaml`, all on 2.4.1 (the only objective of the chapter): 6 single (01–04, 06, 07), 2 multi (05, 10), 1 ordering (08), 1 dragdrop (09). `check-quiz.ts enauto 24-ansible-ios-xe`: 0 problem(s), 0 warning(s).

## Checked by running

ansible-core 2.22.1, `cisco.ios` 12.0.0 and `ansible.netcommon` 8.8.1 (Galaxy archives), no real device:

- 05: playbook run with `--check` against a local SSH server that imitates an IOS prompt. The copy is skipped with a warning, `commands` is returned, and only `show` commands reach the server.
- 06: command generation code of `ios_interfaces` run on the configuration of the exhibit, for the four options.
- 07 and 09: comparison code of the collection run on the exhibits (all `match` and `replace` combinations of 09).
- 08: playbook run against the same local server; order of the commands received, save included.
- 10: `serial: 4` with one rescued then failed host out of 8: with `max_fail_percentage: 25` the second batch runs, with `0` it doesn't. The effect of `configure replace` comes from the Cisco guide, not from a test.

01–04 were checked in the documentation (and in the module source for 03).

## Unverified facts

- Nothing ran on IOS XE.
- 05: the online page of `ios_command` doesn't describe check mode; the behaviour comes from the module source and the test. The chapter states it too.
- 09: the online page defines `strict` ("with respect to position") and `exact` only in one sentence each. The results come from the code of the collection.
- 08: the Cisco command reference confirms that a scheduled operation can't be modified and that `no ip sla` removes its schedule; the stem gives the first point.
- The Configuration Replace page is the IOS XE 16.6 edition.

## Chapter 24: errors to correct (not edited; no answer depends on them)

- **`connections`, "Host keys", and the last key point**: "`network_cli` adds unknown keys automatically (`host_key_auto_add` is true by default)" is true only with the deprecated paramiko library. With `libssh`, which the chapter recommends and which `auto` selects when `ansible-pylibssh` is installed, the plugin `ansible.netcommon.libssh` uses its own option (`ANSIBLE_LIBSSH_HOST_KEY_AUTO_ADD`, no default). In the test, an unknown key was **refused** by default ("The authenticity of host ... can't be established"), and `ANSIBLE_HOST_KEY_AUTO_ADD=true` changed nothing. With paramiko, `ANSIBLE_HOST_KEY_AUTO_ADD=false` did **not** refuse the key in the test (cause not examined). The documentation page of `network_cli` says what the chapter says, so the text should separate the two libraries.
- **`connections`, first exam trap**: "the standard fact gathering runs Python on the managed host, which a router does not offer". With `ansible_network_os: cisco.ios.ios`, current Ansible maps `gather_facts: true` to `cisco.ios.ios_facts` (setting `CONNECTION_FACTS_MODULES`). In the test, the play with `gather_facts: true` succeeded and sent `show version` and `show inventory`. `gather_facts: false` remains a good habit (time), but not for the reason given.

## Mock-exam questions

The 24 questions of 2.4.1 were read. One remark: `enauto-2c-ans-backup-missing`, explanation of option d, says that standard fact gathering "is not adapted to IOS XE devices"; same correction as above, the answer stays right.

Closest pairs, with different decisions: 06 and `ans-l2-replaced-native` (removing one attribute on purpose; attribute lost by accident), 07 and `ans-template-line-removed` (state after sending a backup; how to remove a line), 08 and `ans-acl-rebuild-exact` (order of the operations; choice of the options), 10 and `ans-max-fail-calc` / `ans-rescue-continues` (one of the three corrections uses the same rule on the percentage; the final `fail` is a wrong option here).
