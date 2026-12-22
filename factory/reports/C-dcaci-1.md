# C-dcaci-1 — COURSE, DCACI (300-620 v1.2), English only

Files written in `content/dcaci/course/chapters/`: `00-getting-started.en.md`, `11-architecture-fabric-discovery.en.md` (1.1.1, 1.1.2, 1.4.1), `12-object-model-faults-health.en.md` (1.2.1, 1.3.1), `13-access-fabric-policies.en.md` (1.5.1, 1.5.2). About 1,380, 1,800, 1,810 and 2,030 words excluding code blocks. `check-cert` and `content:validate --chapters` report 0 problems in these four chapters; the 9 problems listed for the whole course belong to other files.

Release: APIC 6.2(x). Where a 6.2 page does not exist, older Cisco pages were used (marked "older" below).

## Sources (fetched 2026-12-22, all on cisco.com)

- Getting Started Guide 6.2: cluster bringup, cluster management, fabric initialization and switch discovery, REST registration (`fabricNodeIdentP`), GUI overview, maintenance mode
- ACI Fundamentals 6.2: policy model, provisioning, monitoring, troubleshooting (health scores), management tools
- Layer 2 Networking Configuration Guide 6.2: access interfaces, physical ports, port channels, vPC, networking domains, overlapping VLAN validation, port tracking
- Basic Configuration Guide 6.2: AAEP, NTP, link-level policies, route reflector, domain validation, COOP
- Layer 3 Networking Configuration Guide 6.2: route reflectors (`.../g_routed_connectivity_to_external_networks/route-reflectors.html`)
- APIC Faults, Events and System Messages guide; NX-OS ACI-mode release notes 16.3(1) (hardware); virtual APIC deployment guides (ESXi, AWS)
- ACI Design Guide (white paper dated June 2024)
- Older: REST API Configuration Guide 4.1(x), Layer 2 chapter (`infraAccBndlGrp lagT`, `physDomP`, `fabricExplicitGEp`)
- Older: Troubleshooting ACI, Second Edition extracts 218031 (discovery), 218029 (access policies), 218035 (forwarding), 218039 (pod policies); 220876 (F0467), 221206 (Enforce Domain Validation)

## Doubts and choices

1. **Node numbering.** Cisco pages contradict each other on numbering advice (leaves from 101 or from 201). The course states only the rule: IDs above 100, 1 to 100 reserved for APICs.
2. **TEP pool size.** The 6.2 guide allows /19 as a minimum, and the design guide recommends /16 or /17. The course quotes only the recommendation.
3. **Infra VLAN default 3914** comes from the 6.x bringup guide. Older outputs show 3967 or 4093. Avoid questions that rest on the number alone.
4. **Exhibits.** The `show discoveryissues` failure and the `acidiag fnvread` row follow layouts seen on Cisco pages, with changed names, serial numbers and node IDs. For `fnvread`, only a data row was seen (218035), never the header, so the columns are described in prose. The column meanings are read from the values, and "last update" for the final column comes from a search extract.
5. **JSON payloads.** Cisco shows them in XML. The JSON forms are my transposition of the same classes and attributes, and they were not sent to an APIC. The `F0546` fault is the guide's XML example, shortened.
6. **Release-specific facts kept out of the text or to be avoided in questions:** warm standby only from 6.2(1); mixed physical and virtual clusters from 6.2(1); virtual APIC on other hypervisors in 6.3(1); GUI workflow screen from 6.1(3). Chapter 11 names only ESXi and AWS.
7. **Hybrid switch roles** (chapter 11 table) come from the 16.3(1) release notes and the discovery pages. "Leaf only" for C93180YC-FX3 and C9336C-FX2 is deduced from their presence in the leaf tables only.
8. **Domain validation.** The design guide and page 221206 say that, by default, a static port with a missing domain raises F0467 but the VLAN is still deployed. Page 220876 (F0467) shows cases where the VLAN is not deployed. Chapter 13 says the fault "doesn't always stop traffic". Do not write a question whose answer needs one of the two.
9. **Port tracking and vPC.** The L2 guide describes port tracking for all downlinks; the design guide says vPC ports already behave this way without it. The course follows the design guide.
10. **Pod policies that need manual configuration** come from 218039 (older extract). Menu labels vary between pages ("Pods" and "Pod Policies"; "Policies > Global" and "Global Policies"; "Interface Configuration(s)").
11. **F0467 table.** "Check" is my reading of 220876 and 218029, which walk the same chain.
12. **Health score.** "A missing contract raises no fault" and "fixing the original clears the delegate" are inferences, not quotations.
13. **SNMP and faults.** The guide states that fault objects and records aren't reported through SNMP; chapter 12 says so. Chapter 52 should stay consistent.
14. **vPC peer timers and vPC domain ID range** are not in the course: only the range was seen, not the defaults on a 6.2 page.
15. **Lab advice in chapter 00** ("an online sandbox") was not checked for current availability.
