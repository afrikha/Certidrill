# QZ-sncf-35-device-management-tools — end-of-chapter quiz, SNCF, chapter `35-device-management-tools`

Date: 2026-12-22. 10 questions in `content/sncf/quizzes/35-device-management-tools.yaml`, all `status: draft`. Types: 6 single, 1 multi, 2 dragdrop, 1 ordering.

| Position | Objective | Type | Difficulty | What is tested |
| --- | --- | --- | --- | --- |
| 1 | 3.5.2 | single | 1 | Device Manager: a change waits for a deployment |
| 2 | 3.5.1 | single | 1 | Security Cloud Control: device entitlement for each firewall |
| 3 | 3.5.3 | single | 2 | One account, a different role in each domain |
| 4 | 3.5.2 | single | 2 | One method per feature: REST API or Device Manager |
| 5 | 3.5.1 | single | 2 | Remote access VPN needs the registration of the cloud-delivered manager |
| 6 | 3.5.3 | dragdrop | 3 | Management solution for four companies |
| 7 | 3.5.1 | dragdrop | 3 | Tool to use for each change, with four management states |
| 8 | 3.5.3 | single | 3 | Unique NAT ID, shared registration key, only one reachable side |
| 9 | 3.5.2 | ordering | 3 | Moving a failover pair from Device Manager to a Management Center |
| 10 | 3.5.3 | multi | 3 | What is kept or lost in six changes of manager |

Check: `npx tsx factory/check-quiz.ts sncf 35-device-management-tools`: 0 problem(s), 0 warning(s).

## Sources (WebFetch, 2026-12-22, one www.cisco.com call per message, no refusal)

WebFetch returns the answer of a small model with short quotes, not the raw page. Pages longer than 100,000 characters were read only up to that point, except `fptd-fdm-system.html`, read to its end.

- FDM = https://www.cisco.com/c/en/us/td/docs/security/firepower/10-0/fdm/fptd-fdm-config-guide-10-0/ : `fptd-fdm-get-started.html`, `fptd-fdm-system.html`, `fptd-fdm-mgmt.html`, `fptd-fdm-ha.html`, `fptd-fdm-interfaces.html`
- CD = https://www.cisco.com/c/en/us/td/docs/security/cdo/cloud-delivered-firewall-management-center-in-cdo/managing-firewall-threat-defense-services-with-cisco-defense-orchestrator/ : `cdfmc-overview.html`, `system-licenses.html`, `get-started-migrate-ftd.html`
- AD = https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/admin/100/management-center-admin-10-0/ : `system-domains.html`, `system-users.html`
- DC = https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/device-config/100/management-center-device-config-10-0/ : `get-started-device-registration.html`
- Security Cloud Control: overview, supported devices, onboarding of an on-premises Management Center
- GSG = https://www.cisco.com/c/en/us/td/docs/security/firepower/quick_start/isa3000/isa-3000-gsg/m_introduction.html (table of managers and REST APIs; older page that still uses the former name of Security Cloud Control)

## Doubts

1. **Q9**: the Device Manager guide gives "break the pair" as a prerequisite, then unregister, enter the details, connect, and add the device on the manager. The last step (create the pair on FMC1 after both devices are added) comes from chapter 14 and from general knowledge; the Management Center page on high availability was not read again. No page read says that unregistering before the break is impossible; the stem therefore refers to Cisco's procedure.
2. **Q8**: Cisco states that a NAT ID can't be used for another device registering to the same Management Center. The symptom of a duplicate was not found, so the question only asks for the correction of a plan.
3. **Q6**: transparent mode with the cloud-delivered manager was seen only in search results (CD `device-ops-tfw.html`, chapter "Transparent or Routed Firewall Mode"); the page was not opened.
4. **Q7**: that ASA policies are managed in Security Cloud Control itself, not in the cloud-delivered Management Center, comes from the list of supported devices and the table of contents of its guide, not from one explicit sentence. That FMC1 can still report on FTD1 is deduced from "keeps receiving events".
5. **Q5**: the licenses page says that features requiring export encryption stay disabled until the registration, and that remote access VPN can't be deployed in evaluation mode. The exhibit is a summary written for the quiz, not a screen.
6. **Q10**: FTD2 is false because the guide says that the switch erases the configuration and keeps the management IP address and the hostname; the addresses of data interfaces are not mentioned by name.
7. **Reference titles**: WebFetch gave the short form of several titles; the usual full pattern, already used in the bank, was kept.
8. No question depends on a point listed as unsettled in `factory/cisco8-pipeline.md` (Q8 doesn't mention the key length).

## Mock-exam questions

- **To complete**: `sncf-3c-scc-events-stop-after-trial`, explanation of option b, "The manager needs no license of its own, and deployments still work.": the answer stays correct, but the cloud-delivered manager does have a 90-day evaluation. After it, manual and scheduled deployments are blocked until the registration with Cisco Smart Software Manager. The successful deployments of the exhibit exclude this cause; the explanation and the exhibit should say that the manager is registered. Source: CD `system-licenses.html`.
- Partial overlaps, with another decision or combination: Q7 and `sncf-3c-scc-onboarded-fmc-no-policies`, `sncf-3c-fmc-analytics-only-tasks`; Q10 and `sncf-3c-fmc-after-device-manager`, `sncf-1d-migrate-not-onboard`; Q6 and `sncf-1d-deployment-choice-match`.

## Chapter to complete / correct

Chapter `35-device-management-tools` (`content/sncf/course/chapters/35-device-management-tools.en.md`).

1. **To correct** (used by Q5), section `security-cloud-control`, sentence "**Licenses**: the cloud-delivered manager needs none, but Security Cloud Control needs a base subscription and an entitlement for each device, and the devices keep their feature licenses.": add that the manager starts with a 90-day evaluation; when it ends, manual and scheduled deployments are blocked until the manager is registered with Cisco Smart Software Manager. Source: CD `system-licenses.html`.
2. **To complete** (used by Q8), section `switching`, sentence "Then enter the address of the new manager, a **registration key** and, when required, a **NAT ID**, and add the device in the manager with the same values.": the registration key can be shared by several devices, but the NAT ID must be unique for each device. The NAT ID is required when one side gives no reachable address of the other or when a data interface is used for management, and Cisco recommends it always. At least one side needs an address that the other can reach. Same addition in chapter `28-device-management`, table row "| NAT ID | A unique identifier, …". Sources: FDM `fptd-fdm-system.html`, DC `get-started-device-registration.html`.
3. **To complete**, section `switching`, table row "| On-premises to cloud-delivered Management Center, by migration | Most policies and objects | Items that the migration does not carry over: check them afterwards |": name the main items that are not migrated: correlation, Threat Intelligence Director configuration, ISE configuration, users and domains, scheduled tasks, SNMP and email alerts, custom application detectors. Source: CD `get-started-migrate-ftd.html`.
4. **To complete**, section `switching`: the evaluation period of 14 days after a migration, then the automatic commit (tested by `sncf-3c-scc-migration-revert-late`). Source: CD `get-started-migrate-ftd.html`.
5. **To complete**, section `switching`, sentence "Before leaving Device Manager, **break the failover pair** and unregister the device from Cisco Smart Software Manager": break the pair from the active unit. The standby unit loses its interface configuration, so only the active unit keeps its interfaces for the new manager. Source: FDM `fptd-fdm-ha.html`.
