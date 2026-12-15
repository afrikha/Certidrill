# QZ-dccor-43-ansible-python-terraform — end-of-chapter quiz, chapter 43 (DCCOR 4.2.1, 4.2.2, 4.2.6)

Date: 2026-12-15. File: `content/dccor/quizzes/43-ansible-python-terraform.yaml`, 10 questions, English only, all `status: draft`.

- Objectives: 4.2.1 ×3 (Q2, Q4, Q9), 4.2.2 ×3 (Q3, Q6, Q8), 4.2.6 ×4 (Q1, Q5, Q7, Q10).
- Types: single 5 (Q1–Q5), dragdrop 2 (Q6, Q7), multi 3 (Q8 "Choose three", Q9, Q10). No ordering. No scoring NOTE.
- Difficulty: 1, 1, 2, 2, 2, then 3 ×5.
- Check: `npx tsx factory/check-quiz.ts dccor 43-ansible-python-terraform` → 0 problems, 0 warnings, before and after the candidate reread.

## Mock-exam overlap avoided

I read the 24 bank questions for 4.2.1, 4.2.2 and 4.2.6 (`dccor-4b-ans-*`, `-py-*`, `-tf-*`, `dd-ans-resource-states`, `order-tf-workflow`). The quiz tests other decisions:
- fmt (Q1);
- inventory (Q2);
- Python's lack of built-in idempotency (Q3);
- variable-level Vault encryption (Q4);
- importing a hand-made APIC tenant (Q5);
- choosing a tool per project (Q6);
- `fmt -check`, `plan -destroy`, `init -upgrade` and `show` (Q7);
- the Terraform capabilities that a Python replacement would have to code (Q8);
- `replaced` resetting unlisted attributes of a listed VLAN (Q9);
- a renamed resource address leading to destroy and create, while validate still passes (Q10).

## Sources fetched (2026-12-15)

- developer.hashicorp.com: fmt, validate, init, plan, apply, destroy, show, language/state, language/import, language/modules/develop/refactoring.
- docs.ansible.com: these pages now live under `/projects/ansible/latest/...`. The old `/ansible/latest/` URLs used by the bank redirect there; the quiz cites the canonical URLs. Pages: nxos_vlans, nxos_config, nxos_interfaces, nxos_l3_interfaces, Network Resource Modules, NXOS Platform Options, intro_inventory, playbooks_intro, vault_encrypting_content, playbook keywords, network_differences.
- cisco.com: NX-OS Programmability Guide 10.6(x), NX-API CLI.
- github.com/CiscoDevNet: the terraform-provider-aci `aci_tenant` doc (import by DN `uni/tn-{name}`, import block) and the terraform-provider-nxos `index.md` and `bridge_domain.md`. The fact was checked there, but none of these pages is cited in the quiz.

## Doubts and points for review

1. **Q9 (`replaced` on nxos_vlans)**: the nxos_vlans page does not say in words that `replaced` resets attributes the task leaves out. Its `replaced` example does not show it either. The answer rests on two things:
   - the generic definition and example on the Network Resource Modules page (the `ip address` left out of the task is removed);
   - the module source code (`_state_replaced` emits `no vn-segment` for a `mapped_vni` the task leaves out; the source was read on GitHub but is not cited).
2. **nxos_vlans examples are inconsistent**: in the `overridden` example, VLAN 1 is missing from the "after" state. The nxos_interfaces `replaced` example contradicts its own task. No answer uses them.
3. **Q7 options beyond the chapter**: `fmt -check`, `plan -destroy`, `init -upgrade` and `show` are not taught in chapter 43, which covers only the base commands. They sit within the study-guide topic "Terraform CLI" and were checked on the HashiCorp pages. FIX-dccor-course could add one line on them to the chapter's command table.
4. **Q10 and the `moved` block**: the `moved` block appears only in the explanation of a wrong option. The correct answers follow from the chapter (the state maps addresses to objects; objects removed from the files are destroyed; validate reads no state).
5. **Q5 and the import block**: the chapter says "invisible until imported" but shows no import syntax. The `import` block and the DN ID come from the HashiCorp import page and the ACI provider docs. A distractor uses `init -upgrade`, which the chapter does not teach (see point 3).
6. **Q8 and rollback**: the rollback distractor rests on the apply page: "Terraform does not automatically roll back a partially-completed apply". The chapter does not say this, so the explanation states it.
7. **Chapter 43**: nothing wrong found. One gap: the chapter cites the old docs.ansible.com paths, which now redirect to `/projects/ansible/latest/` (they still work).
