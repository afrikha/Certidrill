# QZ-dcnauto-25-terraform-nx-os — 10 questions (2.4.1), 2026-12-22

Check: `npx tsx factory/check-quiz.ts dcnauto 25-terraform-nx-os` → 0 problem(s), 0 warning(s).
Types: single 6, multi 2, dragdrop 1, ordering 1. Difficulty: 1, 1, 2, 2, 2, then 3 five times. The correct option is the longest in 1 of 6 `single` questions (25-06, HCL blocks).

## How the facts were checked

- Documentation of `CiscoDevNet/nxos` on github.com (index, guides "Manage Multiple Devices", "Deletion Policy", "Importing Resources", resources `bridge_domain` and `svi_interface`, action `save_config`) and developer.hashicorp.com (`apply`, `plan`, `depends_on`, tutorial on dependencies), opened today.
- Run in the scratch folder with Terraform 1.17.3 and provider 0.24.2 against two simulated NX-API REST servers. **No Cisco device**: plans and messages are real tool output, the answers of the "switch" are simulated.
- Run: rename plus undeclared VLAN (25-04); the four `import` blocks (25-06): the empty identity read `N9K-1`, `sys/bd` gave `Invalid device`, the address without key gave `Invalid import 'to' expression`; create and destroy order (25-07); plan with a VLAN lost on one switch (25-08); the three deletion policies and the removed `peers` entry (25-09); the resource of 25-10 before and after correction, and its wrong options.
- Not run: certificate verification (25-05), a real reload (25-08).

## Doubts

- 25-08: the reload is reproduced by deleting the VLAN on the simulated switch. That the provider doesn't save by itself follows from the existence of the resource and action `nxos_save_config`; no page says it in one sentence.
- 25-03: with `managed = false`, Terraform still displayed `will be updated in-place` for the frozen switch and counted it, but sent nothing to it (as doubt 1 of Q-dcnauto-2c for `selected_devices`). The question asks what to configure, not what the plan displays.
- 25-07: the page of `depends_on` doesn't describe the destroy order; the HashiCorp tutorial does ("Both implicit and explicit dependencies affect the order in which resources are destroyed as well as created").

No site refused access. www.cisco.com was not used.

## Chapter to complete / correct

- **25-terraform-nx-os**, section `ownership`, sentence "An entry removed from a map is deleted from the switch." Add: "whatever the `deletion_policy`, which concerns only the destruction of the resource". Source: https://github.com/CiscoDevNet/terraform-provider-nxos/blob/main/docs/guides/deletion_policy.md (tested in 25-09)
- **25-terraform-nx-os**, section `resources`, sentence "`depends_on` appears more often here than with other providers." Add that the destroy runs in the reverse order (tested in 25-07; chapter 26 says it). Source: https://developer.hashicorp.com/terraform/tutorials/configuration-language/dependencies
- **25-terraform-nx-os**, section `import-save`, sentence "With a `devices` list, use the device name as the import ID." Add the block form, `identity = { device = "N9K-2" }`, and that with `for_each` the address needs the key: `nxos_bridge_domain.leaf["N9K-2"]` (tested in 25-06). Source: https://github.com/CiscoDevNet/terraform-provider-nxos/blob/main/docs/guides/importing_resources.md
- **25-terraform-nx-os**, section `provider`: a resource without `device` goes to the first entry of `devices` if `url` is absent (already asked by Q-dcnauto-2c; used in 25-10). Source: https://github.com/CiscoDevNet/terraform-provider-nxos/blob/main/docs/index.md

No error found in the mock-exam questions of 2.4.1.
