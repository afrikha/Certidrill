# FIX-dcaci-course — DCACI chapters and quizzes, correction pass (2026-12-22)

Changed: 21 chapters, 1 quiz question, 3 bank questions. No correct answer letter changed. Ids, objectives, types, difficulty, section markers and `status: draft` unchanged; no content file created or deleted.

Each correction was checked in the downloaded text of the pages below, searched by topic and not read from end to end. Nothing was run on a fabric.

Abbreviations: C = `https://www.cisco.com/c/en/us`; A = `C/td/docs/dcn/aci/apic/6x`; L3 = `A/l3-configuration/cisco-apic-layer-3-networking-configuration-guide-62x`; TAC = `C/support/docs/cloud-systems-management/application-policy-infrastructure-controller-apic`; WP = `C/solutions/collateral/data-center-virtualization/application-centric-infrastructure`; NC = `C/products/collateral/networking/cloud-networking/application-centric-infrastructure`; DG = `C/td/docs/dcn/whitepapers/cisco-application-centric-infrastructure-design-guide.html`.

## Changed files: `content/dcaci/course/chapters/`

- `11`: a switch with another serial number appears as a new, unregistered node with ID 0. A/getting-started/cisco-apic-getting-started-guide-61x/fabric-initialization-61x.html
- `12`: one health record per change of 5 points; sentence "faults are not reported through SNMP" removed (the Faults page contradicts itself). A/aci-fundamentals/cisco-aci-fundamentals-62x/monitoring-62x.html ; C/td/docs/switches/datacenter/aci/apic/sw/all/faults/guide/b_APIC_Faults_Errors/b_IFC_Faults_Errors_chapter_01.html
- `13`: F0467, `invalid-vlan` with or without `invalid-path`, `invalid-path` alone. TAC/218029-troubleshoot-aci-access-policies.html ; C/support/docs/software/aci-data-center/220876-address-aci-fault-code-f0467-invalid-vl.html
- `15`: IGMP snooping needs a querier without a multicast router. L3/g_layer_2_igmp_snooping/igmp-snooping-querier-and-aci-fabric.html
- `16`: priority levels of deny rules; vzAny with the scope Application Profile; preferred group against vzAny-to-vzAny rules. NC/contract-guide.html
- `21`: Enforce Subnet Check for remote learning; conditions when data-plane learning is disabled per subnet or host; move dampening; prompt of an exhibit. NC/fabric-endpoint-learning-wp.html ; L3/dataplane-ip-learning-per-vrf-layer3-config-62x/guidelines-and-limitations-dataplan-ip-learning.html ; DG
- `22`: IP learning without a subnet only if Limit IP Learning To Subnet is cleared; when GARP based detection is needed. Same sources as `21`
- `31`: a loop across two VLANs needs external bridging; MCP initial delay without a fixed "180 seconds"; storm control shutdown action not supported since 4.1(1). DG ; A/aci-fundamentals/cisco-aci-fundamentals-62x/fundamentals-62x.html ; A/basic-configuration/cisco-apic-basic-configuration-guide-62x/provisioning-core-aci-fabric-services-62x/mis-cabling-protocol-interface-policy.html
- `32`: static leaf and border leaf; `show vlan extended` exhibit; F0467 table and key point. DG ; TAC/218029-troubleshoot-aci-access-policies.html ; 220876 (see `13`)
- `33`: IP SLA for static routes not supported in a vPC topology; EPG trunk port and routed port; BGP hold time applies to the next session; multihop BFD on leafs. WP/guide-c07-743150.html ; L3/apic-ip-slas-layer3-config-62x/r-l3-guidelines-and-limitations-for-ip-sla.html ; L3/routing-protocol-support-layer3-config-62x/bgp_external_routed_networks_with_bfd_support.html
- `34`: Leak Default Route Only denies all other prefixes, bridge domain subnets included. WP/guide-c07-743150.html
- `41`: unused policy group on the same AAEP and teaming; order of a vmk0 migration. DG ; TAC/218032-troubleshoot-aci-vmm-integration.html
- `42`: IPAM table softened; contracts become inbound and outbound rules; symptom table presented as settings to check. C/td/docs/dcn/aci/apic/kb/cisco-aci-nutanix-integration.html
- `43`: PBR conditions, 5-tuple hash from 6.2(3), L3 Destination (VIP), all nodes down without a threshold. WP/white-paper-c11-739971.html ; TAC/224936 and the L4-L7 guide (both listed in the chapter)
- `51`: no statement depends any more on the disputed point (see below); exam trap now on SNMP; static routes and connectivity preference. C/td/docs/dcn/whitepapers/cisco-aci-hardening.html ; TAC/218028-troubleshoot-aci-management-and-core-ser.html
- `52`: SNMPv3 clients not enforced on the APIC only; different subnets for the data and management networks of Nexus Dashboard (not data and in-band); PTP also for traffic analytics; default in-band EPG not supported for the cluster. TAC/225787-troubleshoot-snmp-in-cisco-aci-fabric.html ; C/td/docs/dcn/whitepapers/getting-aci-ready-for-nd.html
- `53`: a created object is kept if it or a descendant was modified after the second snapshot. A/basic-configuration/cisco-apic-basic-configuration-guide-62x/management-62x/controller-configuration-backup-restore-and-rollback.html
- `54`: on the APIC, the connectivity preference takes precedence over the reachability EPG. TAC/218028-troubleshoot-aci-management-and-core-ser.html
- `55`: switch images and Begin Download when the target is 6.0(2) or later; two groups are not always enough. C/td/docs/dcn/aci/apic/all/apic-installation-aci-upgrade-downgrade/Cisco-APIC-Installation-ACI-Upgrade-Downgrade-Guide/g-aci-upgrade-architecture/guidelines-and-limitations-for-upgrading-downgrading.html
- `61`: Remote Leaf failure table (WAN loss, all uplinks, back-to-back links, route reflectors in more than one pod) and limits; routable APIC addresses for the DHCP relay; no stub area; ARP glean group; phantom RP masks and network type; External Control Peering; live migration; two active APICs per pod. WP/white-paper-c11-740861.html ; WP/white-paper-c11-737855.html ; WP/white-paper-c11-739714.html ; TAC/218013-troubleshoot-aci-intra-fabric-forwarding.html ; L3/remote-leaf-switches-layer3-config-62x/restrictions-and-limitations-remote-leaf.html ; L3/remote-leaf-switches-layer3-config-62x/wan-router-and-remote-switch-configuration-guidelines.html
- `62`: label `Inter-Fabric BUM Traffic Allow`, only with L2 Stretch; `Optimized WAN Bandwidth`; ARP flooding; VLAN 4 on the first router; third site; example of a circular dependency; mixed L3Out and VXLAN paths. WP/white-paper-c11-739609.html ; C/td/docs/dcn/nd/4x/articles-431/schemas-and-application-templates.html

