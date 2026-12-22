# QZ-dcnauto-24-ansible-controllers — quiz of chapter 24 (2.3.2), 2026-12-22

`content/dcnauto/quizzes/24-ansible-controllers.yaml`: 10 questions (6 single, 2 multi, 1 dragdrop, 1 ordering). `npx tsx factory/check-quiz.ts dcnauto 24-ansible-controllers`: 0 problem(s), 0 warning(s). The correct answer is the longest option in 0 of the 6 `single` questions.

## Run and read

- No APIC and no Nexus Dashboard were available. The tasks of questions 07 and 10, and the deletion of a tenant (question 01), were run with ansible-core and `cisco.aci` 3.0.0 against a simulated APIC REST API (copy of the one of Q-dcnauto-2c). The requests and recaps are real tool output; the answers of the APIC are simulated.
- Not run: questions 02 to 06, 08 and 09 (module pages, and for `cisco.dcnm` the documentation of version 3.14.0 only).
- Read with WebFetch: all the references of the quiz, and the `dcnm_fabric` and `dcnm_vrf` pages. The `dcnm_interface` page on GitHub came back truncated, so question 05 doesn't cite it. That the module modifies Ethernet interfaces, with an `mtu` option, was read in the documentation shipped with the collection.

## Doubts

- Question 07: the `aci_rest` page says nothing about check mode. "Sends nothing and always reports `changed`" comes from the chapter, the module code and a run.
- Question 04: the page says that `password` and `private_key` are mutually exclusive and that the key is used if both are given. The authentication error after the removal of the certificate is a deduction.
- Question 06: the pages give no explicit task order. It follows from the arguments: every task names `fabric`, `attach` names switches, the routed network names `vrf_name`.
- Question 09: the effect of `replaced` on a missing attachment is shown by the comments of the example on the `dcnm_network` page ("Delete this attachment", "Dont touch this if its present on DCNM"). Not run.

## Chapter to complete / correct

No error found in the mock-exam questions of 2.3.2. In `24-ansible-controllers`:

- Section `nexus-dashboard`, exam trap, sentence "The controller holds the intent: it reports the switch as out of sync, and its next deployment can undo the change.": make it more precise. By default, only a change that conflicts with the intent is flagged. Extra configuration that isn't in the intent is removed only with strict configuration compliance. Source: https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/configuration-compliance.html
- Section `aci-states`, after "Properties you omit are left alone.": add that the key of a subnet is its gateway and the key of a static binding is its path, so a new gateway or port creates a second object and the old one needs `state: absent`. Source: https://docs.ansible.com/projects/ansible/latest/collections/cisco/aci/aci_bd_subnet_module.html
- Section `nexus-dashboard`, bullet "**States** are those of resource modules": add that `replaced` detaches a network from a switch that is no longer in its `attach` list, whereas `merged` doesn't. Source: https://github.com/CiscoDevNet/ansible-dcnm/blob/main/docs/cisco.dcnm.dcnm_network_module.rst

## Access

No site refused access. www.cisco.com: one page, one WebFetch.
