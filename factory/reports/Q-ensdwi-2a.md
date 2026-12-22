# Q-ensdwi-2a — report

## Result

- 52 questions, all `status: draft`, English only, in `content/ensdwi/questions/controllers/`, prefix `ensdwi-2a-`.
- Per objective: 2.1.1: 26, 2.2.1: 9, 2.2.2: 9, 2.2.3: 8.
- Types: single 37, multi 9 (all "Choose two", 5 options), dragdrop 4 (two with `reuse: true`), ordering 2.
- Difficulty: 13 easy, 26 medium, 13 hard.
- Correct positions of the single questions: a 7, b 10, c 10, d 10. One single uses `shuffle: false` (`scale-control-count`, counts in ascending order). Multi answer pairs vary (ac 3, bd 2, ab, be, ad, ce).
- Exhibits: 10 questions (see below). This is fewer than one third: 26 questions are on the Cisco-hosted cloud (objective 2.1.1), where everything happens in the Catalyst SD-WAN Portal or is a CloudOps process, so it is written in prose as the profile asks.
- Check: `CERT=ensdwi npx tsx factory/validate.ts --prefix ensdwi-2a-` → `52 files, 0 problem(s)`; `npm run content:validate -- --cert ensdwi --prefix ensdwi-2a-` → 0 problem(s), 0 warning(s).
- Overlap: I read the existing `ensdwi-1a-` questions about these topics: Manager personas, cluster/DR design, Validator DNS redundancy, `vbond ... local`, Validator DTLS, identical control policies and OMP session count. I avoided their decisions. I also looked at the `ensdwi-2b-` file names written at the same time (certificates, control plane troubleshooting) and found no duplicate decision.

## Sources (fetched on 2026-12-22)

- Cisco Catalyst SD-WAN Cloud Guide (getting-started and migrating pages, plus the PDF of the book): fabric types, prerequisites, fabric creation, release categories, Sync Smart Account, migration from Cloud-Pro to Cisco SD-WAN Cloud.
- Cisco Catalyst SD-WAN Portal Configuration Guide: Manage Fabrics, Access the Portal, Configure System Snapshots, Use Catalyst 8000V as a Cloud Gateway, Troubleshoot.
- Cisco Catalyst SD-WAN CloudOps Guide: fabric types, coverage and responsibilities, customer and CloudOps responsibilities, access permissions, control component interfaces, Validator access, custom IP prefixes, DR guidelines, on-premises to cloud migration, deletion conditions.
- Onboarding Guide, Release 26.x and Later: Manager personas, configure Manager, ESXi Manager VM, configure Validator (vBond orchestrator page), add Validator, enterprise ZTP server, configure Controller, Add Controller and Validator workflow, organization name, AWS installation and verification, Azure image creation.
- Compatibility Matrix and Recommended Computing Resources: hypervisor matrix, Recommended Computing Resources (general notes), Recommended Computing Resources for Release 26.2.x (Validator and Controller tables, Nutanix notes).
- High Availability Configuration Guide, Release 26.x and Later: control components redundancy, affinity, examples for affinity deployments.
- 17.x pages, used because no 26.x page with the same content was found: Getting Started Guide 17.x Cluster Management (read-only mode with two nodes down, cluster interface rules); Getting Started Guide 17.x Overlay Network Bring-Up Process (recommended order); High Availability Guide 17.x Disaster Recovery (Validator NETCONF for DR registration).

## Exhibits

- Configuration exhibits follow the `show running-config` samples of the 26.x onboarding pages for Validator and Controller (`system`, `vpn 0` / `interface` / `tunnel-interface`, indentation as on the pages). `show running-config system` and `show running-config vpn 0` follow the samples of the enterprise ZTP page.
- `install-nms-status` reproduces the `request nms all status` excerpt layout of the AWS verification page, which has no indentation.
- The affinity exhibits use the config-mode command lines of the 26.x "Examples for affinity deployments" page (`Ctrl-DC1(config)# system controller-group-id 1`, `Edge1(config)# system controller-group-list 1 2`).
- `cloud-validator-fqdn` follows the `system` / `vbond` and `vpn 0` / `dns ... primary` format of the CloudOps "Configure access to SD-WAN Validator" page.
- No `show sdwan control affinity` output appears: the HA guide describes its fields but shows no sample, so the affinity questions are about configuration only.

## Doubts for review

1. **Contradictions in the Cisco documentation, kept out of the answers.**
   - Duration of a Cloud-Pro to Cisco SD-WAN Cloud migration: the Cloud Guide says it "may take as long as 6 hours" and its FAQ talks of an eight-hour change window. The chapter says at least 8 hours.
   - On-demand snapshot retention: 15 days in the portal guide, 10 days in the CloudOps guide and the portal feature history.
   - The CloudOps guide says Cisco SD-WAN Cloud fabrics "always run on the long-lived recommended releases", but the Cloud Guide offers an Early Adopter category, required for 8000 Series Secure Routers. `cloud-release-category` follows the Cloud Guide, which is the more specific source, as chapter 21 does.
   - Disk encryption on the hypervisor is allowed from 20.14.1 by the onboarding guide, but the resources guide says encrypted hard drives are not supported on premises.
   - The Manager persona prompt numbering contradicts itself on the 26.x persona page.
   - Number of Controllers per domain: 8 or 12 depending on the page. Upgrade responsibility for Cloud-Pro control components: CloudOps in the coverage table, "Upgrade the software" in the customer responsibilities. The SSO statement in the security FAQ. No question depends on any of these.
2. **vEdge support in Cloud-Pro (`cloud-vedge-fleet`).** The Cloud Guide states that Cisco SD-WAN Cloud does not support vEdge devices, and makes IOS XE-only edges a prerequisite for moving from Cloud-Pro to Cisco SD-WAN Cloud. No page I fetched says in so many words that Cloud-Pro supports vEdge. The answer relies on that inference and on chapter 21, which presents Cloud-Pro as the model for what Cisco SD-WAN Cloud lacks.
3. **17.x sources for 2.2.3.** The 26.x HA guide covers redundancy and affinity but no longer has the Manager disaster recovery chapter or the cluster guidelines. `scale-manager-two-down` and `dr-validator-netconf` therefore cite the 17.x pages, the newest that document these points.
4. **Disaster recovery arbitrator.** Chapter 21 mentions failover "automated by an arbitrator". The 17.x DR page now describes only administrator-triggered failover. No question depends on this; the chapter sentence could be checked in a FIX pass.
5. **Cloud responsibilities in the dragdrop (`dd-cloud-pro-duties`).** "Create the volume and configuration snapshots used for disaster recovery" maps to CloudOps, as the CloudOps responsibilities page says. The on-demand snapshot before portal changes maps to the customer, as the customer responsibilities page says.
6. **Organization name case (`install-org-name-match`).** The 26.x page requires the Manager and Validator names to be "identical". The question relies on that word, with a difference in letter case only; chapter 21 calls the name case-sensitive.
