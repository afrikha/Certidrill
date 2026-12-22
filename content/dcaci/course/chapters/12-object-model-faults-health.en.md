Everything in ACI is an object: a switch, a port, a tenant, a policy, a fault, a user login. The APIC stores them in one tree, and the GUI, the CLI and the REST API are three ways to read or change it. This chapter explains how the tree works (1.2.1), then how to use the operational objects that hang from it: faults, events, audit logs and health scores (1.3.1).

<!-- section: management-information-tree | objectives: 1.2.1 -->
## The management information tree

The **management information model** (MIM) defines the classes: what a tenant or a port is, which properties it has, what it may contain. The **management information tree** (MIT) holds the instances. Every node of the tree is a **managed object** (MO).

| Term | Meaning | Example |
| --- | --- | --- |
| Class | Type of object, written `package:Class` or `packageClass` | `fv:AEPg`, `fvAEPg` |
| Relative name (RN) | Name of an object under its parent, with a class prefix | `epg-web` |
| Distinguished name (DN) | Full path from the root, unique in the fabric | `uni/tn-ExampleCorp/ap-Store/epg-web` |
| `uni` | The policy universe: everything you configure | `uni/infra`, `uni/fabric`, `uni/tn-ExampleCorp` |
| `topology` | The physical fabric: pods, nodes, ports | `topology/pod-1/node-101` |

Classes to recognize in exhibits:

| Class | Object |
| --- | --- |
| `fvTenant`, `fvCtx`, `fvBD`, `fvAp`, `fvAEPg` | Tenant, VRF, bridge domain, application profile, EPG |
| `vzBrCP` | Contract |
| `infraInfra` | Access policies (`uni/infra`) |
| `fabricNode` | Switch or APIC |
| `faultInst`, `eventRecord`, `aaaModLR` | Fault, event, audit log entry |

> **Exam trap.** The class of a VRF is `fvCtx` (formerly "context", also called private network), not `fvVrf`. In DNs, its prefix is `ctx-`.

An object's name is part of its DN, so an object **can't be renamed**. You create a new one and delete the old one, or use an alias, a label shown in the GUI that leaves the DN alone.

<!-- section: logical-concrete-model | objectives: 1.2.1 -->
## From logical model to concrete model

You never configure a switch in ACI. You change the **logical model** on the APIC, and the fabric does the rest:

1. You create or change logical objects (tenant, EPG, access policies) through the GUI or the REST API.
2. The APIC validates them, stores them in the MIT, and resolves the relations between them.
3. The policy is sent to the switches that need it, where it becomes the **concrete model**.
4. The switch programs its software and hardware from the concrete model.

You state the desired result, and the fabric works out what to program where. If a node can't apply the policy, a fault is raised. The configuration usually isn't refused.

Relations between objects are objects too, with `Rs` (relation source) in their class name:

| Relation type | How it points | Example |
| --- | --- | --- |
| Explicit | By the DN of the target | `fvRsPathAtt`: an EPG to a port |
| Named | By the name of the target | `fvRsBd`: an EPG to a bridge domain, with `tnFvBDName` |

A named relation is resolved in the current tenant, then in tenant `common`, and for most policies in a `default` object. Bridge domains, VRFs and contracts never fall back to `default`; chapter 14 covers this case.

> **Exam trap.** The system `default` policies can be modified, and every object that uses them changes with them. Create named policies instead, and leave `default` as it is.

<!-- section: reading-the-tree | objectives: 1.2.1 -->
## Reading the tree: API Inspector, moquery and REST

| Tool | Where | Use |
| --- | --- | --- |
| **API Inspector** | System Tools icon in the GUI, **Show API Inspector** | Shows the REST calls the GUI sends while you click |
| **Object Store Browser** (Visore) | System Tools icon in the GUI | Read-only browser of the tree, searched by class or DN |
| `moquery` | APIC or switch CLI | Queries objects by class or DN |
| REST API | HTTPS to the APIC | Reads and writes anything the GUI can |

A URL addresses either one object or a class:

