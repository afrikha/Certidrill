# QZ-dcid-43-ansible-python-terraform (2026-12-23)

10 questions: 4.1.4 = 4 (1, 5, 7, 10), 4.1.5 = 2 (3, 8), 4.1.6 = 4 (2, 4, 6, 9). Types: single 6, multi 2, dragdrop 1, ordering 1. The correct option is the longest in 1 of 6 `single` questions (question 10, by two characters). Check: `npx tsx factory/check-quiz.ts dcid 43-ansible-python-terraform` gives 0 problem, 0 warning. The calculation of question 5 was redone.

## Sources read today

- docs.ansible.com with `curl`: network differences, strategies, network resource modules, check mode, `cisco.nxos.nxos_vlans`.
- developer.hashicorp.com with `curl`: `plan`, `apply`, `init`, purpose of state, locking, Terraform in automation, resource drift.
- No www.cisco.com page was needed for this chapter. No refusal, no instruction addressed to an AI, no git command, no sub-agent.

## Doubts

- Question 3: the page on resource modules and the page on strategies document what Ansible brings. That the author of a Python program must write the same functions is the position of the chapter, not a sentence of a page.
- Question 8: the two functions follow from the requirements; no product documentation describes the program. The references show the equivalent functions of Terraform (state) and Ansible (check mode).
- Question 10: with `deleted`, the example of the module page lists the VLANs to delete. In the code of the module (a copy of the collection that was already in the scratch folder), `deleted` without a list deletes all the VLANs. The exhibit therefore says that neither list is ever empty; the danger itself isn't tested.
- Question 9: the order of the five commands follows from what each one needs and from the two rules in the stem.

## Overlap

Nearest mock-exam questions, with another decision: `dcid-4b-tf-mu-pipeline-review` (question 9: order of the commands), `dcid-4b-tf-keep-night-change` (question 4: exit code of the scheduled check), `dcid-4b-py-mu-stopped-run` (question 8: preview and record, not repetition), `dcid-4a-an-uplinks-replaced` (question 10: two lists with `merged` and `deleted`).

## Chapter to complete / correct

- `43-ansible-python-terraform`, section `ansible`, table rows on `merged` and `overridden`: add `deleted` with a list, which removes only the listed objects, and the danger of an empty list to be checked on the module page (question 10). Source: https://docs.ansible.com/projects/ansible/latest/collections/cisco/nxos/nxos_vlans_module.html
- Same section, example "serial: [1, 5, 30]      1 + 5 + 30 + 30 + 30 leaves: one leaf tests first": correct for 96 leaves; add in words that the last value is repeated and that the last batch takes what is left (question 5). Source: https://docs.ansible.com/projects/ansible/latest/playbook_guide/playbooks_strategies.html
- Section `terraform`, table row "`terraform plan -detailed-exitcode` | Code 0: no difference; 2: differences": add code 1, an error, which a nightly job must not confuse with drift (question 4). Source: https://developer.hashicorp.com/terraform/cli/commands/plan
- Same section, after "This line, for a request to add two VLANs, is the value of the plan": give a frequent cause, a copy of the files older than the state (question 6). Source: https://developer.hashicorp.com/terraform/language/state/purpose
