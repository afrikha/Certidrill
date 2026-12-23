The provider of chapter 11 runs three generations of Cisco software. Old access routers use IOS, edge routers toward small customers use IOS XE, and the core runs IOS XR. An engineer who knows IOS XE types a correct command on a core router, and nothing changes: the commit is missing. This chapter explains how the three systems are built, then how to read, commit and undo a configuration on IOS XR.

<!-- section: three-systems | objectives: 1.2.1, 1.2.2, 1.2.3 -->
## Three systems, one family name

| | IOS | IOS XE | IOS XR |
| --- | --- | --- | --- |
| Structure | One monolithic system that does everything | Linux, with IOS as one process among others | Separate processes for each protocol, on a 64-bit Linux since release 6.x |
| When routing software fails | The whole router can be affected | The other processes are separate from the IOS process | The process is restarted; the others continue |
| Configuration | Each line applies at once | Each line applies at once | Applied by a commit |
| Command line | The one that you know from the CCNA | Nearly the same | Similar words, another hierarchy |
| Usual place at a provider | Older access equipment | Edge, access, enterprise services | Core, edge and aggregation |

The configurations of IOS and IOS XE look alike because the IOS process of IOS XE comes from IOS. IOS XR isn't a version of IOS: it was designed for large provider routers, and a configuration can't simply be pasted from one to the other.

<!-- section: ios-architecture | objectives: 1.2.1 -->
## IOS: one system for everything

Cisco describes early IOS as a "singular, monolithic system". Any procedure could call any other, and the parts depended on each other. Later releases separated the code into subsystems, which made feature sets easier to build. The principle stayed: one software image, and internal tasks that run almost entirely in the memory of IOS itself.

Three consequences explain why provider routers moved on:

- **Weak isolation.** A serious defect in one function can bring down the whole system.
- **One image.** A correction means a new image and, in general, a reload.
- **Shared resources.** Routing, management and packet handling compete inside the same system.

IOS still runs on older equipment, and its command line is the model that IOS XE kept.

<!-- section: ios-xe-architecture | objectives: 1.2.2 -->
## IOS XE: IOS as a process on Linux

On IOS XE, a **Linux** kernel runs the device. IOS becomes one of many Linux processes, often called **IOSd** (IOS daemon). It keeps the routing protocols and the command line. Other processes do the work around it:

| Element | Role |
| --- | --- |
| IOS process | Routing protocols, configuration, command line |
| Forwarding manager | Takes the forwarding information from IOS and gives it to the data plane |
| Chassis manager | Watches the hardware: cards, power, temperature |
| Host manager | Links the IOS process with the Linux platform |
| Data plane | Forwards packets, separate from the IOS process |

This separation is the point to remember: the control plane and the data plane no longer live in one program. Cisco gives two benefits: responsibility is spread over separate processes, which makes the network more resilient, and memory is better allocated. On some routers with one route processor, a second IOS process can even wait in standby and take over from the first.

The software is delivered as a **consolidated package**: one file that contains several subpackages, among them the one with IOS. Before release 17.5, the router can start from this single file, or from the extracted subpackages. In the second case, a **provisioning file**, named `packages.conf` in most cases, tells it which ones to load. This file and the subpackages must stay in the same directory. From IOS XE 17.5, Cisco's ASR 1000 guide describes one monolithic package.

> **Exam trap.** On IOS XE, all the routing protocols still run inside the IOS process. A restart of OSPF alone as an operating system process is the IOS XR model, not the IOS XE one.

<!-- section: ios-xr-architecture | objectives: 1.2.3 -->
## IOS XR: a process for each function

IOS XR divides the control plane itself. BGP, IS-IS, OSPF and the routing table run as separate processes. When one ends abnormally, the system writes a core dump for analysis and starts the process again, without bringing down the router. An operator can also restart one process. After a restart, `show processes` displays the same job ID, a new process ID (PID) and a higher respawn count. If a process can't be restarted, it stays down; if it is declared mandatory, the node reboots.

The layers, from top to bottom:

| Layer | Contents |
| --- | --- |
| Management | Command line, YANG models and telemetry, above an internal database named SysDB |
| Protocols and features | BGP, IS-IS, OSPF, VPN services |
| Infrastructure | Routing table (RIB), label database, BFD, interfaces |
| Hardware abstraction | Programs the forwarding chips |

**Generations.** The first IOS XR was a 32-bit system on another kernel, QNX. Release 6.x moved to 64-bit Linux and separated a control plane and an administration plane into isolated environments. On newer hardware, release 7 removed the administration plane: the IOS XR processes run directly on the Linux host, and system tasks moved into IOS XR.

**Packages.** The software is modular: a base, then optional packages for the functions that you need.

| Term | Meaning |
| --- | --- |
| SMU (software maintenance upgrade) | A package that corrects a specific defect, without new features |
| Golden ISO (GISO) | One image that contains the base, chosen packages and corrections, and a configuration |
| Activate, then commit the installation | Activation puts the package into service; the installation commit keeps it after a reload |

> **Exam trap.** Two different commits exist. `commit` in configuration mode applies configuration changes. `install commit` makes the active software persistent. A router that reloads before `install commit` starts with the previously committed software.

<!-- section: xr-commit | objectives: 1.2.3 -->
## The two-stage configuration of IOS XR

The IOS XR prompt says where you are: `RP/0/RP0/CPU0:R1#` means a route processor (RP), in rack 0, slot RP0, on module CPU0 of the router R1.

In configuration mode, you don't edit the running configuration. You prepare a **target configuration**, also called a candidate configuration:

