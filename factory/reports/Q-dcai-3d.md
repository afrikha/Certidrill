# Q-dcai-3d — 56 questions, 300-640 DCAI v1.0, domain `deployment` (English only)

Date: 2026-12-22. Files: `content/dcai/questions/deployment/dcai-3d-*.yaml`.

- 3.3.1, 3.3.2, 3.3.3, 3.3.4: 14 questions each.
- Types: single 41, multi 9, dragdrop 4, ordering 2. Difficulty: 14 easy, 28 medium, 14 hard. Exhibits in 21 questions.
- Check: `CERT=dcai npx tsx factory/validate.ts --prefix dcai-3d-` → `56 files, 0 problem(s)`.
- The correct option is strictly the longest in 9 of the 41 `single` questions.
- Arithmetic checked: 24 × 8 = 192 NICs; 4 × 4 = 16 leaf ports and 8 × 4 = 32 spine ports; 250 profiles = 100 + 100 + 50.

## Sources

- www.cisco.com, one page per message: Nexus Dashboard 4.3.1 (creating fabrics, AI VXLAN and AI Routed settings, release notes) and 4.1.1 (inventory); Cisco APIC and QoS; ACI and VAST Data white paper; ACI Fundamentals 6.2(x), forwarding; APIC release notes 6.1(4) and 6.2(1); AI POD training design guide (first part); Hyperfabric: Getting Started, Configure Fabrics, Switches, Configure Port Channels, Configure Logical Networks, RMA, On Site, Terminology, AI data sheet and FAQ.
- Intersight Help Center, read with Playwright (shadow DOM text): Servers, Configuring UCS Server Policies, Claim Targets, Intersight Standalone Mode, Infrastructure Services License, License and Platform Support, Power Groups, Overview.
- WebFetch returns extracts and short quotes. Long pages were read in parts and not in full.
- One guessed Intersight address showed "Page Not Found" and was not used. No site refused access.

## Doubts

1. `is-bios-drift-imm`: the Help Center says "Drift detection is not supported for Storage policy, Boot Order Policy, BIOS Policy, Virtual Media Policy, and Syslog Policy on Intersight Managed Mode servers". Chapter 310 and one DCCOR question say otherwise (see below).
2. `nd-role-change-refused`: the inventory page (4.1.1) says both that a role changes "only before executing Deploy" and that it can change "if there are no overlays on the switches". The stem says that no overlay is deployed. The refused change (leaf to spine) is the same in both texts.
3. `nd-cli-change-to-keep`: no page read describes the complete procedure. The answer is deduced from the intent model and from the `switch_freeform` policy, which applies per switch.
4. `nd-pfc-without-class` and `nd-dscp-outside-policy`: the consequence (default class, drops possible) is deduced from the role of classification. It isn't quoted from a Nexus Dashboard page.
5. `nd-ns4o-flowlet-plan` depends on release 4.3.1 ("in per-packet mode only"). Recheck with a later release.
6. `apic-node-policy-disabled`: the page describes an absent node policy and a disabled global policy. That a disabled node policy leaves the global policy active is a deduction.
7. `apic-untagged-hosts`: "no CoS in an untagged frame" is general 802.1Q knowledge, not a quote of the APIC page.
8. `is-policy-on-rack-node`: the page says that the policy is skipped on "an unsupported server"; the C240 M8 is my example.
9. `is-gpu-change-reboots`: the page says "reboot-immediate" when the policy is applied or modified, and that a pending change appears only if the PCIe devices change.
10. `is-c885a-claim`: rests on the Standalone Mode page. The January 2026 design guide limits the functions of Intersight on this server; no question depends on these functions.
11. The ASN plan, the counters, the tables and the server lists are invented. The tables are not screens of the products.

## Avoided on purpose

Default RoCEv2 DSCP of Nexus Dashboard, the AI monitored fabric type, accepted ranges of ACI ECN buffer tuning, a reload for a DLB mode change, Hyperfabric switch models, number of no-drop classes in NX-OS, C885A functions in Intersight, default state of the PFC watchdog, thresholds asked from memory.

## Chapter to complete / correct

- `310-hyperfabric-intersight`, section `intersight-profile-workflow`, sentence to correct: "One node of 32 slows the whole training job after a BIOS change made in its Cisco IMC. The template is not the culprit. The node is *Inconsistent, Out of Sync*." This isn't true for a node in Intersight Managed Mode: drift isn't detected there for the BIOS, Boot Order, Storage, Virtual Media and Syslog policies. Limit the example to a standalone C-Series server, or use another policy, and add the list. Source: https://intersight.com/help/saas/configure/servers (Limitations of Server Profile Drift - Intersight Managed Mode Servers).
- `310-hyperfabric-intersight`, same section, sentence "Policy-driven configuration, templates, and Ansible or Terraform automation need the **Essentials** tier.": add that operating system installation, Workflow Designer and the tunneled vKVM need Advantage. The license table also puts "Automation (Ansible, Terraform)" under the ecosystem features, whose tier column could not be read with certainty in the text, while License and Platform Support lists it under Essentials. Sources: https://intersight.com/help/saas/getting_started/licensing_requirements/lic_infra and https://intersight.com/help/saas/supported_systems/license_platform_support
- `310-hyperfabric-intersight`, same section, step 7 (install the operating system): mention the Advantage tier there. Step 4: add that several qualification policies on one pool are combined (union). Source: https://intersight.com/help/saas/configure/servers
- `310-hyperfabric-intersight`, section `pcie-connectivity-policy`: add "If the server profile is applied to an unsupported server, the PCIe connectivity policy is skipped, and deployment continues with the other policies." Source: https://intersight.com/help/saas/resources/server_policies
- `310-hyperfabric-intersight`, section `intersight-gpu-servers`: add the conditions of a claim: Redfish API for M7 and later standalone servers, XML API for M5 and M6, and the us-east-1 endpoints for every claim, also from an EMEA account. Source: https://intersight.com/help/saas/getting_started/claim_targets
- `310-hyperfabric-intersight`, section `hyperfabric-deploy`: add the default port role *Unused*; port channels (at most four members on two switches, the same peer for every port channel of a switch); one untagged logical network per port; the replacement procedure (unbind, push, unclaim, claim, bind); an imported blueprint has no bound switches; the On-site page needs no push; HTTPS 443 and DNS for the exit node; OpenShift CoreOS before the agent. Sources: https://www.cisco.com/c/en/us/td/docs/dcn/hyperfabric/software/cisco-nexus-hyperfabric-terminology.html, …-configure-port-channels.html, …-configure-logical-networks.html, …-rma.html, …-configure-fabrics.html, …-on-site.html, …-getting-started.html
- `38-nexus-dashboard-ai-fabrics`, section `build-workflow`: complete "a leaf can become a border, not a spine" with the other accepted changes (leaf to border gateway, spine to border spine and the reverse) and the condition "no overlays". Source: https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-411/working-with-inventory-lan-ipfm.html
- `39-apic-ai-fabrics`: nothing to correct.
- **Other certification**: `dccor-2c-endpoint-drift` uses the Syslog policy on a node in Intersight Managed Mode and expects the profile to become Inconsistent. The Help Center excludes the Syslog policy from drift detection in this mode, so its answer looks wrong. Not edited: outside this task. Source: https://intersight.com/help/saas/configure/servers
