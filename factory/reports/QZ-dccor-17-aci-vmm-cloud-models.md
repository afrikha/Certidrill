# QZ-dccor-17-aci-vmm-cloud-models — report

File: `content/dccor/quizzes/17-aci-vmm-cloud-models.yaml`, 10 questions, all `status: draft`, English only.
Check: `npx tsx factory/check-quiz.ts dccor 17-aci-vmm-cloud-models` → 0 problem(s), 0 warning(s) (run after writing and again after the candidate reread).

| # | Objective | Difficulty | Type | Decision tested |
|---|---|---|---|---|
| 1 | 1.4.3 | 1 | single | VMM domain = VDS named after the domain, in a same-name folder |
| 2 | 1.6.1 | 1 | single | Hybrid = private + community (no public cloud needed) |
| 3 | 1.4.3 | 2 | single | A uSeg EPG has no port group; VMs stay in the base EPG port group |
| 4 | 1.4.3 | 2 | single | Missing port group = missing EPG-to-VMM-domain association (Add VMM Domain Association) |
| 5 | 1.6.1 | 2 | single | PaaS includes acquired (third-party) applications |
| 6 | 1.4.3 | 3 | single | VDS discovery protocol changed through the APIC vSwitch policy, not in vCenter |
| 7 | 1.4.3 | 3 | ordering | Host join → LLDP → Immediate resolution (leaf software) → first packet → On demand deployment (hardware) |
| 8 | 1.4.3 | 3 | dragdrop | Resolution immediacy per requirement, incl. 6.2(1) cluster-aware Immediate |
| 9 | 1.6.1 | 3 | multi (2 of 5) | Public cloud run by an academic org; IaaS; elasticity need not be automatic |
| 10 | 1.4.3 | 3 | multi (3 of 6) | Plan review: static pool only for VDS (6.0(4)+), no hand-made port groups, VLAN range must exclude the infra VLAN |

## Sources (fetched 2026-12-15)

- Cisco ACI Virtualization Guide, Release 6.2(x) (updated 2026-08-28): "Cisco ACI Virtual Machine Networking", "Cisco ACI with VMware VDS Integration", "Microsegmentation with Cisco ACI" (WebFetch and full-page download).
- NIST SP 800-145 (nvlpubs PDF). WebFetch cannot read the compressed PDF text; the definitions were checked on the same PDF downloaded and converted to text.

## Doubts and choices

1. **Overlap with the bank.** Q7 and Q8 use resolution/deployment immediacy, which `dccor-1b-vmm-immediacy-match` (definitions) and `dccor-1b-vmm-preprovision-vmk` (management vmk) also test. The quiz tests other decisions: a causal sequence (Q7), and requirement → setting with staging and 6.2(1) cluster-aware deployment (Q8); no target uses the management-vmk case.
2. **Q6, derived vSwitch policy.** The VDS guide says a VMM domain derives physical interface policies (CDP, LLDP) from the AAEP's interface policy groups unless the vSwitch policy overrides them. To avoid ambiguity, the stem states the leaf policy group already enables both CDP and LLDP, and the correct answer uses the vSwitch policy (documented as configurable: "Discovery Protocol ... Configurable using APIC policy: Yes"; Quick Start "vSwitch Policy area ... enable CDP or LLDP"). The explanation of option c uses a guide fact absent from the chapter (a VDS deleted in vCenter is not pushed again until the APIC's vCenter connectivity is disconnected); the answer does not depend on it.
3. **Q10, infra VLAN.** Cisco words it as "Do not define a range that includes your manually assigned infra VLAN ... it can trigger a fault, depending on your version". The question treats it as an item that must be changed; the infra VLAN value (3967) is given in the stem.
4. **Q8 cluster-aware deployment.** Only stated for APIC 6.2(1) and Immediate resolution; the stem fixes 6.2(1). The guide's corner case (cluster names that no longer match behave as On Demand) is not used.

## Chapter and mock-exam remarks

- Chapter 17: no error found against the 6.2(x) pages. It does not mention that the VMM domain derives CDP/LLDP/LACP from the AAEP interface policy groups unless the vSwitch policy overrides them (useful context for its "do not change uplink settings in vCenter" trap).
- The nine 1.4.3 bank questions cite the 6.1(x) Virtualization Guide; the 6.2(x) guide exists (same statements on the points they test). Not wrong, only an older release.
