# FIX-dcaci-bank-infrastructure — DCACI question bank, domain `infrastructure` (2026-12-22)

Scope: the 137 questions of `content/dcaci/questions/infrastructure/` (`dcaci-1a-*`, `dcaci-1b-*`, `dcaci-1c-*`), all read; 10 changed. Ids, objectives, types, difficulty, correct-option letters and `status: draft` unchanged; no question created or deleted; chapters and quizzes not edited.

Checks: `npm run -s content:validate -- --cert dcaci` → 683 files, 0 problem(s), 0 warning(s) for the questions. The command also reports 18 problems for quizzes that did not exist yet (another task). The 69 distinct reference titles were compared with the `<title>` of their pages: 3 mismatches, corrected. All JSON exhibits parse, no exhibit has more than 15 lines, no code block is in a stem. The deciding facts were searched in the text of the cited pages; the exceptions found are listed below.

Sources:
- [FLT] Faults guide: https://www.cisco.com/c/en/us/td/docs/switches/datacenter/aci/apic/sw/all/faults/guide/b_APIC_Faults_Errors/b_IFC_Faults_Errors_chapter_01.html
- [DG] ACI Design Guide: https://www.cisco.com/c/en/us/td/docs/dcn/whitepapers/cisco-application-centric-infrastructure-design-guide.html
- [CG] ACI Contract Guide: https://www.cisco.com/c/en/us/solutions/collateral/data-center-virtualization/application-centric-infrastructure/white-paper-c11-743951.html
- [PM] Fundamentals 6.2(x), ACI Policy Model: https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/aci-fundamentals/cisco-aci-fundamentals-62x/policy-model-62x.html
- [IGMP] Layer 3 guide 6.2(x), IGMP snooping querier: https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/l3-configuration/cisco-apic-layer-3-networking-configuration-guide-62x/g_layer_2_igmp_snooping/igmp-snooping-querier-and-aci-fabric.html
- [IGMP61] Layer 3 guide 6.1(x), IGMP Snooping: https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/l3-configuration/cisco-apic-layer-3-networking-configuration-guide-61x/igmp-snooping-layer3-config-61x.html
- [DISC] Getting Started 6.1(x), Fabric Initialization and Switch Discovery: https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/getting-started/cisco-apic-getting-started-guide-61x/fabric-initialization-61x.html
- [REPL] Troubleshoot ACI Fabric Discovery, Device Replacement: https://www.cisco.com/c/en/us/support/docs/cloud-systems-management/application-policy-infrastructure-controller-apic/218036-troubleshoot-aci-fabric-discovery-devi.html
- [SER] Getting Started 6.2(x), local serial connection: https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/getting-started/cisco-apic-getting-started-guide-62x/initial-setup-62x/local-serial-conection-for-basic-configuration.html
- [ESG61] Security guide 6.1(x), Endpoint Security Groups: https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/security-configuration/cisco-apic-security-configuration-guide-61x/endpoint-security-groups-61x.html
- [AAEP] `aci_aep` module: https://docs.ansible.com/ansible/latest/collections/cisco/aci/aci_aep_module.html
- [EPGM] `aci_epg` module: https://docs.ansible.com/ansible/latest/collections/cisco/aci/aci_epg_module.html
- [APM] `aci_ap` module: https://docs.ansible.com/ansible/latest/collections/cisco/aci/aci_ap_module.html
- [GOLF] Layer 3 guide 4.2(x), Cisco ACI GOLF (REST example of `fvBD`): https://www.cisco.com/c/en/us/td/docs/switches/datacenter/aci/apic/sw/4-x/L3-configuration/Cisco-APIC-Layer-3-Networking-Configuration-Guide-42x/Cisco-APIC-Layer-3-Networking-Configuration-Guide-42x_chapter_011001.html
- [ACC] Troubleshoot ACI Access Policies: https://www.cisco.com/c/en/us/support/docs/cloud-systems-management/application-policy-infrastructure-controller-apic/218029-troubleshoot-aci-access-policies.html

## Changed files

