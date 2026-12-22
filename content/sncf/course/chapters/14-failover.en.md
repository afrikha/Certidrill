A high availability pair is two Secure Firewall Threat Defense devices that share one configuration: one unit is **active** and passes traffic, the other is **standby** and waits. SNCF questions give a symptom (both units active, sessions lost after a role change, no failover although a link is down) and ask for the cause. This chapter covers the requirements, the two links, what is and is not replicated, health monitoring, and the role changes you control. Facts follow the 10.x Management Center guide.

<!-- section: requirements | objectives: 1.3.2 -->
## Requirements before you form the pair

Threat Defense supports **active/standby** failover. The Management Center adds the pair as one object to configure, although the two units still appear separately for events and health.

| Area | Both units must have |
| --- | --- |
| Hardware | The same model, with the same number and types of interfaces; on Firepower 9300, the same module type; container instances, the same resource profile |
| Software | The same software version and the same firewall mode (routed or transparent) |
| Management Center | The same domain and group, normal health, all changes deployed, the same NTP configuration |
| Interfaces | No DHCP or PPPoE configured on any interface |
| Licenses | The same licenses: a pair consumes **two** entitlements, one per device |

Three consequences are easy to miss:

- **Creating or breaking the pair restarts Snort on both devices**, which briefly interrupts inspection.
- When you form the pair, you choose a **primary peer** and a **secondary peer**. If the two configurations conflict, the primary's settings win. Choosing the wrong primary overwrites the configuration you wanted to keep.
- Failover encryption configured while the manager is in evaluation mode uses DES. After registration, a unit changes to AES when it reboots, and the peers can then no longer communicate. Register the licenses first.

High availability is not supported on Threat Defense Virtual in public clouds such as AWS and Azure (clustering is the answer there, see the virtual appliances chapter), nor between two modules of the same Firepower 9300 chassis. A device cannot be in a pair and in a cluster at the same time.

> **Exam trap.** Primary and secondary are fixed names given when the pair is formed. Active and standby are roles that change. "The secondary unit is active" is a normal state after a failover, not an error.

<!-- section: links | objectives: 1.3.2 -->
## Failover link and state link

| | LAN failover link | Stateful failover link |
| --- | --- | --- |
| Required | Yes | No, but without it connections are lost at a role change |
| Carries | Unit state, hello messages, link status, MAC address exchange, configuration replication | Connection state (the tables of the next section) |
| Interface | A dedicated, unnamed physical or EtherChannel data interface | The same interface as the failover link, or a dedicated one |
| If it fails during operation | No failover; both units mark it failed, and **failover is impossible until it recovers** | No failover; state becomes stale, so sessions drop at the next failover |

Rules for the links:

- The failover link never shares an interface with user traffic. It can't be a subinterface, except one defined on the chassis in multi-instance mode.
- Sharing one interface for both links saves ports, but Cisco advises separate interfaces for large configurations and busy networks. The guide also warns that a shared link can lead to split brain if the connection fails while the standby is still synchronizing its configuration.
- If you use an EtherChannel for the failover link, only one member is active at a time, to avoid out-of-order packets. If it fails, the next one is used.
- Keep latency on the state link under 10 ms if possible, and never above 250 ms.
- Connect the link through a switch with no other device in that VLAN, or with a direct cable. With a direct cable, a failure takes the port down on both units: harder to troubleshoot.
- Do not carry the failover link and the data interfaces through the same switch: one switch failure would then break both.
- Traffic on the links can be protected with **IPsec Encryption**.
- The networks `169.254.1.0/24` and `fd00:0:0:*::/64` are reserved: do not use them for these links.

> **Exam trap.** The state of the failover link matters at two moments. If it fails **while the pair runs**, nothing fails over. If it is down **when the units start**, neither sees a peer and **both become active** with the same addresses.

<!-- section: addresses | objectives: 1.3.2 -->
## IP and MAC addresses

