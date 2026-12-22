With `cisco.nxos`, one task acts on many switches. With a controller, the target is one API: the playbook describes objects of the fabric, and the controller programs the switches. Topic 2.3 expects you to construct such a playbook for the APIC with `cisco.aci`, and to choose the right collection for Cisco Nexus Dashboard. This chapter uses `cisco.aci` 3.0.0 and assumes the network-centric model (one VLAN, one bridge domain, one endpoint group).

<!-- section: apic-access | objectives: 2.3.2 -->
## Reaching the APIC

The APIC is not a host that Ansible logs in to. The modules run on the control node and send REST calls. There are two ways to organize this.

| | Local execution | HTTPAPI connection |
| --- | --- | --- |
| Play header | `hosts: localhost` with `connection: local`, or `delegate_to: localhost` | `hosts: apic` with `ansible_connection: ansible.netcommon.httpapi` |
| Extra setting | None | `ansible_network_os: cisco.aci.aci` |
| Credentials | Arguments of each module, `module_defaults`, or variables such as `ACI_HOST` and `ACI_PASSWORD` | Inventory variables |
| Logins with a password | One per task | One session, reused by all tasks |
| Several APICs | One `host` | Comma-separated list in `ansible_host`, tried in order |

An inventory for the second method:

```yaml
apic:
  hosts:
    fabric1:
      ansible_host: 192.0.2.101,192.0.2.102,192.0.2.103
  vars:
    ansible_connection: ansible.netcommon.httpapi
    ansible_network_os: cisco.aci.aci
    ansible_httpapi_use_ssl: true
    ansible_httpapi_validate_certs: true
    ansible_user: automation
    ansible_password: "{{ vault_apic_password }}"
```

The other choice is the credential type:

| Credential | Arguments | Behavior |
| --- | --- | --- |
| Password | `username`, `password` | Login request first, then a token. Many tasks mean many logins, and the APIC limits their rate |
| Certificate signature | `username`, `private_key`, `certificate_name` | No login: each request is signed. The X.509 certificate is attached to the APIC user beforehand |

If both are given, `private_key` wins over `password`. `validate_certs` and `use_ssl` default to `true`, `username` to `admin`.

> **Exam tip.** "The playbook with hundreds of tasks is slow and some logins are refused" has two good answers: signature-based authentication, or the HTTPAPI connection, which keeps one session. A longer `timeout` is not one of them.

<!-- section: object-order | objectives: 2.3.2 -->
## From the object tree to the task order

Each module manages one class of the ACI object model. Its arguments name the object and its parents.

| Object | Module | Class |
| --- | --- | --- |
| Tenant | `aci_tenant` | `fvTenant` |
| VRF | `aci_vrf` | `fvCtx` |
| Bridge domain, its gateway | `aci_bd`, `aci_bd_subnet` | `fvBD`, `fvSubnet` |
| Application profile | `aci_ap` | `fvAp` |
| Endpoint group | `aci_epg` | `fvAEPg` |
| Domain attached to the EPG | `aci_epg_to_domain` | `fvRsDomAtt` |
| Static port of the EPG | `aci_static_binding_to_epg` | `fvRsPathAtt` |
| Contract used by the EPG | `aci_epg_to_contract` | `fvRsCons`, `fvRsProv` |
| Any other object | `aci_rest` | Any |

Ansible does not compute dependencies: tasks run as written. Create parents before children, and targets before the relations that point to them. Deletion goes the other way. An object exists only below its parent, so a deleted tenant takes its VRFs, bridge domains and EPGs with it.

<!-- section: apic-playbook | objectives: 2.3.2 -->
## A complete playbook for network-centric VLANs

`module_defaults` with the action group `group/cisco.aci.all` avoids repeating the credentials in every task.