Not changed: `00`, `14`, `17` (no error reported).

## Changed files: `content/dcaci/quizzes/`

- `51-management-access.yaml`, question 08: option b is now an SSH session from a host of the OOB subnet, and the stem says that strict security is disabled. Answers b and d unchanged. C/td/docs/dcn/whitepapers/cisco-aci-hardening.html

The rules used by quizzes 55-10, 61-07, 61-09, 61-10 and 62-03 were missing from the chapters and are now taught there.

## Changed files: `content/dcaci/questions/management/`

Edited so that no answer depends on the disputed point; answers unchanged. Source: C/td/docs/dcn/whitepapers/cisco-aci-hardening.html

- `dcaci-5a-mgmt-oob-profile-subnet-apic.yaml`: now about SNMP polling (answer c).
- `dcaci-5a-mgmt-oob-effective-access.yaml`: filters UDP 161 and TCP 443, options a and e on SNMP (answers b, d).
- `dcaci-5a-mgmt-oob-strict-security.yaml`: the contract permits HTTPS and SSH (answer b).

## Out-of-band subnets and SSH/HTTPS

The 6.2(x) page contradicts itself. The hardening guide shows the resulting rules: once an out-of-band contract is applied, the default ports stay open only from the local OOB subnet of the APIC, and other sources need the contract and a subnet of the external instance profile. The content now relies only on what both pages accept: the subnets filter access to the APICs, not to the switches; explicit filters open other protocols; the local subnet keeps its access unless strict security is enabled.

## Not confirmed / left as is

- **To decide (bank, not edited)**: `dcaci-4b-imm-esg-programming` says that ESG rules are always deployed on demand, and refuses the option of a change to Immediate. The Security Configuration Guide 6.1(x) says that Immediate can be selected from 6.1(4). No chapter fix makes the question wrong, so it is outside this task's rule, but it is outdated for 6.2(x).
- Chapter 21, bounce interval "twice the remote interval plus 30 seconds": confirmed on the Fundamentals 6.2(x) page, kept.
- Chapter 22, unicast routing disabled: only the IP information is flushed since 3.1(1i) (endpoint learning white paper), kept.
- Chapter 31, "no event enabled by default" for the error-disabled recovery: not found on a 6.2(x) page, kept. So are "one untagged EPG per port" and the list of platforms of the virtual APIC.
- Chapter 61: the two retention times given by Cisco for remote endpoints without spines (300 and 900 seconds) depend on the traffic; the chapter says only "until they expire".
- Multi-Pod and Multi-Site white papers are older than 6.2(x) and Nexus Dashboard 4.3.1; no newer page was found for these points.
- Several quiz answers are deductions from documented rules, as their reports say (for example 11-06, 31-05, 34-09, 43-09, 53-07). Each rests on rules that the chapters teach, so they were kept. Quizzes 55 and 61 were reread in full, the others by a keyword search of the corrected statements; no contradiction was found.
- `factory/profiles/dcaci.md`: no outdated trap found, not changed.
- Length: 13 chapters are above 2,200 words (up to about 2,700 for `33`). Several already were before this pass; nothing was cut.

## Checks

Run after the last edit: `npm run -s content:validate -- --cert dcaci` → 683 questions, 24 chapters and 230 quiz questions, 0 problem(s), 0 warning(s); `npx tsx factory/check-cert.ts dcaci` → 0; `npx tsx factory/check-quiz.ts dcaci` → 0 problem(s), 0 warning(s).

## Orchestrator

- `dcaci-4b-imm-esg-programming`: decided. The stem now says that the default settings are kept, and option e (change to Immediate) is replaced by a statement on the bridge domains of an ESG. No answer depends on the option added in 6.1(4). Answers a and d unchanged.
