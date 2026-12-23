A head-end can compute many paths alone (chapter 46). It can't when it doesn't see what it needs: the topology of another domain, the path of another head-end, or a tree with many leaves. A **path computation element** (PCE) does that work. This chapter connects routers to the Cisco **SR-PCE**, then uses it for disjoint paths, shared risk link groups (SRLG) and Tree SID.

Case: AS 64500, head-end R1 (10.0.0.1), egress R6 (10.0.0.6), SR-PCE at 10.0.0.100, a second one at 10.0.0.101.

| Path from R1 to R6 | IGP cost | SRLGs crossed |
| --- | --- | --- |
| Top: R1–R2–R6 | 10 + 10 = 20 | 100, 300 |
| Middle: R1–R3–R6 | 15 + 15 = 30 | 100, 200 |
| Bottom: R1–R4–R6 | 20 + 20 = 40 | 400 |

R1–R2 and R1–R3 leave the building in the same duct: both links carry SRLG 100.

<!-- section: pce-roles | objectives: 4.3.3 -->
## Who does what: PCE, PCC, PCEP and BGP-LS

| Element | Role |
| --- | --- |
| **PCC** (path computation client) | The head-end. It requests paths, reports its policies, installs the result |
| **SR-PCE** | IOS XR router that computes paths. It is **stateful**: it knows the topology and the policies reported to it |
| **PCEP** | The protocol between them, on TCP port 4189 |
| **IGP or BGP-LS** | How the SR-PCE learns the topology: as a member of the IGP, or through BGP link-state sessions from a router of each domain |

Three ways to use it:

| Mode | Who creates the policy | Messages |
| --- | --- | --- |
| Request | The PCC, for a path that it can't or may not compute | The PCC asks, the PCE replies with a path |
| **Delegation** | The PCC, which hands control of the path to the PCE | `PCRpt` reports the policy; the PCE changes it with `PCUpd` |
| **PCE-initiated** | The PCE | `PCInitiate` from the PCE, then `PCRpt` if the PCC accepts or `PCErr` if it refuses |

The PCE isn't in the data path. The PCC keeps the ownership of the policy state; delegation gives the right to change the path, and the PCC can take it back.

<!-- section: pce-configuration | objectives: 4.3.3 -->
## Configuring the SR-PCE and its clients

On the SR-PCE (IOS XR):

```text
pce
 address ipv4 10.0.0.100
 state-sync ipv4 10.0.0.101
```

On R1, the client:

```text
segment-routing
 traffic-eng
  pcc
   source-address ipv4 10.0.0.1
   pce address ipv4 10.0.0.100
    precedence 100
   !
   pce address ipv4 10.0.0.101
    precedence 200
   !
   report-all
```

- **Precedence**: 0 to 255, the **lowest** value is the best PCE. With equal values, the highest address wins.
- **`report-all`** reports every policy to the PCE, including those that R1 computed itself.
- **Security**: a `keychain` on the PCC, TCP-AO on the SR-PCE. TCP-AO and MD5 can't be used together.
- **`state-sync`** makes two SR-PCEs exchange what their clients report. Configure it on both: on one only, the state passes in one direction.
- **`timers delegation-timeout`**, under `pcc`: how long a delegated policy stays up without a PCE (60 seconds by default).
- **`maximum-sid-depth`**: if the path needs more SIDs, the PCE answers "no path".

The topology. A router of the domain that the SR-PCE doesn't belong to exports its link-state database:

```text
router isis 1
 distribute link-state instance-id 100
!
router bgp 64500
 address-family link-state link-state
 !
 neighbor 10.0.0.100
  remote-as 64500
  update-source Loopback0
  address-family link-state link-state
```

`instance-id` separates the domains in BGP-LS: use a different value for each.

> **Exam trap.** The PCEP session can be up while no path is found. PCEP carries requests and reports; it doesn't replace `distribute link-state` and BGP-LS for the topology.

To ask for a path, add `pcep` under `dynamic` in the policy or the on-demand template. In a template, `dynamic` alone tries the head-end first and the SR-PCE second.

```text
RP/0/RP0/CPU0:R1# show segment-routing traffic-eng pcc ipv4 peer

PCC's peer database:
--------------------

Peer address: 10.0.0.100, Precedence: 100, (best PCE)
  State up
  Capabilities: Stateful, Update, Segment-Routing, Instantiation

Peer address: 10.0.0.101, Precedence: 200
  State up
  Capabilities: Stateful, Update, Segment-Routing, Instantiation
```

