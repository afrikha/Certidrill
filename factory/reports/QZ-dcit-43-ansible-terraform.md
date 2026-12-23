# QZ-dcit-43-ansible-terraform — end-of-chapter quiz, DCIT chapter 43 (2026-12-23)

`content/dcit/quizzes/43-ansible-terraform.yaml`: 10 questions (4.2.5: 5; 4.2.6: 5). `npx tsx factory/check-quiz.ts dcit 43-ansible-terraform`: 0 problem, 0 warning. Types: 7 single, 1 multi, 1 dragdrop, 1 ordering. The right answer is the longest option in 2 of 7 `single` questions (by at most two characters).

## Pages read

- docs.ansible.com: network debug and troubleshooting guide, NXOS platform options, `nxos_vlans`, `nxos_config`, error handling in playbooks, ACI guide 2.9 (not cited).
- developer.hashicorp.com: plan, init, force-unlock, state locking, create and manage resources overview, purpose of the state, resource drift and refresh-only tutorials.
- No www.cisco.com page was needed for this chapter.

## Doubts

- Question 6: the refusal of a stale plan comes from the chapter (message `Saved plan is stale`); the pages read do not print it. The result is described in prose.
- Question 7: the exhibit is a recap written for the quiz. "N9K-1 should report no change" follows from the idempotence that the stem gives.
- Question 8: the state locking page says that `force-unlock` is for your own lock. The stem says that the runner belongs to the team.
- Question 9: the documentation says that Paramiko *may* use the keys and ignore the password. The facts of the exhibit exclude the other causes.
- Question 10: the plan is in the layout of the chapter, not a real output.

## Chapter to complete / correct

- `43-ansible-terraform`, section `ansible-connection`. Sentence: "`persistent connection idle timeout triggered` is another timer: the session stayed unused for too long.": add that this timer is `connect_timeout` in `[persistent_connection]` (30 seconds by default). The name suggests something else. Source: https://docs.ansible.com/projects/ansible/latest/network/user_guide/network_debug_troubleshooting.html
- `43-ansible-terraform`, same section. Row "`Authentication failed` over SSH, with a password that is right": name the setting, `look_for_keys = False` in `[paramiko_connection]`. Same source.
- `43-ansible-terraform`, section `ansible-results`. Row "`ok`, but VLAN 99 is still there": add that `overridden` also covers VLAN 1, so the complete list includes it. Source: https://docs.ansible.com/projects/ansible/latest/collections/cisco/nxos/nxos_vlans_module.html
- Mock-exam questions of these objectives: nothing wrong found.

## Access

No refusal, no page instruction addressed to an AI in the text read. No git command, no sub-agent.