```text
RP/0/RP0/CPU0:R1#configure
RP/0/RP0/CPU0:R1(config)#interface GigabitEthernet0/0/0/1
RP/0/RP0/CPU0:R1(config-if)#description to P1
RP/0/RP0/CPU0:R1(config-if)#ipv4 address 10.0.12.1 255.255.255.252
RP/0/RP0/CPU0:R1(config-if)#show configuration
RP/0/RP0/CPU0:R1(config-if)#commit
```

| Step | Effect |
| --- | --- |
| Enter the lines | They go into your target; nothing is applied |
| `show configuration` | Shows only your uncommitted changes |
| `commit` | Checks the whole change and merges it into the running configuration |
| `end` with uncommitted changes | Asks: `Uncommitted changes found, commit them before exiting(yes/no/cancel)?` |
| `abort` | Leaves and discards the changes without a question |

By default, a commit succeeds completely or not at all. If one line is refused, none is applied. The keyword `best-effort` changes this and applies the valid lines only. `commit replace` is stronger: it replaces the **entire** running configuration with the target, so a short target erases everything else.

After a reload, the router loads the last running configuration, so the IOS XE habit of copying it to a startup configuration has no equivalent step here. Several engineers can each prepare a target. `configure exclusive` locks the configuration for one of them.

**When a commit fails**, the router says so and names the command that explains it. Here, an engineer creates a task group with a forbidden name:

```text
RP/0/RP0/CPU0:R1(config-tg)#commit
% Failed to commit one or more configuration items.
RP/0/RP0/CPU0:R1(config-tg)#show configuration failed
!! CONFIGURATION FAILED DUE TO SEMANTIC ERRORS
taskgroup bgp
!!% Usergroup/Taskgroup names cannot be taskid names
!
```

The syntax was correct, and the meaning wasn't: this is a **semantic error**. Read the line after `!!%`, correct the target and commit again.

<!-- section: confirmed-rollback | objectives: 1.2.3 -->
## Commit confirmed and rollback

**Commit confirmed** protects you from yourself. With `commit confirmed 120`, the change is applied on trial for 120 seconds. A second `commit` within this time keeps it. Without it, the router returns to the previous configuration, even if your change cut your own session. Use it for a change on the path between you and the router.

**Rollback** undoes a change that was kept. Each commit receives an identifier, and the router keeps the last 100:

```text
RP/0/RP0/CPU0:R1#show configuration commit list
SNo. Label/ID    User    Line        Client  Time Stamp
~~~~ ~~~~~~~~    ~~~~    ~~~~        ~~~~~~  ~~~~~~~~~~
1    1000000012  lea     con0_RP0_C  CLI     10:42:07 UTC Wed Dec 23 2026
2    1000000011  sam     con0_RP0_C  CLI     10:15:31 UTC Wed Dec 23 2026
3    1000000010  sam     con0_RP0_C  CLI     09:58:02 UTC Wed Dec 23 2026
```

| Command | Undoes | Keeps |
| --- | --- | --- |
| `rollback configuration last 1` | 12 | 10, 11 |
| `rollback configuration to 1000000011` | 11 and 12 | 10 |
| `rollback configuration last 3` | 10, 11 and 12 | What existed before 10 |

To undo only commit 1000000010 and keep the later ones, enter `load rollback changes 1000000010` in configuration mode. It puts the reverse of this commit into the target, and `commit` applies it.

Before you choose, `show configuration commit changes 1000000012` displays what that commit changed. A rollback applies its result at once and creates a commit of its own, so it can be undone too.

> **Exam trap.** `rollback configuration to 1000000011` doesn't return to the state just after commit 1000000011. It undoes this commit and all the later ones.

<!-- section: xr-xe-compared | objectives: 1.2.2, 1.2.3 -->
## The same intention on both systems

One interface and its OSPF area, first on IOS XR:

```text
interface GigabitEthernet0/0/0/1
 ipv4 address 10.0.12.1 255.255.255.252
!
router ospf CORE
 router-id 10.0.0.1
 area 0
  interface GigabitEthernet0/0/0/1
  !
 !
!
```

Then on IOS XE:

```text
interface GigabitEthernet0/0/1
 ip address 10.0.12.1 255.255.255.252
 ip ospf 1 area 0
!
router ospf 1
 router-id 10.0.0.1
```

| Subject | IOS XR | IOS XE |
| --- | --- | --- |
| Change applied | At `commit` | At each line |
| Kept after a reload | What was committed | What was saved with `copy running-config startup-config` |
| Address keyword | `ipv4 address` | `ip address` |
| Interface settings of a routing protocol | Inside the protocol, under the area or the process; the lower level inherits from the higher one | Mostly on the interface |
| Filters and changes of routes | Route policies (chapter 26) | Route maps (chapter 26) |
| eBGP neighbor without a policy | Exchanges no route | Exchanges routes |
| Trial change | `commit confirmed` | `configure replace` with a saved file and a `time` limit, then `configure confirm` |

> **Exam tip.** In an exhibit, identify the system before you read the rest. A prompt that begins with `RP/0/`, a name with four numbers such as GigabitEthernet0/0/0/1 and the keyword `ipv4` announce IOS XR. An option with a command of the other system is then wrong.

<!-- section: key-points -->
## Key points

- IOS is monolithic; IOS XE runs IOS as one process on Linux; IOS XR runs each protocol as its own process.
- On IOS XE, the data plane is separate from the IOS process, but the routing protocols still share this process.
- IOS XR restarts a failed process alone, and its software is made of packages and SMUs.
- Nothing changes on IOS XR before `commit`; by default, one refused line stops the whole commit.
- `show configuration` shows the pending changes; `show configuration failed` explains a refusal.
- `commit confirmed` returns to the previous configuration if no second commit arrives in time.
- `rollback configuration to` undoes the named commit too.
- `commit` is for the configuration, `install commit` for the software.