| Request | Returns |
| --- | --- |
| `GET /api/mo/uni/tn-ExampleCorp.json` | One tenant |
| `GET /api/class/fvTenant.json` | All tenants |
| `GET …?rsp-subtree-include=faults` | The object with its faults; `fault-records`, `audit-logs` and `event-logs` work the same way |

A write is a POST. Repeating it doesn't create duplicates, because the DN identifies the object. This payload, posted to `/api/mo/uni.json`, creates a tenant with a VRF and a bridge domain related to it by name:

```json
{ "fvTenant": {
    "attributes": { "name": "ExampleCorp" },
    "children": [
      { "fvCtx": { "attributes": { "name": "prod" } } },
      { "fvBD": {
          "attributes": { "name": "web-bd" },
          "children": [
            { "fvRsCtx": { "attributes": { "tnFvCtxName": "prod" } } }
          ] } }
    ] } }
```

> **Exam tip.** Asked for the quickest way to find the REST call behind a GUI action, answer API Inspector. To search objects by class or DN, answer Object Store Browser or `moquery`.

<!-- section: fault-lifecycle | objectives: 1.3.1 -->
## Faults and their lifecycle

A **fault** is an object (`faultInst`) created **under the object it affects**. It is stateful: it follows the condition until it ends. One parent holds only one instance per fault code; if the condition repeats, the counter `occur` increases.

| Property | Meaning |
| --- | --- |
| `code` | Fault identifier, such as F0532: a port that an EPG uses is down |
| `severity` | critical, major, minor or warning; then cleared |
| `lc` | Current lifecycle state |
| `cause`, `descr` | Reason, and readable text |
| `created`, `lastTransition` | When it appeared, when it last changed state |

| State | What happens | Default timer |
| --- | --- | --- |
| Soaking | Condition just detected; the system checks that it persists | 120 s |
| Soaking-Clearing | Condition gone before the end of soaking | 120 s (clearing) |
| Raised | Condition persisted; the fault takes its target severity | Until the condition ends |
| Raised-Clearing | Condition gone; the system checks that it stays gone | 120 s (clearing) |
| Retaining | Cleared severity; the fault is kept so that you can see it | 3,600 s |

If the condition returns during a clearing state, the fault goes back to Soaking or Raised. If it returns while the fault is Retaining, a **new** fault starts in Soaking. The timers are in **Fabric > Fabric Policies > Policies > Monitoring > Common Policy > Fault Lifecycle Policy**.

A fault is deleted when the retention timer ends, when you acknowledge a cleared fault, or when its parent object is deleted.

This port has no transceiver (attributes shortened):

```json
{ "faultInst": { "attributes": {
    "code": "F0546", "severity": "warning", "lc": "raised",
    "cause": "port-failure", "occur": "1", "ack": "no",
    "changeSet": "operStQual (New: sfp-missing)",
    "descr": "Port is down, reason:sfp-missing, used by:discovery"
} } }
```

You read it like this: the condition lasted longer than the soaking interval (`raised`), happened once, and nobody has acknowledged it.

A fault raised on a switch may also appear on the logical object. The EPG then carries a **fault delegate**, a copy that makes the problem visible in the tenant. Fixing the original clears both.

> **Exam trap.** A fault with severity *cleared* in state Retaining isn't an active problem. The condition ended; the object waits for its retention timer or for your acknowledgment.

<!-- section: acknowledge-squelch | objectives: 1.3.1 -->
## Acknowledge, squelch or fix

| Action | Scope | Effect |
| --- | --- | --- |
| Fix the cause | The condition | The fault clears by itself, then disappears after retention |
| **Acknowledge** | One fault instance | Marks it as seen. It still lowers the health score by default |
| **Ignore Fault** (squelch) | **All** faults of that code | No fault shown or logged, no effect on the health score, until you remove the rule |
| Fault severity assignment policy | A code, in a monitoring policy | Changes the severity of the code. Squelch rules are stored here too |

To exclude acknowledged faults from scores, select **Ignore Acknowledged Faults** in the health score evaluation policy of the common monitoring policy.

