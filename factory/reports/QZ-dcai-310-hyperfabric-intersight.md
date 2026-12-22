# QZ-dcai-310-hyperfabric-intersight — end-of-chapter quiz, DCAI (2026-12-22)

10 questions in `content/dcai/quizzes/310-hyperfabric-intersight.yaml`: 5 on 3.3.3 and 5 on 3.3.4; 6 single, 2 multi, 1 ordering, 1 dragdrop. The correct option is strictly the longest in 1 of the 6 singles. `check-quiz`: 0 problem, 0 warning.

## Sources and access

- www.cisco.com, one WebFetch per message, alone in its message: Hyperfabric Configure Fabrics, Getting Started (whole page, in two parts), AI Solutions with Cisco Nexus Hyperfabric FAQ. WebFetch answers with extracts and short quotes.
- Intersight Help Center, read in full with Chromium (shadow DOM): Servers (configure), Servers (operate), Configuring UCS Server Policies, Intersight Standalone Mode, Infrastructure Services License, License and Platform Support, Installing an Operating System.
- Some guessed Help Center addresses showed the generic Resources page and were not used. No site refused access. No page contained instructions for an AI.

## Doubts

1. All exhibits are invented (chassis, events, blueprint values, plans). The tables are not screens of the products.
2. Question 6: rules quoted from the PCIe Connectivity Policy section. The two SmartNICs of the exhibit are an example.
3. Question 7: the order "claim all the switches, then bind" and "servers last" is the documented workflow. The stem repeats it, so that no other order is defensible.
4. Question 8: the Help Center says that the derived profiles change to "Not Deployed Changes" after a template update, and defines the reason Not Deployed of the status Inconsistent. For `rack-9`, the Serial over LAN policy is not in the list of drift limitations for standalone servers. The question avoids the BIOS drift of Intersight Managed Mode nodes, which is not detected (error found by Q-dcai-3d).
5. Question 9: 8 × 4 = 32 ports needed on each spine, 16 missing on `spine-4`, 48 left on the three others, 128 uplinks in total (recomputed by script). The page gives the rule of best effort, not this example.
6. Avoided: an operating system installation during a profile deployment (see below), functions of Intersight on the C885A M8, switch models, license tiers of Hyperfabric.

## Chapter to complete / correct

`310-hyperfabric-intersight` (in addition to the points of Q-dcai-3d, among them the BIOS drift example):

- Section `hyperfabric-deploy`, step 9 "**Bind** each device to its position in the blueprint. The model must match, and the device then downloads its configuration.": a binding is a pending change. It takes effect only after a review and a push. The page also offers two choices: the configuration of the blueprint or the one of the device. https://www.cisco.com/c/en/us/td/docs/dcn/hyperfabric/software/cisco-nexus-hyperfabric-getting-started.html
- Same section, step 8 "**Claim** each device: it now belongs to your organization.": the first switch needs the claim code of its console (it changes every two minutes and is valid for four). The next switches are discovered through a claimed switch and need no code. A server can't be claimed through its BMC port. Same page.
- Same section: add the history of revisions. A restore is refused while there are uncommitted changes. https://www.cisco.com/c/en/us/td/docs/dcn/hyperfabric/software/cisco-nexus-hyperfabric-configure-fabrics.html
- Section `hyperfabric-model`, table row "**Full stack** | Hyperfabric network, Cisco UCS servers with NVIDIA GPUs…": the FAQ says "Cisco UCS and Supermicro servers with NVIDIA GPUs". Third-party storage can connect, but Hyperfabric does not manage it. https://www.cisco.com/c/en/us/products/collateral/data-center-networking/nexus-hyperfabric/nexus-hyperfabric-ai-faq.html
- Section `pcie-connectivity-policy`, rules: an X580p has two GPU cages, with up to two GPUs each. All the GPUs of one cage are the same model, but the two cages can hold different models. https://intersight.com/help/saas/resources/server_policies
- Section `intersight-gpu-servers`, table row "**Dense GPU servers**, C885A M8 and C845A M8": the Help Center now says "Intersight supports operating system installation for Cisco UCS C885A M8 server" and lists server actions for both models. The limitation of the January 2026 guide is out of date on this point. https://intersight.com/help/saas/operate/servers
- Section `intersight-profile-workflow`, step 7 "Do not do it during a profile deployment: Intersight refuses both at the same time.": not found on the pages read for this task. The page on operating systems only advises against unassigning the profile of a standalone server during an installation. Give the source or limit the sentence. https://intersight.com/help/saas/resources/installing_an_operating_system

No mock-exam question found wrong. No git command, no sub-agent.
