# QZ-autocor-11-ansible — report

Date: 2026-12-22. File: `content/autocor/quizzes/11-ansible.yaml`, 10 questions (5 `single`, 3 `multi`, 1 `ordering`, 1 `dragdrop`), all `status: draft`, objective 1.1.1.

Types: positions 1, 2, 3, 5, 6 `single`; 4, 9, 10 `multi`; 7 `ordering`; 8 `dragdrop`. Difficulty: 1, 1, 2, 2, 2, then 3.

Check: `npx tsx factory/check-quiz.ts autocor 11-ansible` → 0 problem(s), 0 warning(s).

## How the facts were checked

- Pages fetched on docs.ansible.com (cisco.ios 11.7.1 documentation); every reference is one of them.
- Questions 5, 8 and 10: the commands were reproduced by running the `cisco.ios` 12.0.0 modules offline against a simulated device configuration. No real device was used. The `commands` list of question 10 comes from that run; the `--check` run was simulated the same way.
- Questions 3, 6 (assert task only, with hand-written facts) and 9: reproduced with local `ansible-playbook` runs (ansible-core 2.22.1).

## Close to mock-exam questions (different decision, to compare in review)

- 6 shares the keyword `when: not ansible_check_mode` with `autocor-1a-check-mode-skip` (webhook to skip). Here the learner must diagnose why a verification fails in a preview and reject `check_mode: false`.
- 8 applies the states to a given configuration; `autocor-1a-dd-resource-states` matches states with general definitions.
- 9 is about role `vars` against `host_vars`; the 1a precedence questions use play vars, parent and child groups, and a full ordering.
- 5 inserts a new entry; `autocor-1a-acls-merged-update` changes an existing one.

## Observations

- Question 10 leaves out `passive_interfaces` on purpose: in cisco.ios 12.0.0, `ios_ospfv2` with `state: replaced` did not remove an existing passive-interface configuration when the task omitted it, although it removed the router ID and networks. No answer depends on it.
- `ios_l3_interfaces`: the module code (12.0.0) also accepts `address: "10.10.10.1 255.255.255.0"`, while chapter 11 presents only the prefix form. A question offering the mask form as an invalid value would be risky; the quiz has none.
- `ios_vlans` with `state: deleted`: the module code (12.0.0) resets the attributes of the listed VLAN (such as its name) and does not send `no vlan`; `purged` removes the VLAN. Chapter 11 ("Removes the configuration of the listed items") could say this. No answer depends on it.
- Chapter 11, `delegate_to: localhost` (already logged in FIX-autocor-bank-automation-1): the exhibit of question 3 keeps the line, but no answer depends on it.
- Chapter 11, `ios_vlans` with `rendered` (already logged there): not used.
