# QZ-dcid-23-service-profiles-vic: quiz report (2026-12-23)

10 questions in `content/dcid/quizzes/23-service-profiles-vic.yaml`, all on 2.3.1. Types: single 8, multi 1, dragdrop 1. Correct option the longest in 1 of 8 `single`.

Check: `npx tsx factory/check-quiz.ts dcid 23-service-profiles-vic` → 0 problem, 0 warning.

## Sources read on 2026-12-23

- `www.cisco.com` with WebFetch, each fetch alone in its message (extracts, not full text): service profiles (UCS Manager 6.0 server guide), network-related policies (4.3 network guide, whole, in two parts), VIC 15000 data sheet. The teaming tech note 200519 was read for quiz 21 the same day.
- Intersight Help Center with Playwright: servers, server policies.
- No refusal, no instruction addressed to an AI, no git command, no sub-agent.

## Doubts

- 03 and 05: the adapter figures (50 Gbps per fabric) are given in the stem. No answer depends on a VIC model.
- 05: the reference covers active and standby vNICs by fabric. The answer is a sum of the figures in the exhibit.
- 06: the service profile page doesn't describe the boot from local drives after a move. The answer follows the chapter: the operating system stays with the drives.
- 07, line 2: "UCS Manager does not support fabric failover for vNICs with RoCEv2 enabled" is in the 4.3 guide.
- 08: the Intersight help describes VMQ as hardware queues that allow an "efficient transfer of network traffic to the guest operating system". That the traffic stays on the virtual switch is the explanation of the chapter.
- 10: a pool for the iSCSI initiator name isn't on the pages read today; the exhibit states it. The four designs use the originating port ID or IP hash as the tech note lists them.
- Close to another quiz, kept: 08 (VMQ among four functions) and `dcid-qz-24-02` (several queues for one virtual machine).

## Chapter to complete / correct

- `23`, section `intersight-equivalent`, sentence "adding a LAN connectivity policy erases the existing vNICs.": correct, tested by question 04, but the page isn't in the chapter. Add the link: https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Network-Mgmt/4-3/b_UCSM_Network_Mgmt_Guide_4_3/b_UCSM_Network_Mgmt_Guide_chapter_01010.html
- `23`, section `vic-virtualization`, table row "VMQ | A dedicated hardware queue for a virtual machine | Number of queues in the policy": add that the traffic still passes through the virtual switch, which is the difference from SR-IOV, and that VMMQ gives several queues to one virtual machine. Sources: same page, and https://intersight.com/help/saas/resources/server_policies
- `23` has no line "Sources:" at its end, unlike chapters 113, 21 and 22 (its links are in the text). To align if the correction pass wants the same form.
