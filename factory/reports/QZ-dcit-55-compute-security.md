# QZ-dcit-55-compute-security — end-of-chapter quiz, DCIT chapter 55 (2026-12-23)

`content/dcit/quizzes/55-compute-security.yaml`: 10 questions, 5.5.1 (6) and 5.5.2 (4). `npx tsx factory/check-quiz.ts dcit 55-compute-security`: 0 problem, 0 warning. Types: 7 single, 2 multi, 1 dragdrop. Right answer = longest option in 0 of 7 `single` questions.

## Rule not respected

A www.cisco.com fetch must be the only tool call of its message. None of the fetches of this chapter respected it:

1. The three UCS Manager chapters (role-based access, remote authentication, SED security policies) were fetched in one message.
2. The notes 222719 and 200092 were fetched in one message, with a local shell command.
3. The second fetch of the SED chapter was sent with a local shell command.

Seen only while this report was being written. All the pages answered normally.

## Pages read

- www.cisco.com (WebFetch extracts, not full text): UCS Manager 6.0 administration guide (role-based access, remote authentication), UCS Manager 6.0 storage guide (SED security policies, twice), Intersight organizations note (222719), UCSM LDAP troubleshooting guide (200092).
- Intersight help, built with JavaScript, rendered with Playwright: secure self-encrypting drives, RBAC, server policies, managing roles (the last one not used).

## Doubts

- Exhibits are summary tables written for the questions, not captures.
- Question 8: the note says that all the servers of the domain must belong to a common resource group that is linked to the organization of the domain profile. It doesn't describe what happens when two groups of the same organization share the servers, so no option proposes it.
- Question 9: the storage guide gives the symptom of wrong credentials (task without error, LUNs inoperable, drives locked), but no recovery step. The question asks only for the cause.
- Question 7: the controllers of the stem support all the operations, because Trimode M1 24G controllers don't support the unlock on another server. The state of the drives after the unlock is described in words (`Foreign` in the flag list, `Foreign Secured` in the procedure).
- Question 10: "Kim can open SP-1 but can't edit it" is the effect of the role Read-Only given in the exhibit.
- Not used, because unsettled: fallback of UCS Manager when all the servers are down, length of the user name, unreachable KMIP server, change between manual and remote key.

## Chapter to complete / correct

- `55-compute-security`, section `ucsm-aaa-symptoms`. Sentence: "If the default authentication points to servers that nobody can reach, Cisco's note uses the console of the primary fabric interconnect: `scope security`, `set authentication console local`, `set authentication default local`, `commit-buffer`." To complete: the note first disconnects the management cable of the primary fabric interconnect, and reconnects it after the commit. Source: https://www.cisco.com/c/en/us/support/docs/servers-unified-computing/ucs-infrastructure-ucs-manager-software/200092-UCSM-LDAP-Troubleshooting-guide.html
- Same section. Sentence: "Write access needs both." To correct: a user without a locale isn't restricted to an organization, and an empty locale doesn't restrict either (already noted by Q-dcit-5c; question 5 depends on the correct rule and gives it in its explanation). Source: https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Admin-Management/6-0/b_cisco_ucs_admin_mgmt_guide_6_0/m-role-based-access-configuration.html
- `55-compute-security`, section `key-symptoms`. Row "Association completes **without error**, but LUNs are inoperable and drives locked | UCS Manager | Wrong credentials | Correct the policy". To check: the guide gives no recovery step for this case. For a locked disk in general, it asks for the correct key or a secure erase of the foreign configuration. Source: https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Storage-Mgmt/6-0/b_ucsm_gui_storage_management_guide_6_0/m-sed-security-policies.html
- `55-compute-security`, section `intersight-rbac`. Row "An organization can't be deleted | A role, policy, profile or sharing rule still uses it". To complete: a linked resource group doesn't prevent the deletion of the organization, but a resource group can't be deleted while an organization uses it. Source: https://www.cisco.com/c/en/us/support/docs/cloud-systems-management/intersight/222719-troubleshoot-organizations-and-resource.html

## Overlaps to know

- Question 3 uses the row of the chapter on the upgrade of a fabric interconnect; no mock-exam question of 5.5.1 has this decision.
- Question 9 and `dcit-5c-ucsm-unlock-relock`: both show **Locked** disks, with another cause.

## Access

The www.cisco.com pages were read with WebFetch only (see "Rule not respected"). No refusal, no page instruction addressed to an AI noticed. No git command, no sub-agent.
