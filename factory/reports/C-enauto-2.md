# C-enauto-2 — course report (2026-12-22)

Four English-only chapters for 300-435 ENAUTO v2.0, written for IOS XE 17.18.x. Everything is draft.

## Files written

| Chapter | Objective | Sections | Words (`wc -w`, all / outside code blocks) |
| --- | --- | --- | --- |
| `content/enauto/course/chapters/22-ncclient.en.md` | 2.2.1 | connection-capabilities, filters, edit-config-operations, candidate-transaction, errors-drift, key-points | 1,855 / 1,684 |
| `content/enauto/course/chapters/23-python-restconf.en.md` | 2.3.1 | client, reading, create-merge-replace, delete-save, yang-patch, safe-updates, key-points | 1,788 / 1,513 |
| `content/enauto/course/chapters/24-ansible-ios-xe.en.md` | 2.4.1 | connections, states-commands, templates-config, backup-drift, safe-change, key-points | 1,648 / 1,356 |
| `content/enauto/course/chapters/25-day-0-ztp.en.md` | 2.5.1 | ztp-workflow, dhcp-options, python-script, verification, secure-ztp, choosing, key-points | 2,106 / 1,907 |

## Checks

- `npx tsx factory/check-cert.ts enauto 22-ncclient 23-python-restconf 24-ansible-ios-xe 25-day-0-ztp`: referential OK, 0 problems in these chapters (the remaining problems concern chapters not written yet). `content:validate` with the same chapters: 0 problems.
- **No real device was used.** The code ran only against local simulations:
  - 22: all Python blocks against a small NETCONF mock on the loopback address (ncclient 0.7.2): operation order, XML sent, confirmed commit, cancel, discard after an error, missing capability, unknown host key. The mock does not apply configuration.
  - 23: all functions called against an HTTP mock (requests 2.34.2): methods, URIs, headers and bodies. The mock answers with fixed codes; the status codes in the chapter come from the RFCs and the Cisco guide.
  - 24: playbooks pass `ansible-playbook --syntax-check` (ansible-core 2.22.1). The state tables come from the command generation code of `cisco.ios` 12.0.0, run on a fake running configuration.
  - 25: the Day-0 script ran with a fake `cli` module, for both branches (right version, wrong version). The DHCP pools were not tested.

## Sources

- www.cisco.com: Programmability Configuration Guide 17.18.x (NETCONF, RESTCONF, Guest Shell, Python API, Zero-Touch Provisioning); Catalyst 9300 17.18 system management command reference (`install`); Configuration Replace and Rollback guide; Catalyst Center Plug and Play page (option 43).
- RFC 6241, 7951, 8040, 8072, 8366, 8572.
- ncclient.readthedocs.io (manager, operations, transport) and the source of ncclient 0.7.2 from PyPI; requests documentation.
- docs.ansible.com: `cisco.ios` modules (pages at 11.7.1), `ansible.netcommon` connections and modules, blocks, strategies.
- YANG types and paths (`Cisco-IOS-XE-native`, `Cisco-IOS-XE-interfaces-oper`, `ietf-interfaces`, `cisco-ia`): read with pyang from a copy of the 17.18.1 models already present in another task's scratch folder. To cite them, use YANG Suite or `get-schema` on a device.

## Doubts (to check before questions are written)

- **`hostkey_verify=True` with `device_params={"name": "iosxe"}`**: ncclient 0.7.2 still accepts an unknown host key, because the `iosxe` handler accepts it in a callback. Confirmed with the mock: the default handler raises `SSHUnknownHostError`, the `iosxe` handler connects. The ncclient documentation does not say so. AUTOCOR chapter 14 says that `hostkey_verify=True` checks `known_hosts`: that text deserves a correction. No question should depend on this library detail.
- **Guest Shell after ZTP**: the ZTP page says that Guest Shell remains enabled, its boot logs show it destroyed, and the Secure ZTP section says that it is shut down. The chapter does not state either.
- **Order of Guest Shell activation and script download**: the page text puts activation first; the boot logs show the bootfile request before the activation message. The chapter puts both in one step. Ordering questions must not separate them.
- **Cisco's sample Day-0 script** uses the Python 2 `print` statement, but Guest Shell in 17.18.1 has Python 3.9. The chapter uses Python 3 and says that old scripts fail.
- **Image upgrade in the Day-0 script**: `install add file ... activate commit prompt-level none` is in the command reference, but not in a ZTP example. The "install, do not save, ZTP runs again" design is reasoning from the documented trigger (no startup configuration), untested on a device. The VRF used by the HTTP download on a management port was not verified either.
- **RESTCONF PATCH on a missing resource**: RFC 8040 forbids the creation, but the status code of IOS XE (404 or 409) is not documented by Cisco. The table says "Error". The interaction with a confirmed commit and the 412 answer to `If-Match` come from RFC 8040, not from the Cisco guide.
- **Unqualified top-level names**: one Cisco RESTCONF example sends `"native"` without its module name; RFC 7951 requires the qualified name, which the chapter uses.
- **YANG Patch**: the RFC requires all or nothing. The Cisco guide documents the feature but does not describe a rollback.
- **`cisco.ios` 12.0.0 against docs 11.7.1**: command lists may differ slightly by version. Questions should rely on the meaning of each state, not on the exact order of the commands.
- **`configure replace` after a failed change** in the `rescue` block: documented command, playbook not run on a device.
