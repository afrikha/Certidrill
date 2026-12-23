# Q-dcit-5a — QUESTIONS, DCIT (300-615 v1.2), domain operations, English only (2026-12-23)

48 questions in `content/dcit/questions/operations/`, prefix `dcit-5a-`. `CERT=dcit npx tsx factory/validate.ts --prefix dcit-5a-`: 0 problem.

| | Count |
|---|---|
| Objectives | 5.1.1: 18; 5.2.1: 12; 5.2.2: 12; 5.3.1: 6 |
| Types | single 35, multi 8, dragdrop 3, ordering 2 |
| Difficulty | easy 11, medium 24, hard 13 |
| Questions with an exhibit | 24 |
| Correct answer = longest option (single) | 7 of 35 |
| Position of the correct answer (single) | a 9, b 9, c 9, d 8 |

## Pages read

WebFetch (extracts, not the full pages):

- NX-OS 10.6(x): upgrade guide (upgrade guidelines, downgrade guidelines, "Upgrade the NX-OS software"); troubleshooting guide, chapter on installations, upgrades and reboots; System Management guide, software maintenance upgrades.
- MDS 9.x: upgrade guide; Security guide, fabric binding and port security.
- ACI: installation and upgrade guide (pre-upgrade checklists, general failure considerations, CIMC/BIOS after an HUU upgrade, guidelines and limitations, guidelines for switch upgrades).
- Nexus Dashboard 4.3.1: troubleshooting, inventory of LAN fabrics, fabric creation, Intersight. White paper on ACI fabrics with telemetry.

Intersight SaaS help (claim targets, system requirements, troubleshooting, device connector): these pages are drawn by JavaScript in shadow DOM. They were read with a browser (HTTP 200). The first two attempts gave empty text; the third gave the full text. The questions were first prepared from the copies saved the same day for C-dcit-7. The key sentences used here were then searched in the new text; not every sentence was compared again.

No page refused access, and none addressed an instruction to an AI. No git command, no sub-agent.

**Deviation from the rules**: once, two www.cisco.com fetches were sent in the same message ("Upgrade the NX-OS software" and "Software Maintenance Upgrades"). Every later one was alone.

## Doubts

1. **Extracts**: the cisco.com facts come from extracts, not from complete pages. A condition written elsewhere on a page can have been missed.
2. **EPLD skipped with the secure boot vulnerability** (`up-nx-epld-secure-boot-skip`): the guide says that `install all` skips the EPLD upgrade and that `install epld` must be used. The version numbers 0x15 and 0x17 are invented for the stem. That the flashed version also stays old follows from "EPLD upgrade does not take place"; the guide gives no output.
3. **SMU, four tries** (`up-nx-smu-four-tries`): the guide mentions the syslog message without its text, so the stem describes it in prose.
4. **Loader recovery** (`up-nx-order-loader-recovery`): order of the troubleshooting guide. The address and the gateway are one step, to have only one correct order.
5. **Policy CAM after a reboot** (`up-aci-contracts-after-reboot`): the guide says that other contracts may be deployed after the reboot. It doesn't describe a blocked application that starts to work; this half of the stem applies the rule.
6. **SNMPv3 attribute on the AAA server** (`nd-aaa-snmpv3-attributes`): the page requires `snmpv3:auth=SHA priv=AES-128` for remote users. The link between its absence and the status **Unknown User Or Password** isn't written in one sentence; the page only links this status to wrong SNMP credentials.
7. **Firewall log** (`is-firewall-log-two-blocks`) and **Preparation sheet**, **MACsec check**, **State of MDS-7**: tables made for the questions, not outputs of a product.
8. **`show nxapi`, `show port-security violations`, `show port-security database active`, impact table of `install all`**: layouts of the Cisco pages or of the chapters, with other values.
9. **32-bit and 64-bit images** (`up-aci-modular-spines-image`): the limit of 24 GB for fixed switches applies from 6.0(3). The question uses 6.2(1).

Points of the task's list of doubts avoided: Intersight and APIC error codes, F0467 deployed or not, STP conditions of the ISSU, clock tolerance, state of an MDS port after a denied login (`fp-swapped-server-cables` gives only the violations and says in the explanation that a port shut down needs `no shutdown`), `Database mismatch`, "Intersight Unreachable" with a proxy.

## Overlaps to know

- `dcit-5b-` and `dcit-5c-` arrived during the work. A question on an ISL moved to another port made the same decision as `dcit-5c-fb-or-port-security`; it was replaced by `fp-merge-learning-state`.
- To compare in the correction pass: `fp-merge-learning-state` with `dccor-5c-multi-ps-merge` (conditions listed there, diagnosed from a table here); `fp-replaced-chassis-both-features` with `dccor-5c-fb-ps-both-checked` and `dcit-5c-fb-second-switch-list`; `fp-swapped-server-cables` with `dcit-5c-ps-moved-server`; `fp-unknown-host-learned` with `dcit-5c-ps-any-wwn` (learned entry here, wildcard there).
- `up-aci-dd-fault-consequence` uses F0467 only for a port that leads to an APIC. `dcit-1c-` has the other F0467 cases.
- `up-nx-no-issu-path` is close to a row of chapter 51; `nd-telemetry-old-cluster-active`, `nd-api-server-down-data-network` and `nd-aaa-snmpv3-attributes` are close to rows of chapter 52.

