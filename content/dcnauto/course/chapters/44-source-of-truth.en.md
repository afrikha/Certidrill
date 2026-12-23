Topic 4.5 asks you to integrate an automation solution with a network source of truth. The topic names no product. The skill is to know which system holds the intent, how the automation reads it, and what to do when the network differs. The examples use NetBox, `cisco.nxos` and pyATS. The outputs show sample data.

<!-- section: role-boundaries | objectives: 4.5.1 -->
## Intent, state and ownership in a data center

A **source of truth** stores the state that you want. The switches and the controllers show the state that you have. Monitoring, telemetry and `show` commands belong to the second group, even when their data is excellent.

In a data center, the difficult question isn't "do we have a source of truth?" but "which one owns this field?". Several systems store intent:

| Data | Usual owner | Who reads it |
| --- | --- | --- |
| Racks, devices, cabling, serial numbers, management addresses | NetBox or Nautobot | Inventories, POAP, testbeds |
| Prefixes, VLAN IDs, VNIs, VRFs, AS numbers | NetBox or Nautobot | Templates, Ansible, Terraform |
| Configuration of the switches in a fabric managed by Nexus Dashboard | Nexus Dashboard | Its own compliance check and deployment |
| Tenants, bridge domains, EPGs, contracts | The APIC runs them; the definition is in Git or in the source of truth | `cisco.aci`, the `aci` provider |
| Templates, playbooks, plans | Git | The pipeline |
| Passwords and API tokens | A secret manager | The pipeline, at run time |

Two rules prevent most incidents:

1. **One owner for each field.** Other systems may copy it, but they never edit it.
2. **One writer for each device.** If Nexus Dashboard manages a fabric, automation changes the fabric through Nexus Dashboard, not with `cisco.nxos` on the switches.

> **Exam trap.** A nightly backup of the running configurations isn't a source of truth. After a manual error, the backup contains the error, and a comparison with it finds nothing wrong.

<!-- section: inventory | objectives: 4.5.1 -->
## Step 1: the inventory comes from the source of truth

A static inventory becomes wrong with the first switch that someone adds or removes. The `netbox.netbox.nb_inventory` plugin asks NetBox at each run:

```yaml
plugin: netbox.netbox.nb_inventory
api_endpoint: https://netbox.example.com
token:
  type: Bearer
  value: "{{ lookup('ansible.builtin.env', 'NETBOX_TOKEN') }}"
plurals: false
group_by:
  - platform
  - role
query_filters:
  - site: dc1
device_query_filters:
  - status: active
  - has_primary_ip: 'true'
```

The `plugin` key tells Ansible that this file is a query, not a list of hosts. `ansible-inventory -i netbox.yml --graph` shows the result:

```text
@all:
  |--@ungrouped:
  |--@platform_nxos:
  |  |--N9K-1
  |  |--N9K-2
  |  |--N9K-S1
  |--@role_leaf:
  |  |--N9K-1
  |  |--N9K-2
  |--@role_spine:
  |  |--N9K-S1
```

The groups come from the slugs in NetBox. `ansible_host` comes from the primary IP address. The connection settings don't come from NetBox: put them once in `group_vars/platform_nxos.yml`.

```yaml
ansible_connection: ansible.netcommon.network_cli
ansible_network_os: cisco.nxos.nxos
```

With `plurals: false`, the group is `role_leaf`. With the default, `true`, the keys and the group names use the plural forms: `role` becomes `device_roles`, the group becomes `device_roles_leaf`, and the key `role` in `group_by` is refused. The plugin can also keep the answers in a cache, which is off by default: with a cache, a new switch appears only when the cache expires. A play that targets the wrong form ends with `skipping: no hosts matched`, without a failure.

> **Exam trap.** A switch in NetBox with the status `planned`, or without a primary IP address, isn't in this inventory. The playbook is green and the switch isn't configured. Look at the filters before you look at the playbook.

