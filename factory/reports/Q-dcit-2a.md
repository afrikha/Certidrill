# Report Q-dcit-2a — 58 questions, DCIT domain `compute`

Check: `CERT=dcit npx tsx factory/validate.ts --prefix dcit-2a-` → `58 files, 0 problem(s)`.

| Objective | Questions | Id part |
| --- | --- | --- |
| 2.1.1 UCS rack servers | 23 | `rk-` |
| 2.2.1 Blade chassis infrastructure | 16 | `ch-` |
| 2.2.2 Network, pools, policies, templates | 19 | `nt-` |

- Types: single 42, multi 10, dragdrop 4, ordering 2. Difficulty: 14 / 30 / 14.
- Exhibits: 24 of 58, a little more than the third asked for.
- `single`: correct positions a 10, b 11, c 11, d 10. The correct option is the longest one, ties included, in 11 of 42.
- `shuffle: false` in five questions whose options are numbered objects of an exhibit.
- Compared with the `dcit-2b-` and `dcit-2c-` files present at the time. Two of my drafts tested the same decision as `dcit-2b-path-pin-group-vlan-dropped` and `dcit-2b-path-imm-deploy-validation`; I replaced them. The three batches were still open, so a last comparison by the reviewer is useful.

## Sources

Read on www.cisco.com with WebFetch, as extracts and not as full pages: C-Series IMC faults reference, C240 M7 service guide, IMC 6.0 GUI guide (network settings, faults and logs), C-Series direct connect 4.3, UCS Manager infrastructure guides (6.0 GUI, 4.3 CLI rack chapter), UCS Manager network guides 6.0 (GUI, and CLI chapter on disjoint Layer 2), UCS faults reference 4.3, X9508 power note 223066, Intersight Alarms Reference Guide. Read on intersight.com/help with Playwright: troubleshooting, servers, domain and server policies, IMM configuration guide.

## Rule slips

- One www.cisco.com fetch (index page of the UCS faults reference 4.3) was sent in the same message as a WebSearch. The other www.cisco.com fetches were alone in their message.
- No refusal (401, 403, 429) and no robot check. No instruction addressed to an AI was seen.

## Exhibits: what is documented and what is mine

- Fault codes, severities and message texts come from the fault references. The layouts (columns, numbering) are summary tables of mine, not screens of the product: `rk-three-psu2-input`, `rk-two-dimm-faults`, `rk-vd-inoperable`, `rk-dd-fault-check`, `ch-dd-iom-first-action`, `nt-dd-faults`, `ch-mu-group-cap-messages`.
- `nt-disjoint-one-fabric`: `show member-port detail` has the layout and the values of the CLI guide.
- LED, cabling, pool, spare part and policy tables are inventories written for the fictional cases.

## Doubts for the reviewer

1. `rk-power-button-ucsm` combines two documented facts: the front button doesn't change the desired state (CLI guide 4.3), and the default sync leaves a server off when the desired state is down (power chapter 6.0). The table of the power chapter speaks of shallow association after a loss of power, mostly with chassis examples. The stem applies it to a rack server. This is the least direct question of the batch.
2. `ch-always-sync`: the extract says that Always Sync also applies the state "off" to a running server during an association or a new association. The sentence of the GUI was not read word for word.
3. `rk-duplicate-mac-after-return`: the guide says that the server *may* keep its UCS addresses. The conflict between two servers is given in the stem.
4. `rk-dd-forgotten-part`: the sentence about the NIC mode follows the C240 M7 guide (exchange of VIC and OCP card). The "no answer on any port" of the stem is the symptom used in chapter 21.
5. LED meanings are those of the C240 M7, and every stem names this model.
6. The title given to the IMC faults reference is the heading of the page. Its exact HTML title was not seen. The support page also lists a newer edition, "Cisco UCS Integrated Management Controller Faults Reference Guide", in HTML chapters: the correction pass could move the references to it after comparing the codes.
7. `nt-cdp-hidden`: the stem gives the state of CDP, so nothing depends on the default value.

Not tested, because they are unsettled in the C-dcit reports: FI 6652 with IFM 9108-100G, older I/O modules with UCS Manager 6.0, VLAN 1 on uplinks, valid link counts, F0283, effect of a missing querier, four-port VIC cabling, F0743 as a consequence of F0883.

## Chapter to complete / correct

- **Chapter 21** (`21-ucs-rack-servers`), table "Actions on a discovered server": two rows to add.
  - Reset Memory Errors, only when the server is powered off: a DIMM disabled by past errors is enabled at the next boot if POST finds no new error. Source: https://intersight.com/help/saas/operate/servers
  - The front button on an associated server: the real state and the desired state differ. Source: https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/CLI-User-Guides/Infrastructure-Mgmt/4-3/b_UCSM_CLI_Infrastructure_Management_Guide_4_3/b_UCSM_CLI_Infrastructure_Management_Guide_chapter_01001.html
- **Chapter 21**, same table, row "Inventory wrong after a part was replaced …" gives **Rediscover** for IMM. For a replaced network adapter of a rack server, the documented action (alarm EquipmentFruReplaced) is decommission, then recommission. Source: https://www.cisco.com/c/en/us/td/docs/unified_computing/Intersight/IMM_Alarms_Guide/b_cisco_intersight_alarms_reference_guide/m_intersight_server_alarms.html
- **Chapter 21**, fault table: F1007 (virtual drive inoperable, not recoverable: save the data, create the drive again) is missing beside F1008. Source: https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/c/sw/fault/reference/guide/Cisco_UCS_C-Series_Servers_CIMC_Faults/CIMC_Faults.html
- **Chapter 22** (`22-chassis-power-iom-fi`), row "New links carry nothing | F0400 (warning): links not acknowledged | Links added after discovery | Re-acknowledge": the 6.0 guide recommends acknowledging the individual I/O modules, which disturbs less than the whole chassis. Source: https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Infrastructure-Mgmt/6-0/b_UCSM_GUI_Infrastructure_Management_Guide_6_0/b_UCSM_GUI_Infrastructure_Management_Guide_chapter_011.html
- **Chapter 22**, IMM table: add the case of cables added to a discovered chassis (configure the server ports in the port policy, deploy the domain profile). Source: https://intersight.com/help/saas/resources/Cisco_Intersight_Managed_Mode_Configuration
- **Chapter 22**, power table: the power sync policy, the maximum power of each redundancy mode and F0643 are missing. Source: https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Infrastructure-Mgmt/6-0/b_UCSM_GUI_Infrastructure_Management_Guide_6_0/b_UCSM_GUI_Infrastructure_Management_Guide_chapter_0111.html
- **Chapter 23** (`23-ucs-networking`), section on VLANs: add VLAN permissions by organization, removal from vNICs before the deletion of a VLAN, and the two separate transactions for a VLAN of a VLAN group. Source: https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Network-Mgmt/6-0/b_UCSM_Network_Mgmt_Guide_6_0/b_UCSM_Network_Mgmt_Guide_chapter_0110.html
- **Chapter 23**, policy table: add the deletion of a LAN connectivity policy in use (its vNICs are deleted) and the **Default vNIC Behavior** policy. Source: https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Network-Mgmt/6-0/b_UCSM_Network_Mgmt_Guide_6_0/b_UCSM_Network_Mgmt_Guide_chapter_01010.html
