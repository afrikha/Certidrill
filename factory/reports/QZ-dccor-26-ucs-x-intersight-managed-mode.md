# QZ-dccor-26-ucs-x-intersight-managed-mode — end-of-chapter quiz, dccor, chapter 26 (UCS X-Series in Intersight Managed Mode)

File: `content/dccor/quizzes/26-ucs-x-intersight-managed-mode.yaml`. 10 questions, `dccor-qz-26-01` to `-10`, English only, all `status: draft`, all objective `"2.3.1"`.

- Types: single 4 (Q1, Q3, Q4, Q7), multi 4 (Q2 and Q5 "Choose two." with 5 options; Q9 and Q10 "Choose three." with 6 options), dragdrop 1 (Q6, `reuse: false`, 6 items for 4 targets), ordering 1 (Q8, 5 of 7 steps). No scoring NOTE.
- Difficulty: 1, 1, 2, 2, 2, 3, 3, 3, 3, 3. Positions 6–10 use dragdrop, ordering and multi.
- Check: `npx tsx factory/check-quiz.ts dccor 26-ucs-x-intersight-managed-mode` → 0 problem(s), 0 warning(s), before and after the candidate reread.

## Not repeating the bank

The 46 `dccor-2c-*` questions (2.3.1) were read first. The quiz avoids their decisions: onboarding order, claim, FI setup dialogs, domain-profile-before-discovery, port, VLAN, VSAN, QoS and ENC policies, pools, detach from template, deploy/activate, drift, X-Fabric Gen 5, X-Series Direct, licence tier minimum and Advantage features, Transition Tool. The claim roles and organization (`dccor-5b-isight-device-tech-org`) and the Intersight appliances (`dccor-2e-*`) were also left out. Decisions tested instead: UCS Manager 4.3 manages the X9508 (Q1), X9508 midplane-free layout (Q2), the 20-chassis / 160-server domain limit (Q3), mixing Essentials and Advantage per server in one account (Q4), what Derive does and template inheritance (Q5), UCS Manager → IMM objects at the vNIC and IMC level (Q6), turning hand-built profiles into a template with Create a Template + Attach to Template (Q7), adding a chassis to a running domain (Q8), IMM vs UCS Manager operating model (Q9), and Virtual Media + Local User policies through an attached template (Q10).

## Sources (fetched 2026-12-15, curl full text and WebFetch)

- Intersight Managed Mode Configuration Guide chapters `m_review_about_imm`, `m_server_profiles`, `m_domain_profiles`, `m_switch_policies`, `m_review_map_chassis_fex_discovery_operations` (dated August 22, 2025; the current IMM guide points to the Help Center, which cannot be read; per the pipeline these m_*.html chapters are an accepted source).
- Cisco UCS X-Series Quick Start Guide (updated October 10, 2023), Cisco Intersight Policies Solution Overview, Cisco Intersight Licensing At a Glance (updated November 9, 2026), Cisco UCS X9508 Chassis Data Sheet.
- Cisco UCS Manager Infrastructure Management Guide, Release 4.3 — I/O Module Management.

## Doubts and points for review

1. **UCS Manager release that adds the X-Series.** The 4.3 Infrastructure Management Guide says the X9508 with X-Series servers is supported "beginning with release 4.3(2a)". A web search showed that the consolidated 4.3 release notes and the Server Management Guide list the X9508/X210c under 4.3(2b). I did not open those two pages, so this is not verified. Q1 says only "UCS Manager 4.3" and gives no sub-release. The chapter states 4.3(2a) (chapter 26, X-Series section and key points). FIX-dccor-course could add "4.3(2a) or 4.3(2b) depending on the document" or drop the sub-release.
2. **Q10, Local User policy for vKVM.** The Quick Start Guide says the Local User policy defines "the user whom you use to connect to KVM", and the chapter teaches it. The stem asks for a local account set from Intersight, so the answer does not depend on how Intersight authenticates a vKVM session that it launches itself.
3. **Q5, template inheritance for server profile templates.** The explicit sentence ("Any property modification made in the template is inherited by the derived profiles") is on the domain profile template page. For server profiles, the guide says that an attached profile cannot be modified and that changes are made in the template. The chapter states inheritance for server templates. I count the statement as documented, but a reviewer with access to the Help Center could confirm it.
4. **Q8, domain profile redeploy.** The domain profile page says Deploy "also initiates the first-time discovery of servers and resets server configurations to their default settings". This most likely refers to newly discovered servers. The question does not depend on it, but a reader could wonder whether redeploying DOM-1 affects the existing nodes.
5. **Q7, assignment of an already assigned server.** The guide does not say in one sentence that a server assigned to a deployed profile cannot take a second profile. Option a is wrong because the unassign step resets the server configuration, which the stem forbids. That rests on a documented sentence.
6. **Q3, physical fit.** 26 chassis on one 6536 pair is listed only as a wrong option. The answer depends only on the documented limit of 20 chassis and 160 servers ("The Intersight Managed Mode (IMM) supports up to 20 chassis and 160 servers").
7. The chapter's menu paths (for example Admin > Targets, Operate > Chassis) are not used in any option or answer, as the pipeline requires. Q10's exhibit is a policy summary that uses the Quick Start Guide's names (Target Platform "UCS Server (FI-Attached)", KVM-mapped DVD boot device). It is not command output.
8. The X9508 data sheet still mentions FCoE on the IFM uplinks and "6400 Series" fabric interconnects. Neither is used in the quiz.