<!-- section: render-deploy | objectives: 4.5.1 -->
## Step 2: read the intent, build the data, deploy

The playbook reads the VLANs of the fabric and gives them to a resource module. Nobody types a VLAN in the playbook.

```yaml
- name: Push the VLANs of the source of truth to the leaf switches
  hosts: role_leaf
  gather_facts: false
  vars:
    sot_vlans: "{{ query('netbox.netbox.nb_lookup', 'vlans', api_filter='group=dc1-fabric status=active') | map(attribute='value') }}"
  tasks:
    - name: Build the resource module data
      ansible.builtin.set_fact:
        intended: "{{ intended | default([]) + [{'vlan_id': item.vid, 'name': item.name}] }}"
      loop: "{{ sot_vlans }}"
      loop_control:
        label: "{{ item.vid }}"

    - name: Render the commands without a device
      cisco.nxos.nxos_vlans:
        config: "{{ intended }}"
        state: rendered
      register: out

    - name: Show them
      ansible.builtin.debug:
        var: out.rendered
```

The lookup reads the address and the token from the environment variables `NETBOX_API` and `NETBOX_TOKEN`. The result, for each leaf:

```text
    "out.rendered": [
        "vlan 10",
        "name WEB",
        "vlan 20",
        "name APP",
        "vlan 30",
        "name STORAGE"
    ]
```

VLAN 99 has the status `deprecated` in NetBox, so the filter removed it. `state: rendered` only writes the commands, which is useful in a merge request. To deploy, change the state:

| State | Effect on a VLAN that exists on the switch but not in the source of truth |
| --- | --- |
| `merged` | It stays: the source of truth adds, but never removes |
| `replaced` | It stays: only the VLANs in the data are corrected. In these VLANs, an attribute missing from the data, for example a VNI added by hand, is removed, whereas `merged` leaves it |
| `overridden` | It is removed: the switch becomes equal to the source of truth |

`overridden` is the complete integration, and also the most dangerous. The module refuses an empty `config`, but not a list that is **too short**: if a wrong filter or a page that wasn't read hides half of the VLANs, that half is removed. Stop the run if the list is much smaller than usual, and use check mode first. Reading needs few rights: give the pipeline a token that can't write. The module documentation warns that this state affects all the VLANs of the device, VLAN 1 included.

> **Exam trap.** A VLAN was deleted from NetBox and the playbook ran, but the VLAN is still on the switches. The play uses `merged`. The API, the token and the inventory work correctly.

<!-- section: reconcile | objectives: 4.5.1 -->
## Step 3: compare the network with the intent

A change made by hand on a switch creates no event in the source of truth. Only a comparison finds it. This script compares NetBox with `show vlan`:

```python
import os

import requests
from genie.testbed import load

IGNORED = {1}  # default VLAN: always on the switch, not modeled in the source of truth


def intended(url, token):
    """VLANs that the source of truth wants in the fabric: {vid: name}."""
    vlans = {}
    url = f"{url}/api/ipam/vlans/?group=dc1-fabric&status=active"
    while url:
        reply = requests.get(url, headers={"Authorization": f"Bearer {token}"}, timeout=10)
        reply.raise_for_status()
        page = reply.json()
        vlans.update({vlan["vid"]: vlan["name"] for vlan in page["results"]})
        url = page["next"]
    return vlans


def actual(device):
    """VLANs that the switch runs now: {vid: name}."""
    vlans = device.parse("show vlan")["vlans"]
    return {int(vid): data["name"] for vid, data in vlans.items()}


want = intended(os.environ["NETBOX_URL"], os.environ["NETBOX_TOKEN"])
device = load("testbed.yaml").devices["N9K-1"]
device.connect(log_stdout=False)
have = {vid: name for vid, name in actual(device).items() if vid not in IGNORED}

print("missing:   ", sorted(want.keys() - have.keys()))
print("unexpected:", sorted(have.keys() - want.keys()))
print("different: ", sorted(vid for vid in want.keys() & have.keys() if want[vid] != have[vid]))
```

