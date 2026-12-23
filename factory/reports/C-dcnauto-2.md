# C-dcnauto-2 — course chapters 14, 15, 21, 22 (2026-12-22)

English only, all draft. `npx tsx factory/check-cert.ts dcnauto <the four ids>`: 0 problems. About 2,150 to 2,300 words each by `wc -w`, which also counts table pipes and code.

## Sources read

- NX-OS 10.6(x) Programmability Guide: `m-grpc-agent.html`, `m-gnmi.html`, `gnoi---operation-interface.html`, `m-netconf-agent.html`, `m-yang.html`; 10.3(x) gNMI chapter (the only Cisco page found with a full `Set` payload: elements without module prefix, `json_val`). Read through a page summariser.
- NX-OS 10.6(x) System Management Guide, `m_performing_configuration_replace_9x.html`; Cisco white paper "Automate Network Infrastructure using Network as Code" (end of the page not read).
- `gnmi.proto`, gNMI specification, gNOI protos (openconfig on GitHub); `Cisco-NX-OS-device.yang` 10.6-1 (YangModels/yang); OpenConfig modules.
- YANG Suite: developer.cisco.com/docs/yangsuite, repository README, slide PDF on pubhub.devnetcloud.com (2022).
- opengitops.dev and its glossary; GitLab (rules, schedules, resource groups, protected branches); Terraform `plan`; Jinja templates page; Ansible `template`, `nxos_config`, `nxos_vlans`, `aci_tenant`, `ipaddr`.

## Run here

- Ch. 15: pyang 2.7.1 (tree, skeleton, lint) on the real NX-OS 10.6-1 module; the text payload parsed with the classes generated from `gnmi.proto`; gnmic `--dry-run` for the native, OpenConfig and delete requests; the Python script against a **local mock** gNMI server with TLS, not against a switch.
- Ch. 21: `terraform plan -detailed-exitcode` with `terraform_data` (exit codes 0 and 2; 1 is from the documentation). The GitLab pipeline was only parsed as YAML.
- Ch. 22: every template output and filter result shown comes from Jinja2 3.1.6 (the BGP template has no output in the chapter, but was run).

## Contradictions and doubts (do not build a question on them)

- **gNMI Set order**: the Cisco page says "in the order that is specified in the Set Request configuration"; the specification says delete, union_replace, replace, update. The chapters teach the specification. The two can agree: a protobuf message keeps order inside a field, not between fields. **Main doubt.**
- **gNMI Get**: the page says both "A single request has only one path" and "You can request 10 paths". It also says that wildcards are unsupported in Get, and shows "gNMI GET: Yes" in the wildcard table. Not in the chapters. Wildcards refused in Set and ON_CHANGE are taught.
- Maximum concurrent calls: command spelled `max-concurrent-call` and `max-concurrent-calls`; the second is in the `show run grpc` output and in chapter 14.
- `feature openconfig`: named in the text of `m-yang.html`, but its example shows `feature netconf`.
- gNOI `KillProcess` is in the proto but not on the NX-OS page: not mentioned. Traceroute options are garbled on the page.
- `replace` removing `accEncap` (VNI) from a VLAN is deduced from the specification and the module (no default), not tested on NX-OS.
- gRPC status table of chapter 15: from the specification; NX-OS may return other codes.
- `fabEncap` = `vlan-100`: the module describes the format as "vlan-id"; no Cisco page with this exact gNMI payload was found.
- "Output modifiers" (2.2) is not a Jinja term: read as whitespace control, environment options and filters.
- `vrf member` before `ip address`: read in the 10.6(x) Interfaces guide (`m_configuring_layer_3_interfaces_9x.html`). That page does not say that `vrf member` deletes the Layer 3 configuration (only an older guide does, seen in a search extract), so the chapter does not say it. In-Sync / Out-of-Sync is taken from the DCCOR course.

## Access

No site refused access. `m-openconfig-yang.html` (guessed address) does not exist in the 10.6 guide; `m-yang.html` was used. Two IANA/openconfig files at guessed addresses returned 404 and were not needed.
