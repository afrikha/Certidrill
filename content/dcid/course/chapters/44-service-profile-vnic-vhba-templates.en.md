Ninety servers must look the same today, and still look the same in two years. A template solves the first problem. Only the right **type** of template solves the second one, and that same type can also spread a mistake to ninety servers in one click. This chapter covers objectives 4.2.1 (service profile templates), 4.2.2 (vNIC templates) and 4.2.3 (vHBA templates): which type meets which requirement, what a template never changes, and how to limit the reach of an edit. Chapter 23 explains what a profile holds, chapter 45 who owns the policies.

<!-- section: initial-or-updating | objectives: 4.2.1, 4.2.2, 4.2.3 -->
## Initial or updating: the decision

In Cisco UCS Manager, service profile templates, vNIC templates and vHBA templates all exist in the same two types.

| | Initial template | Updating template |
| --- | --- | --- |
| At creation | The profile, vNIC or vHBA takes every property of the template | The same |
| After a change to the template | Nothing happens to existing objects | Existing objects change too |
| Requirement it meets | "Servers already delivered must not change" | "One change must reach every server" |
| Risk | Drift: old and new servers differ | Reach: one wrong edit touches every server |
| Cost of a common change | One operation per profile: unbind it, then bind it again | One operation |

In both types, the profile stays **bound** to its template. Cisco's [server guide](https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Server-Mgmt/6-0/b_cisco_ucs_manager_server_mgmt_guide_6_0/m-service-profiles.html) says that a bound profile can only be changed through its template. An exception for one server therefore has a price: you unbind the profile, and from then on it is managed alone.

> **Exam trap.** "Initial" doesn't mean "not bound". A profile created from an initial template is bound, can't be edited directly, and still doesn't receive the changes.

<!-- section: limits-of-updating | objectives: 4.2.1 -->
## What an updating template doesn't do

**It doesn't renumber servers.** If you replace the UUID, MAC or WWPN pool in an updating template, UCS Manager keeps the addresses already assigned. Each profile, vNIC or vHBA needs its own *Reset* action. This protects zoning, LUN masking and licenses tied to an address. It also means that a renumbering project can't be planned as "one change in the template".

**It doesn't choose the moment.** Some changes restart the server. The guide warns that UCS Manager reboots the server when binding a vNIC or a vHBA to a template reconfigures it. The **maintenance policy** in the profile decides when a disruptive change is applied:

| Maintenance policy | Requirement it meets | Danger |
| --- | --- | --- |
| Immediate | Laboratory, servers without users | All bound servers can restart together |
| User acknowledgment | "Nobody restarts a server without approval" | Pending changes pile up if nobody approves them |
| Scheduled window | "Only on Sunday between 02:00 and 05:00" | Changes wait for the window |

An updating template and a maintenance policy are one design decision, not two. Choose the maintenance policy **before** the first change.

The [*On Next Boot*](https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Admin-Management/6-0/b_cisco_ucs_admin_mgmt_guide_6_0/m-deferred-deployments-of-service-profile-updates.html) option, added to one of the last two, applies the pending changes when the server is restarted from its operating system. A software-only restart, such as ESXi Quick Boot, doesn't. Some actions are never deferred: the first association, the final disassociation, a server reset.

**It isn't the only way to reach every server.** The same guide lists a change to a policy included in a profile among the changes to deploy. An edit inside a **shared policy** therefore reaches every profile that uses it, even with an initial template.

**It doesn't test.** Nothing separates a pilot from production inside one template. If a stem asks for a trial on five servers, plan a second template for those five, with the same policies. Change it first, then change the main one.

<!-- section: vnic-templates | objectives: 4.2.2 -->
## vNIC templates: one role, one fabric

A vNIC template describes one network role on one fabric: VLANs, MTU, MAC pool, QoS policy, network control policy, and fabric failover if it is used. Service profiles, or the LAN connectivity policy that they share, then create their vNICs from it.

A [LAN connectivity policy](https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Network-Mgmt/6-0/b_UCSM_Network_Mgmt_Guide_6_0/b_UCSM_Network_Mgmt_Guide_chapter_01010.html) excludes local vNICs: including it in a profile erases the existing ones, and deleting it deletes the vNICs of every profile that uses it.

