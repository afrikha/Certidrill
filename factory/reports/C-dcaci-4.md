# C-dcaci-4 — course report (2026-12-22)

DCACI (300-620 v1.2), role COURSE, English only. Written for Cisco APIC 6.2(x).

| Chapter | Objectives | Words (prose and tables, no code) |
| --- | --- | --- |
| `33-l3out-profiles-routing` | 3.2.1 | about 2,200 |
| `34-l3out-external-epg-advertisement` | 3.2.2 | about 2,030 |
| `41-vmware-vds-immediacy` | 4.1.1, 4.2.1 | about 1,970 |
| `42-nutanix-vmm` | 4.1.2 | about 1,610 |

`npx tsx factory/check-cert.ts dcaci <4 chapters>`: 0 problems in these chapters. All JSON payloads parse. REST payloads are in `json` only: the task allows `xml`, but the validator refuses an `xml` fence.

## Sources (fetched)

- 33, 34: Cisco "ACI Fabric L3Out White Paper" (guide-c07-743150), the main source for structure and defaults; APIC Layer 3 Networking Configuration Guide 6.2(x) sub-pages (create-l3out-wizard, modifying-l3out-interfaces, svi-auto-state, encapsulation scope guidelines, route-reflectors, scope-and-aggregate-controls, security-import-policies, advertise-host-routes, layer-3-outside-connection-guidelines, BGP, OSPF and EIGRP external routed networks); tech notes 218046, 221994, 224895; Cisco example files L3Out_Example1_TenantPolicies.xml and L3Out_Example_infra_MP-BGP.xml; REST appendix of the 4.2(x) guide (static route, BGP peer and vPC member classes); service graph white paper (c11-2491213) and L4-L7 guide 5.2(x) (three addresses on a vPC SVI).
- 41: ACI Virtualization Guide 6.2(x) (PDF, chapters 2, 3, 5 and REST appendix); tech notes 218032 and 225849; `cisco.aci.aci_epg_to_domain` (docs.ansible.com) for the default value `lazy` of both immediacies.
- 42: "Cisco ACI and Nutanix AHV Integration" (revised 2026-09-11).

WebFetch returns summaries of the Layer 3 pages, not their full text; the 6.2(x) Layer 3 PDF is over the size limit. The Virtualization Guide and Nutanix PDFs were read in full text for the parts used.

Exhibits: outputs come from the Cisco pages above, shortened. `policy-mgr prefix` columns were realigned. In chapter 41 the `show vmware domain name` prompt was simplified (Cisco shows it from CLI configuration mode) and three lines were left out. JSON payloads are conversions of Cisco XML examples with other names; they were not posted to an APIC.

## Doubts and points for review

1. **Export Route Control Subnet**: the 6.2(x) guide says it applies only to transit routes; the L3Out white paper also lists it as a way to advertise bridge domain subnets. Chapter 34 teaches it as transit only. Do not write a question where it is a wrong answer for a bridge domain subnet that is already Advertised Externally.
2. **Enforcement direction**: tech note 224895 says that with the default (ingress) the rule is installed on the border leaf. The L3Out white paper and the Design Guide say the non-border leaf; the chapter follows them.
3. **Route reflector AS**: the 6.2(x) page says it must match the external router's AS when BGP is used. That is true only for iBGP; the chapter says that the AS is shared by all BGP L3Outs.
4. **Old GUI labels**: some paths come from pages written for earlier releases (Pods > Profiles, Configured Nodes, L3 Configurations > Associated L3 Outs). To check on a 6.2 APIC.
5. **vPC side A / side B**: supported by the 5.2(x) L4-L7 guide and the `l3extMember` example; no 6.2(x) page fetched describes these fields.
6. **Nutanix subnet name**: the same Cisco document gives `aci-domain|tenant|AP|EPG` in one place and `tenant|AP|EPG` in another. The chapter does not give the exact format. Avoid it in questions.
7. **Nutanix inferences**: "a Read Only domain creates no subnet" and "Active-Active with MAC pinning keeps each VM on one uplink" are deduced from the Read Only description and the policy group table. The comparison rows for VMware (floating L3Out, NetFlow, L4-L7, orchestration) are partly general ACI knowledge.
8. **Supported VMMs**: the 6.2(x) Virtualization Guide still documents SCVMM and vPod; not mentioned in chapters 41 and 42, as the profile requires.
