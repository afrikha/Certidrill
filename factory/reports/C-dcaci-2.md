# C-dcaci-2 — course chapters 14 to 17 (300-620 DCACI v1.2), English only

Date: 2026-12-22. Files written (English only, no `.fr.md`):

- `content/dcaci/course/chapters/14-tenant-application-profile-vrf.en.md` (1.6.1, 1.6.2, 1.6.3)
- `content/dcaci/course/chapters/15-bridge-domain-epg.en.md` (1.6.4, 1.6.5)
- `content/dcaci/course/chapters/16-contracts.en.md` (1.6.6)
- `content/dcaci/course/chapters/17-endpoint-security-groups.en.md` (1.6.7)

Word counts (`wc -w`, then without code blocks): 14 = 2199 / 2105; 15 = 2195 / 2082; 16 = 2199 / 2000; 17 = 2168 / 2083. All within 1,300–2,200.

Checks:

- `npx tsx factory/check-cert.ts dcaci 14-… 15-… 16-… 17-…` → referential OK, 0 course problems in these chapters (9 in all chapters at the last run: other agents' chapters still missing).
- `npm run -s content:validate -- --cert dcaci --course --chapters 14-…,15-…,16-…,17-…` → 0 problems in these chapters.
- The four JSON payloads parse as valid JSON. They were **not** posted to an APIC or simulator.

## Sources read

- APIC Fundamentals 6.2(x): `policy-model-62x.html` (tenants, VRF, bridge domain, EPG, contracts, labels, vzAny, name resolution), user access chapter (security domains), "Contract Scope Examples" appendix. `https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/aci-fundamentals/cisco-aci-fundamentals-62x/`
- APIC Basic Configuration Guide 6.2(x), "Basic User Tenant Configuration" pages (tenant, EPG, filter and contract creation, preferred group, intra-EPG contracts, inheritance, policy compression, permit and deny rules). `…/6x/basic-configuration/cisco-apic-basic-configuration-guide-62x/basic-user-tenant-configuration-62x/`
- APIC Security Configuration Guide 6.2(x), "Endpoint Security Groups" pages (selectors, precedence, contracts, Layer 2 limitation, migration, REST example, endpoint tracker) and "Security Policies". `…/6x/security-configuration/cisco-apic-security-configuration-guide-62x/`
- APIC Layer 2 Configuration Guide 6.2(x), bridging, EPG and domain pages. `…/6x/l2-configuration/cisco-apic-layer-2-networking-configuration-guide-62x/`
- White papers: ACI Design Guide, ACI Contract Guide, ACI Endpoint Security Group Design Guide; KB "Use vzAny to Automatically Apply Communication Rules to EPGs".
- `docs.ansible.com`, collection `cisco.aci`: only for API attribute values and APIC defaults (bd, bd_subnet, epg, contract, contract_subject, filter_entry, esg, vrf, vzany_to_contract).

## Doubts and points for review

1. **ESG and external EPG**: the Design Guide says an ESG cannot include an external EPG. The 6.2(x) Security Guide adds external EPG and external subnet selectors (6.1). Chapter 17 mentions them in one sentence, without a release number. No question should rest on "an ESG can or cannot include an external EPG".
2. **Selecting a virtual machine by name**: a note of the 6.2(x) Security Guide says to configure an EPG selector for the EPG of the machine first. The ESG Design Guide does not list this among the prerequisites (tag collection, Allow Micro-Segmentation). The note is not in the chapter; to be checked by a reviewer.
3. **Contract labels with ESGs**: the Contract Guide says labels can be used for ESGs; the Security Guide lists contract labels as not supported with ESGs. Chapter 17 follows the Security Guide. Avoid questions on this point.
4. **Deny and vzAny priorities**: the table in chapter 16 is a trimmed version of the Contract Guide table (levels 10, 11, 15, 16, 19 and 22 left out or merged). Questions should use only relative order, not numbers.
5. **Stateful option**: described as an ACK check in the provider-to-consumer direction, not as session tracking.
6. **vzAny-to-vzAny permit-all versus unenforced VRF**: the KB says that the unenforced VRF is the simpler equivalent; the design papers advise against unenforced mode. Chapter 16 compares them without recommending one.
7. **BD Enforcement Status**: "off by default" is deduced from the feature being an option to enable; the default is not stated literally on the page.
8. **Gateway MAC address** `00:22:BD:F8:19:FF` and the bridge domain defaults (Limit IP Learning to Subnet enabled, ARP flooding off, hardware proxy, flood in BD) come from the Ansible module documentation, which quotes the APIC defaults.
9. **Exhibits**: `show ip route vrf` and `show zoning-rule` follow the layouts of the Contract Guide, with the route output trimmed, three rules removed and the hostname and tenant changed. The contract name `tenant1:Contract1` and the class IDs are Cisco's example values.
10. **Boundaries**: shared services between VRFs appear only as definitions and traps (topic 3.2 excludes VRF route leaking); bridge domain forwarding is left to 22, port binding to 32, L3Out contracts to 34, service graphs to 43, management contracts to 51.
11. No links were added in the chapters; `course.yaml` references were not touched (not in scope).
