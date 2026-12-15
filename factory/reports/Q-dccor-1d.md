# Q-dccor-1d — questions, dccor, objectives 1.7.2, 1.7.3, 1.8.1, 1.9.1

66 standalone questions in `content/dccor/questions/network/`, prefix `dccor-1d-`, English only (`{ en: … }`, no `fr` key), all `status: draft`.

- Per objective: 8 for 1.7.2 (EPLD), 8 for 1.7.3 (patches, that is SMUs), 25 for 1.8.1 (configuration management), 25 for 1.9.1 (monitoring).
- Types: single 48, multi 11 ("(Choose two.)" with 5 options, or "(Choose three.)" with 6 options, no scoring NOTE), dragdrop 5, ordering 2.
- Difficulty: 16 easy, 33 medium, 17 hard. Per objective: 1.7.2 is 2/4/2, 1.7.3 is 2/4/2, 1.8.1 is 6/13/6, 1.9.1 is 6/12/7.
- Correct option of the singles: a 13, b 11, c 11, d 13. After a length check, the correct option is the longest one in 13 of the 48 singles. It is never more than 15 % longer than the next option.
- 17 questions have an exhibit (1 in 1.7.2, 2 in 1.7.3, 6 in 1.8.1, 8 in 1.9.1). The task asked for about a third (22). I stopped at 17 because other output layouts were not on the fetched pages, and I did not want to add exhibits that only repeat the stem.
  - Output exhibits follow layouts seen on the fetched pages: `show install all impact epld` (EPLD release notes example), `show install pkg-info` and `show install patch` (SMU chapter), `show configuration commit list` (two-stage commit chapter), `show config-replace log verify` (configuration replace chapter, shortened, aligned fields kept).
  - The other exhibits are NX-OS configurations with the `N9K-x(config…)#` prompts, built from the commands in the guide examples: NetFlow exporter, record and monitor, Layer 2 NetFlow, SPAN source and destination, ERSPAN source and destination, sFlow, Session Manager (`config-s` prompts), dual-stage (`config-dual-stage` prompts), switch profiles.
- Checks: `CERT=dccor npx tsx factory/validate.ts --prefix dccor-1d-` gives 66 files, 0 problem(s). `npm run content:validate -- --cert dccor --prefix dccor-1d-` gives 0 problem(s), 0 warning(s).

## Sources fetched (2026-12-15)

The pages were downloaded in full from www.cisco.com with curl and read as text. A browser user agent gets a 403 from cisco.com; the default curl user agent works.

- Cisco Nexus 9000 Series FPGA/EPLD Upgrade Release Notes, Release 10.6(4)M
- Cisco Nexus 9000 Series NX-OS Software Upgrade and Downgrade Guide, Release 10.6(x): Upgrade the NX-OS software, upgrade guidelines, downgrade guidelines, boot modes, modular packages, RPM and DNF commands
- Cisco Nexus 9000 Series NX-OS System Management Configuration Guide, Release 10.6(x):
  - Software Maintenance Upgrades
  - Rollback
  - Configuration Replace and Commit-timeout
  - Two-stage Configuration Commit
  - Session Manager
  - Switch Profiles
  - Candidate Configuration
  - Graceful Insertion and Removal (to check `system mode maintenance`, used in one distractor)
  - NetFlow
  - Switched Port Analyzer
  - Encapsulated Remote Switched Port Analyzer
  - Sampled Flow
- Cisco Nexus Dashboard, Release 4.3.1 articles: Configuration Compliance, Detecting Anomalies, Analyzing and Troubleshooting Your Network, Working with Model Context Protocol (MCP) Server, release notes 4.3.1 (to find the article list), Identifying Advisories
- White paper "Deploying Nexus Fabrics with Telemetry on Cisco Nexus Dashboard"
- Read, not cited: Nexus Dashboard telemetry FAQ

## Doubts and choices

- **EPLD impact command.** As logged in C-dccor-3, the EPLD notes give `show install impact epld` in the text and `show install all impact epld` in the example. `dccor-1d-epld-impact-output` shows the example as Cisco prints it and asks only about the output. No answer and no drag-and-drop item depends on the command form.
- **Configuration replace log.** The `show config-replace log verify` exhibit is shortened from the page example. The fields and their alignment are kept, but some lines are left out.
- **SPAN and ERSPAN with VLAN sources.** The direction supported for VLAN sources differs between platforms and between pages, so no question depends on it.
- **PTP grandmaster.** The telemetry white paper says that the grandmaster must be an external device, then that it can be inside the fabric for independent fabrics. No question asks where the grandmaster is. `dccor-1d-nd-ptp-prerequisite` only asks that PTP be enabled and synchronized, as the Nexus Dashboard article says.
- **Dual-stage rollback.** The two-stage commit chapter is ambiguous on what `rollback configuration to <commit-id>` restores. That command appears only as a distractor in `dccor-1d-dualstage-commit-confirmed`, with an explanation that does not depend on this point.
- **SMU package names.** The package names reuse the placeholder pattern of the SMU chapter (`CSCaa12345`). They are not real packages.
- **"AI-powered tools" in 1.9.1.** I used these Nexus Dashboard 4.3.1 features: baseline anomalies, anomaly correlation, CRC anomaly severities, traffic analytics, connectivity analysis, delta and pre-change analysis, bug scan, and the read-only MCP server for AI clients. The Nexus Dashboard change control page was not found for 4.3.1, so no question uses it.
- **White paper.** The telemetry white paper is cited for the out-of-band telemetry design (flow telemetry not supported, traffic analytics supported, telemetry always sent to the data interfaces). It is a cisco.com page, but not a configuration guide.
- **Possible overlaps with sibling batches.** `dccor-1e-` covers streaming telemetry and Nexus Dashboard capabilities (1.10.1, 1.11.1). My Nexus Dashboard questions stay on monitoring and troubleshooting: anomalies, traffic analytics, connectivity analysis and compliance. A reviewer may still find questions close to theirs. The same goes for `dccor-1c-` (1.7.1 ISSU) and my EPLD question about `skip-epld` with `install all`.
- **Exhibit share.** 17 exhibits instead of about 22 (see above).