```text
missing:    [30]
unexpected: [77]
different:  [20]
```

Two details matter. The `while` loop follows `next`, because NetBox returns 50 objects per page by default. And the keys have different types: NetBox returns `vid` as a number, the parser returns the VLAN ID as a string. Without `int(vid)`, every VLAN would be both missing and unexpected.

Each result needs a decision:

| Result | Usual action |
| --- | --- |
| Missing | Deploy: the intent wins |
| Unexpected | Find out why it exists. Then remove it, or add it to the source of truth **through a reviewed change** |
| Different | Correct the switch, or correct the source of truth if the design changed |

> **Exam trap.** A script that writes every difference back into the source of truth ends with a perfect match, and with no source of truth. The network now defines the intent.

<!-- section: controllers | objectives: 4.5.1 -->
## Controllers that hold their own intent

Nexus Dashboard stores the expected configuration of each switch of a fabric, and its **Configuration Compliance** compares it with the running configuration.

| Event | What Nexus Dashboard does |
| --- | --- |
| The running configuration conflicts with the intent | It marks the switch **Out-of-Sync** |
| Default handling of a manual change | It prepares pending commands that remove the change; you deploy them |
| Reconciliation | It keeps a supported manual change by adding it to the intent; only for Data Center VXLAN EVPN fabrics |
| Timing | A periodic check every 24 hours by default, or on demand with a resynchronization |

Cisco describes Nexus Dashboard as the single source of truth of the fabric. If you also use NetBox, define a direction: NetBox owns the VLAN, VNI and address plan, the automation creates the networks through Nexus Dashboard, and Nexus Dashboard owns the generated switch configuration.

ACI follows the same pattern: the APIC enforces the policy, and Terraform or Ansible brings the policy from the source of truth. Remember the mapping of network-centric mode: one VLAN in the source of truth gives one bridge domain and one EPG.

Nautobot offers a similar comparison for switches without a controller. Its Golden Config app has four parts: configuration backup, source of truth aggregation, intended configuration and configuration compliance.

> **Exam tip.** If an exhibit shows a fabric managed by Nexus Dashboard and a playbook with `cisco.nxos` that writes to its leaf switches, the problem is the second writer. The next compliance check marks the switches Out-of-Sync.

<!-- section: pipeline | objectives: 4.5.1 -->
## Put the loop in a pipeline

1. A change of intent is approved in the source of truth or in Git.
2. An event (a webhook) or a schedule starts the pipeline. The webhook describes one changed object: use it as a signal, then read the complete list, because an `overridden` task fed with this object alone would remove the other VLANs.
3. The pipeline reads the intent, renders the configuration and shows the difference.
4. It tests in a simulated topology, then deploys to production.
5. It validates with pyATS. The expected values come from the source of truth, not from the state after the change.
6. A scheduled job repeats the comparison, because manual changes start no pipeline.

pyATS can also take its device list from the same place: `pyats create testbed netbox --netbox-url=<url> --user-token=<token> --output=testbed.yaml`. In version 26.11, this command sends the token in the older `Token` form, so check that your NetBox still accepts it.

If the source of truth is unavailable, the pipeline must stop. Continuing with an old copy, or with an empty list, is worse than a delay.

<!-- section: key-points -->
## Key points

- The source of truth holds the intent; switches, telemetry and backups show the state.
- One owner for each field, one writer for each device.
- Integration: dynamic inventory, intent read through the API, rendering, deployment, validation, scheduled comparison.
- Filters on status and primary IP address decide which switches are configured; `no hosts matched` isn't a failure.
- `merged` and `replaced` leave extra VLANs; `overridden` removes them, so protect it against an incomplete list.
- Drift is found by comparison, then decided by a person or a rule, never copied back automatically.
- Nexus Dashboard compares its own intent with the switches: In-Sync, Out-of-Sync, pending commands.
