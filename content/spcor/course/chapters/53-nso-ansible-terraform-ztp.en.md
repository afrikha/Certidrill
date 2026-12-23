A provider sells a Layer 3 VPN to a customer with 40 sites. The work touches 40 customer routers, 12 PE routers of two vendors, and an order system that wants to know when it is done. A new PE also waits in a carton for its first power-on. This chapter describes four answers: NSO for the service, Ansible and Terraform for configurations, and Secure ZTP for the first boot.

<!-- section: four-tools | objectives: 5.3.1, 5.5.1, 5.6.1 -->
## Four tools, four moments

| Tool | Main question | Knows about |
| --- | --- | --- |
| **Secure ZTP** | How does a new router get its first software and configuration safely? | One router, at its first boot |
| **Ansible** | How do I run the same tasks on many devices? | The tasks of a playbook |
| **Terraform** | How do I keep resources equal to a description? | The resources in its state file |
| **NSO** | How do I create, change and delete a **service** that spans many devices? | Services, devices and the link between them |

They can work together: Secure ZTP makes the router reachable, then another tool takes over.

<!-- section: nso-role | objectives: 5.3.1 -->
## The role of NSO

Cisco **Network Services Orchestrator** (NSO, written "Network Services Orchestration" in the exam topics) stands between the people or programs that ask for a service and the devices that deliver it.

- **North of NSO**: operators and systems, through the command line, a web interface, NETCONF, RESTCONF, or Java and Python programs.
- **South of NSO**: routers, switches, firewalls and controllers of several vendors, physical or virtual.

An operator enters what matters to the service: customer name, AS number, sites. NSO computes the interfaces, VRFs and BGP neighbors of every device. The same request works in the web interface and through an API, because the **service model** is written in YANG and NSO builds its interfaces from it.

A service has two parts:

| Part | Contents |
| --- | --- |
| Service model (YANG) | The inputs: name, AS number, end points |
| Mapping (template, code or both) | How the inputs become device configuration |

<!-- section: nso-components | objectives: 5.3.1 -->
## Inside NSO

| Component | Role |
| --- | --- |
| **CDB** (configuration database) | Holds the services **and a copy of the configuration of each device** |
| **Service manager** | Turns a service into device changes, for its whole life: creation, change, deletion |
| **Device manager** | Sends the changes in transactions, compares and synchronizes the configurations |
| **NED** (network element driver) | Speaks to one type of device: models its configuration in YANG and translates |

NSO talks to a device with NETCONF when it can, through its built-in client. Otherwise a NED uses the interface that the device has: a CLI NED for a command line, a generic NED for a proprietary API, or SNMP. A NED is a package with its own releases, so support for a new device type doesn't require a new NSO.

> **Exam trap.** The NED belongs to the **south** side and to a device type. The service model belongs to the service and knows no vendor syntax. A new vendor in the network calls for a NED, and possibly a wider mapping, not for a new way to order the service.

<!-- section: nso-transactions | objectives: 5.3.1 -->
## Transactions and synchronization

**All or nothing.** In our VPN, NSO changes 52 devices in one **network-wide transaction**. If one device refuses, NSO returns all of them to the previous state. No half-built VPN remains.

**Look before you act.** A **dry run** shows the exact lines that each device would receive, and sends nothing.

**Change and delete.** NSO remembers which configuration each service created. When the AS number changes, it sends only the difference. When the service is deleted, it removes what the service created, but keeps what another service still uses. Cisco names this algorithm **FASTMAP**: the developer writes only the creation.

**Out-of-band changes.** An engineer corrects a PE by hand. The device and the copy in the CDB now differ: they are *out of sync*. NSO can detect it (`check-sync`) and show the difference. Then a person decides:

| Decision | Action | Direction |
| --- | --- | --- |
| The device is right | `sync-from` | Device to CDB |
| NSO is right | `sync-to` | CDB to device: the manual change is erased |

A network-wide transaction waits for the slowest device. When many requests arrive, the optional **commit queue** sends the changes device by device in the background. The price is a delay: for a time, the view of NSO is ahead of the network, and a device that refuses its part ends out of sync.

> **Exam trap.** `sync-to` and `sync-from` are named from the point of view of NSO. For a first contact with an existing network, NSO is empty: use `sync-from`, never `sync-to`. It imports configurations, not services: these must still be created in NSO.

<!-- section: ansible | objectives: 5.5.1 -->
## Ansible: tasks in a playbook

**Ansible** runs from a **control node**. Nothing is installed on the managed device: it is **agentless**. An **inventory** lists the devices, a **playbook** in YAML lists the tasks, and each task calls a **module**.

```yaml
- name: Describe the core interfaces
  hosts: pe_routers
  gather_facts: false
  tasks:
    - name: Set the description
      cisco.iosxr.iosxr_interfaces:
        config:
          - name: GigabitEthernet0/0/0/1
            description: to P1
            enabled: true
        state: merged
```

With network devices, the module itself runs on the control node and reaches the router, most often with commands over SSH. NETCONF is possible for some modules.

A well-written task is **idempotent**. If the router already has this description, Ansible changes nothing, and a second run is harmless. The `state` of a network module says how far it goes:

| State | Effect on the interfaces |
| --- | --- |
| `merged` | Adds or changes what the task lists, leaves the rest |
| `replaced` | Replaces the configuration of the interfaces listed |
| `overridden` | Makes the whole set equal to the task: interfaces that aren't listed lose their settings |
| `deleted` | Removes the configuration |

`overridden` can cut your own access, if the management interface isn't in the list. **Check mode** simulates the run and reports what would change. A module that doesn't support it reports nothing.

