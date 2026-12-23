# FIX-wlsi-course-5b — correction pass, WLSI chapters 54 and 55 and their quizzes

Date: 2026-12-23. 3 files changed (2 chapters, 1 quiz), none created or deleted. `quizzes/54-connectors-high-availability.yaml` was reread and not changed. Ids, objectives, types, difficulty, section markers and `status: draft` are unchanged. No bank question changed: none became wrong.

Checks: `check-cert.ts wlsi` → 0 problem. `check-quiz.ts wlsi` → 33 files, 0 problem, 0 warning. `content:validate -- --cert wlsi` → 0 problem, 0 warning. Words (`wc -w`): 54: 2,153; 55: 2,227 (27 above the brief, because of the added signatures and statuses).

`CN/` = `https://www.cisco.com/c/en/us/td/docs/wireless/spaces/connector/config/b_connector_30/`; `CLI/` = `https://www.cisco.com/c/en/us/td/docs/wireless/cisco-dna-spaces/connector/connector3/b_connector_cli30/`; `CMX` = `https://www.cisco.com/c/en/us/td/docs/wireless/mse/11-1-1/cmx-config/b_cg_cmx11-1-1/managing_cisco_cmx_system_settings.html`; `CG/` = `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/`; `RM/` = `https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center-rogue-management-application/3-3-x/quick-start-guide/rogue-management-qsg-3-3-x/`.

## Changed files

- `chapters/54-connectors-high-availability.en.md`
  - **corrected**: `connectorctl troubleshoot connectivity -r <region> -e <environment>` (was `troubleshooting`). CLI/troubleshooting-commands.html
  - **corrected**: three ways to double the connector, not two. Column "Cross data center" in the table, line in the choices, comparison with CMX, key points. A VIP pair doesn't need its services provisioned again. CN/m-vip-paired.html
  - completed: replacement of a dead primary (backup, certificates installed while the new server is a primary, `cmxha config enable`); state "Primary syncing". CMX
- `chapters/55-awips.en.md`
  - **corrected**, order of the chain: the application is enabled right after the package, before the discovery of the controllers. RM/cisco_security_management_app_dnac/t_basic_setup_workflow_security.html
  - **corrected**, forensic capture on custom AP join profiles: the pages disagree, so the chapter says it briefly, `awips forensic` left the example on a custom profile, and the exam trap no longer uses this case. RM/build_and_deploy_workflows/t_create_an_awips_profile.html ("not supported"), RM/monitor_the_security_app_dashboard/t_download_forensic_capture_threat_360_view-.html (default profile only; enable custom ones yourself)
  - added: authentication failure flood, broadcast probe, PS-Poll flood, block acknowledgment flood, the name "Targeted deauthentication". RM/cisco_security_management_app_dnac/c_overview_awips.html
  - added: push status and download status of the assignment, RM/build_and_deploy_workflows/t_create_an_awips_profile.html; release of the DNS condition (17.12.6), Aironet 4800 in monitor mode, CG/m_awips.html
- `quizzes/55-awips.yaml`
  - question 6: **answer changed**. The key put the activation last; the workflow puts it in step 3, after the package (step 2) and before the discovery (step 4). New order: package, activation, discovery, hierarchy, access points on the maps. Explanation rewritten. RM/cisco_security_management_app_dnac/t_basic_setup_workflow_security.html
  - question 9: the stem now says that the transmitter is fixed and that the four access points are of the same model, so that the comparison of the signals decides. Same answer

## Settled, no change needed

- "Use the address of the wireless management interface": confirmed. The sentence on another interface is a cause to look for after a failed test. CN/m_ewlc_9800.html
- Ping failed and SSH successful = successful test; five minutes to Active; SHA-256; container subnet; one account at a time; separate tokens. CN/m_ewlc_9800.html, CN/m_dnaspacesconnector_30.html
- `connectorctl ha show`, `history`, `failover` (about 30 seconds), `restart`. CLI/high-availability-commands.html
- CMX: conditions of the pair, manual failback, NMSP with the physical address of the active server, order of the restart of both servers (quiz 54, question 9), no virtual address in layer 3. CMX, https://www.cisco.com/c/en/us/support/docs/availability/high-availability/213664-configure-cmx-high-availability.html
- `cmxha` keywords, split brain included. https://www.cisco.com/c/en/us/td/docs/wireless/mse/11-1-0/cmx-command/cmxcli11-1-0/cmxcli1051_chapter_011.html
- "Before you delete a profile, move its controllers to the default one": confirmed. RM/build_and_deploy_workflows/t_delete_an_awips_profile.html
- Default profile not editable, edited profile pushed to all its devices. RM/build_and_deploy_workflows/t_edit_an_awips_profile.html
- `NOT_SUPPORTED` = the access point doesn't support aWIPS (quiz 55, question 8). CG/m_awips.html

## Not confirmed / left as is

- Both connectors `ACTIVE` when protocol 112 is blocked: still a consequence of VRRP, not a symptom described by Cisco. No question depends on it.
- Cross data center pairing: the page says nothing on IoT services, Hyperlocation, AWS and Azure, or a new provisioning. The table says "Not stated" or "No restriction given" (nothing on the provisioning).
- TCP 16113 between the connector and the controller: documented for the controller (NMSP), not on the connector pages read.
- Active-active: the recovery time of FastLocate is on the page (three to four minutes), left out as asked by A-wlsi.
- Quiz 55, question 2: the connection to the wired network as a sign of a rogue comes from chapters 55 and 72, not from the cited pages.
- Name "Secondary failover active": the extract of the CMX guide gives "Failover active".
- Profile `factory/profiles/wlsi.md`: nothing to change for these chapters.

## Priority for the human review

1. Quiz 55, question 6 (answer changed), with the chain in chapter 55.
2. Chapter 54, table of the three modes, column "Cross data center".
3. Chapter 55, forensic capture on custom join profiles (pages in disagreement).

## Access and rules

- **Rule slip, once**: the fetch of RM/build_and_deploy_workflows/t_edit_an_awips_profile.html (www.cisco.com) went in the same message as a local shell command. Every other www.cisco.com fetch was alone. No `curl`.
- WebFetch returns extracts, not full pages. No refusal, no instruction addressed to an AI in the extracts. No git, no sub-agent, no page saved.
