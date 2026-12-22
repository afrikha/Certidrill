# FIX-dccor-vmm — retired VMM platforms in the DCCOR content (2026-12-22)

Ids, objectives, types, difficulty, section markers, answer letters and `status: draft` unchanged; no content file created or deleted.

Checks: `npm run -s content:validate -- --cert dccor` → 1103 files, 0 problem(s), 0 warning(s); quizzes 29 files, 0 problem(s), 0 warning(s). `npx tsx factory/check-cert.ts dccor` → course problems 0. `npx tsx factory/check-quiz.ts dccor` → 0 problem(s), 0 warning(s).

Below, `…/apic/` stands for `https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/`. Pages read with WebFetch (extracts, not raw HTML).

## Changed files

- `content/dccor/course/chapters/17-aci-vmm-cloud-models.en.md`: vendor rule now uses vCenter and Nutanix Prism Central as the pair that cannot share a domain, plus the Nutanix limit (one Prism Central and one Prism Element per domain), which quiz item 10 needs. List replaced: VMware VDS and Nutanix AHV; Kubernetes, OpenShift and OpenStack through plug-ins; ended: SCVMM, Red Hat Virtualization, Cloud Foundry (6.1(2)), ACI Virtual Edge and Virtual Pod (6.0(1)); NSX-T deprecated (6.2(1)). Sources: `…/apic/all/cisco-aci-releases-changes-in-behavior.html`; `…/apic/6x/release-notes/cisco-apic-release-notes-612.html` ("Beginning with APIC release 6.1(2), VMM integration for SCVMM is not supported"); `…/apic/6x/release-notes/cisco-apic-release-notes-623.html` (compatibility section: VMware and Nutanix only); `…/apic/kb/cisco-aci-nutanix-integration.html`; https://www.cisco.com/c/dam/en/us/td/docs/Website/datacenter/aci/virtualization/matrix/virtmatrix.html (SCVMM and Red Hat Virtualization "not supported from Cisco APIC release 6.1(2)").
- `content/dccor/quizzes/17-aci-vmm-cloud-models.yaml` (`dccor-qz-17-10`): the SCVMM domain with a static pool is replaced by a Nutanix AHV domain covering two clusters, which must be split. Answer still b, d, e. Third reference added (the two others support the other options). The decision tested by option b changed, see below. Source: `…/apic/kb/cisco-aci-nutanix-integration.html` ("One VMM domain can be associated to only one Prism Central and one Prism Element."; "If you need more clusters, repeat the above procedure to create more VMM domains.").
- `content/dccor/questions/network/dccor-1b-vmm-domain-scope.yaml`: SCVMM instance replaced by a Nutanix AHV cluster managed by Prism Central (stem, option b, its explanation); reference moved from the 6.1(x) to the 6.2(x) guide. Answer still a, d. Source: `…/apic/6x/virtualization/cisco-aci-virtualization-guide-62x/ACI-Virtualization-Guide-62x-cisco-aci-vmn.html` ("they must be from the same vendor"; one dynamic VLAN pool; no live migration across VMM domains).

## Other questions that depend on an unsupported platform

None found. Searched the whole of `content/dccor` for SCVMM, System Center, Hyper-V, vPod, Virtual Edge, AVE, AVS, Red Hat Virtualization, OpenStack, OpenShift, Kubernetes, Nutanix; and the ACI/VMM chapters, quizzes and questions (16, 17, 51, 52, `dccor-1b-*`, `dccor-5a-aci*`) also for NSX, Cloud Foundry, Azure Pack, vRealize, UCSM. The other VMM questions use VMware VDS only.

## Not confirmed / left as is

- The 6.2(x) Virtualization Guide still lists UCSM, vPod, Cloud Foundry, SCVMM and Red Hat Virtualization as supported and has SCVMM and Azure Pack chapters. It contradicts the release notes, the matrix and the changes-in-behavior page, which were followed.
- Static VLAN pool on a Nutanix domain: the 6.2(x) guide says static pools are "not supported with other types of VMM domains" than VMware VDS, but the Nutanix guide offers a Static VLAN mode with a value "from the VLAN pool range" and does not state the pool type. No question depends on it. The chapter sentence "other VMM types may not" follows the 6.2(x) guide and is unchanged.
- Kubernetes, OpenShift, OpenStack with 6.2: the matrix has 6.2(x) columns for them, but its cells could not be read reliably, and no 6.2 plug-in release notes were found (latest found: 6.1(5)). The chapter therefore gives no release and sends the reader to the matrix.
- Cloud Foundry and NSX-T: the changes page says "deprecated"; no explicit "not supported" sentence was found. UCSM: only its External Switch app integration is listed as deprecated in 6.1(2); UCSM was removed from the chapter list without comment.
- `dccor-qz-17-10` explanation still mentions the Cisco ACI vCenter plug-in (in the 6.2(x) guide). The matrix says vSphere 8.0 and VCF 9.0 do not support it; the answer does not depend on it.
- Chapter 17, immediacy table: "LLDP or OpFlex resolves host-to-leaf attachment" left as is, outside the lines named by the task; not re-verified.
- Orchestrator: in chapter 17, Cloud Foundry moved from the ended integrations to the deprecated ones, because the source only says "deprecated".