By default, a task runs on all the devices before the next task starts; a play can also be divided into batches. If a task fails on a device, Ansible stops for this device only, and undoes nothing.

<!-- section: terraform | objectives: 5.5.1 -->
## Terraform: a description and a state

**Terraform** is an *infrastructure as code* tool. Files describe the **final result**, and a **provider** (a plug-in) speaks to the target: a cloud, a controller or a router. The Cisco provider for IOS XR uses gNMI by default, or NETCONF.

```text
resource "iosxr_hostname" "pe1" {
  system_network_name = "PE1-PARIS"
}
```

The work has three stages:

1. **Write** the resources, then initialize the folder (`init`), which installs the providers.
2. **Plan**: Terraform reads the current state of the objects and shows what it would create, change or destroy.
3. **Apply**: after approval, it performs the plan, in the order that the dependencies require. If it fails halfway, nothing is rolled back.

Terraform records what it manages in a **state file**. This link between each block and the real object explains two behaviors:

- A block **removed** from the files is destroyed at the next apply, because the state still knows the object.
- A change made by hand on a managed resource appears in the next plan, as a difference to correct. An object deleted by hand is created again.
- An object that is neither in the files nor in the state is ignored. To manage it, **import** it.

By default, the state is a local file. A team stores it in a shared, protected place that locks it during a run. Two copies would describe two different networks, and the state can contain secrets, even values marked *sensitive*.

> **Exam trap.** Removing a task from an Ansible playbook removes nothing from the router: ask for the state `deleted`. Removing a resource from a Terraform configuration asks for its destruction.

<!-- section: choose | objectives: 5.3.1, 5.5.1 -->
## Which one for which need

| Need | Choice | Reason |
| --- | --- | --- |
| Create, change and remove customer VPNs across vendors, from an order system | NSO | Service life cycle, network-wide transaction, API to the north |
| Collect a `show` output from 300 routers, then correct an NTP server | Ansible | Tasks in order, no agent |
| Build a cloud connection and its virtual routers, and destroy them later | Terraform | Final state, plan, destruction |
| Know which devices belong to one customer's VPN | NSO | Link between service and device configuration |
| Install a router with nobody on site | Secure ZTP | First boot, no configuration yet |

Ansible and Terraform both accept a description and both avoid useless changes. The difference is in the habit: Ansible is a list of tasks run in order, Terraform compares a description with a recorded state.

<!-- section: classic-ztp | objectives: 5.6.1 -->
## From ZTP to Secure ZTP

**Zero touch provisioning** (ZTP) configures a router without an operator. On IOS XR, a router that starts without a configuration sends a DHCP request with its serial number. The answer gives the address of a file. The router downloads it over HTTP: a configuration to apply, or a script to run. In secure mode, it ignores this file name.

This raises two questions. Is the router really ours? And is the file really from us? In a street cabinet or a rented room, somebody else could answer the DHCP request. **Secure ZTP** (SZTP, RFC 8572) answers with certificates.

IOS XR makes three validations:

| Validation | Who checks | Proof |
| --- | --- | --- |
| **Router** | The server | The router's **SUDI**: a certificate placed in its hardware by Cisco |
| **Server** | The router | The **ownership voucher**: this router belongs to this owner |
| **Artifacts** | The router | The data is signed with the **owner certificate** |

The voucher is issued by the manufacturer, for given serial numbers. It is the key piece: at its first boot, the router trusts only the manufacturer. The voucher tells it which owner to trust.

<!-- section: secure-ztp-flow | objectives: 5.6.1 -->
## The course of a Secure ZTP boot

1. The router starts, with secure mode enabled, and asks for an address by DHCP.
2. The DHCP answer contains the address of the bootstrap server, in an option reserved for Secure ZTP.
3. The router connects over HTTPS and identifies itself with its SUDI.
4. It receives the artifacts, and checks the voucher with the manufacturer's certificates that it already has.
5. The voucher contains a certificate of the owner's domain. With it, the router checks the owner certificate, then the signature of the data.
6. It processes the data. If a check fails, it applies nothing from this source and tries the next one.

The data itself, the **conveyed information**, is of two kinds:

| Kind | Contents |
| --- | --- |
| **Redirect information** | Addresses of other bootstrap servers |
| **Onboarding information** | Software image, scripts, initial configuration |

Onboarding information is processed in a fixed order: **image** (with a reboot if it changes), **pre-configuration script**, **configuration**, **post-configuration script**.

Data can also come from a USB drive, which is an *untrusted* source: its onboarding information must always be signed. In the RFC, data may be unsigned if it comes from a server that the router already trusts. The rule is then simple: trust the source or trust the signature, never neither. An untrusted server may still redirect the router, but receives no progress report. Data can be encrypted for one router, and a voucher can expire.

> **Exam trap.** HTTPS alone doesn't make a ZTP secure in this sense. Encryption protects the transfer. The voucher and the signature prove that the data comes from the owner of the router.

<!-- section: key-points -->
## Key points

- NSO orchestrates services: YANG service model, mapping, CDB, service manager, device manager, NEDs to the south.
- An NSO transaction succeeds on all devices or on none; a dry run shows the changes first.
- `sync-from` copies the device into NSO; `sync-to` imposes NSO's copy on the device.
- Ansible: control node, inventory, YAML playbook, modules, no agent, idempotent tasks.
- Terraform: providers, write, plan, apply, and a state file to protect and share.
- Secure ZTP validates the router (SUDI), the server (ownership voucher) and the artifacts (owner certificate).
- Order of onboarding: image, pre-configuration script, configuration, post-configuration script.
