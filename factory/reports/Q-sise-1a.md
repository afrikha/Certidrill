# Q-sise-1a — SISE architecture questions (1.1.1, 1.2.1)

34 standalone questions in `content/sise/questions/architecture/`, prefix `sise-1a-`, all `status: draft`, English only.

- Objectives: 1.1.1 = 17, 1.2.1 = 17.
- Types: single 25, multi 6, dragdrop 2, ordering 1. Difficulty: 8 easy, 18 medium, 8 hard.
- Exhibits: 10 of 34.
- Check: `CERT=sise npx tsx factory/validate.ts --prefix sise-1a-` gives 0 problem(s). `npm run content:validate -- --cert sise --prefix sise-1a-` gives 0 problems and 0 warnings.

## Sources fetched (2026-12-15)

- ISE 3.5 Administrator Guide, chapter "Deployment of Cisco ISE": personas, registration, PAN failover, health check nodes, MnT roles, node groups, Light Data Distribution, the pxGrid node, deregistration and reregistration.
- Performance and Scalability Guide for Cisco ISE (change history up to 2026-12-14): deployment types, RADIUS and TACACS+ selection criteria, scale limits (300 ms latency) and cloud instances.
- ISE 3.5 Installation Guide pages:
  - network architecture;
  - node types and personas;
  - deployment models;
  - small, medium and large deployments (the small page includes split deployments);
  - ports pages for all nodes, the Administration node, the MnT node, the PSN and pxGrid.
- ISE 3.5 release notes, which cover ISE on cloud and the verified platforms.
- "Deploy Cisco ISE Natively on Cloud Platforms - Cisco ISE on AWS".
- Catalyst 9300 IOS XE 17.15 Security Configuration Guide, chapter "Configuring RADIUS" (`radius server`, `server name`, `aaa server radius dynamic-author`, `client ... server-key`).

## Doubts and choices

- **MnT failover: the two guides disagree.**
  - The installation guide (Node types and personas page) says the secondary MnT "automatically becomes the primary Monitoring node".
  - The administration guide says it is not promoted automatically: the PAN points to it after the primary has been down for more than 5 minutes, and an administrator changes the role or deregisters the primary.
  - `sise-1a-mnt-standby-promote` uses only the manual role change, which both guides document. No option claims either automatic behaviour.
- **Large-deployment PSN maximum.** The performance guide, updated 2026-12-14, gives 50 PSNs up to 3.5 patch 4 and 100 PSNs (104 nodes) from patch 5. Under the profile rule (no patch-only features), no question uses the large-deployment PSN maximum. The questions use the medium limits (6 PSNs, 8 nodes) and the 4 pxGrid nodes.
- **What stops on pxGrid when the PAN is down.** The guides word it differently ("activations" in one, "client registration and subscription" in the other). No question uses it.
- **300 ms latency limit.** Cisco does not say whether it is one-way or round-trip. `sise-1a-latency-remote-psn` gives plain "latency" values and leaves a 20 ms margin.
- **GUI exhibits.** These are the Deployment list, the PAN Failover settings and the node General Settings. They are plain-text excerpts built from the field names and values on the 3.5 administration guide page (columns Hostname, Personas, Role, Services, Node Status; roles PRI(A)/SEC(A)/PRI(M)/SEC(M); check-box labels). They do not copy a screenshot layout.
- **IOS XE exhibit.** The exhibit in `sise-1a-node-group-coa-client` uses only commands shown in the 17.15 RADIUS chapter.
- **Split deployment.** `sise-1a-split-deployment-capacity` relies on the installation guide's wording ("Each node must be able to handle the full workload…").
- **Port contradictions.** The RADIUS 1645/1812 and KPASS port differences between pages (already logged for SCOR) are not used.
- **Overlap with SCOR.** `sise-1a-persona-function-match` covers persona roles, like `scor-6a-ise-psn-services`, but in another format and at another level of detail. A human reviewer may want to check the overlap.
- **Course.** The SISE course chapters do not exist yet, so the questions could not be checked against them. The facts above are the ones chapter 11/12 should state.