**How many templates?** Count the roles, then multiply by the fabrics. A hypervisor with management, vMotion and data vNICs on both fabrics needs 3 × 2 = 6 templates, whatever the number of servers.

**Keep both fabrics equal.** The usual failure isn't a missing template. It is a VLAN added on fabric A and forgotten on fabric B: nobody sees it until a virtual machine moves to the other uplink. A **redundancy pair** removes this risk. The *primary* template gives its shared settings to the *secondary* one:

| Copied from the primary | Kept separate |
| --- | --- |
| VLANs, MTU, template type | Fabric ID (always the opposite one) |
| Network control, QoS and connection policies | MAC pool |
| Statistics threshold policy | Pin group, CDN source, description |

Since a pair shares its VLANs, it doesn't suit iSCSI with one VLAN per fabric: use two templates without redundancy. A change of the **native** VLAN interrupts the port for 20 to 40 seconds.

With pairs, the hypervisor above still has 6 templates, but a new VLAN is typed 3 times at most, once per role, and never twice for the same role.

**Pair or failover?** Fabric failover protects one vNIC (chapter 23). A pair creates two vNICs that the host uses together. "The hypervisor uses both fabrics, with identical VLANs" calls for a pair without failover. "The system sees one interface" calls for one template with failover, and only in Ethernet end-host mode.

> **Exam trap.** A redundancy pair synchronizes **templates**, and gives two vNICs on two fabrics. The host still needs teaming to use the second one when the first fails.

<!-- section: vhba-templates | objectives: 4.2.3 -->
## vHBA templates: SAN A and SAN B stay separate

A vHBA template holds the fabric, one VSAN, the WWPN pool, the QoS policy and the maximum data field size. It behaves like a vNIC template for initial and updating, with three design differences:

1. **There is no fabric failover.** Two templates, one per fabric, with multipathing in the host, are the minimum for redundancy.
2. **The two sides must differ.** SAN A and SAN B normally have different VSANs, so copying the VSAN from one to the other isn't a goal. Compare this with vNICs, where equal VLANs are the goal.
3. **The pool carries meaning.** One WWPN pool per fabric lets an administrator read the fabric in the address, and makes zoning lists easy to check.

A change of VSAN in an updating vHBA template cuts every bound server from its storage on that fabric, if the zoning isn't ready. Change one fabric, check the paths on the hosts, then change the other. Two separate templates make this order possible.

If the design uses a **SAN connectivity policy**, the same rules apply as for the LAN one: the vHBAs come from the policy, and local vHBAs are erased. The [storage guide](https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Storage-Mgmt/4-3/b_ucsm_gui_storage_management_guide_4_3/m_gui_storage-related_policies.html) adds a useful separation of duties: creating the policy needs a storage or server privilege, while a compute administrator can only use it. A vNIC or a vHBA can't be bound to its own template while the service profile is bound to a service profile template: make the change in that template.

<!-- section: template-chain | objectives: 4.2.1, 4.2.2, 4.2.3 -->
## The chain is as strong as its weakest type

A server depends on several levels of template. A change travels only through updating levels.

```text
vNIC template  ->  LAN connectivity policy or  ->  service profile
                   service profile template

Edit the VLANs in the vNIC template:
  vNIC template updating   -> the vNICs change
  vNIC template initial    -> the vNICs keep the old VLANs, even if the
                              service profile template is updating
```

So "we use an updating service profile template" doesn't answer the question "will the new VLAN reach every server?". Ask for the type of the vNIC template.

| Requirement in the stem | Choice |
| --- | --- |
| Same VLAN change on all hosts, one edit | Updating vNIC templates |
| VLANs always equal on both fabrics | Redundancy pair |
| Delivered servers are frozen by contract | Initial templates at every level, and policies that no other server uses |
| Common standard, but no surprise restart | Updating, with user acknowledgment or a schedule |
| One server that will never have a twin | A profile without a template |
| New addresses on existing servers | *Reset* on each object, planned with the zoning |

<!-- section: intersight-templates | objectives: 4.2.1, 4.2.2, 4.2.3 -->
## The Intersight equivalent

A new design should plan for Intersight, since UCS Manager leaves sale on 2027-12-31. The three templates exist there, but the behavior isn't a copy.