If the best PCE is lost, the PCC can delegate its policies to the other one. `Instantiation` is the capability that PCE-initiated policies need, on both sides.

**IOS XE** uses other words for the same client. The guide shows `mpls traffic-eng pcc peer 10.0.0.100 source 10.0.0.2 precedence 100`, a tunnel with `path-option 10 dynamic pce segment-routing`, and `show pce client peer`. The lowest precedence wins there too; the default is 255.

| Symptom | Check |
| --- | --- |
| Peer not up | Route to the PCE address, `source-address`, authentication |
| Peer up, no path | Topology on the SR-PCE (`show pce ipv4 topology`), constraints too strict |
| Policy absent on the SR-PCE (`show pce lsp`) | Computed locally and `report-all` missing |

<!-- section: disjoint-paths | objectives: 4.3.3, 4.3.4 -->
## Disjoint paths

Two circuits must not fail together. Each policy joins the same **disjoint group**, and the SR-PCE computes the pair. The two policies may start on different head-ends.

```text
segment-routing
 traffic-eng
  on-demand color 101
   dynamic
    pcep
    !
    metric
     type igp
    !
    disjoint-path group-id 775 type link
```

The second policy uses another color, or sits on another head-end, with the **same group ID**. The clients signal the group in PCEP, so the SR-PCE needs no configuration for it. For clients that can't signal it, `pce`, `disjoint-path` on the SR-PCE lists the two LSPs.

| Type | The two paths don't share | They may still share |
| --- | --- | --- |
| `link` | A link | Nodes, and links with a common risk |
| `node` | A node | A common risk between different links |
| `srlg` | A risk group | Nodes |
| `srlg-node` | A risk group or a node | |

**What if it isn't possible?** By default the group isn't strict, and the SR-PCE lowers the requirement by steps:

1. `srlg`, `node`: if it can't be met, the SR-PCE tries link-disjoint paths.
2. `link` requested, or step 1 failed: it computes two shortest paths without any disjointness.

In **strict** mode the computation stops, no new path is returned, and the existing one isn't modified.

> **Exam trap.** Two policies up in a disjoint group don't prove that the paths are disjoint. Read `show pce association group-id 775` on the SR-PCE: the type, `Not Strict`, and the status (`Satisfied` when the request is met).

<!-- section: srlg | objectives: 4.3.4 -->
## SRLG: declaring what fails together

Routing sees R1–R2 and R1–R3 as independent links, but one digger cuts both. An **SRLG** is a number that you give to every link that shares a risk: a duct, a fiber, an optical shelf. A link can belong to several groups.

On IOS XR, membership is global configuration:

```text
srlg
 interface GigabitEthernet0/0/0/0
  name DUCT-A
 !
 interface GigabitEthernet0/0/0/1
  name DUCT-A
 !
 name DUCT-A value 100
```

OSPF and IS-IS flood the values with the other TE attributes, and BGP-LS has a TLV for them (RFC 9552). The computing node therefore needs two things: the group configured on **every** link concerned, and the attribute in its topology.

With two policies in one group:

| Type | Best pair | Total cost | Why |
| --- | --- | --- | --- |
| `link` or `node` | Top and middle | 20 + 30 = 50 | No common link, no common transit node; both use DUCT-A |
| `srlg` | Top and bottom | 20 + 40 = 60 | {100, 300} and {400} have nothing in common |

If R1–R4 fails, only top and middle remain, and they share SRLG 100. Without strict mode, the SR-PCE returns them as link-disjoint paths, with a common risk. In strict mode, it returns no new path.

> **Exam trap.** Node-disjoint isn't SRLG-disjoint: the top and middle paths have no node in common between R1 and R6, and one cut stops both.

SRLG serves in three other places:

| Function | Command (IOS XR) | Effect |
| --- | --- | --- |
| TI-LFA (chapter 45) | `fast-reroute per-prefix tiebreaker srlg-disjoint index <n>` | The backup avoids local links that share a group with the protected link |
| TI-LFA, whole area | `fast-reroute per-prefix srlg-protection weighted-global` (IS-IS) | Weighs the groups of remote links too, if their SRLGs are flooded or entered by hand |
| Flexible Algorithm (chapter 49) | `srlg exclude-any <name>` in the definition | Removes the links of a group from the topology of the algorithm |

The standard TI-LFA option looks only at **directly connected** links. A backup that joins the same duct two hops away isn't detected: that is what the global weighted option adds. The remote router must then advertise its groups, with `advertise application lfa link-attributes srlg` under IS-IS.

