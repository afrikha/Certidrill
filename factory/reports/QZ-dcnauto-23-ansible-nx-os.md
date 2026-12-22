# QZ-dcnauto-23-ansible-nx-os — quiz of chapter 23 (2.3.1), 2026-12-22

`content/dcnauto/quizzes/23-ansible-nx-os.yaml`: 10 questions (5 single, 3 multi, 1 dragdrop, 1 ordering). `npx tsx factory/check-quiz.ts dcnauto 23-ansible-nx-os`: 0 problem(s), 0 warning(s). The correct answer is the longest option in 1 of the 5 `single` questions.

## Run and read

- No Cisco device was available. The playbooks of questions 08, 09 (original and four variants) and 10 were run with ansible-core and `cisco.nxos` 14.1.0 against a simulated NX-API CLI server (copy of the one of Q-dcnauto-2b). Tasks, recaps and command lists are real tool output; the answers of the switch are simulated. For question 08, the four options were run three times each.
- Not run: questions 04, 05, 06 and 07 (module and connection pages). The effect of `become` with `httpapi` was also read in the source of the collection ("become has no effect over httpapi").
- Read with WebFetch: all the references of the quiz, and the pages of `nxos_rollback` and `nxos_vlans`.

## Doubts

- Question 05: the page gives 9 `retries` and an `interval` of 1 second. The code of 14.1.0 tries once more than `retries`. The options leave a margin, so the answer is the same.
- Question 09, variant with the save before the check: that `nxos_rollback` restores the running configuration only comes from the command in the module code (`rollback running-config file`), not from its page.
- Question 10: the `nxos_l2_interfaces` page confirms that `merged` appends to an explicit VLAN list. If the trunk has no explicit list (all VLANs allowed), the module sets the list instead. The exhibit has an explicit list.
- The `nxos_nxapi` page says that NX-API enables HTTP and disables HTTPS when the feature is first configured. This differs from the chapter ("NX-API listens on HTTPS port 443 by default"). No question depends on it: question 04 doesn't name a port, and question 06 states the port in its stem.

## Chapter to complete / correct

No error found in the mock-exam questions of 2.3.1. In `23-ansible-nx-os`:

- Section `states`, table row "`merged` (default) | none | Adds or updates, never removes": add that for a trunk, `merged` appends to an explicit VLAN list, and replaces the implicit "all VLANs" with the list. Source: https://docs.ansible.com/projects/ansible/latest/collections/cisco/nxos/nxos_l2_interfaces_module.html
- Section `choose-module`, sentence "Prefer it whenever one exists.": add that `nxos_config` and a resource module in state `replaced` must not manage the same setting, because each run would undo the other. Source: https://docs.ansible.com/projects/ansible/latest/network/user_guide/network_resource_modules.html
- Section `connection`, sentence "The switch side is one command.": set `http` and `https` explicitly in `nxos_nxapi`, whose defaults are HTTP on and HTTPS off. Source: https://docs.ansible.com/projects/ansible/latest/collections/cisco/nxos/nxos_nxapi_module.html

## Access

No site refused access. www.cisco.com was not used.