```yaml
- name: VLANs 110 and 120 on the ACI fabric
  hosts: localhost
  connection: local
  gather_facts: false
  module_defaults:
    group/cisco.aci.all:
      host: "{{ apic_host }}"
      username: "{{ apic_user }}"
      password: "{{ vault_apic_password }}"
  vars:
    segments:
      - {vlan: 110, gateway: 10.1.110.1}
      - {vlan: 120, gateway: 10.1.120.1}
  tasks:
    - name: Tenant
      cisco.aci.aci_tenant:
        tenant: PROD

    - name: VRF
      cisco.aci.aci_vrf:
        tenant: PROD
        vrf: PROD-VRF

    - name: One bridge domain per VLAN
      cisco.aci.aci_bd:
        tenant: PROD
        vrf: PROD-VRF
        bd: "VLAN{{ item.vlan }}-BD"
        arp_flooding: true
        l2_unknown_unicast: flood
      loop: "{{ segments }}"

    - name: Gateway of the bridge domain
      cisco.aci.aci_bd_subnet:
        tenant: PROD
        bd: "VLAN{{ item.vlan }}-BD"
        gateway: "{{ item.gateway }}"
        mask: 24
        scope: public
      loop: "{{ segments }}"

    - name: Application profile
      cisco.aci.aci_ap:
        tenant: PROD
        ap: NETWORK

    - name: One EPG per VLAN
      cisco.aci.aci_epg:
        tenant: PROD
        ap: NETWORK
        epg: "VLAN{{ item.vlan }}-EPG"
        bd: "VLAN{{ item.vlan }}-BD"
      loop: "{{ segments }}"

    - name: Physical domain
      cisco.aci.aci_epg_to_domain:
        tenant: PROD
        ap: NETWORK
        epg: "VLAN{{ item.vlan }}-EPG"
        domain: PHYS-DOM
        domain_type: phys
      loop: "{{ segments }}"

    - name: Static binding on the vPC of the server
      cisco.aci.aci_static_binding_to_epg:
        tenant: PROD
        ap: NETWORK
        epg: "VLAN{{ item.vlan }}-EPG"
        interface_type: vpc
        pod_id: 1
        leafs: [101, 102]
        interface: VPC-SRV01
        encap_id: "{{ item.vlan }}"
      loop: "{{ segments }}"
```

The binding task shows what the module hides. It builds the distinguished name and the payload for you:

```text
POST /api/mo/uni/tn-PROD/ap-NETWORK/epg-VLAN110-EPG/rspathAtt-[topology/pod-1/protpaths-101-102/pathep-[VPC-SRV01]].json
```

Points that questions test in such a playbook:

- `interface_type` decides the path: `switch_port` (one leaf, `interface: "1/5"`), `port_channel` (one leaf, policy group name) or `vpc` (two leafs, policy group name).
- The domain, its VLAN pool (`aci_vlan_pool`, `aci_vlan_pool_encap_block`, `aci_domain_to_vlan_pool`) and the interface policy group must exist: this playbook only refers to them.
- `scope: public` allows an L3Out to advertise the subnet; the APIC default is `private`.
- `arp_flooding: true` and `l2_unknown_unicast: flood` reproduce a classic VLAN; the APIC defaults are no ARP flooding and hardware proxy.

<!-- section: aci-states | objectives: 2.3.2 -->
## Present, absent, query

| `state` | Action |
| --- | --- |
| `present` (default) | Creates the object, or updates the properties given in the task |
| `absent` | Deletes the object, with what is below it; `ok` if it does not exist |
| `query` | Reads one object, or all objects of the class when the name is omitted; never changes anything |

For `present`, the module reads the object, compares it with the arguments, posts only the difference and reads it again. Properties you omit are left alone. Some arguments are not properties but the **key** of the object: the gateway for a subnet, the path for a static binding. A new value there creates a second object, and the old one needs its own task with `state: absent`. Suppose that someone disabled ARP flooding on an existing bridge domain and this task runs:

```yaml
- name: Restore ARP flooding
  cisco.aci.aci_bd:
    tenant: PROD
    bd: VLAN110-BD
    arp_flooding: true
    output_level: info
```

`output_level: info` adds `previous`, `proposed` and `sent` to the result. Here `sent` contains a single property:

```json
{"fvBD": {"attributes": {"arpFlood": "yes"}}}
```

Check mode is supported. On an APIC without these objects, the complete playbook gives `ok=8 changed=8` with `--check`, without any POST, then the same recap on the real run. The next run must give `ok=8 changed=0`.

> **Exam trap.** `merged`, `replaced` and `overridden` do not exist in `cisco.aci`. There is also no purge: removing VLAN 120 from `segments` leaves its bridge domain and EPG on the APIC, and the run reports `changed=0`. To remove them, a task must name them with `state: absent`.

<!-- section: aci-rest | objectives: 2.3.2 -->
## aci_rest, when no module exists

