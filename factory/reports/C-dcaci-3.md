# C-dcaci-3 — course report (2026-12-22)

## Files written

In `content/dcaci/course/chapters/`, English only, all draft:

| File | Objectives | Words (code blocks included) |
| --- | --- | --- |
| `21-endpoint-learning.en.md` | 2.1.1 | about 2,195 |
| `22-bridge-domain-forwarding.en.md` | 2.2.1, 2.2.2, 2.2.3 | about 2,215 (JSON payload included) |
| `31-stp-mcp.en.md` | 3.1.1 | about 2,245 (CLI output included) |
| `32-epg-port-bindings.en.md` | 3.1.2 | about 2,200 (JSON payload and CLI output included) |

## Check

`npx tsx factory/check-cert.ts dcaci 21-endpoint-learning 22-bridge-domain-forwarding 31-stp-mcp 32-epg-port-bindings`: 0 problem in these chapters. The other problems of the course are chapters not written yet.

## Main sources

- Endpoint learning white paper (`fabric-endpoint-learning-wp.html`) and ACI Design Guide (`cisco-application-centric-infrastructure-design-guide.html`), www.cisco.com. The white paper covers features up to 5.2(1), the Design Guide copy is dated 2024-06.
- APIC 6.2(x) guides, sub-pages: Layer 2 Networking (bridge domain subnets, STP BPDU, EPG on a port, EPG through an AEP, overlapping VLAN validation), Basic Configuration (MCP global and interface policies, EP loop protection, rogue endpoint, error-disabled recovery), Fundamentals (loop detection, endpoint retention).
- Cisco tech notes 218035, 218037, 218194, 218029, 220876 (F0467), 221206 (Enforce Domain Validation).
- docs.ansible.com `cisco.aci` modules (`aci_bd`, `aci_static_binding_to_epg`, `aci_aep_to_epg`, spanning tree policy) for API defaults and attribute names; CiscoDevNet Terraform provider for the MCP defaults.

## Facts for a human reviewer to confirm

1. **MCP initial delay 180 s**: read in an older APIC CLI guide and in the Terraform example, not in the 6.2 GUI page. The strict mode initial delay (0 s) is a different field, read in the 6.2 guide.
2. **MCP disables the whole port**: true for the classic action. The 6.2 guide adds Per-VLAN Disable from 6.2(3); the chapter mentions it. Questions should name the action or avoid the point.
3. **MCP VLAN limit**: the 6.2 Fundamentals page still says 256 per interface, the Design Guide says up to 2000 since 6.0(2). The chapter says 256 by default, can be raised to 2000. Do not ask the number.
4. **Bridge domain defaults** (unicast routing enabled, hardware proxy, ARP flooding off) come from the Ansible module page (API defaults). The storm control text of the Fundamentals guide says that unknown unicast flooding "is enabled by default", which contradicts it.
5. **Rogue endpoint detection interval**: 60 s default in both sources, but the range differs (30–3600 in the white paper, 0–65535 in the 6.2 guide). No range is given in the chapter.
6. **802.1P mode name**: "Access (802.1P)" in the Design Guide, "Trunk (Native)" on the 6.2 AEP page. Both are given.
7. **Spanning tree interface policy**: the exact GUI path was not read on a 6.2 page, so the chapter describes the policy without a menu path. The defaults (BPDU guard and filter off) come from the Ansible module.
8. **REST payloads** use classes and attributes read on Cisco or Ansible pages, but were not posted to an APIC.
9. **CLI outputs** come from Cisco tech notes: `show endpoint` and `show vlan` are unchanged; `show mcp internal info interface` is shortened, which the text says. Names in them (`leaf1`, `Node-103`, `lc_TN`) are those of the source, not of the chapter topology.
10. **Enforce Domain Validation cannot be disabled once enabled**: read in the tech note 221206 only.

## Deviations

- The task allows XML; `course.yaml` and the writing guide do not list it, so payloads are JSON only.
- "Private to VRF" is not mentioned (chapter 15 covers subnet scopes).
- Features that only matter on first-generation leafs are reduced to one sentence each (GARP based detection, 802.1P mode).
