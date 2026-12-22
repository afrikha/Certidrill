# Q-dcaci-3c — questions, DCACI 3.2.1 (2026-12-22)

34 questions in `content/dcaci/questions/external/` (prefix `dcaci-3c-`): 25 single, 6 multi, 2 dragdrop, 1 ordering; difficulty 9 / 16 / 9; 14 with exhibits. `factory/validate.ts --prefix dcaci-3c-`: 0 problem.

Sources read in full text on 2026-12-22: L3Out white paper, tech note 218046, ACI Design Guide, APIC Layer 3 Networking Configuration Guide 6.2(x) (PDF and the cited sub-pages).

## Course points to correct (chapter 33, not edited)

1. **BFD multihop.** The chapter says that BFD does not work on loopbacks ("no multihop BFD") and that a loopback BGP session cannot use it. This comes from the L3Out white paper, which is older. The 6.2(x) guide says: "Beginning with Cisco APIC Release 5.0(1), leaf switches support multihop BFD", and it documents BFD multihop node and interface policies. No question uses this point; no other batch should.
2. **IP SLA on a vPC.** The chapter's tip on Auto State offers IP SLA as an alternative for any SVI. The 6.2(x) guide says that IP SLA for static routes is not supported in a vPC topology. The IP SLA questions here use routed interfaces or name no vPC.
3. **Router ID and interface subnet.** The overlap restriction no longer applies from 6.0(4) when the router ID is not used as a loopback (6.2(x) guide). The chapter already limits it to the loopback case. Not used.

## Doubts

- **Subinterface MTU.** The 6.2(x) guidelines page says "The subinterface MTU is fixed at 9216", while the interface procedure accepts 576 to 9216 or inherit for all types. The MTU questions use a routed interface or an SVI.
- **Invalid VLAN message** (`svi-vlan-outside-pool`): the rule (SVI VLAN in the pool, subinterface not) is Cisco's; the wording "reports an invalid VLAN" is general and gives no fault code.
- **Missing external EPG** (`l3out-not-deployed`): the statement comes from tech note 218046 only ("a hard requirement to deploy all policy tied to the L3Out").
- **Exhibits.** `show` outputs follow the layouts of tech note 218046 with other names, addresses and states, and some lines left out. The two JSON payloads use the classes of the course and of Cisco's examples; they were not posted to an APIC. Policy tree and tables are written for the questions.
- **Boundary with 3.2.2.** The external EPG appears only as a deployment requirement and as the last wizard page. Route reflectors and advertisement are distractors or context only.
