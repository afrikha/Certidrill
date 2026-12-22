An EPG ties security to the network: its members are in one bridge domain and are usually recognized by port and VLAN. When one application is spread over several subnets, or when a VLAN contains servers of different applications, that link becomes a constraint. An endpoint security group (ESG) removes it: it is a security group that spans a whole VRF and selects its members by tag, address or EPG. This chapter covers DCACI objective 1.6.7: the role of an ESG, its selectors, its contract rules, and the migration from EPGs.

<!-- section: esg-versus-epg | objectives: 1.6.7 -->
## What an ESG does, and what the EPG still does

An ESG (`fvESg`) is created in an application profile, next to the EPGs, but it points to a **VRF** (`fvRsScope`), not to a bridge domain. It is a security construct only. The EPG remains necessary to bind ports and VLANs, or a VMM domain, to a bridge domain: an endpoint in an ESG is still connected through an EPG.

| | EPG | ESG |
| --- | --- | --- |
| Belongs to | One bridge domain | One VRF, across all its bridge domains |
| Members chosen by | Port and VLAN, VMM domain, uSeg attributes | Selectors: tags, EPGs, IP subnets |
| Role | Network attachment, and security when no ESG is used | Security only |
| Bound to ports and domains | Yes | No |
| Communication inside the group | Permitted by default | Permitted by default |
| Communication between groups | Contract | Contract |
| Class ID (pcTag) | Usually local to the VRF | Always global |

The class ID of the ESG replaces that of the EPG in policy decisions. Two servers in different subnets, bridge domains and EPGs can then talk without a contract if they are in the same ESG.

> **Exam trap.** An ESG does not replace the bridge domain, the subnet, the VLAN or the static binding. A server with no EPG binding cannot be in an ESG, because the fabric does not even learn it.

<!-- section: selectors | objectives: 1.6.7 -->
## Selectors

| Selector | Class | Matches | Notes |
| --- | --- | --- | --- |
| Tag selector | `fvTagSelector` | A key and value with the operator equals, contains or regex | The most flexible method |
| EPG selector | `fvEPgSelector` | Every endpoint of a whole EPG | Same tenant and same VRF as the ESG; the ESG inherits the contracts of the EPG |
| IP subnet selector | `fvEPSelector` | An IP address or a subnet | Looks at the IP address only |

Recent releases also select external subnets and external EPGs of an L3Out, service EPGs and VXLAN bridge domains.

The **tag** in a tag selector is a policy tag (`tagTag`), a key and value pair placed on an object, or information learned from VMware vCenter:

| Tag source | Example of use |
| --- | --- |
| Bridge domain subnet | All endpoints of a subnet |
| Endpoint IP or MAC address, tagged on APIC | A bare-metal server identified individually |
| Static endpoint | A silent host declared statically |
| Virtual machine name | Selector with the reserved key `__vmm::vmname` |
| vSphere tag | The category is the key, the tag is the value |

A tag on a subnet configured under an **EPG** is not used by the selector; only a bridge domain subnet is. Tagged objects must be in the tenant of the ESG, or also in `common` when the VRF is there.

Virtual machine names and vSphere tags have prerequisites. The VMM domain must be in read-write mode, **Enable Tag Collection** is needed on the domain to use vSphere tags, and **Allow Micro-Segmentation**, off by default, must be enabled on the association between the EPG and the VMM domain (chapter 41).

> **Exam tip.** "Group virtual machines from several port groups according to a vCenter tag, without changing their VLAN" describes an ESG with a tag selector.

<!-- section: selector-precedence | objectives: 1.6.7 -->
## Precedence between selectors

An endpoint can match several selectors. The order depends on whether the traffic is bridged or routed; the lower number wins.

| Precedence | Switched traffic (MAC lookup) | Routed traffic (IP lookup) |
| --- | --- | --- |
| 1 | Tag on the MAC address or on a static endpoint | Tag on the IP address, or IP selector with a host address |
| 2 | Tag from the VMM domain | Tag on the bridge domain subnet, or IP selector with a subnet |
| 3 | EPG selector | Tag on the MAC address or on a static endpoint |
| 4 | – | Tag from the VMM domain |
| 5 | – | EPG selector |

The EPG selector always comes last. This makes a two-step design possible: an EPG selector places a whole VLAN in a default zone, and a tag then moves one machine to a stricter group, for example a quarantine ESG, without touching its port or VLAN.

If tag selectors of two ESGs match the same object, the match already active stays in place. If neither is active yet, none takes effect until the conflict is resolved, and a fault is raised.

<!-- section: ip-selector-limits | objectives: 1.6.7 -->
## The limit of IP-based selectors

An IP subnet selector, or a tag on a subnet or an IP address, classifies the **IP** address only. The MAC address of the same endpoint keeps the class of its EPG. For routed traffic, the leaf looks up the IP address and the ESG applies. For traffic bridged inside a subnet, it looks up the MAC address, and the ESG contract is bypassed.

| Situation | Is the ESG policy applied with an IP-based selector? |
| --- | --- |
| Two endpoints in different subnets | Yes |
| Two endpoints in the same subnet and EPG | No, the traffic is seen as intra-EPG |

To cover the second case, proxy ARP must make that traffic routed. On the EPG, use Intra EPG Isolation with proxy ARP, or an intra-EPG contract with a permit-all filter (proxy ARP is then automatic); for a VMM domain, Allow Micro-Segmentation does it. If another switch sits between the servers and the leaf, private VLANs keep it from bridging the traffic itself. MAC-based selectors do not have this limit.

> **Exam trap.** Two servers of one EPG and one subnet are placed in two ESGs by IP selectors, no contract exists, and they still communicate. The selector works; the traffic is bridged and never uses the IP classification.

