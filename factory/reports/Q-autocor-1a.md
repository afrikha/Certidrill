# Q-autocor-1a — report (questions, 350-901 AUTOCOR v2.0, objective 1.1.1 Ansible)

Date: 2026-12-22. 56 standalone questions, English only, all `status: draft`, in `content/autocor/questions/automation/autocor-1a-*.yaml`.

## Counts

- Types: single 41, multi 9 (7 "Choose two." on 5 options, 2 "Choose three." on 6 options: resource-returns and trunk-render), dragdrop 4, ordering 2.
- Difficulty: 14 easy, 28 medium, 14 hard (25 / 50 / 25 %).
- Exhibits: 21 of 56 (playbook tasks, inventories, Ansible errors, `show` output, a log excerpt, syntax-check output), each 15 lines or fewer.
- Correct option positions (single): a 9, b 12, c 11, d 9.

## Checks

- `CERT=autocor npx tsx factory/validate.ts --prefix autocor-1a-`: 56 files, 0 problem(s).
- `npm run -s content:validate -- --cert autocor --prefix autocor-1a-`: 0 problem(s), 0 warning(s).
- No model identifier or AI vendor name in any file.
- Code checked in a throw-away folder of the scratch directory (nothing run in the repository): ansible-core 2.22.1 with `cisco.ios` 12.0.0 and `ansible.netcommon`. Every `cisco.ios` resource-module task in the exhibits or options (OSPF, OSPF interfaces, ACLs, ACL interfaces, L2/L3 interfaces, interfaces) was rendered offline with `state: rendered`. The commands quoted in the explanations (for example `10 permit tcp 10.30.0.0 0.0.255.255 host 192.0.2.80 eq 443`, `no passive-interface GigabitEthernet0/0/1`, `ipv6 ospf cost 50`, `switchport trunk allowed vlan 10,20,30`) are the module's own output. The error messages in the exhibits come from the collection or core source (`Cannot update existing sequence … with state merged. Please use state replaced or overridden.`, `Unable to automatically determine host network os…`, `operation requires privilege escalation`), or from a real run (`'ansible_network_resources' is undefined`, the YAML "missing quotes around a template block" output). The `ios_config` `match: exact` behaviour (all lines pushed when the section differs) was checked in the netcommon `config.py` source.

## Sources fetched

docs.ansible.com (now served under `/projects/ansible/latest/`): cisco.ios module pages (ios_vlans, ios_interfaces, ios_l2_interfaces, ios_l3_interfaces, ios_ospfv2, ios_ospf_interfaces, ios_acls, ios_acl_interfaces, ios_facts, ios_config, ios_command; documented collection 11.7.1), IOS Platform Options, How Network Automation is Different, Network Resource Modules, Network Debug and Troubleshooting Guide, Validating tasks: check mode and diff mode, Using variables (precedence list), Encrypting content with Ansible Vault, Frequently Asked Questions (no_log), ansible-playbook CLI, netconf connection and netconf_config pages. Reference titles are the pages' `<title>` with `&mdash;` written as "—".

## Overlap with other batches

Stems already in `content/autocor/questions/` were grepped first. 1e and 4e already test: the `--check --diff --limit` preview, second-run `changed=0` as proof of idempotence, a missing `parents` in `ios_config`, and `overridden` deleting VLANs. This batch does not repeat those decisions: the preview appears only inside the ordering item, and the abbreviated `parents`/`lines` question tests the comparison text, not a missing parent.

## Doubts and points for the FIX pass

1. **Chapter 11, asset management section**: it says `delegate_to: localhost` "writes the file on the control node, not on the switch". The page "How Network Automation is Different" says that with `network_cli`, `ansible.builtin.copy` and `ansible.builtin.file` already run on the control node. `delegate_to` does no harm, but the chapter wording suggests it is required. No question depends on it (the planned `delegate_to` question was dropped). The chapter should be reworded in the FIX pass.
2. **`ios_l3_interfaces` address format**: the documentation and the chapter give `address/prefix`, but `address: 10.10.10.1 255.255.255.0` also renders correctly in 12.0.0. No question says the dotted form fails.
3. **`ios_acls` `acl_type`**: the documentation says it is mandatory for named ACLs, but a named ACL without `acl_type` still renders `ip access-list extended`. No question depends on it.
4. **`ios_vlans` cannot be rendered offline** in 12.0.0: `state: rendered` opened a connection to the device. The VLAN commands (`shutdown` under `vlan 20`) come from the module's documented "Using Rendered" example.
5. **Privilege error text**: the troubleshooting guide still shows the old message "unable to enter configuration mode". The exhibit uses the current netcommon message, "operation requires privilege escalation", which the same guide also mentions.
6. **ansible-core 2.22 secret masking**: the FAQ says vault-encrypted variables, `no_log` module options and prompted passwords are now masked automatically. The `no_log` question reads its secret through the `ansible.builtin.env` lookup, so its answer does not depend on this new masking.
7. **TCP `established`** (it matches ACK or RST): I explained it from standard IOS ACL behaviour and did not re-fetch it on cisco.com. The only reference cited is the ios_acls page. The FIX pass can add a Cisco ACL page.
8. **NETCONF port 830**: the explanation of conn-netconf-plugin states it from the chapter and RFC 6242 convention. It was not re-fetched in this run, and the answer does not depend on it.
9. **Versions**: the module pages document cisco.ios 11.7.1, and the local checks used 12.0.0. No question uses an argument that differs between the two. `ios_config` `content` (12.x) and the planned end of `src` Jinja2 processing (January 2028) are not used.