<!-- section: tree-sid-concept | objectives: 4.3.5 -->
## Tree SID: a multicast tree without a tree protocol

**Tree SID** carries multicast over segment routing. The core runs neither PIM nor mLDP: the SR-PCE computes a point-to-multipoint (P2MP) tree and programs each node through PCEP. Every node of the tree, transit routers included, must therefore be a **PCC**. On Cisco routers: IOS XR only.

RFC 9524 calls the state on each node a **replication segment**: an incoming SID, and a list of branches. A packet arrives with the Tree SID label, and the node sends one copy per branch.

| Role | Action |
| --- | --- |
| Root | Encapsulates the multicast packet and replicates it into the tree |
| Transit | Replicates and forwards |
| Leaf | Removes the label and delivers to the receivers |
| Bud | Leaf and transit at the same time |

A usual SR policy pushes the whole path at the head-end. Tree SID is the opposite: the packet carries the tree's label and the state is in the nodes, because a list of segments describes one path, not a tree.

<!-- section: tree-sid-configuration | objectives: 4.3.5 -->
## Static and dynamic trees

**Static tree.** The operator lists the leaves on the SR-PCE:

```text
pce
 segment-routing
  traffic-eng
   p2mp
    endpoint-set LEAVES
     ipv4 10.0.0.5
     ipv4 10.0.0.6
    !
    policy TV
     source ipv4 10.0.0.1
     color 10 endpoint-set LEAVES
     treesid mpls 15200
     candidate-paths
      preference 100
       dynamic
        metric
         type te
```

The label comes from the **SRLB** (15000 to 15999 by default). The edge routers then tie multicast to the tree:

| Router | Configuration (IOS XR) |
| --- | --- |
| Root and leaves | `multicast-routing`, `vrf`, `address-family ipv4`: `mdt static segment-routing` |
| Root | `router pim`, `vrf`, `address-family ipv4`: `sr-p2mp-policy TV`, then `static-group <group> <source>` |
| Leaf | `multicast-routing`, `vrf`, `address-family ipv4`: `static sr-policy TV` |

SR-PCE high availability isn't supported for static trees entered in the CLI: give their nodes a single PCE.

**Dynamic tree.** For multicast VPN, the PEs find each other with BGP. Under `multicast-routing`, in the VRF address family, they need `bgp auto-discovery segment-routing` and a tree type:

| Command | Tree |
| --- | --- |
| `mdt default segment-routing mpls color <n>` | Between all PEs of the VPN |
| `mdt partitioned segment-routing mpls color <n>` | Partitioned |
| `mdt data segment-routing mpls <threshold> color <n>` | For selected flows, to the leaves with receivers |

The color points to an on-demand template on the root, with metric and affinity. The SR-PCE needs a label range: `p2mp label-range min 30000 max 60000` under `pce segment-routing traffic-eng`. `p2mp fast-reroute lfa` in the same place protects the trees. When a leaf joins or leaves, the root updates the policy and the SR-PCE computes again.

Excerpt from a dynamic tree with one leaf:

```text
RP/0/RP0/CPU0:PCE1# show pce lsp p2mp

Tree: sr_p2mp_root_10.0.0.1_tree_id_524290
 Label:    30001     Operational: up  Admin: up
 Metric Type: TE
 Source: 10.0.0.1
 Destinations: 10.0.0.6
 Nodes:
  Node[0]: 10.0.0.2 (R2)
   Role: Transit
```

On the routers, `show segment-routing traffic-eng p2mp policy` gives the role, the incoming label and the replications.

| Symptom | Likely cause |
| --- | --- |
| Tree down, or a branch missing | A node on the way has no PCEP session with the SR-PCE |
| Tree up, no traffic at the root | The flow isn't tied to the policy (`static-group`) |
| Label arrives at the leaf, no delivery | `static sr-policy` missing on the leaf |

<!-- section: key-points -->
## Key points

- The PCC reports with `PCRpt`; the PCE updates with `PCUpd` or creates with `PCInitiate`. The lowest precedence is the best PCE.
- PCEP isn't the topology source: that is the IGP or BGP-LS.
- Same `group-id` on both policies; types `link`, `node`, `srlg`, `srlg-node`. Without strict mode, the SR-PCE falls back to weaker paths.
- An SRLG is entered by hand on each link; node-disjoint paths can share a duct.
- Tree SID: computed by the SR-PCE, state in the nodes, one label for the tree, every node a PCC, IOS XR only.