<!-- section: esg-contracts | objectives: 1.6.7 -->
## Contracts with ESGs

ESGs use the same contract objects as chapter 16, but not every peer is possible.

| Contract between an ESG and… | Supported? |
| --- | --- |
| Another ESG | Yes |
| An external EPG of an L3Out | Yes |
| The in-band management EPG | Yes |
| vzAny | Yes |
| An application EPG or a uSeg EPG | **No** |

The last line is the main constraint of a migration. In addition, a contract already used by EPGs cannot also be used by ESGs, and taboo contracts and contract labels are not available.

Other options behave like their EPG equivalents:

| Option | Default | Note |
| --- | --- | --- |
| Intra ESG Isolation | Unenforced | Enforced blocks traffic between members |
| Intra-ESG contract | None | Permits the filters and denies the rest inside the ESG |
| Preferred Group Member | Exclude | The same single preferred group as the EPGs of the VRF |
| ESG Contract Master | None | Inherits the contracts of another ESG |
| ESG Admin State | Admin Up | Admin Shut disables the ESG |

With ESGs, the contract only filters. Between two VRFs, a contract with EPGs also drives route leaking through the shared subnets; with ESGs, leaking is configured separately on the VRF, and the contract does not advertise anything.

<!-- section: esg-configuration | objectives: 1.6.7 -->
## Configuring an ESG

The path is **Tenants > tenant > Application Profiles > profile > Endpoint Security Groups**. Enter the name and the VRF, then the selectors, then the advanced options. Contracts are added afterwards from the **Contracts** folder of the ESG.

The JSON below, posted to `/api/mo/uni.json`, creates an ESG with a tag selector and an IP subnet selector, which provides a contract:

```json
{
  "fvTenant": {
    "attributes": { "name": "ExampleCorp" },
    "children": [
      { "fvAp": { "attributes": { "name": "Store" }, "children": [
          { "fvESg": { "attributes": { "name": "ESG_Web" }, "children": [
              { "fvRsScope": { "attributes": { "tnFvCtxName": "Prod" } } },
              { "fvTagSelector": { "attributes": {
                  "matchKey": "tier", "valueOperator": "equals", "matchValue": "web" } } },
              { "fvEPSelector": { "attributes": {
                  "matchExpression": "ip=='192.168.1.0/28'" } } },
              { "fvRsProv": { "attributes": { "tnVzBrCPName": "ESG_Web_Access" } } }
          ] } }
      ] } }
    ]
  }
}
```

Selectors of one ESG are alternatives: an endpoint joins the group when it matches any of them. To check the result, the endpoint tracker (**Operations > EP Tracker**) shows such an endpoint twice, once under its EPG and once under its ESG.

<!-- section: esg-migration | objectives: 1.6.7 -->
## Migrating from EPGs to ESGs

An ESG and an EPG cannot share a contract, so a migration cannot be done group by group with ordinary contracts. The EPG selector solves this: it places all the endpoints of an EPG in the ESG, and the ESG **inherits** the contracts of that EPG. Traffic with EPGs not yet migrated continues.

1. Create the ESG in the same VRF, and add an EPG selector for each EPG to move. Their contracts are inherited.
2. Repeat for the other EPGs that communicate with them.
3. Create **new** contracts between the ESGs, with the same filters.
4. Verify, then remove the old contracts from the EPGs.
5. Refine if needed with tag or IP selectors, which take precedence over the EPG selector.

Points of attention:

- When an EPG selector is applied, the class ID of the EPG is replaced by that of the ESG. Expect a brief traffic interruption, and plan a change window.
- An EPG matched by a selector can no longer be given new provided or consumed contracts. Its isolation and preferred group settings are overridden by those of the ESG: align them first.
- Two EPGs placed in the same ESG communicate freely, even if only one port was open between them before.
- Where the EPG selector is not used, vzAny or the preferred group can keep an ESG and an EPG in contact.

> **Exam trap.** The new contracts must be new objects. Reusing the contract that the EPGs still use is not supported, even if the filters are identical. The filters themselves can be shared.

<!-- section: design-choice | objectives: 1.6.7 -->
## Choosing between EPG, uSeg EPG, ESG and preferred group

| Need | Best fit |
| --- | --- |
| Security zone equal to a VLAN | EPG |
| Isolate some endpoints of one bridge domain by MAC, IP or virtual machine attribute | uSeg EPG, or ESG |
| One security zone over several bridge domains | ESG |
| Several open zones in the same VRF | One ESG with EPG selectors per zone; the preferred group allows only one |
| Open communication in the entire VRF | vzAny, or an ESG that contains all the EPGs |

An ESG does not save policy TCAM by itself: with the same number of groups and contracts, the consumption is the same. The saving comes from grouping several EPGs in one ESG, which reduces the number of pairs.

<!-- section: key-points -->
## Key points

- An ESG is a security group inside a VRF; it spans bridge domains. The EPG keeps the port, VLAN and bridge domain binding.
- Members of one ESG communicate freely; two ESGs need a contract.
- Selectors: tag, EPG and IP subnet. The EPG selector has the lowest precedence, so a tag can move an endpoint out of its default zone.
- IP-based selectors do not control bridged traffic inside a subnet unless the EPG uses isolation with proxy ARP or an intra-EPG contract.
- Contracts work between an ESG and an ESG, an external EPG, in-band management or vzAny, never an application or uSeg EPG.
- EPG and ESG contracts are separate objects; no taboo contracts, no labels with ESGs.
- Migration: EPG selectors inherit the existing contracts, then new contracts between ESGs replace them.
- Virtual machine tags need a read-write VMM domain, tag collection and Allow Micro-Segmentation.
