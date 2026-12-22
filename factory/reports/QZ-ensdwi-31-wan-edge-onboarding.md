# QZ-ensdwi-31-wan-edge-onboarding — report

File: `content/ensdwi/quizzes/31-wan-edge-onboarding.yaml`, 10 questions, all `status: draft`. Types: 7 single, 1 ordering (7), 1 dragdrop (8), 1 multi (9). Objectives: 3.1.1 in 1, 3, 4, 6, 7, 8; 3.1.2 in 2, 5, 9, 10.

## Sources (fetched 2026-12-22)

- Onboarding Guide 26.x: PnP workflow, non-PnP onboarding, bootstrap file and mode change, on-site bootstrap, generic bootstrap (two pages), reset to day zero, verifying the modes, autonomous and controller modes, enterprise ZTP server, auto sync.
- Getting Started Guide 17.x, "Install and Upgrade". Design Guide (CVD). MRF guide: 26.x basics and 17.x transport gateways.
- WebFetch returned summaries and short quotes, not full page text. Direct download of cisco.com pages returned 403.

## Points for the reviewer

- **Question 6**: the rule that a bootstrap file does not change the mode of a router in Day N configuration was found only in the 17.x Getting Started Guide, not on a 26.x page. The chapter only says that the file decides the mode "at day zero".
- **Question 7**: no Cisco page lists the five events in one sequence. The order combines the PnP workflow page (address, PnP discovery, mode change with reboot) and the Design Guide (Validator, then Manager, then configuration).
- **Question 8**: the first situation (no controller profile, so no Validator address) is deduced from workflow steps 3 to 5. Cisco does not describe that failure. The Smart Account sync procedure was summarized as applying to SD-WAN Manager 20.18.1 and earlier; the need to sync again after adding devices has no such limit in the summary.
- **Question 9**: "VPN groupings do not lower the tunnel count" is deduced from two Design Guide statements: tunnels form with all remote TLOCs by default, and remote sites can have full tunnel connectivity to all head-end routers or be filtered.
- **Question 10**: the exhibit is a design sheet, not a command output. The counts were recomputed with a script: 334, and 304, 337 and 642 for the three errors. The rule for TLOCs without a tunnel group is in chapters 13 and 33, not in chapter 31.

## Chapter 31: to check

- **Transport gateway row**: the 17.x MRF page says that from 17.16.1a / 20.16.1 only border routers may be transport gateways in a Multi-Region Fabric network. The chapter says "a router". `ensdwi-1a-mrf-transport-gateway` (1.1.5) already follows the current rule. No quiz answer depends on it.
- **`controller-mode disable`**: the chapter and the non-PnP page say that the YANG-based configuration is kept. The 17.x guide also says that the CDB contents are erased on a mode switch, and `ensdwi-1b-switch-back-empty` relies on that. No quiz answer depends on it.
- **`controller-mode enable`**: the router checks the bootflash space before changing mode only from 17.12.5a, 17.15.2 and 17.16.1a. Earlier releases change mode first. The chapter does not mention this.
- **Mode table**: the fetched summary puts "YANG-based" configuration under controller mode; the chapter puts it under autonomous mode. Not settled.
