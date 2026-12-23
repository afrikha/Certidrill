# FIX-dcit-bank-compute — correction pass, question bank, domain `compute`

Scope: the 171 questions `content/dcit/questions/compute/dcit-2a-*`, `dcit-2b-*`, `dcit-2c-*`. All were read. 30 files changed. Pages read on 2026-12-23, plus the Intersight Help Center texts already saved by the batch authors.

Short names of the sources:
- **IMM guide**: https://intersight.com/help/saas/resources/Cisco_Intersight_Managed_Mode_Configuration
- **SEM faults**: https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/Reference-Docs/Faults-Error-Msgs/4-3/b_cisco_ucs_faults_and_error_messages_reference-4-3/m_sem-faults_4-3.html
- **Alarms**: https://www.cisco.com/c/en/us/td/docs/unified_computing/Intersight/IMM_Alarms_Guide/b_cisco_intersight_alarms_reference_guide/ (m_intersight_fi_alarms.html, m_intersight_chassis_fex_alarms.html, m_intersight_server_alarms.html)
- **Supported systems**: https://intersight.com/help/saas/supported_systems/Intersight_Managed_Mode
- **CIMC faults**: https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/c/sw/fault/reference/guide/Cisco_UCS_C-Series_Servers_CIMC_Faults/CIMC_Faults.html

## Changed files

Questions rewritten (same id, objective, type and difficulty; some ids still name the old subject):
- `dcit-2a-rk-mu-legacy-boot`: legacy boot on a C240 M7 is contradicted by the UCS Manager 6.0 guide (not supported on M7 and later). Now: which RAID virtual drives mix drives that can't be mixed. https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/c/hw/C240M7/install/b-cisco-c240-m7-install/m-maintaining.html
- `dcit-2c-iom-inaccessible-after-upgrade`: near-duplicate of `dcit-2a-ch-iom-auto-upgrade` (both answered "wait"). Now F0403 lasts two hours, and the next documented action is to reseat the module. SEM faults
- `dcit-2c-fi-6454-breakout-chassis`: rested on the 6454. Now: a direct-attached C-Series server is discovered again until an empty port policy is deployed. IMM guide
- `dcit-2c-fi-secure-fpga-alarm`: rested on the 6400 Series. Now: alarm NetworkIpv6AddressDuplicate. Alarms (fabric interconnect)
- `dcit-2c-iom-2304-new-fabric-interconnect`: rested on the UCS 5108 and IOM 2304. Now: which server loses its network during the replacement of an IFM. `shuffle: false` added (srv-1 to srv-4). IMM guide
- `dcit-2c-iom-2408-device-connector`: rested on the IOM 2408. Now: a new X9508 chassis can take 25 to 30 minutes to appear, because of the firmware synchronization. IMM guide

Questions moved to current hardware (same decision):
- `dcit-2c-vic-100g-on-6454`: 6454 replaced with 6664, port numbers removed, one wrong option changed. Supported systems
- `dcit-2c-fi-migration-two-port-adapters`: 6454 to 6536 becomes 6536 to 6664. IMM guide, "Migrating to Cisco UCS 6600 Series Fabric Interconnects"
- `dcit-2c-fi-order-migration-replace`: same change, same source
- `dcit-2c-fw-new-node-needs-infra`: "and 6400 Series" removed from the table. Supported systems
- `dcit-2c-fw-cross-version-feature`: "older B-Series and C-Series server bundles" becomes "older server bundles" (no change of fact)

Facts and wording:
- `dcit-2a-rk-power-button-ucsm`: the rule of the default power sync policy is now in the stem, because the power page doesn't name rack servers. https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Infrastructure-Mgmt/6-0/b_UCSM_GUI_Infrastructure_Management_Guide_6_0/b_UCSM_GUI_Infrastructure_Management_Guide_chapter_0111.html
- `dcit-2a-nt-vlan-cleanup`: the guide says that the VLAN flaps on the vNIC, not that the vNIC goes down and up. https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Network-Mgmt/6-0/b_UCSM_Network_Mgmt_Guide_6_0/b_UCSM_Network_Mgmt_Guide_chapter_0110.html
- `dcit-2a-ch-dd-iom-first-action`: F0730 is a critical threshold (severity major). SEM faults
- `dcit-2a-nt-empty-pool-unused`: F0466 says that the pool is empty. SEM faults
- `dcit-2b-boot-multi-imm-m8-corrections`: the explanation speaks only of M8 (two pages differ on M6), and the reference is now the Intersight page. https://intersight.com/help/saas/resources/server_policies
- `dcit-2b-san-switch-mode-vsan-range`: "Since the restart" becomes "Since this change", so nothing depends on a restart. https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Storage-Mgmt/6-0/b_ucsm_gui_storage_management_guide_6_0/m-named-vsans.html
- `dcit-2c-ifm-offline-checks`: the alarm is named EquipmentIoCardOffline. Alarms (chassis)
- `dcit-2c-upg-flogi-missing-before-primary`: "has no time limit" isn't on the page read; now "the installation waits for the acknowledgment". https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Firmware-Mgmt/6-0/b_UCSM_GUI_Firmware_Management_Guide_6_0/m-guidelines-and-prerequisites.html