The active unit always uses the active IP addresses and the primary unit's MAC addresses. At a failover, the standby takes both over, so neighboring devices keep their ARP entries.

- A **standby IP address** on each interface is optional but recommended. Without it, the active unit cannot send tests to the standby interface: it can only track its own link state, and `show failover` shows the peer address 0.0.0.0 and `Normal (Waiting)`.
- **Virtual MAC addresses** (active and standby) avoid one specific interruption: a secondary unit that boots alone uses its own MAC addresses, then changes to the primary's when the primary comes back.
- In a bridge group, the switch port toward the new active unit can stay blocked for 30 to 50 seconds while spanning tree converges. Enable PortFast on access ports, or adjust the interface hold time or monitoring when PortFast is impossible.

<!-- section: state-replication | objectives: 1.3.2 -->
## What is replicated and what is not

The configuration always comes from the Management Center, which deploys to both devices. A unit that joins again compares a hash of its configuration with the active unit's and skips the full synchronization if they match. This table is about **connection state**.

| Preserved by stateful failover | Not preserved |
| --- | --- |
| TCP and UDP connections, HTTP included | **Decrypted TLS sessions**: they are reset |
| NAT translations | **DHCP server leases** |
| ARP table and bridge group MAC table | **Multicast routing** |
| Dynamic routes in the routing table | Plain-text tunnel sessions, other than GREv0 and IPv4-in-IP |
| IKE and IPsec security associations; remote access VPN users do not reconnect | ICMP and other protocols: rebuilt when new packets arrive |
| Snort connection states and inspection results, SIP sessions, GTP sessions | Half-open (embryonic) and very short connections |

Access control decisions persist for established connections, provided that the application, file type or malware verdict was known before the failover. Users who were in the middle of an active authentication may have to authenticate again.

> **Exam tip.** If a stem says that most sessions survived the failover but HTTPS sessions matching a Decrypt rule were cut, nothing is misconfigured: decryption state is never synchronized. If **all** sessions were cut, look for a missing or failed state link.

<!-- section: health-monitoring | objectives: 1.3.2 -->
## Health monitoring and failover triggers

**Unit health.** The units exchange hello messages on the failover link. After three consecutive missed hellos, the unit sends test messages on every data interface as well as on the failover link, then decides:

| Peer answers | Decision |
| --- | --- |
| On the failover link | No failover |
| Only on a data interface | No failover; the failover link is marked failed and must be repaired quickly |
| Nowhere | The standby becomes active and marks the peer failed |

**Interface health.** Monitoring is on by default for all **named physical interfaces**. When hellos stop on a monitored interface, the unit runs tests in this order: link up or down, network activity, ARP, then broadcast ping. A failed interface causes a failover only if the threshold is reached **and** the active unit has more failed interfaces than the standby. An interface that fails on both units goes to the **Unknown** state and doesn't count, so losing the same VLAN on both causes no failover. By default, one failed interface is enough; **Interface Failure Threshold** changes the number or percentage.

**Other triggers** on the active unit: more than 50 % of Snort instances down, or a disk more than 90 % full.

| Event on the active unit | Minimum | Default | Maximum |
| --- | --- | --- | --- |
| Power loss, crash or reload (no hellos) | 800 ms | 15 s | 45 s |
| Physical link down on a monitored interface | 500 ms | 5 s | 15 s |
| Interface up, but tests are needed | 5 s | 25 s | 75 s |

Shorter timers react faster but risk false failovers. Edit them in **Failover Trigger Criteria**.

The interface status explains many questions. **Waiting**: the interface is up but has not yet received a hello from the peer interface. **Not-Monitored**: excluded from the decision. **No Link**: the physical link is down. **Failed**: the tests failed.

> **Exam trap.** An interface shown as `No Link (Not-Monitored)` never causes a failover. When the outside link is down and the unit stays active, check first whether that interface is monitored.

<!-- section: role-changes | objectives: 1.3.2 -->
## Role changes, suspension and breaking the pair

