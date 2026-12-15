# C-dccor-4 report (COURSE, DCCOR, English only)

## Files written

| Chapter | Objective | Prose words (code excluded) | Status |
| --- | --- | --- | --- |
| `content/dccor/course/chapters/23-ucs-network-management.en.md` | 2.2.3 | 2,189 | draft |
| `content/dccor/course/chapters/24-ucs-storage-management.en.md` | 2.2.4 | 2,040 | draft |
| `content/dccor/course/chapters/25-ucs-server-management.en.md` | 2.2.5 | 1,828 | draft |
| `content/dccor/course/chapters/26-ucs-x-intersight-managed-mode.en.md` | 2.3.1 | 1,819 | draft |

No `.fr.md`, no edit of course.yaml, objectives or other agents' files.

## Checks

- `npx tsx factory/check-cert.ts dccor 23-ucs-network-management 24-ucs-storage-management 25-ucs-server-management 26-ucs-x-intersight-managed-mode`: referential OK, 0 problems in these chapters (the 37 remaining are chapters of other tasks not yet written).
- `npm run -s content:validate -- --cert dccor --course --chapters ...` (the four chapters): 0 problems.
- Code fences: `text` only (UCS Manager CLI, one MDS snippet). No links in the chapters. No NX-OS 10.6 exhibit: the only switch-side line is the MDS `channel mode active` snippet taken from the UCS Manager storage guide's own example (prompt adapted to `MDS1(config-if)#`). No command-output exhibit.

## Sources (cisco.com, fetched 2026-12-15)

- Cisco UCS Manager 4.3 Network, Storage and Server Management Guides, GUI and CLI (`/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/...` and `.../CLI-User-Guides/...`), and the 4.3 Administration Management Guide (deferred deployments, maintenance policy).
- UCS X-Series: X9508 data sheet, UCS X-Series Direct data sheet, X-Series At-a-Glance, UCS X-Series Quick Start Guide (IMM onboarding), "Stateless Computing with Cisco UCS and Cisco Intersight" and "Cisco Intersight Policies" solution overviews, Intersight Licensing At-a-Glance, IMM Transition Tool release notes.

## Doubts for review

1. **IMM configuration guide unreadable.** The cisco.com IMM Configuration Guide (HTML and PDF) now contains only a pointer to the Intersight Help Center (intersight.com/help), which is rendered in JavaScript and could not be read. Chapter 26's IMM facts (onboarding order, menu paths such as Admin > Targets > Claim a New Target, Configure > Profiles > UCS Domain Profiles, Operate > Fabric Interconnects > Upgrade Firmware, policy lists, port slider reboot, multicast policy per VLAN policy) come from the Quick Start Guide and the solution overviews above; a reviewer with Help Center access should re-check the menu paths against the current Intersight UI.
2. **vHBA failover.** Chapter 24 says a vHBA template has no fabric failover setting; this is inferred from the absence of the field in the vHBA template procedure (the vNIC template has it), not from an explicit sentence.
3. **FC switching mode change.** The UCS Manager 4.3 storage guide says the fabric interconnects reboot sequentially since 3.1(3) in one place and "both reload simultaneously, 10 to 15 minutes of downtime" in another; the chapter only says the change reboots the fabric interconnects and is disruptive.
4. **CLI prompts.** The UCS Manager CLI guide examples are inconsistent on prompts; prompts in the chapters were normalized from the syntax tables (`UCS-A /eth-uplink/vlan* #` style).
5. **Versions.** UCS Manager 6.0 guides also exist on cisco.com; all facts were checked against 4.3 (the release line matching DCCOR v1.2). Default CoS values of the QoS system classes are not stated in the chapter (not verified).
6. **Named VSAN FCoE VLAN ID.** Chapter 24 mentions the FCoE VLAN ID only as a field UCS Manager requires when creating a named VSAN; FCoE itself is not taught (out of v1.2, profile rule).
7. **Domain size.** "Up to 20 chassis or 160 servers" comes from the glossary of the Stateless Computing solution overview, not from a configuration guide limits table.
8. **Objective naming in leads.** Chapters 23 to 25 cite the blueprint lettering ("Sub-topic 2.2.c/d/e") while the section markers use the repository codes 2.2.3/2.2.4/2.2.5; change the leads if the course should use only repository codes.
