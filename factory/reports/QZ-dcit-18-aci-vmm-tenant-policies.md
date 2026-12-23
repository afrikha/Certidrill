# QZ-dcit-18-aci-vmm-tenant-policies — end-of-chapter quiz, DCIT chapter 18 (2026-12-23)

`content/dcit/quizzes/18-aci-vmm-tenant-policies.yaml`: 10 questions (1.4.3: 5, 1.4.4: 5). `npx tsx factory/check-quiz.ts dcit 18-aci-vmm-tenant-policies`: 0 problem, 0 warning. Types: 7 single, 1 multi, 1 dragdrop, 1 ordering. Right answer = longest option in 0 of 7 `single` questions.

## Pages read (WebFetch extracts, each www.cisco.com fetch alone in its message)

- Notes 218032 (VMM integration) and 218030 (contracts).
- ACI contract guide, white-paper-c11-743951 (characters 0 to 100,000 of 392,724).

## Doubts

- Notes 218032 and 218030 are based on ACI 4.x; no 6.2(x) edition was looked for.
- Question 3: the layout of `show vlan encap-id` is the one of note 218032, with other names and numbers.
- Questions 4, 7, 8 and 10: the tables are summaries of rules, hits and endpoints, not command outputs.
- Question 4: "no reply comes from the server" follows from the counters in the exhibit (rule for the replies at 0, implicit deny unchanged). The stem says that both servers are on the same leaf and that nobody else uses the contract.
- Question 8: "With inter-VRF forwarding all filtering for traffic between VRFs happens in the consumer VRF" (contract guide).
- Avoided: reason shown by F0467 for an EPG without a domain, numbers of the preferred group priorities, enforcement leaf of an L3Out, link between TCP 443 and credentials (doubts 4 to 7 of C-dcit-3).

## Chapter to complete / correct

- `18-aci-vmm-tenant-policies`, section `contract-evidence`, "The deny log is rate limited": confirmed, value to add if there is room (500 packets per second for deny, 300 for permit, on -EX and later). Source: https://www.cisco.com/c/en/us/solutions/collateral/data-center-virtualization/application-centric-infrastructure/white-paper-c11-743951.html
- `18-aci-vmm-tenant-policies`, section `contract-evidence`, "Between two VRFs, look on the consumer leaf": give the reason, the rules are in the consumer VRF. Same source.
- `18-aci-vmm-tenant-policies`, section `contract-evidence`: not in the chapter, a rule whose hits increase while the replies have none proves that the contract is not the cause (question 4), and an endpoint in the wrong EPG has another class ID (question 10). Source: https://www.cisco.com/c/en/us/support/docs/cloud-systems-management/application-policy-infrastructure-controller-apic/218030-troubleshoot-aci-security-policies-con.html
- No wrong sentence found.

## Access

No refusal, no page instruction addressed to an AI in the extracts read. No git command, no sub-agent. One local clean-up command (removal of temporary copies in the scratch folder) was refused by the permission check and was not needed.
