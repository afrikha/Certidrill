# Q-dcaci-3d — questions DCACI, domain `external`, objective 3.2.2

34 files `content/dcaci/questions/external/dcaci-3d-*.yaml`, all `draft`, English only. Validator: `34 files, 0 problem(s). Types: multi=6 single=25 dragdrop=2 ordering=1`.

- Multi: five "Choose two." (5 options), one "Choose three." (6 options). Single answers: a 6, b 6, c 7, d 6.
- Difficulty: 8 easy, 17 medium, 9 hard.
- Exhibits: 15 questions (`show` outputs, zoning rules, prefix table, two JSON payloads, configuration tables).
- Topics: MP-BGP route reflectors and external routes inside the fabric (7), announcement of bridge domain subnets, host routes and default route (13), import route control (3), external EPG classification (9), contracts and enforcement direction (2).

## Sources fetched (2026-12-22)

ACI Fabric L3Out White Paper; ACI Design Guide; tech notes 218046 (external forwarding), 218113 (0.0.0.0/0 and pcTag 15), 224895 (subnet classification); APIC Layer 3 Networking Configuration Guide 6.2(x) sub-pages: route reflectors, advertise host routes, subnet scope and aggregate controls, controls for L3Out subnets, L3Out guidelines, route map guidelines, import and export route control. Read in full text, except the Design Guide (relevant sections only).

## Doubts of the course: no answer depends on them

1. **Export Route Control Subnet for a bridge domain subnet**: never offered as a wrong answer for an announcement. It appears as `export-rtctrl` in a question on permitting packets, and in the matching question with its transit definition.
2. **Leaf that enforces the contract (ingress direction)**: not asked. `qos-egress-direction` only uses the documented requirement of the Egress direction for QoS on an L3Out.
3. **AS number of the route reflector policy**: not asked.
4. **Transit routing and VRF leaking**: only as definitions in `dd-subnet-scopes` and as distractors.

## Points to review

- **OSPF and EIGRP sharing one route map** (`bd-shared-route-map`): the Design Guide and the white paper limit the effect to L3Outs on the same border leaf; the 6.2(x) guidelines page says "in the same VRF". The question uses one leaf, where all sources agree.
- **Host routes**: the 6.2(x) page says that the APIC marks the subnet as public when the option is enabled with an L3Out association. No question asks whether Advertised Externally is needed for host routes.
- **Mixed use of the association and a route map**: the 6.2(x) guide says that it gives an undefined route map, while the white paper and chapter 34 describe a merge for the type Match Prefix AND Routing Policy. This merge is not asked.
- **`rr-vrf-not-deployed`**: uses a VMM EPG with the On Demand resolution, not a static port on a down port, because the tech note 218046 and the Design Guide (see Q-dcaci-3b) differ on the second case.
- **`zoning-rule-quad0`**: the class 0 of vzAny rules, in a distractor explanation, is general ACI knowledge that was not read on the fetched pages.
- Exhibits follow the layouts of the Cisco pages, with names, addresses and node IDs changed and some lines left out. Column alignment was redone. In `import-lsa-no-route` and `bd-shared-route-map`, outputs of several commands are grouped. Payloads were not posted to an APIC.
- `dcaci-3c-l3out-not-deployed` already tests the missing external EPG, so this batch does not.
