# Q-dcaci-1b — questions, DCACI domain `infrastructure` (2026-12-22)

53 standalone questions in `content/dcaci/questions/infrastructure/dcaci-1b-*.yaml`, English only, all `draft`.

- Objectives: 1.4.1 = 13, 1.5.1 = 12, 1.5.2 = 12, 1.6.1 = 5, 1.6.2 = 4, 1.6.3 = 7.
- Types: 38 single, 9 multi, 4 dragdrop, 2 ordering. Difficulty: 13 easy, 28 medium, 12 hard. 17 questions have an exhibit.
- Correct option of the single questions: a 10, b 9, c 10, d 9.
- Check: `CERT=dcaci npx tsx factory/validate.ts --prefix dcaci-1b-` → 0 problem(s). `content:validate` → 0 problem(s), 0 warning(s).

## Sources

Cisco pages: Getting Started, Basic Configuration, Layer 2 and Fundamentals guides 6.2(x), Design Guide, Best Practices Quick Summary, Contract Guide, ACI troubleshooting tech notes. Also the `cisco.aci` module pages. They were read with a web tool that returns answers and extracts, not the full text (a direct download gave HTTP 403). Quotations and page titles therefore deserve a spot check.

## Doubts for the reviewer

1. **Nothing was run on a fabric.** The outputs (`show discoveryissues`, `moquery`, `show lldp neighbors`, `acidiag fnvread`, `show vpc brief`, `show ntp`, `show bgp vpnv4`) follow layouts of Cisco pages, with other names and addresses, and are shortened. In `disc-fnvread-inactive`, the row in state `inactive` is composed: the page read shows only `active`. In `fab-ntp-no-sync`, the line with `=`, stratum 16 and reach 0 is composed from the legend. In `acc-vpc-different-partners`, the reason is wrapped on several lines.
2. **JSON payloads** (`disc-prestage-result`, `acc-payload-no-aaep`, `ap-payload-other-profile`) are transpositions of Cisco XML or were built from the class names. They were not posted to an APIC.
3. **Results deduced from the object model**, not read as a scenario: `ap-payload-other-profile` (second EPG, first unchanged), `ap-deletion-effect` (children deleted with the parent), `ten-shadowed-contract` (local contract found before the one of `common`).
4. **`acc-payload-no-aaep`**: a missing AAEP relation is linked to `invalid-path`, as in the access policies tech note. The case of an EPG without any domain is not used.
5. **`disc-infra-vlan-mismatch`**: the order "disconnect, clean, reload" comes from the tech note. The cause (link to the old fabric) is one of its cases.
6. **`acc-multinode-selector`**: the rule comes from the per-port configuration page. The exact text of the validation error was not found, so it is not quoted.
7. **`fab-isis-metric`**: based on the best practices papers (63 by default, 62 or lower recommended).
8. **`vrf-redirect-unenforced`** does not state which design Cisco recommends between vzAny and an unenforced VRF, because the papers differ. The answer rests only on the fact that contract actions need an enforced VRF.
9. **Older pages**: the REST guide cited for vPC pairs and policy groups is for release 4.0(x), and a discovery page is for 6.1(x).
10. **Points not used, because the sources disagree or are unclear**: default debounce interval, default type of the COOP policy, port tracking together with vPC, leaf numbering advice, minimum size of the TEP pool, default number of the infra VLAN (3914 appears in a stem, but no answer depends on it).

## Overlap with other batches

Compared with all the DCACI questions present on this date, by common words, then by reading the close pairs. `dcaci-1a-` and `dcaci-1c-` were complete.

Replaced before delivery, because the same decision was already tested:

- contract scope Application Profile (`dcaci-1c-ctr-scope-app-profile`);
- two EPGs without a contract (`dcaci-1c-epg-same-subnet`);
- unique addresses in a VRF, two drafts (`dcaci-1c-bd-overlapping-subnets`);
- name found in tenant `common` (`dcaci-1a-named-relation-common`).

Close pairs that remain, with a different decision:

| This batch | Other question | Difference |
| --- | --- | --- |
| `ten-bd-without-vrf` | `dcaci-1c-bd-l2-only-vrf` | which VRF is used if the field is empty / a Layer 2 bridge domain needs a VRF |
| `ten-shadowed-contract` | `dcaci-1a-named-relation-common` | a local object hides the one of `common` / the name exists only in `common` |
| `vrf-redirect-unenforced` | `dcaci-1c-ctr-vzany-consumer`, `dcaci-1c-ctr-deny-over-vzany` | unenforced VRF ignores contract actions / use and priority of vzAny |
| `ap-payload-other-profile` | `dcaci-1a-epg-distinguished-name`, `dcaci-1a-partial-post` | effect of a new parent / form of the DN, update of an object |
| `ten-facts`, `ap-facts` | `dcaci-1c-bd-relations` | tenant and application profile / bridge domain |
| `acc-no-cdp-policy` | `dcaci-1a-default-policy-change` | default state of CDP and LLDP / effect of a change of `default` |
| `disc-apic-vic-cabling` | `dcaci-1a-apic-fabric-uplinks` | port pairs of the VIC / choice of the leafs |
| `vrf-bd-enforcement-exception` | `dcaci-2a-bd-enforcement` | exception list / activation of the option |
| `vrf-direction-tcam` | `dcaci-3d-qos-egress-direction` | why Ingress / why Egress |
| `acc-pxe-suspended-ports` | `dcaci-3a-external-switch-practices` | clear Suspend Individual Port for a server / keep it for switches |
| `acc-payload-no-aaep` | `dcaci-3b-selector-without-group`, `dcaci-4a-vds-aaep-no-domain` | group without AAEP / selector without group, AAEP without domain |