| Question | UCS Manager | Intersight |
| --- | --- | --- |
| Which types? | Initial and updating | No such choice: a derived profile is synchronized with its template while it is attached |
| How to freeze a server? | Initial template | **Detach** the profile. It can be attached again, and the template then replaces its settings |
| Does a change reach the server? | Yes, under the maintenance policy | Not alone: the profile shows changes that are not deployed, and someone deploys it |
| When does the server restart? | Maintenance policy | When the deployed change is activated, at once or at the next reboot |
| Exception on one vNIC | Unbind it | **Override**, if the template allows it for that property |

An overridden property no longer follows the template, while the other properties of the same vNIC still do. Failover can't be overridden. The override option can't be disabled while a property is overridden: detach the vNIC first. If the MAC pool has too few free addresses, derived vNICs become *Out of Sync*. Identifiers are kept as a **best effort** when a policy, a profile or a template changes, and new pools without common addresses change them all. See the [server profiles](https://intersight.com/help/saas/configure/servers) and [managed mode](https://intersight.com/help/saas/resources/cisco_intersight_managed_mode_configuration) pages.

Three limits affect sizing. A template gives at most **400** profiles, at most **100** in one action, and a policy with a static address can't be attached to it. For 900 identical servers, plan 3 templates (400 + 400 + 100) and 4 + 4 + 1 = 9 derive actions. Those 3 templates should share the same policies, so that a common change is still made once, in the policy.

> **Exam trap.** In Intersight, "synchronized with the template" and "running on the server" are two different states. A template edit without a deployment changes no server.

<!-- section: worked-example | objectives: 4.2.1, 4.2.2, 4.2.3 -->
## Worked example: 96 hosts and 4 frozen servers

A bank runs one UCS Manager domain.

```text
R1  96 hypervisors get a new VLAN each month, on both fabrics, with one
    edit per role and no work per server
R2  No server restarts without the approval of the operations team
R3  4 database servers are certified by a vendor. A change of the common
    standard must not reach them
R4  Hypervisors: management, vMotion and data vNICs on both fabrics,
    one vHBA per fabric
```

| Option | Result |
| --- | --- |
| A. Updating service profile template, initial vNIC templates, user acknowledgment | Fails R1: existing vNICs keep the old VLANs |
| B. Updating templates everywhere, maintenance policy Immediate | Fails R2 |
| C. Initial templates everywhere | Fails R1: 96 profiles to unbind and bind again |
| D. One updating chain for the 100 servers, user acknowledgment | Fails R3: the standard also reaches the database servers |
| E. **Hypervisors: updating chain, vNIC templates in pairs, user acknowledgment. Databases: their own initial templates and their own policies** | Meets all |

**Count the objects of option E for the hypervisors.**

```text
vNIC templates   3 roles x 2 fabrics = 6, that is 3 pairs
vHBA templates   1 x 2 fabrics       = 2
MAC addresses    96 x 6              = 576
WWPN             96 x 2              = 192, that is 96 per fabric
```

The monthly VLAN of the data role is one edit, in the primary data template.

**What remains exposed.** A wrong edit now reaches 96 hosts. User acknowledgment protects against restarts, but don't count on it to stop a wrong VLAN list: the bank adds a pilot template with 4 hypervisors, and changes it first. The database servers drift on purpose. Someone must own that exception, with a date to review it.

**In Intersight**, the same design uses one template for the hypervisors and four detached profiles for the databases. R2 is then met by the deployment and activation steps, which the operations team performs.

<!-- section: key-points -->
## Key points

- Initial: a copy at creation. Updating: every later change follows. In both cases, a bound profile is edited only through its template.
- An updating template needs a maintenance policy: user acknowledgment or a schedule in production.
- Addresses never follow a new pool. Reset each profile, vNIC or vHBA.
- vNIC templates: one per role and fabric. A redundancy pair keeps the VLANs equal on both fabrics.
- vHBA templates: one per fabric, different VSANs, one WWPN pool each, no failover.
- A change stops at the first initial template of the chain.
- Pilot group: separate templates. Frozen servers: separate policies too, since an edit inside a shared policy reaches every profile.
- Intersight: derived profiles follow while attached, then must be deployed. Detach to freeze, override for one property. At most 400 profiles per template, 100 per action.
