# QZ-dcnauto-35-nexus-dashboard-templates-policies — end-of-chapter quiz, 300-635 DCNAUTO v2.0, objective 3.4.1

Date: 2026-12-22. File: `content/dcnauto/quizzes/35-nexus-dashboard-templates-policies.yaml`, 10 questions: single 6, multi 2, dragdrop 1, ordering 1. Difficulty 1, 1, 2, 2, 2, then 3 for the five others.

- Check: `npx tsx factory/check-quiz.ts dcnauto 35-nexus-dashboard-templates-policies` → 0 problem(s), 0 warning(s).
- The correct option is strictly the longest in 1 of the 6 `single` questions.

## Sources

Nexus Dashboard 4.3.1 articles, read with WebFetch (summaries and short quotes): configuration policies, template library, configuration compliance. No access refused. Nothing was tried in Nexus Dashboard.

## Doubts

1. Question 3: that two policies of the same template on the same switch are two instances follows the chapter and the Policy ID column; no sentence of the article says it for this exact case.
2. Question 5: the list "fabric setting, role, link, interface" is the chapter's. The policies page only shows Source, Entity name and Entity type; no single quote states the list.
3. Question 6: the page says that compliance ignores the commands that start with "snmp-server user <username> <role> auth", and those with `username` and `password`. The stem states that the command is ignored, so the answer does not depend on knowing the list.
4. Question 7: whether the entry of a deployed deletion leaves the list by itself is documented for the child policies of a Python policy only. The question does not mention it.
5. Question 9: that NX-OS refuses the command of POL-13 before `feature tacacs+` is the general rule of the chapter; the option only says that the command is generated before the feature.
6. Question 10: the comparison of `feature lacp`, entered by hand and present in the intent, is deduced from the definition of the pending configuration.

Avoided: the position of the Template In-Use Override check box, the priority range of the Dynamic Load Balancing template, the default state of template creation.

## Chapter to complete / correct

- `35-nexus-dashboard-templates-policies`, section deployment: "Push Config suits one policy that you must send immediately, including commands that compliance ignores." Name these commands: CLIs with `username` and `password`, and CLIs that start with `snmp-server user <username> <role> auth`. They never appear in the pending configuration, and Recalculate and deploy does not send them. Source: https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/configuration-compliance.html
- Same chapter, section add-policy: "**Edit membership** adds or removes switches." Add that a removed switch stays in the group, marked for deletion, until the deployment. Source: https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/working-with-configuration-policies-for-lan-ipfm-fabrics.html
- Same chapter, section deletion: "Three details decide exam questions". Possible fourth: deleting a user policy such as `switch_user_strong_encrypted` does not remove the account from the switch, even with Recalculate and deploy. Same source.
- Mock-exam questions of 3.4.1: no error found.