- `dcaci-1a-fault-occurrences.yaml`: the exhibit used the code F41650, which was not found on the cited page nor by a search. Rebuilt from the documented F0546 instance; option b and its explanation adapted (severity never increased). Source: [FLT].
- `dcaci-1c-bd-igmp-querier.yaml`: the symptom (stream stops after some minutes) was deduced. Now a design review; the need for a querier when PIM is not enabled is documented. Reference added. Sources: [IGMP], [IGMP61].
- `dcaci-1b-disc-wrong-node-id.yaml`: near-duplicate of `dcaci-1b-disc-replace-failed-leaf` (remove from the controller to free the node ID). Rewritten on another decision, with an exhibit: a prepared entry stays Undiscovered because its serial number does not match. The replacement page is no longer cited. Source: [DISC].
- `dcaci-1b-ap-playbook-order.yaml`: two reference titles completed. Sources: [EPGM], [APM].
- `dcaci-1b-disc-permanent-values.yaml`: reference title completed. Source: [SER].
- `dcaci-1c-bd-flood-in-encap.yaml`: reference added; it holds the limits of the Scaled L2 Only mode used in option c. Source: [PM].
- `dcaci-1b-vrf-name-on-leaf.yaml`: second reference replaced by the page that shows `show ip route vrf tenant1:VRF1`. Source: [CG].
- `dcaci-1c-esg-replace-shared-contract.yaml`: second reference replaced by the page that says that contracts used by EPGs cannot be re-used by ESGs. Source: [ESG61].
- `dcaci-1b-acc-infra-vlan-aaep.yaml`: reference added for the option that enables the infrastructure VLAN. The Design Guide only speaks of a check box in the AAEP. Sources: [AAEP], [DG].
- `dcaci-1c-bd-payload-l2-extension.yaml`: first reference replaced; the former page does not show the attributes `unicastRoute`, `arpFlood` and `unkMacUcastAct`. Source: [GOLF].

## Doubts of the Q reports

- Q-dcaci-1a, 1 (older pages): the pages still answer and contain the facts used. 2 (exhibits): fields and layouts agree with the pages, except F41650, replaced. 3 (shard states): the rule (three replicas, minority read-only) is confirmed; the example stays deduced. 4 (cluster reduction order): confirmed. 5 (F0467): no answer depends on whether traffic stops. 6 (partial POST): the update rule is confirmed. 7: see below. 8 and 9 (release-specific facts, AWS values): confirmed or not used.
- Q-dcaci-1b, 1 and 2 (composed outputs, transposed payloads): consistent with the documented layouts and classes; not run on a fabric. 3: see below. 4 (`invalid-path`): confirmed for a missing AAEP relation ([ACC]). 5 to 8: the facts are confirmed on the cited pages. 9 and 10: no answer depends on the points listed.
- Q-dcaci-1c, 1 (zoning-rule layouts): confirmed ([CG]). 2 (IGMP querier): settled by the rewrite. 3 (DHCP from the primary subnet): confirmed in [DG]. 4 (isolation, proxy ARP): the behaviour is confirmed in [CG]; the symptom stays deduced. 5 (contract shared by EPGs and ESGs): settled ([ESG61]). 6: see below. 7: not used as deciding facts.

## Not confirmed / left as is

- `dcaci-1a-vapic-host-maintenance`: vSphere Replication is wrong because no Cisco page mentions it, not because a page excludes it.
- `dcaci-1a-five-apic-shards`, `dcaci-1b-ap-payload-other-profile`, `dcaci-1b-ap-deletion-effect`, `dcaci-1b-ten-shadowed-contract`: results deduced from documented rules, no Cisco example of the same scenario.
- `dcaci-1b-fab-ntp-no-sync` and `dcaci-1b-disc-fnvread-inactive`: the failing rows are composed from the documented legends.
- `dcaci-1c-esg-contract-partners`: the out-of-band EPG is wrong because it is not in the list of supported relations.
- `dcaci-1b-acc-pxe-suspended-ports`, options a and c: the statements on LACP Passive and Graceful Convergence were not found word for word. The answer (Suspend Individual Port) is documented.
- `dcaci-1c-bd-payload-l2-extension`: the REST example cited is for release 4.2(x) and uses the value `proxy`; the value `flood` was only confirmed in the `aci_bd` module (`l2_unknown_unicast`).
- `dcaci-1b-disc-prestage-result` and the new `dcaci-1b-disc-wrong-node-id` are close (switch added before its discovery), but the decision differs (status before delivery; cause of a mismatch).
- The questions were checked against the documentation, not on a live fabric.
- Process note: one read-only `git status` was run at the start, although the task says no git. It changed nothing.

## Chapter corrections to make (course task)

- `13-access-fabric-policies.en.md`, "Finding the missing link", table of F0467: an EPG without a domain, or a VLAN missing from the pool, gives `invalid-vlan` **and** `invalid-path` in the same fault text ("There is no domain, associated with both EPG and Port, that has required VLAN"). `invalid-path` alone points to the link between port and domain. Correct the two rows and the key point that says that the texts "point to different links of the chain". Source: [ACC].
- `15-bridge-domain-epg.en.md`: gap used by the bank: IGMP snooping is on by default; without PIM or a multicast router, the segment needs a querier (Querier IP on the subnet and Enable querier in the IGMP snooping policy). Sources: [IGMP], [IGMP61].
- `11-architecture-fabric-discovery.en.md`, paragraph on preparing a switch before it arrives: "stays Undiscovered until it is cabled" is correct; add that the serial number must match, otherwise the switch appears as a new node with the node ID 0. Source: [DISC].
- `17-endpoint-security-groups.en.md`: the statement that a contract used by EPGs cannot be used by ESGs is correct. The missing support of contract labels is also confirmed. Source: [ESG61].
