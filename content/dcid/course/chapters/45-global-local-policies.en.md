Three sites, three Cisco UCS domains, three administrators, and one security rule that must be the same everywhere. Should each site configure it, or should one place decide for all? In Cisco UCS, the answer has two words: **local** policies belong to one domain in UCS Manager, **global** policies belong to Cisco UCS Central. This chapter covers objective 4.2.4: what each choice gives, who can refer to what, what happens when the center disappears, and the Intersight equivalent. Templates are in chapter 44.

<!-- section: local-or-global | objectives: 4.2.4 -->
## Two owners

UCS Manager manages one domain: a pair of fabric interconnects and its servers. UCS Central manages many registered domains. It [doesn't replace UCS Manager](https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-central/GUI-User-Guides/User-Guide/2-1/b_UCSC_User_gui-Guide_2-1/m_ucscentral_intro.html), and it doesn't reduce its local functions.

| | Local policy | Global policy |
| --- | --- | --- |
| Created and changed in | UCS Manager of the domain | UCS Central only |
| Seen in the domain | Editable | Read-only copy |
| Reach of one change | One domain | Every profile and template that uses it, in every domain |
| Requirement it meets | Autonomy of a site, an exception, a single domain | One standard, one edit, proof that the sites are equal |
| Cost | The same work in each domain, and drift between them | A platform to run, registration, naming rules, and central approval |
| Typical failure | Site 3 was forgotten | A mistake reaches all the sites |

With **one domain**, global policies bring a second tool and no benefit. The question starts at two domains.

> **Exam trap.** "Global" doesn't mean "applies to the whole domain". UCS Manager also has a tab named *Global Policies* for the equipment of a domain. In this objective, global means **defined in UCS Central for several domains**.

<!-- section: who-can-reference | objectives: 4.2.4 -->
## Who can use what

Service profiles are local or global too, and this limits the choice of policies. Cisco's [operations guide](https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-central/GUI-User-Guides/Operations/b_UCSC_Ops_Guide/b_UCSC_Ops_Guide_chapter_0111.html) gives the rule:

| Service profile | Local pools, policies, templates | Global pools, policies, templates | Can run on |
| --- | --- | --- | --- |
| Local, created in UCS Manager | Yes | Yes | Servers of its domain |
| Global, created in UCS Central | **No** | Yes | Servers of any registered domain |

Two design results follow.

- **"Same BIOS policy everywhere, but the sites keep their own profiles"**: local service profiles that refer to global policies. This is the lightest step toward a standard, and it leaves the daily work to each site.
- **"A server of site A must restart on a spare of site B"**: a global service profile, with global ID pools. A local profile never leaves its domain, even if all its policies are global.

**Names decide too.** A local and a global object can't have the same name at the same level of the organization tree. For a local profile, UCS Manager searches the local organization and its parents first, then the global organization and its parents, then the default objects. A global profile searches global objects only. A forgotten local pool named `MAC-A` can therefore feed servers that were meant to use the global one. The guide advises a prefix such as `G-` for every global object, above all when existing domains join UCS Central.

**Turning a local policy into a global one** is possible. If the two are identical, running servers aren't disturbed. If they differ, the profile is associated again: a disruption, immediate or after user acknowledgment, according to the maintenance policy. Test with one profile that carries no production.

<!-- section: resolution-control | objectives: 4.2.4 -->
## Policy resolution control: the choice per category

Service profile policies are chosen by reference. The **operational** policies of a domain work in another way. When a domain is registered, its administrator sets, category by category, whether the domain follows UCS Manager (local) or UCS Central (global):

| Category (extract) | Good reason for global | Good reason for local |
| --- | --- | --- |
| Time zone and NTP, DNS | Same log times everywhere | Sites in different time zones |
| User management | One directory, one set of roles | A site run by another company |
| Infrastructure firmware | Same release in all domains | Each site has its own maintenance window |
| Backup and export | Proof that every domain is saved | A local storage rule |
| Power, equipment | Same behavior after a failure | Different power supply in one site |

The [guide of UCS Central 2.0](https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-central/GUI-User-Guides/Getting-Started/2-0/b_CiscoUCSCentral_Getting_Started_Guide-2-0/b_CiscoUCSCentral_Getting_Started_Guide-2-0_chapter_0100.html) gives **global** as the default, except for the infrastructure and catalog firmware. So check every category; don't assume that a domain keeps its own policies.

The choice is made for each domain and each category. A mixed design is normal: users and backups global, firmware local.

These policies are defined on **domain groups**. A domain takes the policies of its group, and a tree of groups, with up to five levels of subgroups, holds the exceptions. A new domain stays among the *ungrouped* domains until someone assigns it, unless a [qualification policy](https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-central/GUI-User-Guides/User-Guide/2-1/b_UCSC_User_gui-Guide_2-1/ucs-domainmanagement.html) places it in a group automatically, by owner, site or IP address. Don't confuse the two trees:

| Tree | Holds | Example of a level |
| --- | --- | --- |
| Domain groups | Domains, with their operational policies and global VLANs | Europe, then Lyon |
| Organizations | Service profiles, templates, pools and policies | Finance, then Test |

> **Exam trap.** A domain inherits the policies of a domain group **as soon as it joins**. For a domain in production, Cisco's [guide](https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-central/GUI-User-Guides/Getting-Started/2-0/b_CiscoUCSCentral_Getting_Started_Guide-2-0/b_CiscoUCSCentral_Getting_Started_Guide-2-0_chapter_0100.html) says to set the resolution to local first, then join the group. Categories become global later, one at a time.

<!-- section: global-vlans | objectives: 4.2.4 -->
## One template, different VLAN IDs

Standard servers rarely sit on identical networks. The application VLAN can be 110 in one site and 210 in another. A global VLAN is attached to a domain group, so the same **name** can exist with several IDs:

```text
Name    Domain group   VLAN ID
G-App   Lyon           110
G-App   Madrid         210
G-App   Milan          310
```

A single global vNIC template refers to `G-App`. The server receives the ID of the domain where the profile is deployed. Without this feature, the design would need one template per site.

The limit is on the network side: a virtual machine or a server that keeps its IP address needs the same subnet in the other site. Two different VLAN IDs with one name don't extend a network (chapter 110).

<!-- section: dependency | objectives: 4.2.4 -->
## What if UCS Central is lost?

Centralization creates a dependency. Know its shape before you accept it.

| Event | Effect | Design answer |
| --- | --- | --- |
| UCS Central can't be reached | New global changes don't resolve to the domain, and global pools give no new identity. UCS Manager still manages its domain | Protect and back up UCS Central. Register it by name, not by IP address, so that it can move |
| The domain is put in the [suspended state](https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Server-Mgmt/4-3/b_cisco_ucs_manager_server_mgmt_guide_4_3/m_gui_registering_ucs_domains_with_ucsc_4_3.html) | Global policies return to their local counterparts. Profiles keep their identities, but new ones can't use the global pools | Keep correct local policies under the global ones |
| A disruptive change waits for approval | With a global maintenance policy, the approval is given in **UCS Central**, not in UCS Manager | Give the site operators an account there |
| The domain is unregistered | With *Localize Global*, global policies and profiles become local, and stay local after a new registration. With *Deep Remove Global*, the global policies are removed: the profiles fall back on the local default ones and the servers restart, or the association fails | Not a repair method: Cisco asks to contact support first in production |
| Global policy with a mistake | Every domain receives it | User acknowledgment, and a pilot domain group |

A requirement such as "each site must be able to create new servers when the link to headquarters is down" is an argument for **local** pools at that site.

<!-- section: intersight-equivalent | objectives: 4.2.4 -->
## The Intersight equivalent

In Intersight, a policy never belongs to a domain. All the domains claimed in an account can use the same policies. The words local and global lose their UCS Central meaning, and the frontier becomes the **organization**:

| UCS Central design | Intersight design |
| --- | --- |
| Global policy | Policy in a **source** organization, shared with others |
| Local policy | Policy in the site's own organization |
| Site can use the standard, but not edit it | Role with write access to its organization, and read access to the source |
| Change reaches every domain | Every deployed profile that uses the policy or the shared template shows pending changes. Each one must then be deployed |

[Sharing between organizations](https://intersight.com/help/saas/resources/config_sharing_across_orgs) covers policies, pools, profiles and templates, but not resource pools. Two rules can break a design:

- A profile can only be assigned to a server of **its own** organization, and it can't move to another one. "One organization per site" therefore forbids moving a profile between sites. If mobility is required, put the servers of both sites in one organization.
- A user without read access to the source organization sees profiles whose policies are hidden. Give read access with the sharing.

A new design should use this model: UCS Manager leaves sale on 2027-12-31, and UCS Central exists only to manage UCS Manager domains.

<!-- section: decision-and-example | objectives: 4.2.4 -->
## Worked example: a retailer with three domains

Lyon, Madrid and Milan each have one existing UCS Manager domain with 40 servers.

```text
R1  BIOS, boot and maintenance policies are equal in the three domains,
    and a change is made once
R2  A server profile of one site can be started on a spare in another
R3  The application VLAN is 110 in Lyon, 210 in Madrid, 310 in Milan
R4  Milan keeps its own power policy, set by its local team
R5  No server restarts without approval
```

| Option | Result |
| --- | --- |
| A. Local policies, exported and imported by script in each domain | Fails R1, three changes. Fails R2, local profiles |
| B. Local service profiles that refer to global policies | Meets R1. Fails R2: these profiles stay in their domain |
| C. Global service profiles, every category resolved globally in the three domains | Fails R4 |
| D. **Global template, global pools, `G-App` in three domain groups, the power category local in Milan, global maintenance policy with user acknowledgment** | Meets all |

**Size the global pool.** With 4 vNICs per profile, 3 × 40 × 4 = **480** MAC addresses come from one place, so two domains can't give out the same address. With local pools, the design would need three separate blocks and a register to prove that they don't overlap.

**Order of work.** Register the domains with resolution set to local. Create the global objects with the `G-` prefix. Test on one spare server per site. Then switch the categories, one at a time, and leave power local in Milan.

**What the design doesn't solve.** R2 moves the identity of a server. It doesn't bring its boot LUN to the other site, nor its subnet. Storage replication and network extension are separate decisions (chapters 110 and 112).

**If the company moves to Intersight**, options B and D change shape: one source organization for the standard, and the 120 servers in **one** other organization, because R2 forbids one organization per site. The autonomy of Milan then rests on its own power policy and on roles, not on a separate organization.

<!-- section: key-points -->
## Key points

- Local: created in UCS Manager, one domain, autonomy. Global: created in UCS Central, read-only in the domains, one change for all.
- A local service profile can use local and global objects. A global one uses only global objects, and can run in any registered domain.
- Same name at the same level: conflict, and the local object is preferred. Prefix the global names.
- Resolution control is set per domain and per category. Set it to local before a production domain joins a domain group.
- Global VLANs: one name, one ID per domain group, one template.
- Without UCS Central, no new global change and no new global identity. Unregistering isn't a repair.
- Intersight: policies are shared between organizations with read access, a change must be deployed, and a profile stays in its organization.
