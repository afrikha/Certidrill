# QZ-dcnauto-26-terraform-controllers — 10 questions (2.4.2), 2026-12-22

Check: `npx tsx factory/check-quiz.ts dcnauto 26-terraform-controllers` → 0 problem(s), 0 warning(s).
Types: single 6, multi 2, dragdrop 1, ordering 1. Difficulty: 1, 1, 2, 2, 2, then 3 five times. The correct option is the longest in 1 of 6 `single` questions (26-05).

## How the facts were checked

- Documentation on github.com/CiscoDevNet opened today: `terraform-provider-aci` (index, migration guide, `bridge_domain`, `subnet`, data sources `physical_domain` and `vrf`), `terraform-provider-ndfc` (index, order of operations). On developer.hashicorp.com: data sources, `for_each`, `count`, `lifecycle`, generating configuration.
- Run in the scratch folder with Terraform 1.17.3 and `CiscoDevNet/aci` 2.22.0 against a simulated APIC REST server. **No APIC**: plans and messages are real tool output, the answers of the "APIC" are simulated.
- Run: `for_each` keyed by position (26-03); missing domain, `Planning failed` (26-04); `-generate-config-out` (26-05); the four plan summaries (26-06); deprecated and current arguments, `parent_dn` with a name, `vrf_name` with a DN (26-08); relation moved inline, with and without `terraform state rm` (26-09); takeover of the VRF, destroy, `allow_existing_on_create = false`, data source (26-10).
- Not run: signature-based authentication (26-02), `ndfc` (26-07).

## Doubts

- 26-07 rests on the documentation of `ndfc`, a pre-release provider: recheck before publication (same remark as Q-dcnauto-2d). The documentation makes the VRFs depend on `ndfc_vpc_pair`; the stem says that the fabric has no vPC, so the VRFs follow the inventory. This last link is a deduction.
- 26-08: the `bridge_domain` page of 2.22 no longer lists the old arguments. The migration guide and the provider's warnings name `tenant_dn` and its replacement.
- 26-09: on the simulated APIC, the plain apply detached the domain. The guide only says that the child "should be unmanaged (removed from state) before executing the plan".
- No Cisco page opened states that deleting a parent object also removes the children that Terraform doesn't manage (chapter 26 says it). One search on cisco.com found nothing explicit, so no question asks it.

No site refused access. No page of www.cisco.com was opened.

## Chapter to complete / correct

- **26-terraform-controllers**, section `one-owner`, sentence "Choose one per relation." Add how to move from separate resources to an inline list: `terraform state rm` of the relation first, otherwise the plan destroys the object that the inline list describes (used in 26-09). Source: https://github.com/CiscoDevNet/terraform-provider-aci/blob/main/docs/guides/migration.md
- **26-terraform-controllers**, section `plan-changes`, sentence "An `aci` object is identified by its DN, and the DN contains the name." Add that the DN of a subnet contains its IP address, so a new gateway is a replacement, and that a new name also replaces the children declared with `parent_dn` (used in 26-06). Source: https://github.com/CiscoDevNet/terraform-provider-aci/blob/main/docs/resources/subnet.md
- **26-terraform-controllers**, section `plan-changes`, exam trap on `allow_existing_on_create`: add the consequence, an adopted object is deleted by a later `terraform destroy`, and that the check moves to the apply when the DN isn't known during the plan (used in 26-10). Source: https://github.com/CiscoDevNet/terraform-provider-aci/blob/main/docs/index.md
- **26-terraform-controllers**, section `plan-changes`, sentence "Destroying a parent on the APIC also removes its children, including those that Terraform does not manage": find a Cisco source.
- The corrections 2 to 4 of `factory/reports/Q-dcnauto-2d.md` for this chapter are still open (`prevent_destroy` when the block is removed, `tenant_dn` still required by `aci_contract` and `aci_filter`, `ndfc_configuration_deploy`).

No error found in the mock-exam questions of 2.4.2.
