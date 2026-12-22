Automating a network means two independent choices: which **data model** describes the configuration, and which **protocol** carries it to the device. The exam asks you to differentiate, not to write payloads. A design question gives you a mix of vendors, features and operational risks, and one of the two choices fails a stated requirement. ENCOR knowledge of YANG, NETCONF and RESTCONF is assumed and recalled in a line or two.

<!-- section: why-models | objectives: 5.1.1, 5.2.1 -->
## Which requirement does model-driven management meet?

Scripts that send CLI commands and parse the text that comes back work until a release changes a column. A **YANG** model replaces the text by a tree of typed nodes with constraints, so a program can validate its data before sending it. The same tree describes configuration (writable) and operational state (read-only).

Model and protocol are chosen separately:

| Layer | Choices | Decides |
|---|---|---|
| Data model | Cisco native, OpenConfig, IETF | Portability and feature coverage |
| Protocol | NETCONF, RESTCONF, gNMI (chapter 52) | Transaction safety, client tooling, telemetry |
| Encoding | XML, JSON, protobuf | Follows from the protocol |

So "OpenConfig or RESTCONF?" is not a real alternative: OpenConfig data travels over any of the three protocols.

The cost is real: people who can write and test code, a source of truth, a test network, and a rule about who may still type commands. For ten stable routers, the investment may never pay back. For hundreds of similar sites, or for changes several times a day, it does.

If a controller such as Catalyst Center or SD-WAN Manager already owns the device configuration, automate **through the controller's API**. A script that writes to the device behind its back creates two owners, and the next deployment overwrites one of them.

<!-- section: model-families | objectives: 5.1.1 -->
## IETF, OpenConfig and Cisco native models

IOS XE implements the three families side by side. They overlap, with different trees for the same intent.

| | IETF | OpenConfig | Cisco native |
|---|---|---|---|
| Written by | Standards body, published in RFCs | Working group led by network operators | Cisco, per operating system |
| Example | `ietf-interfaces` | `openconfig-interfaces` | `Cisco-IOS-XE-native` |
| Coverage | Basic, common functions | What operators use across vendors; still a subset | The complete range of manageable features |
| Portable to another vendor | Yes, where implemented | Yes, where implemented | No; not even to another Cisco operating system |
| Structure | One tree per function | `config` and `state` containers side by side in each subtree | Close to the CLI |
| Pace of change | Slow, with the RFC process | Faster, versioned releases | With the software |
| Main cost | Missing features | Missing features, differences between implementations | One code base per platform |

Two details separate OpenConfig from the others in questions. Its `config` and `state` containers put the intended and the actual value next to each other, which makes it convenient to check that a change took effect and to feed telemetry. And it is written by **users** of equipment, for the functions they run in several vendors' networks; IETF models come from a standards process.

