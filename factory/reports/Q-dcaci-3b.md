# Q-dcaci-3b — questions DCACI, domain `external`, objective 3.1.2

34 files `content/dcaci/questions/external/dcaci-3b-*.yaml`, all `draft`, English only. Validator: `34 files, 0 problem(s). Types: single=25 multi=6 dragdrop=2 ordering=1`.

- Multi: four "Choose two." (5 options), two "Choose three." (6 options). Single answers: a 6, b 6, c 6, d 7.
- Difficulty: 8 easy, 17 medium, 9 hard.
- Exhibits: 11 questions (`moquery`, `show vlan encap-id … extended`, one REST payload, configuration tables).

## Sources fetched (2026-12-22)

ACI Design Guide; APIC Layer 2 Networking Configuration Guide 6.2(x) sub-pages (endpoint groups, static port, EPG through an AEP, domains and VLANs, overlapping VLAN validation, vPC); Cisco tech notes 220876 (F0467), 221206 (Enforce Domain Validation), 218029 (access policies), 225402 (Static AAEP); Ansible `aci_static_binding_to_epg`; REST API Configuration Guide 4.0(x) (`fvRsPathAtt`, `protpaths`; no 6.2 page with payloads was found).

## Doubts

1. **EPG without any domain: `invalid-vlan` or `invalid-path`?** The course table (chapters 13 and 32) puts it under `invalid-vlan`. Note 218029 shows only `invalid-path` for an EPG without a domain, 225402 also shows `invalid-path`, and the `invalid-vlan` text of 220876 mentions both causes. No question depends on it: the EPG has a domain in every question on the text of the fault. The course table could be corrected.
2. **Is the VLAN deployed despite F0467 when Enforce Domain Validation is off?** The Design Guide and 221206 say yes, 220876 shows cases where it is not. No answer depends on it; `domain-validation-plan` rests on the option being irreversible and on what it blocks.
3. **Access (802.1P) / Trunk (Native)**: the name and description differ between the Design Guide and the 6.2 AEP page. The mode is neither an answer nor an option.
4. **"One untagged EPG per port"** (chapter 32) was not found literally on a fetched page. Not asked.
5. **Static leaf and L3Out**: the 6.2 guide says that no port of the leaf can be used for an L3Out, the Design Guide and the course allow an SVI. Not asked.

## Points to review

- `dcaci-3b-port-down-programming`: the Design Guide says that resolution takes place when the static port is configured, whether the port is up or down. The exact list (VRF, bridge domain, VLAN without contracts) combines this with the definition of deployment immediacy.
- `dcaci-3b-same-pool-other-domain`: the fault is deduced from the documented rule (a domain associated with both the EPG and the port); no Cisco page shows this exact case with one shared pool.
- `dcaci-3b-orphan-port-vlan`: the Design Guide presents the same VLAN on both peers as good practice; the stem states the synchronization requirement.
- Exhibits follow the layouts of the tech notes, with names, node IDs and VLANs changed; long fault lines are wrapped or shortened. The REST payload was not posted to an APIC.
