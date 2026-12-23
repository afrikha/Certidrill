An ACI fabric can carry RoCEv2, but the configuration does not look like NX-OS. There is no `class-map` and no `network-qos` policy: the Cisco Application Policy Infrastructure Controller (APIC) holds six global QoS levels, and tenants send traffic to one of them. A typical case is a storage network for AI, where GPU servers read datasets over RDMA from an array attached to the same fabric as the rest of the data center. This chapter covers objective 3.3.2 for APIC 6.2(x): the QoS level, PFC on the ports, classification by CoS or DSCP, and the tuning options added in recent releases. Tenants, bridge domains, EPGs and access policies are assumed knowledge.

<!-- section: qos-model | objectives: 3.3.2 -->
## QoS in ACI compared with NX-OS

RoCEv2 needs three functions on the path: WRED, ECN and PFC. ACI has them all, in other places:

| Function | NX-OS | ACI |
| --- | --- | --- |
| Classify | `type qos` policy on the port | QoS class of a contract or EPG, or a **Custom QoS** policy in the tenant |
| Schedule, WRED, ECN | `type queuing` policy | **QoS Class** level, global to the fabric |
| No-drop class | `type network-qos` policy | **PFC Admin State** and no-drop value in the same level |
| PFC on the port | `priority-flow-control mode` | **Priority Flow Control** interface policy, in the interface policy group |

Facts about the levels:

- Six configurable levels, **Level 1 to Level 6**. Traffic that nothing classifies goes to **Level 3**.
- Each level is enabled by default, with weighted round robin scheduling and 20% of the bandwidth.
- Other classes are reserved: APIC and control traffic use strict priority queues, and SPAN has the lowest weight, so it is dropped first.
- The MTU field of a level is unused and cannot be modified. MTU is not a QoS setting in ACI.

> **Exam trap.** RoCEv2 is supported only in **QoS Level 1 or Level 2** inside the fabric. An otherwise perfect configuration on Level 4 is wrong. Level 3 is also wrong, and it is where unclassified RoCEv2 traffic lands.

<!-- section: qos-level | objectives: 3.3.2 -->
## Configuring the lossless level

Path: **Fabric > Access Policies > Policies > Global > QoS Class**, then the level.

| Field | Value for RoCEv2 |
| --- | --- |
| Congestion Algorithm | **Weighted random early detection** (the alternative is tail drop) |
| Congestion Notification | **Enabled**: packets that WRED would drop are marked instead |
| Min / Max Threshold | Percentages of the maximum queue length |
| Probability, Weight | Marking probability between the thresholds; weight 0 to 7, low values follow the current queue length |
| Forward Non-ECN Traffic | Optional: keeps packets without ECN support from being dropped under congestion. Configurable only when Congestion Notification is enabled |
| **PFC Admin State** | Enabled |
| **No-Drop CoS**, or PFC No-Drop DSCP | The value that identifies the lossless class |
| Scope | **Fabric-wide PFC**, or IntraTor when source and destination share one leaf |

The same level in the NX-OS style CLI, with the example values of the Cisco QoS document:

```text
apic1# configure
apic1(config)# qos parameters level2
apic1(config-qos)# algo wred
apic1(config-qos-algo)# ecn enabled
apic1(config-qos-algo)# minthreshold 40
apic1(config-qos-algo)# maxthreshold 60
apic1(config-qos-algo)# probability 0
apic1(config-qos-algo)# weight 1
apic1(config-qos-algo)# exit
apic1(config-qos)# pause no-drop cos 4 fabric
```

And as a REST payload, posted to the same object:

```json
{
  "qosClass": {
    "attributes": { "dn": "uni/infra/qosinst-default/class-level2", "prio": "level2", "admin": "enabled" },
    "children": [
      { "qosCong": { "attributes": { "algo": "wred", "ecn": "enabled", "wredMinThreshold": "40", "wredMaxThreshold": "60", "wredProbability": "0" } } },
      { "qosPfcPol": { "attributes": { "name": "default", "adminSt": "yes", "noDropCos": "cos4", "enableScope": "fabric" } } }
    ]
  }
}
```

The thresholds are examples. Cisco's storage white paper uses 10% and 80% for its array, and says to adapt them. Do not use **CoS 6** as the no-drop value: it breaks FCoE login, because FIP packets are no longer forwarded.

> **Exam trap.** In the CLI, `pause no-drop cos 4` without the keyword `fabric` applies the **TOR** scope only. Traffic between two servers on one leaf is lossless; traffic that crosses a spine is not. "Drops appear only between racks" points to the scope.