**Vendor-neutral is not the same as identical everywhere.** A device that cannot implement a standard node as written declares it in a **deviation**: not supported, another limit, another default. It matters only if it touches a node or value that your design sends. [RFC 7950](https://www.rfc-editor.org/rfc/rfc7950) gives the example of a BGP model without a peer limit on a server that supports only 16 peers: the 17th peer is valid for the model and refused by the device. A design that promises "one payload for all vendors" must therefore include a check of the models, revisions and deviations that each platform and release really announces.

> **Exam trap.** "The network has two vendors" rules out native models as the common layer. "The feature exists only on Cisco devices" rules out IETF and OpenConfig for that feature. When a stem contains both sentences, the answer is a combination, not one family.

<!-- section: combining-models | objectives: 5.1.1 -->
## Combining families without conflicts

The usual design is layered: a neutral model for what is common, native for the rest.

| Requirement | Choice |
|---|---|
| Same interface and BGP intent on several vendors | OpenConfig |
| Interface or addressing basics, standard tools, nothing more | IETF |
| Cisco-only feature, or the newest feature of a release | Native |
| One Cisco operating system everywhere, no plan to change | Native: neutrality would cost coverage and bring nothing |
| Compare intended and actual state with one structure | OpenConfig |

Three rules keep the combination healthy:

- **One owner per item.** All families write to the same device configuration. If the interface description is managed through OpenConfig by one tool and through native by another, each run undoes the other.
- **Abstract above the models.** Store intent (site, VLAN, neighbor) in the source of truth and translate it per platform. Replacing a vendor then changes a translation, not the process.
- **Treat an upgrade as a model change.** Revisions and deviations move with the software. Test payloads against the new release before the upgrade, not after.

The failure mode to look for in a proposed design is silent partial coverage: the neutral model configures 90 % of the template, somebody types the other 10 % by hand, and nobody can rebuild a device from the source of truth.

<!-- section: netconf-vs-restconf | objectives: 5.2.1 -->
## NETCONF and RESTCONF compared

Both protocols act on the same YANG data. They differ in what the client can control.

| | NETCONF ([RFC 6241](https://www.rfc-editor.org/rfc/rfc6241)) | RESTCONF ([RFC 8040](https://www.rfc-editor.org/rfc/rfc8040)) |
|---|---|---|
| Transport | SSH session, TCP port 830 by default | HTTPS requests, no session state |
| Encoding | XML | XML or JSON |
| Datastores | Explicit: running, and candidate where supported | One unified view; the server decides |
| Lock against other writers | Yes | No |
| Validate before applying | Yes, where supported | No separate step |
| Timed automatic rollback | Yes: confirmed commit, 600 seconds by default | No |
| Scope of one change | Many edits, one commit | One request |
| Telemetry on IOS XE | Carries dynamic subscriptions | Can configure a subscription, does not carry one |
| Client | NETCONF library or orchestrator | Any HTTP tool or web application |
| Fits | Large, risky or coordinated changes | Reads, small independent changes, portals |

RFC 8040 states that RESTCONF is **not intended to replace NETCONF**. It offers a subset, without explicit datastores and locks, in exchange for simplicity. Its protection against two writers is optimistic: the client can send back the entity tag it read earlier, and the server refuses the edit if the resource has changed meanwhile.

**Confirmed commit** is the feature that decides many scenarios. The device applies the candidate and starts a timer. If the change cut the management path, the confirmation never arrives and the device returns to the previous configuration by itself. The end of the session that sent the commit has the same effect at once, unless the commit is *persistent*. Confirm only after the slowest expected effect of the change. No client-side script can offer that, because the script has lost its connection too.

> **Exam trap.** Port, encoding and transport are the easy differences. The deciding ones are the lock, the candidate datastore and the confirmed commit. "Must return to the previous configuration if the router becomes unreachable" means NETCONF, even when the developers prefer JSON.

<!-- section: transactions-and-limits | objectives: 5.2.1 -->
## Transactions: what is guaranteed, and where it stops

**One device.** With the candidate datastore, a series of edits becomes active in one commit. The candidate is shared by all sessions, so lock it first; otherwise your commit also applies somebody else's unfinished work.

**Several devices.** Neither protocol gives a network-wide transaction. RFC 6241 says that NETCONF contains the primitives on which one can be built, and describes the method: lock all the devices, load and validate everywhere, commit everywhere with confirmation, then confirm. An **orchestrator** does this. If a VPN needs matching changes on 40 routers, "use NETCONF" is only half of the answer. (Cisco's [white paper](https://www.cisco.com/c/en/us/products/collateral/switches/catalyst-9300-series-switches/catalyst-programmability-automation-wp.html) says that NETCONF sessions "permit the notion of networkwide transactions": it means these primitives.) Reserve the method for changes that break a service when partial.

**Both protocols on one device.** They share the same datastores, which creates surprises:

- A NETCONF lock makes RESTCONF edits fail with a 409 conflict, while reads continue. That is a protection, so clients must retry later.
- On a device whose running datastore is not directly writable, each RESTCONF edit goes through the candidate and is committed immediately, **together with whatever another session left there**. It can even act as the confirmation of a commit in progress.
- On IOS XE, enabling the candidate datastore ends the current sessions, and running is then no longer writable through NETCONF. Decide it before production, for all devices of a role, and adapt every client.

| Failure | Consequence | Design answer |
|---|---|---|
| A client dies while holding a lock | Only this session can unlock; the lock ends with the session, which another one can end with `<kill-session>` | Short locks, session supervision |
| A forgotten global lock | CLI and other tools can't change the device | A documented way to end the session |
| Change cuts management access | Device lost | Confirmed commit, out-of-band access |
| Orchestrator down | No changes; forwarding continues | Backup, manual procedure |

**Security.** Both expose full configuration rights. On IOS XE, users need privilege level 15 unless access rules grant less to others. Use centralized AAA, one account per application, a management VRF, and filters that accept only the automation servers. On IOS XE these are [service-level access lists](https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/prog/configuration/1718/b-1718-programmability-cg/grpc-network-operations-interface.html); without them, every NETCONF and RESTCONF connection request is accepted. RESTCONF adds the HTTPS server of the device to the attack surface. Also check platform restrictions: Cisco's [RESTCONF guide](https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/prog/configuration/1718/b-1718-programmability-cg/restconf_protocol.html) lists it as unsupported with dual IOSd or software redundancy.

<!-- section: decision-table | objectives: 5.1.1, 5.2.1 -->
## Decision table

| Requirement in the stem | Model | Protocol |
|---|---|---|
| Two vendors, same intent, coordinated changes | OpenConfig | NETCONF |
| A web portal reads interface status for a help desk | IETF or OpenConfig | RESTCONF |
| Changes to WAN routing on remote sites without local staff | Any | NETCONF with confirmed commit |
| New Cisco-only feature on Catalyst switches | Native | Either |
| Several tools write to the same routers | Any | NETCONF, with locks |
| Small team, HTTP skills, small independent changes | Any | RESTCONF |
| All or nothing across many devices | Any | NETCONF under an orchestrator |

> **Exam tip.** Decide the model from vendors and features, and the protocol from risk. Then check that the option you chose gets both right: a distractor often pairs a correct model with the wrong protocol.

<!-- section: worked-example | objectives: 5.1.1, 5.2.1 -->
## Worked example: an energy distributor

**Requirements.** 600 substations have a router from one of two vendors; the only access is through the WAN they route.

1. One interface and BGP intent, maintained once for both vendors.
2. A change that isolates a substation must undo itself within ten minutes, without a visit.
3. On the Cisco routers, a Cisco-only feature is deployed by the same process.
4. A web portal shows interface status to the control room and never writes.

| Option | Verdict |
|---|---|
| Native models over NETCONF | Fails requirement 1: two sets of payloads |
| OpenConfig over RESTCONF for everything | Fails 2 (no confirmed commit) and 3 |
| OpenConfig only, over NETCONF | Fails 3: the feature is not in the model |
| CLI scripts with a scheduled reload as a safety net | Fails 1, and a reload interrupts the substation |
| **OpenConfig plus native over NETCONF with confirmed commit; RESTCONF for the portal** | Meets all |

**Choice.** OpenConfig carries interfaces and BGP; native carries the Cisco feature, and no item is written by both. The default timeout of 600 seconds meets requirement 2 exactly; a shorter value gives a margin. The portal uses a read-only account over HTTPS.

**What remains to check.** That both vendors' releases support the candidate datastore and confirmed commit, and which deviations they announce for the BGP model. If one vendor lacks the capability, requirement 2 is not met there, whatever the diagram says. The price is an orchestrator, a laboratory with both vendors and two translations to maintain.

<!-- section: key-points -->
## Key points

- Model and protocol are separate choices: vendors and features decide the first, risk decides the second.
- Native covers everything on one operating system; OpenConfig is operator-driven, with `config` and `state` containers; IETF models are RFC standards. The last two are portable subsets.
- Deviations and revisions make "vendor-neutral" something to verify per platform and release.
- Combine families, with one owner per configuration item.
- NETCONF adds locks, candidate datastore, validation and confirmed commit; RESTCONF is simpler, stateless, and not a replacement.
- Neither protocol gives a network-wide transaction: an orchestrator builds it.
- RESTCONF edits meet NETCONF locks and a shared candidate when both run on one device.