Search for a dedicated module first: `cisco.aci` has more than 250. `aci_rest` sends any call of the APIC API, for example to a class that no module of release 3.0.0 covers. `method` defaults to `get`, `path` must end in `.json` or `.xml`, and the body goes in `content` (YAML or JSON) or in a file named by `src`.

```yaml
- name: COOP on the spines accepts authenticated messages only
  cisco.aci.aci_rest:
    method: post
    path: /api/mo/uni/fabric/pol-default.json
    content:
      coopPol:
        attributes:
          type: strict
```

| | Dedicated module | `aci_rest` |
| --- | --- | --- |
| Difference computed | By the module, before the POST | By the APIC, which answers with what it modified |
| Check mode | Accurate | Sends nothing and always reports `changed` |
| Error in a property name | Rejected by Ansible | Found by the APIC |

Do not put `status: created` in the content: the task would no longer be idempotent. The documentation recommends `status: modified`.

<!-- section: nexus-dashboard | objectives: 2.3.2 -->
## Collections for Nexus Dashboard

Nexus Dashboard is one unified product, but its functions have different collections. Choose by the object to manage.

| Requirement | Collection | `ansible_network_os` |
| --- | --- | --- |
| Tenant, VRF, bridge domain, EPG on one ACI fabric | `cisco.aci` | `cisco.aci.aci` |
| The platform itself and analysis functions: backup, site, API key, snapshot, delta analysis, compliance | `cisco.nd` | `cisco.nd.nd` |
| NX-OS fabrics managed by the Fabric Controller function (formerly NDFC, before that DCNM): fabric, switch inventory, VRF, network, interface, policy | `cisco.dcnm` | `cisco.dcnm.dcnm` |
| Schemas and templates of the Orchestrator function, across several ACI sites | `cisco.mso` | `cisco.mso.mso` |
| One NX-OS switch with no controller | `cisco.nxos` | `cisco.nxos.nxos` |

`cisco.nd` and `cisco.dcnm` work through the HTTPAPI connection. They are not part of the `ansible` package, so a new control node or CI image needs them installed; their documentation is on GitHub and Ansible Galaxy.

```bash
ansible-galaxy collection install cisco.nd cisco.dcnm
```

`cisco.dcnm` keeps the old product name, but it is the collection for the Fabric Controller function of Nexus Dashboard 4.x. Its logic differs from `cisco.aci` in three ways:

- **States** are those of resource modules: `merged` (default), `replaced`, `overridden`, `deleted` and `query`. In `dcnm_network` or `dcnm_vrf`, `overridden` removes from the fabric every network or VRF that is not listed. `replaced` also detaches a listed network from a switch that is no longer in its `attach` list; `merged` does not.
- **Scope** is a fabric: tasks name the `fabric`, and VRF and network entries carry an `attach` list with the switches.
- **Deployment** is a separate step. `deploy` defaults to `true`; with `deploy: false`, the object is saved in Nexus Dashboard but the switches do not receive it.

Two arguments cause surprises. A Layer 2 network needs `is_l2only: true` and no `vrf_name` in `dcnm_network`. In `dcnm_policy`, `create_additional_policy` defaults to `true`, so each run adds an identical policy unless you set it to `false`.

> **Exam trap.** On a fabric managed by the Fabric Controller, do not configure the VLANs of a leaf directly with `cisco.nxos`. The controller holds the intent: it reports the switch as out of sync when the change conflicts with it, and its next deployment can undo the change. With strict configuration compliance, configuration that the intent doesn't mention is also reported. Automate the controller.

<!-- section: key-points -->
## Key points

- `cisco.aci` modules run on the control node: `localhost` with module arguments, or the HTTPAPI connection with one session for the whole play.
- Certificate signature needs no login and avoids the login rate limit; `private_key` wins over `password`.
- Task order follows the tree: tenant, VRF, bridge domain, subnet, application profile, EPG, domain, static binding.
- States are `present`, `absent`, `query`. Omitted properties are untouched, and objects removed from the playbook stay.
- `sent` with `output_level: info` shows exactly what was posted.
- `aci_rest` covers objects without a module; its check mode always reports `changed`.
- `cisco.nd`: platform and analysis. `cisco.dcnm`: NX-OS fabrics of the Fabric Controller function, with `merged` to `overridden` states and `deploy`. `cisco.mso`: Orchestrator.
