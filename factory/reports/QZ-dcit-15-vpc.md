# QZ-dcit-15-vpc — end-of-chapter quiz, DCIT chapter 15 (2026-12-23)

`content/dcit/quizzes/15-vpc.yaml`: 10 questions, objective 1.2.3. `npx tsx factory/check-quiz.ts dcit 15-vpc`: 0 problem, 0 warning. Types: 7 single, 2 multi, 1 dragdrop. Right answer = longest option in 2 of 7 `single` questions.

## Pages read (WebFetch extracts, each www.cisco.com fetch alone in its message)

- `N9K-TS` 10.6(x), Troubleshooting vPCs; Interfaces guide 10.6(x), Configuring vPCs (both parts); Interfaces guide 7.x, Configuring vPCs (first part).
- Notes 217989, 217274, 218333, 116187, 221051.
- `N5K_Interfaces_Ops_Guide/vpc_ops.pdf` (Nexus 5000 and 6000 operations guide, read in full text for the failure section). It is the only page found that states, one after the other, the effect of each failure sequence. It is old, but the 10.6(x) guide contradicts nothing in it.

## Settled for the correction pass

- **Auto-recovery default**: the 10.6(x) guide says "The auto-recovery feature is not enabled by default on Cisco Nexus 9000 Switches." Reload delay: 240 seconds by default, range 240 to 3600. `dcit-1b-vpc-sequential-failure` is therefore right.
- **Delay restore default**: note 218333 prints `Delay-restore status : Timer is off.(timeout = 30s)`; the extracts of the 10.6(x) guide give no value. No quiz question depends on it.

## Doubts

- Question 6: the findings are summaries of `show vpc` lines, not complete outputs. Question 7: the table is a summary of the consistency parameters. `lag-id` is a type 1 interface parameter in note 217989; the page does not explain its fields. That it contains the system IDs of both partners is the IEEE definition, and the stem says that each server has one system ID.
- Question 9 and 10 rest on two sentences of the 10.6(x) guide: the secondary disables its vPC ports, and "the system brings down associated VLAN interfaces on the secondary vPC peer device".

## Chapter to complete / correct

- `15-vpc`, section `vpc-failures`. Sentence: "`show vpc role` then shows a dual-active detection status of 1 on the secondary." Out of date for 10.6(x): since NX-OS 10.5(5), 2 is the normal, healthy value and 1 means a dual-active state. Source: https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/interfaces/cisco-nexus-9000-series-nx-os-interfaces-configuration-guide-release-106x/m_configuring_vpcs_9x.html
- `15-vpc`, section `vpc-failures`. Sentence: "`auto-recovery`: after 240 seconds by default, the vPCs come up alone". Add that the feature is not enabled by default on Nexus 9000. Same source.
- `15-vpc`, same section. Not in the chapter: the `track` object for a design where one module carries the peer link and the core uplinks (question 8 explains it). Same source.
- `15-vpc`, section `vpc-consistency`. Row "Type 1", examples: add `lag-id` (two different devices behind one vPC) and the native VLAN. Source: https://www.cisco.com/c/en/us/support/docs/ios-nx-os-software/nx-os-software/217989-troubleshoot-vpc-inconsistency-issues-on.html

## Access

No refusal, no page instruction addressed to an AI in the extracts read. No git command, no sub-agent.
