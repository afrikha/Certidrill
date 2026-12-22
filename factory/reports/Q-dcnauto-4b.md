# Q-dcnauto-4b — questions, objectives 4.4.1 and 4.5.1 (2026-12-22)

51 questions in `content/dcnauto/questions/operations/` (4.4.1: 29, 4.5.1: 22). 36 single, 9 multi, 4 dragdrop, 2 ordering. Difficulty 13 / 25 / 13. 21 questions have an exhibit. The correct option is the longest in 8 of the 36 `single`. `CERT=dcnauto npx tsx factory/validate.ts --prefix dcnauto-4b-`: 0 problems.

## Run, in the scratch folder

- `netbox.netbox` 3.24.0 and `cisco.nxos` 14.1.0 with ansible-core 2.22.1, against a **local mock** of the NetBox API: inventory groups with and without `plurals`, inventory cache, `nb_lookup` with and without `map(attribute='value')`, `state: rendered`, the `assert` task. The error of `sot-lookup-value` is a real message, with its line break added.
- The code of `nxos_vlans` (merged, replaced, overridden, empty list) and `nxos_telemetry` (replaced) was called directly in Python with hand-written data. No switch.
- Python comparison (`sot-vid-type`) and the script with a 403 reply (`sot-silent-403`): real output, mock data.
- The `SubscribeRequest` exhibits were parsed with the gNMI protobuf classes: the one of `gnmi-two-intervals` is valid, the one of `gnmi-mode-fields-swapped` is refused, as the question says.
- **Not run**: every NX-OS command. The `show` outputs are written by hand in the layouts of the guide and of chapter 43. No question was tested on a real NetBox, Nautobot, Nexus Dashboard or switch.

## Read

NX-OS 10.6(x) Programmability Guide (telemetry, gNMI, gRPC agent), Nexus Dashboard 4.3.1 configuration compliance, gNMI specification, Telegraf input plugins, Ansible module and plugin pages, NetBox (introduction, REST API, filtering, webhooks), Nautobot Golden Config, Requests quickstart. WebFetch answers through a summariser. `m-yang.html`, cited by `gnmi-features-openconfig`, was not reopened: the fact comes from `dcnauto-1a-ym-feature-openconfig` and chapter 43. No site refused access.

## Doubts

- **`do-filter-updated`**: the guide gives the two filter conditions of the question. The two others are built from the same operators and were not tested.
- **`do-event-depth-two`**: rests on one sentence of the guide (depth 0 and unbounded only, other values treated as 0).
- **`do-failed-collections`**: the guide counts a missing OpenConfig model in `Failed`, according to the DCCOR question on the same command. I did not find this sentence again on the page.
- **`gnmi-ninth-collector`**: the limit (8, up to 16) is documented, but not the error that the refused client gets. The question gives no error text and no command, because the spelling of the command is unsettled.
- **`sot-nd-reconciled-change`**: says "a setting", because the page doesn't list every type of change that the reconciliation accepts.
- **Not used**: the gNMI page says that only one `ON_CHANGE` agent, gNMI or dial-out telemetry, can be active at a time and that a new subscription overwrites the other. The sentence introduces an example on `openconfig-system:/system/processes`, so its scope isn't clear. To settle before anyone asks it.

## Chapter to complete / correct

- **`44-source-of-truth`, section `render-deploy`, to correct**: "An empty answer from the API (a wrong filter, a renamed group, a token without the right permissions) becomes "remove everything"." With `cisco.nxos.nxos_vlans` 14.1.0, an empty `config` makes the task fail: `value of config parameter must not be empty for state overridden`. The danger is a list that is **too short**, which the module accepts. Same correction in `key-points`, "so protect it against an empty answer". Checked in the code of the collection (`plugins/module_utils/network/nxos/config/vlans/vlans.py`), not stated on the module page: https://docs.ansible.com/projects/ansible/latest/collections/cisco/nxos/nxos_vlans_module.html
- `44-source-of-truth`, section `inventory`, after "With the default, `true`, the keys and the group names use the plural forms.": give the names, `device_roles` and `device_roles_leaf`. With the default, the key `role` is refused and the inventory is empty. Add the inventory cache (off by default). Source: https://docs.ansible.com/projects/ansible/latest/collections/netbox/netbox/nb_inventory_inventory.html
- `44-source-of-truth`, missing, used by questions: a webhook describes one object, so it must not feed `overridden`; token limited to read operations and to client addresses. Sources: https://netboxlabs.com/docs/netbox/integrations/webhooks/ and https://netboxlabs.com/docs/netbox/integrations/rest-api/
- `43-telemetry-subscriptions`, missing, used by questions. Source: https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/programmability/cisco-nexus-9000-series-nx-os-programmability-guide-106x/chapter-3.html
  - section `event-subscription`: an event path accepts depth 0 or `unbounded`, any other value is treated as 0; `and(updated(l2BD.operSt),eq(l2BD.operSt,"down"))` against the plain `eq`. **To correct there**: "the switch sends a message only if VLAN 100 goes down": with the plain `eq`, the guide says that a message is also sent when another property changes while the state stays down.
  - section `sensor-paths`: cadence of five times the processing time for a show command.
  - section `dial-out-options`: `use-nodeid` on a destination takes precedence over the one of `destination-profile`; `host` also accepts an IP address.
- `43-telemetry-subscriptions`, section `dial-in-collector`: `TARGET_DEFINED` samples every 30 seconds by default, changed on the switch with `grpc gnmi subscription target-defined min-interval`. Source: https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/programmability/cisco-nexus-9000-series-nx-os-programmability-guide-106x/m-gnmi.html