> **Exam trap.** "Too many faults of one known, harmless type" calls for squelching the code. Acknowledging handles one instance, and the next one appears as before. But squelching also hides future real problems with the same code.

Where to look: **System > Faults** for everything, the **Faults** tab of a tenant or EPG for its own subtree, and **Fabric > Inventory > node > Faults** for a switch. In the CLI, use `show faults` or a query with a filter:

```text
moquery -c faultInst -f 'fault.Inst.code=="F0467"'
```

<!-- section: events-audit-logs | objectives: 1.3.1 -->
## Events, audit logs and session logs

Faults say what is wrong now. Records say what happened. They are created once and never change.

| Record | Class | Answers |
| --- | --- | --- |
| Event | `eventRecord` | What happened? A link went down, a node joined |
| Fault record | `faultRecord` | Which states did a fault go through? One record per change |
| Audit log | `aaaModLR` | **Who changed what, and when?** |
| Session log | `aaaSessionLR` | Who logged in or out, and from which address? |
| Health record | `healthRecord` | When did a score change? |

An audit log entry names the affected DN, the user, the action (creation, modification or deletion) and the changed properties. The logs are in the **System > History** tabs, and each object has its own **History** tab, limited to its subtree.

The typical investigation combines them. An application stops at 14:05: the EPG shows a new fault created at 14:05, and the audit log of the tenant shows that a user removed the domain association from the EPG at 14:04. The fault gives the effect, the audit log gives the cause.

Records are kept in circular logs: 100,000 entries by default, configurable from 1,000 to 500,000, after which the oldest are purged. Set the size in **System > Controllers > Retention Policies**. For a longer history, export to an external system with syslog or Call Home (chapter 52). SNMP isn't the answer here: fault objects and records aren't reported through SNMP.

> **Exam tip.** "Which administrator deleted the bridge domain?" is the audit log. "Who logged in at night?" is the session log. "Did the link flap yesterday?" is the event log. A fault never contains a user name.

<!-- section: health-scores | objectives: 1.3.1 -->
## Health scores

A health score goes from 0 to 100, where 100 is perfect. It is computed from the faults of an object and the scores of its children and related objects, so one number tells you where to dig.

| Score | Built from |
| --- | --- |
| System and pod | Leaf scores weighted by the number of endpoints learned on each leaf, combined with the spine scores |
| Tenant | Scores of its logical objects, wherever they are deployed |
| EPG | Score of its deployment on each leaf, weighted by endpoints learned there |
| Any managed object | Its own faults and its child categories, each with an impact level |

The impact level says how much a child category weighs on its parent:

| Level | Factor | Default example |
| --- | --- | --- |
| Maximum | 100 % | Fabric ports |
| High | 80 % | Leaf ports |
| Medium | 50 % | – |
| Low | 20 % | – |
| None | 0 % | Categories excluded from the calculation |

Because the weight is the number of endpoints, a badly degraded leaf with two endpoints barely moves the system score, while a small problem on a leaf with 800 endpoints does. Open the health view of an object to see which child lowers the score, then read the faults of that child.

A score is an indicator, not a diagnosis. An EPG at 100 can still be unreachable because no contract exists: a missing contract is a valid configuration and raises no fault.

> **Exam trap.** Health scores fall because of faults. Events and audit entries never change a score by themselves.

<!-- section: key-points -->
## Key points

- One tree (MIT) of managed objects; the DN is unique and permanent, so objects can't be renamed.
- You configure the logical model on the APIC; switches render it as the concrete model. Incomplete relations raise faults instead of errors.
- API Inspector shows the GUI's REST calls; `moquery` and the Object Store Browser query by class or DN.
- Fault lifecycle: Soaking (120 s), Raised, Raised-Clearing (120 s), Retaining (3,600 s), deleted.
- Acknowledge affects one instance and still counts in the score by default; Ignore Fault silences the code.
- Fault = stateful problem; event = something happened; audit log = who changed what; session log = who logged in.
- Health score 0 to 100, weighted by learned endpoints, driven by faults and impact levels.
