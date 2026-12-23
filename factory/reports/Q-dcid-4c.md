# Q-dcid-4c: questions 4.2.3, 4.2.4, 4.3.1, 4.4.1 (2026-12-23)

49 questions in `content/dcid/questions/automation/`, prefix `dcid-4c-`, English only, all draft.
Check: `CERT=dcid npx tsx factory/validate.ts --prefix dcid-4c-` → 49 files, 0 problem.

| Objective | Questions | single | multi | dragdrop | ordering |
|---|---|---|---|---|---|
| 4.2.3 | 9 | 6 | 2 | 1 | 0 |
| 4.2.4 | 11 | 8 | 2 | 0 | 1 |
| 4.3.1 | 13 | 9 | 2 | 1 | 1 |
| 4.4.1 | 16 | 13 | 2 | 1 | 0 |

- Difficulty: 13 easy, 24 medium, 12 hard. Exhibits: 16.
- `single`: right answers a 7, b 10, c 12, d 7. The right answer is the longest option in 11 of 36, the shortest in 3.
- Drafts dropped after a comparison with the `dcid-4a-` and `dcid-4b-` files: separation of duties with a connectivity policy, local interfaces replaced by a policy, template count per role, targets that need Intersight Assist.

## Rule slip

One `www.cisco.com` fetch wasn't alone in its message: the UCS Manager 6.0 service profile page went out beside a WebSearch. No effect on the facts. All the other `www.cisco.com` fetches were alone. No `curl` on that site, no git command, no sub-agent, nothing downloaded into the repository. No page addressed an instruction to an AI.

## Sources read today

- UCS Manager: 4.3 storage guide (storage-related policies), 6.0 server guide (service profiles).
- UCS Central: operations guide (policy differences, 2016), getting started 2.0 (working with UCS Manager), user guide 2.1 (introduction, domain management, service profiles, vHBA, global VSAN).
- Nexus Dashboard 4.3.1 articles: inventory (first 100,000 of 179,000 characters), compliance, change control, Fabric Designer, creating fabrics (first 200,000 of 221,000), Data Center VXLAN settings (0 to 100,000, and 200,000 to the end).
- Intersight Help Center, with Playwright: workflow designer, automation overview, scheduling, managing workflows, Task Designer, rollback, sharing between organizations, servers, managed mode configuration, claim targets.
- `docs.ansible.com`: the pages tried for `cisco.dcnm` answered 404; not used.

WebFetch returns extracts, so the wording of the `www.cisco.com` pages is a paraphrase in the questions.

## Points for the review

- **`nd-import-with-tor`**: the article says that a full import including the ToR switches isn't supported, and describes adding the ToR switches with *Preserve Config*. "Spines and leaves first" is my reading of these two passages.
- **`nd-overlay-mode-import`**: the effect of the two modes comes from the Data Center VXLAN article, the moment of the change from the article on creating fabrics.
- **`nd-routed-in-production`**: rests on two statements, no import into a Routed fabric (inventory) and a non-disruptive import into an external fabric (compliance). No page shows this exact project.
- **`gl-spare-servers-saved`**: the stem says that a local profile can't leave its domain, because no page states it in one sentence. The operations guide describes a global profile moved to another domain.
- **`gl-ord-join-production`**: the stem places the choice of the resolution after the registration.
- **`gl-naming-rule`, `gl-invalid-design`**: the source is the operations guide of 2016. No newer page contradicts it.
- **`wf-mu-rollback-stops`**: the order of the rollback tasks is given in the exhibit, because the help page doesn't document it.
- **`wf-shortest-window`**: the durations and the limit of the array are given; the help page doesn't document how many passes really run together.
- **`wf-failure-threshold`**: the exhibit gives the rule of the threshold.
- No question depends on the doubts of C-dcid-8: default resolution, UCS Central unreachable, vHBA redundancy pairs, pair against failover, in-band import, effect of an import on traffic, sub-workflow rollback in a parallel loop.

## Chapter to complete / correct

1. **44-service-profile-vnic-vhba-templates**, section "vHBA templates: SAN A and SAN B stay separate", after "It behaves like a vNIC template for initial and updating, with three design differences:": add that a vHBA can't be bound to a vHBA template while its service profile is bound to a service profile template (the change is made in that template), and that a template holds one VSAN.
   https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Storage-Mgmt/4-3/b_ucsm_gui_storage_management_guide_4_3/m_gui_storage-related_policies.html
2. **44**, sentence "An overridden property no longer follows the template. Failover can't be overridden.": add that the override option can't be disabled while overrides are active (detach the vNIC or vHBA first), and that with overrides the switch ID, VSAN and WWPN pool are optional in a vHBA template.
   https://intersight.com/help/saas/resources/cisco_intersight_managed_mode_configuration
3. **45-global-local-policies**, section "Policy resolution control", after "These policies are defined on **domain groups**.": add the domain group qualification policy, which places new domains automatically (owner, site, IP address), and the ungrouped domains.
   https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-central/GUI-User-Guides/User-Guide/2-1/b_UCSC_User_gui-Guide_2-1/ucs-domainmanagement.html
4. **45**, section "What if UCS Central is lost?", table line "The domain is unregistered": name the two cleanup modes, *Localize Global* and *Deep Remove Global*.
   https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-central/GUI-User-Guides/Getting-Started/2-0/b_CiscoUCSCentral_Getting_Started_Guide-2-0/b_CiscoUCSCentral_Getting_Started_Guide-2-0_chapter_0100.html
5. **46-intersight-workflows**, table line "Versions": add that a specific version can be executed without being the default, and that the default version can't be deleted directly. Table line "Workflow input and output": add lists (*Enum*) and regular expressions.
   https://intersight.com/help/saas/orchestration/managing_workflows and https://intersight.com/help/saas/orchestration/workflow_designer
6. **47-nexus-dashboard-deployment**, table line "Replacement": add that *Provision RMA* needs a switch of the same model and the bootstrap function. Section "Five ways to bring switches in", line "Pre-provisioning": add the dummy serial numbers, which can be changed later on Nexus 9000 switches.
   https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/working-with-inventory-lan-ipfm.html
7. **47**, section "Taking over an existing fabric": add the ToR switches (not in a complete import; added with *Preserve Config*), the overlay mode (`cli` or `config-profile`, before any overlay deployment), and no new switch during the migration.
   https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/editing-fabric-settings-data-center-vxlan.html
8. **47**, table line "Remove everything that isn't in the intent": add that strict compliance exists only for Data Center VXLAN EVPN and Routed fabrics.
   https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/configuration-compliance.html
9. **47**, paragraph "Change control doesn't cover everything": add that disabling it ends the rollback of the tickets already deployed, even if it is enabled again.
   https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/using-change-control-rollback.html