<!-- section: pfc-interface | objectives: 3.3.2 -->
## PFC on the interfaces

The level says which traffic must not drop. Each port connected to a RoCE device must also run PFC. Create a policy in **Fabric > Access Policies > Policies > Interface > Priority Flow Control** and add it to the interface policy group.

| State | Behavior |
| --- | --- |
| **On** | PFC runs whatever the server advertises |
| **Off** | No PFC |
| **Auto** | DCBX negotiates with the server |

For one port, the CLI equivalent is short:

```text
apic1(config)# leaf 101
apic1(config-leaf)# interface ethernet 1/11
apic1(config-leaf-if)# priority-flow-control mode on
```

A policy group reuses the setting on every GPU and storage port, so it is the right answer when a question mentions many leaves or consistency. An *Auto* port whose NIC does not negotiate DCBX ends up without PFC.

<!-- section: classification | objectives: 3.3.2 -->
## Sending the traffic to the level

Only one classification applies to a flow, in this order:

1. The QoS class of the **contract**, if one is set.
2. The **Custom QoS** policy of the source EPG, which maps DSCP or CoS values to levels.
3. Otherwise the default, Level 3, unless the EPG itself names another class.

For AI storage, the Custom QoS policy is the natural tool, because one EPG carries several kinds of traffic. Create it in **Tenant > Policies > Protocol > Custom QoS**:

| DSCP | Priority | Traffic |
| --- | --- | --- |
| 26 (AF31) | `level2` | RoCEv2 |
| 48 (CS6) | `level6`, strict priority, no PFC | Congestion notification and control |
| Anything else | `level3` | Default |

Then select the policy in the EPG. Endpoints in the same EPG need no contract to communicate, so a storage EPG that contains the GPU nodes and the array works without one. If you put them in two EPGs, each EPG needs the policy, because it acts on the traffic that its own endpoints send. A contract is also needed, and a QoS class set in it **overrides** the Custom QoS policy.

If the hosts classify by CoS, enable **Preserve COS: Dot1p Preserve** on the QoS Class page first. Otherwise the original CoS is lost inside the fabric, and a rule based on it does not work.

> **Exam trap.** RoCEv2 worked, then an administrator added a contract with a QoS class of Level 3 for "consistency". The contract wins over the Custom QoS policy, so RDMA traffic moved to a class that drops. Leave the class of that contract unspecified, or set it to the lossless level.

<!-- section: dscp-pfc | objectives: 3.3.2 -->
## DSCP-based PFC

Routed hosts often send untagged frames. Without a VLAN header there is no CoS, and a no-drop rule on CoS matches nothing. Release **6.1(4)** added PFC based on DSCP. It takes three settings:

| Setting | Where |
| --- | --- |
| **PFC No-Drop DSCP** (0 to 63, several values allowed) | In the QoS level |
| **No-Drop DSCP Match Policy** = On | Interface policy, added to the policy group of the ports |
| Global no-drop DSCP match | Check box on the QoS Class page: consistent treatment inside the fabric and toward other pods |

Rules: at most **two** no-drop classes per interface, and both use DSCP matching or neither does. Packets without an IP header still match on CoS. Avoid mixing a no-drop CoS and a no-drop DSCP value on one port, because the CoS classification may then behave in unexpected ways.

> **Exam tip.** Three places must show the same DSCP: the NIC or array that marks, the Custom QoS map, and the PFC No-Drop DSCP of the level. The first two put the packet in the right queue. The third makes that queue lossless.

<!-- section: worked-design | objectives: 3.3.2 -->
## A complete storage design

GPU nodes and an all-flash array on leaves 101 and 102 use RoCEv2 with DSCP 26. The order below is safe, because the fabric is lossless before the first RDMA packet enters:

1. **QoS levels**: Level 2 with WRED, ECN, fabric-wide PFC, no-drop DSCP 26 and 70% of the bandwidth; Level 6 with strict priority for DSCP 48; Level 3 with the remaining 30%.
2. **Interface policies**: PFC On, No-Drop DSCP Match On, LLDP, link speed.
3. **Access chain**: VLAN pool, physical domain, AAEP, policy group with those policies, interface and switch profiles.
4. **Tenant**: VRF, bridge domain, Custom QoS policy, then the EPG with that policy, its physical domain and its static ports.
5. **Hosts**: DSCP 26, jumbo MTU, ECN enabled on the NICs.
6. **Verify** under load.