At startup, a unit that finds an active peer becomes standby. If both start together in good health, the primary becomes active. A failed unit that recovers comes back as **standby**: the roles do not change again by themselves. To return to the original roles, switch the peers manually.

| Goal | Action | Effect |
| --- | --- | --- |
| Move traffic to the other unit | **Switch Active Peer** in the Management Center | Planned failover |
| Stop failover for maintenance | `configure high-availability suspend` | The pair configuration stays, failover stops. On the active unit, the command suspends both units; on the standby, only that unit |
| Restart failover | `configure high-availability resume` | Failover works again |
| Return to two standalone devices | **Break** (**Force Break** if the standby does not answer) | Failover configuration is erased on both; the active unit keeps passing traffic |
| Move the pair to another manager | **Unregister** | The pair stays formed and keeps passing traffic. Add only the primary unit to the new manager, which discovers the secondary, then apply the policies again |

After a suspension, use `resume` rather than a reload. Suspension is temporary, and a unit that reloads normally joins the pair again by itself. But if the disabled failover state was saved, a standby that reloads starts as active with the same IP addresses as its peer. Unlike `suspend`, `configure high-availability disable` removes the pair configuration.

To replace a failed unit without a backup, use **Force Break**, unregister the dead device, register the new one and form the pair again. Make the surviving unit the **primary** peer of the new pair, even if it was the secondary: if the replacement were primary, its empty configuration would win.

<!-- section: verify | objectives: 1.3.2 -->
## Verify and troubleshoot

`show failover` gives the configuration, the timers and the monitored interfaces. `show failover state` gives the current roles and the **last failure reason**, which stays displayed after the fault is repaired. `show failover history` lists each role change with its time and reason. Example after a link failure:

```text
firepower# show failover state

This host - Primary
            Active        Ifc Failure          19:14:54 UTC Sep 26 2023
Other host - Secondary
             Failed       Ifc Failure          19:31:35 UTC Sep 26 2023
                          OUTSIDE: No Link
```

The primary is active. The secondary is failed because its `OUTSIDE` interface has no link: the pair has **no redundancy** until that link is repaired, because the active unit does not fail over to a failed standby.

| Reason or symptom | Likely cause |
| --- | --- |
| `Ifc Failure`, `Interface check` | Monitored interface down: check cable, switch port and VLAN |
| `Comm Failure`, `HELLO not heard from peer` with `failover link down` | Peer without power or hardware failure, or failover link down |
| `HELLO not heard from peer` with `failover link up, no response from peer` | The Lina process of the peer crashed |
| `Inspection engine in other unit has failed due to snort failure` | More than half of the Snort instances down on that unit |
| `Inspection engine failure due to disk failure` | Disk more than 90 % full |
| Interface permanently **Waiting** | No standby IP address, or the peers do not hear each other on that VLAN, for example a wrong access VLAN on one switch port |
| Standby cannot join because of a replication error | `show failover config-sync errors all`, then `failover reset` on the active unit; if that fails, correct the change and enable failover again |

<!-- section: key-points -->
## Key points

- Same model, interfaces, software version, firewall mode, domain, NTP; everything deployed; no DHCP or PPPoE. Two license entitlements.
- The failover link carries hellos, MAC exchange and configuration; the state link carries connection state. They may share an interface, but never with user data.
- Failover link lost while running: no failover possible. Failover link down at startup: both units active.
- Not preserved: decrypted TLS sessions, DHCP leases, multicast routing. Preserved: NAT, TCP and UDP, routes, VPN security associations.
- Named physical interfaces are monitored by default; one failure is enough by default, but only if the active unit has more failed interfaces than the standby.
- Snort instances more than 50 % down or a disk more than 90 % full also cause a failover. Default detection of a dead unit: 15 s.
- A repaired unit returns as standby. Use `suspend` and `resume` for maintenance; breaking or forming a pair restarts Snort.
