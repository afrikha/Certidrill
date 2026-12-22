# Q-dcnauto-2b — 22 questions, objective 2.3.1 (Ansible with `cisco.nxos`)

Files: `content/dcnauto/questions/iac/dcnauto-2b-*.yaml`. single 15, multi 4, dragdrop 2, ordering 1. Difficulty: 6 easy, 11 medium, 5 hard. `factory/validate.ts`: 0 problem(s). The correct answer is the longest option in 4 of 15 `single` questions.

## Checks

- No Cisco device was available. Every playbook exhibit was run with ansible-core and `cisco.nxos` 14.1.0 against a simulated NX-API CLI server (adapted copy of the one written for C-dcnauto-3). The main cases (states, ACL matching, loop, `save_when`, check mode) gave the same results with 13.0.0, the version shown on docs.ansible.com. The command lists of `match-state-commands` and `overridden-mgmt0` are real module output; the switch answers are simulated.
- `overridden-mgmt0` shows only the first four commands. The module also returns `no ip redirects` and `no ipv6 redirects` for the listed interface: the exhibit title says "First commands".
- Pages read with WebFetch: all references. The NX-OS Interfaces guide 10.6(x) confirms VRF membership before the IP address and `feature interface-vlan` before a VLAN interface.
- No question depends on VLAN 1, on the arguments of `nxos_vpc`, `nxos_vpc_interface` or `nxos_igmp_snooping`, or on the default state of NX-API.

## Doubts

1. **`nxos_rollback` and check mode**: the module page does not say that check mode is unsupported. The module source and a run do ("does not support check mode"). The stem of `check-mode-play` gives this fact.
2. **`acl-exact`, option `match: strict`**: the behaviour described (only entry 30 sent after `before`) comes from a run against the simulated switch. The page only says "matched with respect to position".
3. **`nxos_vrf_interfaces`**: its page says "works with connection `network_cli`". It also ran over the simulated `httpapi`. The ordering question names no connection.
4. **`bgp-purged`**: the 13.0.0 page says that `replaced` and `overridden` behave the same; 14.1.0 separates them. The answer holds in both. The explanation of `overridden` follows 14.1.0.
5. **`rescue-next-peer`**: the "Blocks" page says that the statistics still report a failure, while the recap shows `failed=0 rescued=1`. No question asks for the recap.

## Chapter to complete / correct

- `23-ansible-nx-os`, section `check-verify`: "`nxos_rollback` and `nxos_rpm` are among them: their tasks are skipped." Correct, but no page states it (source: module code). Nothing to change.
- `23-ansible-nx-os`: the chapter does not teach these tested points; add a line for each if space allows:
  - `nxos_config` with `match: exact` and `before` for an ACL, and `diff_against: intended` with `intended_config`: https://docs.ansible.com/projects/ansible/latest/collections/cisco/nxos/nxos_config_module.html
  - `save_when: changed` looks only at its own task (same page).
  - `state: purged` of `nxos_bgp_global`: https://docs.ansible.com/projects/ansible/latest/collections/cisco/nxos/nxos_bgp_global_module.html
  - `overridden` inside a `loop` keeps only the last item: https://docs.ansible.com/projects/ansible/latest/network/user_guide/network_resource_modules.html
  - play `vars` override `host_vars`: https://docs.ansible.com/projects/ansible/latest/playbook_guide/playbooks_variables.html
- `nxos_config` 14.1.0 deprecates Jinja2 templates in `src` (until January 2028) in favour of `content`. The docs.ansible.com page (13.0.0) was not checked for it; no question uses it.

## Access

No site refused access. One guessed www.cisco.com address answered 404; the right one was found by search.
