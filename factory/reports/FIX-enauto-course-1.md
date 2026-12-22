# FIX-enauto-course-1 — corrections, ENAUTO chapters 00 to 27 and their quizzes

Date: 2026-12-22. Checks: content:validate 0 problem, 0 warning; check-cert 0; check-quiz 0. Everything stays draft; ids, objectives, types, difficulty, section markers and answers unchanged. PCG = https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/prog/configuration/1718/b-1718-programmability-cg

## Changed files

- `11-yang-models-netconf-restconf`: IOS XE 17.18.1 implements `ietf-interfaces` 2014-05-08, so state is under `/interfaces-state` (https://www.rfc-editor.org/rfc/rfc7223.html; revision read in the 17.18.1 module published in github.com/YangModels/yang); `modules-state` deprecated by RFC 8525 (https://www.rfc-editor.org/rfc/rfc8525.html); privilege 15 explained by the initial NACM rules (PCG/model-based-aaa.html); shared candidate and lock refused while it holds pending changes (https://www.rfc-editor.org/rfc/rfc6241.html, 7.5; PCG/netconf_protocol.html).
- `12-json-xml-payloads`: every module used by the payload must be given to `pyang -f jtox`, `iana-if-type` included. Both cases run with pyang 2.7.1 (PyPI); no accepted page documents it. Rule on identities: https://www.rfc-editor.org/rfc/rfc7951.html
- `21-netmiko`: `read_timeout_override` applies to every read, `send_config_set` included (source displayed on https://ktbyers.github.io/netmiko/docs/netmiko/index.html, same as the 4.8.0 package).
- `22-ncclient`: `discard_changes()` row (edits are dropped when the lock is released; they remain if no lock was taken); a new confirmed commit restarts the timer (RFC 6241, 8.3.5.2 and 8.4.1; PCG/netconf_protocol.html); privilege 15 or NACM rules.
- `23-python-restconf`: `depth` counts from the target, so `depth=2` lists the children (https://www.rfc-editor.org/rfc/rfc8040.html, 4.8.2 and B.3.2); 404 on DELETE isn't guaranteed (RFC 8040, table of section 4 and section 7); origin of the statement on tokens (PCG/netconf_protocol.html); privilege 15 or NACM rules.
- `24-ansible-ios-xe`: host keys separated by SSH library, in the section and the key points (https://docs.ansible.com/projects/ansible/latest/collections/ansible/netcommon/libssh_connection.html and network_cli_connection.html; code of ansible.netcommon 8.8.1); `gather_facts: true` runs `ios_facts` (https://docs.ansible.com/projects/ansible/latest/reference_appendices/config.html, CONNECTION_FACTS_MODULES).
- `25-day-0-ztp`: result of `cli.configure()` and `CLISyntaxError` (PCG/python_api.html); DHCP server on the network of the device, relay removed from the text and from the log table (PCG/zero-touch-provisioning.html); short iPXE part, needed by `enauto-2c-ztp-ipxe-forever` (PCG/ipxe.html).
- `26-troubleshooting-netconf-restconf`: why `nginx` runs; Cisco YANG 1.1 modules aren't in the `hello` (PCG/netconf_protocol.html); empty data caused by NACM (https://www.rfc-editor.org/rfc/rfc8341.html, 3.2.4) or by a missing model (https://www.cisco.com/c/en/us/support/docs/storage-networking/management/200933-YANG-NETCONF-Configuration-Validation.html). Not in the reports: "an unknown device raises `SSHUnknownHostError`" now excludes the `iosxe` handler, to agree with chapter 22 (ncclient 0.7.2 source).
- `27-eem-guest-shell-python`: AppGigabitEthernet also on Catalyst 9200, no Guest Shell on 9200L (PCG/guest_shell.html); same wording as chapter 25 for `configure` (PCG/python_api.html).
- Bank, `enauto-2c-ans-backup-missing`: explanation of option d only; answer unchanged (Ansible configuration page above).

Unchanged: chapter 00, the nine quizzes (11 to 27) and `factory/profiles/enauto.md`. The quiz questions named in the reports were reread; `enauto-qz-11-08`, `22-09` and `26-08` now rest on text of their chapter.

## Not confirmed / left as is

- Nothing was run on a device.
- `nginx`: the RESTCONF page also says that it runs when a device boots with its startup configuration, without naming the HTTP commands. The chapter follows the explicit note of the NETCONF page.
- `configure()`: the help text of the guide names `CLISyntaxError` and, in its example, `CLIConfigurationError`. The chapters name only the first, listed under "Raises". The sample script of chapter 27 doesn't catch it.
- libssh: the `network_cli` page describes automatic addition without separating the libraries, and the `libssh` page gives no default. The refusal was read in the code here and observed in the test of QZ-enauto-24. No question depends on it.
- Status code of IOS XE for a DELETE on a missing resource: not documented. Quiz 23, questions 03 and 10, give the 404 in the stem.
- DHCP relay with ZTP: Cisco neither shows nor forbids it in so many words; the guide asks for the same network.
- YANG Patch: the 17.18.x page lists it both as a feature and as a restriction; the chapter keeps its advice to read the capability.
- Optional additions not made: "Augmenting modules" page of YANG Suite, state of Guest Shell after ZTP (contradictory sources), 30-second default wait of `event cli` with `sync yes` (the quiz stem doesn't need it).
- Length (`wc -w`, code included): chapters 11 (2,370), 25 (2,238), 26 (2,321) and 27 (2,220) are above 2,200.

## For others

- CCNA, chapter 52, `gather_facts: false`: "Skips the generic fact gathering, which targets servers" rests on the same outdated reason as chapter 24 did.