References only:
- `dcit-2a-rk-three-psu2-input`, `dcit-2a-rk-vd-inoperable`, `dcit-2a-rk-two-dimm-faults`, `dcit-2a-rk-dd-fault-check`: full page title. CIMC faults
- `dcit-2b-imm-auto-deploy-specific-server`, `dcit-2b-imm-multi-pool-evaluation-triggers`, `dcit-2b-imm-pool-network-qualifier-org`, `dcit-2b-imm-pool-tighter-qualifier`: address of the IMM guide in its present form
- `dcit-2b-path-multi-evacuation-refused`: address https://intersight.com/help/saas/operate/fabric_interconnects
- `dcit-2b-san-duplicate-wwpn-two-domains`, `dcit-2b-san-login-vanishes-masking`: end of the title added ("- Cisco"). https://www.cisco.com/c/en/us/td/docs/dcn/mds9000/sw/9x/configuration/fabric/cisco-mds-9000-nx-os-fabric-configuration-guide-9x/managing_flogi.html

## Notes settled without a change

- **SAN port channel limit.** The "maximum of four" of `Q-dcit-2b.md` concerns only the 9108 100G. The limit is 16 members on the 6400, 6500 and 6600 (section "Settled" of `FIX-dcid-bank-compute.md`). No compute question, DCIT chapter or DCIT quiz rests on a limit of four. `dcit-2b-san-uplink-repaired-uneven` has four individual uplinks, not a port channel.
- **Login that disappears without a LUN** (`dcit-2b-san-login-vanishes-masking`): the note says it in clear words and links it to CSCwh56134. https://www.cisco.com/c/en/us/support/docs/switches/nexus-5596t-switch/221638-configure-zoning-manually-for-servers-in.html
- **Duplicate pWWN on another switch**: rejected by default, the first login is kept. Confirmed on the MDS 9.x page.
- **Actual boot order** (`dcit-2b-boot-actual-order-differs`): "If the actual boot order is not correct, reboot the server" is on the page. https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ts/guide/UCSTroubleshooting/UCSTroubleshooting_chapter_0110.html
- **Fault codes and alarms**: the 37 UCS Manager codes checked, the CIMC codes and the Intersight alarm names agree with the reference pages, apart from the changes above.
- **X9508 power figures**: 8400, 14000, 11200 and 16800 W recomputed and confirmed for six 2800 W units.
- **Pairs kept**: `dcit-2b-san-zone-member-not-logged-in` and `dcit-3b-zone-host-not-logged-in` (different evidence, different answers); F0209 is one item in both `dcit-2b-path-dd-fault-segment` and `dcit-2c-vic-dd-adapter-faults`.

## Not confirmed / left as is

- The SEM faults reference is the 4.3 edition. No 6.x edition was found, so the codes are not confirmed for 6.0.
- Pages not opened again in this pass; the questions rest on the reading of the batch authors: "Troubleshooting IOM Issues"; the 6.0 chapters Chassis Management, Equipment Policies, I/O Module Management and Server Pools; the firmware chapters other than Guidelines and Prerequisites; the Cisco IMC 6.0 GUI guide; the Ethernet switching modes white paper; and the support notes other than 221638.
- Legacy boot on M6: UCS Manager says "M7 and later", Intersight says "M6 and later". No question depends on it.
- FC mode change and restart: the LAN Connectivity chapter 6.0 says that the fabric interconnect restarts. My notes on another page say otherwise. No question depends on it.
- The exhibits are built from the documented formats, not captured on a device.

Rule slip: the pages `m-wwn-pools.html` and `m-fibre-channel-zoning.html` of the 6.0 storage guide were fetched in the same message, although a fetch of www.cisco.com must be alone. Both answered normally. No refusal, and no page contained an instruction for an AI.

## Priority for the human review

- `dcit-2a-rk-mu-legacy-boot`, `dcit-2c-fi-6454-breakout-chassis`, `dcit-2c-fi-secure-fpga-alarm`, `dcit-2c-iom-2304-new-fabric-interconnect`, `dcit-2c-iom-2408-device-connector`, `dcit-2c-iom-inaccessible-after-upgrade`: new content that nobody else has read.
- `dcit-2c-vic-100g-on-6454`: the page limits the UCSC-M-V100-04 to the 6500 Series, but its C-Series M6 table also lists the 6664 without repeating the restriction; the stem gives the rule.
- `dcit-2b-san-login-vanishes-masking`: a single Cisco note supports the behavior.
- `dcit-2b-boot-actual-order-differs`, `dcit-2c-iom-green-led-not-recognized`, `dcit-2c-iom-link-pinning-odd-slots`: the troubleshooting guide is old.

## Chapter to complete / correct

- `24-ucs-storage-boot`: **don't apply** the proposal of `Q-dcit-2b.md` "a SAN port channel has at most four uplink ports (6.0 guide)". If a limit is added: 16 members on the 6400, 6500 and 6600; for the 9108 100G, one page gives four and another eight. Sources: https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Storage-Mgmt/6-0/b_ucsm_gui_storage_management_guide_6_0/m-san-ports-and-port-channels.html and https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/Reference-Docs/Configuration-Limits/6-0/b_ucs_configuration_limits_6_0.html
- `22-chassis-power-iom-fi`: three worked cases rest on retired hardware. Sentences: "A regional hospital adds chassis 4 to a UCS Manager domain with FI 6454."; "In IMM, Example Corp replaces its two FI 6454 with two 6536, starting with fabric B. The chassis is a 5108 with two IOM 2208XP."; "The team adds a 5108 with IOM 2304V2, and it stays undiscovered." The profile puts these products out of scope. Replacement cases: IFM replacement with one vNIC without failover, and the 25 to 30 minutes of a first discovery. Source: IMM guide
- `22-chassis-power-iom-fi`: not in the chapter: an empty port policy must be deployed before the removal of a direct-attached C-Series server that stays cabled. Source: IMM guide