## Chapter to complete / correct

Nothing false was found. The points below are tested here and aren't, or are only partly, in the chapters.

Base addresses: **N9K** = https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/ ; **ACI** = https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/all/apic-installation-aci-upgrade-downgrade/Cisco-APIC-Installation-ACI-Upgrade-Downgrade-Guide/ ; **ND** = https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/

- `51-nxos-aci-mds-upgrades`, section "NX-OS: the upgrade is disruptive, refused or incomplete", after the row "ISSU not supported with this configuration": add the reserved VLANs changed without a save and a reload, and the MACsec conditions (pre-shared keys, XPN cipher suites, MKA version 2 or later on both ends). Source: N9K + upgrade/cisco-nexus-9000-series-nx-os-software-upgrade-and-downgrade-guide-106x/upgrade-or-downgrade-the-n9000-series-nx-os-software/nx-os-software-upgrade-guidelines.html
- Same section. Sentence: "`Flashed-Version` is newer than `Running-Version` | Reload or power cycle". Add the other case: both are old on a switch affected by the secure boot vulnerability, and `install epld` is needed. Same source. Also add the Nexus 9800 downgrade to a release before 10.5(1)F with the `nxos64-cs` image. Source: same folder, nx-os-software-downgrade-guidelines.html
- Same section. Sentence: "Boot an image by TFTP, repair the bootflash and the boot variable". Add the steps `set ip`, `set gw`, `cmdline recoverymode=1`, `boot tftp:`, `init system`, `load-nxos`, and the message `SYSMGR-2-STANDBY_BOOT_FAILED`. Source: N9K + configuration/troubleshooting/cisco-nexus-9000-series-nx-os-troubleshooting-guide-106x/m-troubleshooting-installations-upgrades-and-reboots.html
- Same section: add the four tries of an SMU activation since 10.5(1)F. Source: https://www.cisco.com/c/en/us/td/docs/switches/datacenter/nexus9000/sw/106x/config-guides/sys-mgmt/cisco-nexus-9000-series-nx-os-system-management-configuration-guide-release-106x/m-performing-software-maintenance-upgrades-10x.html
- Section "MDS: conditions of a nondisruptive upgrade": add the delay of 600 seconds before the reload of the standby supervisor with `system auto-collect tech-support`, and the expected `SERVICE_CRASHED` messages of `cardclient` and `rlir`. Source: https://www.cisco.com/c/en/us/td/docs/dcn/mds9000/sw/9x/upgrade/cisco-mds-9000-software-upgrade-downgrade-guide-9x/upgrading-mds-nxos-release-9x.html
- Section "ACI: the controllers first": add the faults F0454, F1821, F2732 and F3545 with their consequences, and the image missing on one APIC. Source: ACI + m-pre-upgrade-checklists.html
- Same section: add the 32-bit and 64-bit switch images (ACI + g-aci-upgrade-architecture/guidelines-and-limitations-for-upgrading-downgrading.html), the TPM disabled by an HUU update (ACI + g-troubleshooting-failures-during-the-upgrade-process/cimc-bios-settings-post-huu-upgrade.html) and the scheduler events for queued switches (same folder, general-failure-considerations.html).
- `52-nexus-dashboard-intersight`, section "Nexus Dashboard: is the cluster itself healthy?": add the member cluster of a multi-cluster group that was deployed again: it must be removed on the primary cluster, then added. Source: ND + troubleshooting.html
- Section "NX-OS fabrics: discovery status": add the replacement by the same model only. Source: ND + working-with-inventory-lan-ipfm.html
- Section "ACI fabrics: onboarding and telemetry". Sentence: "The **data** interfaces of Nexus Dashboard reach the in-band or the out-of-band addresses of the APICs and the switches." Add the round-trip limits (150 ms to the switches, 50 ms between nodes), the data addresses in the external management instance profile, the reconfiguration of the telemetry after a restore with other persistent addresses, and the prefixes of Traffic Analytics. Source: https://www.cisco.com/c/en/us/td/docs/dcn/whitepapers/getting-aci-ready-for-nd.html
- Section "Claim and use: the other faults". Row "An EMEA account can't claim": add that only the EMEA addresses are needed after the claim. Also add the XML API (M5, M6) or the Redfish API (M7 and later), **Claim Target** compared with **Claim Target with Assist**, and the port given by `show nxapi`. Source: https://intersight.com/help/saas/getting_started/claim_targets
- Section "Intersight: the device connector tells you why": add the web socket (https://intersight.com/help/saas/getting_started/system_requirements) and the DNS settings managed by UCS Central (https://intersight.com/help/saas/resources/configuring_device_connector). Nexus Dashboard can be claimed only in Intersight SaaS: ND + working-with-intersight.html