The percentages apply to every tenant, since the levels are global. Giving 70% to Level 2 on a shared fabric reduces what the other levels receive under congestion.

The original RoCEv2 list of the QoS document names the 9300-EX, FX, FX2, FX3 and GX switches, N9K-X9700-EX line cards and N9K-C9504-FM-E modules. The storage white paper validates RoCEv2 on N9K-9364D-GX2A with release 6.1(4). Check the release notes for newer models.

<!-- section: tuning-load-balancing | objectives: 3.3.2 -->
## ECN buffer tuning and load balancing

Before **6.2(2)** the ECN and pause thresholds of the buffers were fixed. That release adds an **ECN Buffer Tuning** policy (**Fabric > Access Policies > Policies > Switch**):

| Setting | Effect of a higher value | Previously |
| --- | --- | --- |
| WRED Queue Base Multiplier | ECN marks **later**, with fuller queues | 1K cells |
| WRED Queue Threshold Multiplier (in each level) | The same, for one class | Not available |
| Port Pause Threshold Multiplier | PFC pauses later | 1K cells |
| No-Drop PG Buffer Threshold | More buffer for the no-drop classes | 23K cells |

The pause multiplier does not exist on GX2 and H1 switches, where the ASIC calculates it dynamically. Priority of the policies: a node policy wins over the global policy, and the factory values return only when neither is enabled. Check with `show system internal aclqos qos thresholds` on a switch.

Leaf-to-spine traffic uses a **static hash** by default, which suits many small flows and not a few large RDMA flows. The alternative is dynamic load balancing:

- **Aggressive**: short flowlet timeout, finer distribution, some reordering possible.
- **Conservative**: longer timeout, no reordering, fewer chances to move a flow.
- Release **6.2(1)** adds per-packet balancing, dynamic load balancing on fabric links and Layer 3 port channels, and an adjustable utilization threshold.

The Fundamentals guide says that this feature is not enabled on switches with the EX, FX and FX2 suffixes. It also excludes using it together with **Dynamic Packet Prioritization**.

> **Exam trap.** Raising the ECN multiplier to "use the buffers better" can invert the order of the mechanisms. If ECN marks after the port has started to pause, PFC becomes the first reaction instead of the last. Pause counters that grow while ECN marks stay near zero are the sign.

<!-- section: multipod-verify | objectives: 3.3.2 -->
## Multi-Pod and verification

Between pods, the inter-pod network (IPN) is not managed by APIC, so nothing configures it for you:

- PFC end to end, with WRED or ECN, on the IPN devices.
- CoS preserved between the spines of the pods, with a DSCP translation policy. Do not map a level to **CS6**.
- RoCEv2 remains in Level 1 or 2 in each pod.
- Remote leaf switches do not support RoCEv2 with Multi-Pod.

| Check | Command or place |
| --- | --- |
| Queue and drops per class | `show queuing interface ethernet 1/11` on the leaf |
| Rules programmed for the class | `show system internal aclqos qos policy detail` on the leaf |
| Counters in the wrong class | Custom QoS policy of the EPG, then the class of the contract |

<!-- section: key-points -->
## Key points

- RoCEv2 in ACI = one global QoS level (**1 or 2**) with WRED, ECN and PFC, plus PFC on each RoCE port. Unclassified traffic goes to Level 3.
- PFC scope must be **fabric-wide** as soon as traffic crosses a spine. The CLI default is TOR.
- Classification order: contract class, then Custom QoS of the source EPG, then the default.
- DSCP-based PFC since 6.1(4): no-drop DSCP in the level, No-Drop DSCP Match on the ports, at most two no-drop classes per interface.
- ECN buffer tuning since 6.2(2); a node policy wins over the global one; higher WRED multipliers delay marking.
- Static hash is the default. Aggressive mode balances better, conservative keeps the order, and 6.2(1) adds per-packet balancing.
- The IPN must be configured separately for PFC, ECN and CoS.

Sources: [Cisco APIC and QoS](https://www.cisco.com/c/en/us/td/docs/switches/datacenter/aci/apic/sw/kb/Cisco-APIC-and-QoS.html), [VAST Data connectivity in ACI mode](https://www.cisco.com/c/en/us/td/docs/dcn/whitepapers/cisco-aci-vast-data.html), [ACI Fundamentals 6.2(x), forwarding](https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/aci-fundamentals/cisco-aci-fundamentals-62x/fundamentals-62x.html), [APIC Release Notes 6.2(1)](https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/release-notes/cisco-apic-release-notes-621.html).
