# FIX-dcnauto-bank-foundation — correction pass, domain `foundation` (2026-12-22)

102 questions read, 25 files changed: 5 in their text, 24 in a reference title (4 in both). `content:validate`: 0 problem, 0 warning. The correct answer is the longest option in 19 of 73 `single` questions.

NX106 = https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/ ; SMART = NX106 + `configuration/cisco-smart-switches-configuration-guide-for-dpu-security-mode-release-106x/`

## Text changed

- `dcnauto-1b-dpu-same-vlan-not-inspected`: the drop without a rule is **confirmed**. The guide says that the bridged traffic of a listed VLAN is dropped until the firewall is in service and a security rule in the DPU allows it (same rule for a listed VRF). The explanation now states this. SMART`onboarding-and-security-enablement/configure-traffic-redirection-to-the-firewall-service.html`
- `dcnauto-1b-dpu-inter-vrf-pinning`: the explanation contained no account of a test. It now gives the documented facts: symmetric hash is the default, pinning isn't for production as of 10.6(3s)F, traffic of the listed VRFs is dropped while the firewall isn't in service. Same page.
- `dcnauto-1b-dpu-ha-hardware`: sentence on the number of DPUs of each model removed (not on the page cited). SMART`high-availability-and-redundancy/high-availability-and-redundancy-in-smart-switches.html`
- `dcnauto-1b-dpu-role-netsecops`: `vdc-admin` has the same rights as `network-admin` on Nexus 9000. NX106`configuration/security/cisco-nexus-9000-series-nx-os-security-configuration-guide-release-106x/m-configuring-user-accounts-and-rbac.html`
- `dcnauto-1a-nc-order-migration`: the order "remove the old gateway, then add the subnet" was a deduction. The stem now says that a gateway address must never be active on both sides. No fact changed, no source needed.

## Reference titles corrected

- 14 files `dcnauto-1b-dpu-*`: full title of each page of the Smart Switches guide. The pages were opened again. For all but the redirection page, the first two parts of the title were read and the end follows the pattern of that page.
- 6 files `dcnauto-1a-nc-*` (`bd-in-wrong-vrf`, `count-objects`, `dd-nxos-to-classes`, `facts`, `missing-contract`, `role-of-vlan-id`): "ACI Policy Model". https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/aci-fundamentals/cisco-aci-fundamentals-62x/policy-model-62x.html
- `dcnauto-1a-ym-dd-recognize-path`: https://www.rfc-editor.org/rfc/rfc8343
- `dcnauto-1b-gp-pyang-search-path`, `dcnauto-1b-gp-pyang-tree-path`, `dcnauto-1b-gp-yang-suite-tasks`: https://github.com/mbj4668/pyang, https://github.com/CiscoDevNet/yangsuite

## Checked again, no change

- gNMI (12 MB, JSON only for `Get`, wildcards, path prefix, commit confirmed, CLI precedence in `union_replace`), gRPC agent, gNOI, NETCONF agent, YANG chapter (port channels, `1..4094`, two requests): the five pages of the Programmability Guide 10.6(x), NX106`programmability/cisco-nexus-9000-series-nx-os-programmability-guide-106x/`
- gNMI statuses, partial keys, key conflict, defaults in `replace`: https://github.com/openconfig/reference/blob/master/rpc/gnmi/gnmi-specification.md
- Bridge domain defaults: https://github.com/CiscoDevNet/terraform-provider-aci/blob/develop/docs/resources/bridge_domain.md
- `shuffle`: no file of this domain has the field, and no question has options whose order has a meaning.
- Near-duplicates: `1a-ym-vlan-name-path` and `1b-gp-second-bd-items` use the same tree, but for two objectives and two decisions (key of the list; missing container).

## Not confirmed / left as is

- `dcnauto-1b-dpu-routes-withdrawn`: the guide says that the service VRFs isolate the switch, without the exact scope. The answer holds in both cases.
- `dcnauto-1a-ym-order-release-change`: the four steps follow from the constraints of the stem; Cisco only asks to review the models before the upgrade.
- `dcnauto-1a-nc-fault-static-path`, `dcnauto-1a-nc-silent-host-proxy`: the facts are those reported by the author; the Troubleshoot page and the Design Guide were not opened again. No other ACI question was found wrong on reading.
- pyang options: the GitHub page doesn't describe them. They rest on the runs reported by the authors.

## Chapter to complete / correct

- `13-dpu-smart-switches`, section `redirection`, "It passes only when the service is in service **and** a Hypershield rule permits it.": correct, keep it. This settles the doubt of `QZ-dcnauto-13-dpu-smart-switches.md`. Source: SMART`onboarding-and-security-enablement/configure-traffic-redirection-to-the-firewall-service.html`
- Same section: add that pinning mode and an explicit `module-affinity` number are for tests only as of NX-OS 10.6(3s)F. Same source.

## Access

No site refused access. Each www.cisco.com page was read with WebFetch, one per message. One page each of the terraform and gNMI specification repositories was read on raw.githubusercontent.com.
