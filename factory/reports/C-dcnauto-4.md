# C-dcnauto-4 — chapters 27, 31, 32, 33 (2026-12-22)

Four chapters, English only, about 1,550 to 2,230 words each (`wc -w`, code and table pipes included). `check-cert.ts`: 0 problem.

## How the examples were checked

- **27**: ansible-core 2.22.1 with current `cisco.nxos` and `cisco.aci`, Terraform 1.17.3 with current `CiscoDevNet/nxos` and `CiscoDevNet/aci`. No switch: a small local HTTP server stood in for NX-API CLI and NX-API REST. Messages, plans and command lists are real tool output against it (only addresses and ports changed in the tables); nothing proves the behaviour of a real switch. Provider documentation read through the Registry API and the provider schema.
- **31**: every Python block except the two-line `persist` example ran with ncclient 0.7.2 against a local stand-in NETCONF server. XML paths, keys, `operSt`, the `cli`, `checkpoint` and `rollback` RPCs were checked in the published `Cisco-NX-OS-device.yang` 10.6(1) (github.com/YangModels/yang).
- **32**: checksum script run on Cisco's reference `poap.py`; ISC DHCP example accepted by `dhcpd -t`. The short custom POAP script needs a switch: not run.
- **33**: the comparison script ran with a stand-in `vsh`. The `dnf`, `chkconfig`, `ip netns` and `sudo` commands were not run.

## Doubts for the reviewer

- The Cisco guides were read through a page summariser: quotes are short, not checked character by character.
- **POAP script source**: environment variables other than `POAP_VRF`, `copy ... scheduled-config`, "Invalid option detected", exit code 1, relative YAML paths come from the script on github.com/datacenter/nexus9000 (path not in `lib/vendors.ts`), not from the guide. That copy carries a `#md5sum` line that does not match its own text: recompute before use.
- **POAP guide contradictions**: USB script name (`poap_script.py`, `poap.py`), name of the replay file, HTTPS "not supported" in the classic part but required for secure POAP; the YAML image key is `Target-image` in the guide summary and `Target_image` in the script (chapter follows the script). Do not ask these.
- **NETCONF**: the hello in the guide is an example ("may not match the current release"); absence of `:xpath` is read from it. `:writable-running` with `:candidate` too.
- **Bash**: the sentence on `kill` ("does not prevent the respawning") is the guide's, although its sample init script itself uses `kill -9`. VRF = network namespace is shown by examples of the Kernel Stack chapter, not stated.
- **nxos provider**: `terraform validate` accepted a misspelled key inside `bridge_domains`; observed with today's versions, could change. Better not a question that depends on it.
- The default `overridden` run also sent `no vlan 1` when VLAN 1 was not listed (stand-in server); the chapter lists VLAN 1 and says nothing more.

## Access

No site refused access. The GitHub API was not available for these repositories; raw files and the Terraform Registry API were read instead. `references` in `course.yaml` are left empty (not in this task).
