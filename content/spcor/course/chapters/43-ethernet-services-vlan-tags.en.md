A chain of clinics rents Ethernet from the provider. Two clinics need a private line between them, all the clinics want one common LAN, and every clinic must reach the head office's cameras without seeing the other clinics. A site outside the provider's area must join too. This chapter builds these four services, then shows how a PE changes VLAN tags.

<!-- section: service-types | objectives: 4.2.1 -->
## Four services, two kinds of port

The definitions come from Mplify (formerly MEF). The customer sees a port, the **UNI** (user-network interface). Two providers meet at an **ENNI** (external network-network interface).

| Service | Connects | Who can talk to whom | Case |
| --- | --- | --- | --- |
| **E-Line** | Exactly two UNIs | One to one | Line between two clinics |
| **E-LAN** | Two or more UNIs | Everyone with everyone | Common LAN of the clinics |
| **E-Tree** | Roots and leaves | Root with root, root with leaf, never leaf with leaf | Cameras: the head office is the root |
| **E-Access** | At least one UNI and one ENNI | One site with another provider | The distant site, reached through a local provider |

The first three are sold to the final customer: the association of UNIs is an **EVC** (Ethernet virtual connection). E-Access is sold by one operator to another provider, and its connection is an **OVC** (operator virtual connection). It covers only one operator's part of the path.

Each service can use the whole port or one VLAN of it:

| | Whole port | One VLAN among several |
| --- | --- | --- |
| E-Line | EPL (Ethernet private line) | EVPL (Ethernet virtual private line) |
| E-LAN | EP-LAN | EVP-LAN |

With the VLAN form, one port of the customer carries several services.

> **Exam trap.** A hub-and-spoke drawing isn't always an E-Tree. If the spokes may talk to each other, it is an E-LAN.

<!-- section: building-blocks | objectives: 4.2.1 -->
## From the service to the configuration

| Block | Role | IOS XR | IOS XE |
| --- | --- | --- | --- |
| **Attachment circuit** (AC) | The port or VLAN where the customer's frames enter | A port or subinterface with `l2transport` | A `service instance` on the port |
| **Pseudowire** (PW) | Carries frames to a distant PE through the MPLS core | `neighbor` and `pw-id` | `xconnect` |
| Point-to-point connection | Joins two circuits, without learning MAC addresses | `xconnect group`, then `p2p` | `xconnect` under the service instance |
| **Bridge domain** | A virtual switch: learns MAC addresses and floods unknown destinations | `bridge group`, then `bridge-domain` | `bridge-domain` under the service instance |

Both systems call the VLAN form of an AC an **EFP** (Ethernet flow point). So an E-Line is a point-to-point connection and an E-LAN a bridge domain on each PE. An E-LAN over MPLS built with pseudowires is a **VPLS** (virtual private LAN service). Chapter 45 replaces the pseudowires with EVPN.

<!-- section: matching | objectives: 4.2.1, 4.2.4 -->
## Which circuit receives the frame?

`encapsulation` doesn't add a tag. It says **which frames belong** to this circuit. Here are four circuits on one port of PE1 (IOS XR):

```text
interface GigabitEthernet0/0/0/1.1 l2transport
 encapsulation default
!
interface GigabitEthernet0/0/0/1.2 l2transport
 encapsulation dot1q 2
!
interface GigabitEthernet0/0/0/1.3 l2transport
 encapsulation dot1q 2 second-dot1q 3
!
interface GigabitEthernet0/0/0/1.4 l2transport
 encapsulation dot1q 4 second-dot1q any
```

The most specific match wins, not the first line:

1. Two tags, both given.
2. The outer tag given, `any` for the inner one.
3. One tag with `exact`.
4. The outer tag given, whatever follows.
5. No tag, with `encapsulation untagged`.
6. `encapsulation default`, for the rest.

| Frame | Circuit | Why |
| --- | --- | --- |
| Outer 2, inner 3 | .3 | Both tags match |
| Outer 2, inner 9 | .2 | `dot1q 2` accepts more tags behind the first |
| Tag 2 alone | .2 | One tag matches |
| Outer 4, inner 50 | .4 | `any` accepts every inner tag |
| Tag 7 alone | .1 | Nothing else matches |

With `encapsulation dot1q 2 exact`, circuit .2 would refuse the second frame, which would go to the default circuit. Ranges and lists are possible, such as `encapsulation dot1q 6-10`. On IOS XE, a frame that no service instance matches is dropped.

> **Exam trap.** On IOS XR, `encapsulation dot1q 2` without `exact` also takes double-tagged frames whose outer tag is 2.

<!-- section: e-line-configuration | objectives: 4.2.1 -->
## Configuring an E-Line

Clinic A is on VLAN 20 of PE1, clinic B on VLAN 30 of PE2. PE1 runs IOS XR:

```text
interface GigabitEthernet0/0/0/1.20 l2transport
 encapsulation dot1q 20
 rewrite ingress tag pop 1 symmetric
!
l2vpn
 xconnect group CLINICS
  p2p A-TO-B
   interface GigabitEthernet0/0/0/1.20
   neighbor 10.0.0.2 pw-id 2030
```

PE2 runs IOS XE:

```text
interface GigabitEthernet0/0/3
 service instance 30 ethernet
  encapsulation dot1q 30
  rewrite ingress tag pop 1 symmetric
  xconnect 10.0.0.1 2030 encapsulation mpls
```

The pseudowire comes up when three things agree:

- each PE names the other's address, and has a label path to it;
- the **PW ID** is the same at both ends (2030). The VLAN IDs and the names can differ;
- the **MTU** of the two attachment circuits is the same.

For a port-based service (EPL), IOS XR puts `l2transport` under the physical interface, without a subinterface or `encapsulation`.

```text
RP/0/RP0/CPU0:PE1# show l2vpn xconnect group CLINICS
XConnect                Segment 1                    Segment 2
Group      Name    ST   Description         ST       Description         ST
---------------------   --------------------------   --------------------------
CLINICS    A-TO-B  UP   Gi0/0/0/1.20        UP       10.0.0.2    2030    UP
```

Segment 1 is the attachment circuit, segment 2 the pseudowire. The first segment `DN` leads to the port; the second one alone leads to the core or to a disagreement between the PEs. `SB` is a **backup pseudowire** in standby: it takes over when the main one goes down.

A **control word** after the labels keeps the frames in order. Without it, a P router can take a frame whose MAC address starts with 4 or 6 for an IP packet, and spread one flow over several paths.

<!-- section: e-lan-configuration | objectives: 4.2.1 -->
## Configuring an E-LAN

Each PE has a bridge domain, with its attachment circuits and one pseudowire to **every** other PE. On IOS XR, these pseudowires go in a **VFI** (virtual forwarding instance):

```text
l2vpn
 bridge group CLINICS
  bridge-domain COMMON-LAN
   interface GigabitEthernet0/0/0/1.40
   !
   vfi COMMON-LAN-VFI
    neighbor 10.0.0.2 pw-id 40
    !
    neighbor 10.0.0.3 pw-id 40
```

**Split horizon** prevents loops without spanning tree in the core: a frame received from one pseudowire of the VFI isn't sent to another one. The full mesh of pseudowires has already carried it to every PE.

| Traffic | By default on IOS XR |
| --- | --- |
| Attachment circuit to attachment circuit | Forwarded |
| Attachment circuit to pseudowire of the VFI, and back | Forwarded |
| Pseudowire of the VFI to pseudowire of the same VFI | Blocked |

To isolate attachment circuits too, put `split-horizon group` under each of them. An **access pseudowire**, configured under the bridge domain but outside the VFI, counts as an attachment circuit: it exchanges frames with the VFI. If one pseudowire of the mesh is missing, two sites lose each other while both still reach the third one: no PE relays between pseudowires.

A bridge domain can limit its MAC addresses. At the limit, IOS XR floods the frames for unknown addresses (`flood`), drops them (`no-flood`) or drops everything (`shutdown`). When an attachment circuit goes down, an LDP **MAC withdrawal** tells the other PEs to forget the addresses.

On IOS XE, local circuits share a LAN when their service instances name the same bridge domain:

```text
interface GigabitEthernet0/0/1
 service instance 40 ethernet
  encapsulation dot1q 40
  rewrite ingress tag pop 1 symmetric
  bridge-domain 40
```

<!-- section: e-tree-e-access | objectives: 4.2.1 -->
## E-Tree and E-Access

**E-Tree** is an E-LAN with one more rule: no leaf-to-leaf traffic. Two places need a filter:

- **on one PE**, the leaf circuits are placed in one split horizon group;
- **between PEs**, each PE must know which distant sites are leaves. EVPN can say it (chapter 45).

With EVPN on IOS XR, a bridge domain is declared as a leaf. Without this declaration, it is a **root**:

```text
l2vpn
 bridge group CLINICS
  bridge-domain CAMERAS
   etree
    leaf
   !
   interface GigabitEthernet0/0/0/1.50
   !
   evi 500
```

Its circuits then enter one split horizon group automatically.

For **E-Access**, the local operator joins two attachment circuits: the UNI of the distant site and the ENNI toward our provider. On the ENNI, an outer tag identifies each customer connection, so one link between the two operators carries many of them (802.1ad, chapter 44).

<!-- section: tag-rewrite | objectives: 4.2.4 -->
## Changing the tags: pop, push, translate

By default, IOS XR **keeps** all the tags. The command `rewrite ingress tag` changes them, and its wording is always from the point of view of the frame that **enters** the attachment circuit.

| Operation on a frame that enters | IOS XR command | On a frame that leaves, with `symmetric` |
| --- | --- | --- |
| Remove the outer tag | `rewrite ingress tag pop 1 symmetric` | Adds the tag again |
| Remove two tags | `rewrite ingress tag pop 2 symmetric` | Adds both again |
| Add a tag | `rewrite ingress tag push dot1q 100 symmetric` | Removes it |
| Replace the outer tag | `rewrite ingress tag translate 1-to-1 dot1q 30 symmetric` | Puts the first tag back |

`translate` also exists as 1-to-2, 2-to-1 and 2-to-2. On an outgoing frame, `pop` uses the values given in `encapsulation`: this is how PE2 knows that it must add 30. With a list or a range of VLANs, IOS XR accepts `symmetric` only with `push`.

Follow a frame of clinic A through the E-Line above:

| Place | Tag |
| --- | --- |
| Clinic A to PE1 | 20 |
| In the pseudowire, after `pop 1` | none |
| PE2 to clinic B, after the symmetric operation | **30** |
| Answer: clinic B to PE2 | 30 |
| In the pseudowire | none |
| PE1 to clinic A | **20** |

Each clinic keeps its own VLAN number, without `translate`. If a bridge domain has a BVI, its routed interface, every circuit must pop **all** its tags, or the BVI drops the frames.

> **Exam trap.** `rewrite ingress tag pop 1 symmetric` doesn't deliver untagged frames to the customer. At the exit, `symmetric` pushes the tag again.

<!-- section: verify-faults | objectives: 4.2.1, 4.2.4 -->
## Finding the fault

**MTU.** On IOS XR, an attachment circuit that keeps one tag shows an MTU of 1504 with a 1500-byte payload; if the tag is popped, it shows 1500. PE3, an IOS XR router, replaces PE2, and the engineer forgets the rewrite:

```text
RP/0/RP0/CPU0:PE3# show l2vpn xconnect group CLINICS detail
  AC: GigabitEthernet0/0/0/1.30, state is up
    Type VLAN; Num Ranges: 1
    VLAN ranges: [30, 30]
    MTU 1504; XC ID 0x840006; interworking none
```

PE1 pops its tag and announces 1500. The values differ, so the pseudowire stays down although every address and PW ID is right. The correction is the same rewrite on both sides, not a larger MTU in the core.

**No rewrite in a bridge domain.** Two circuits, VLAN 20 and VLAN 30, share a bridge domain without a rewrite. A frame that enters with tag 20 leaves on the other circuit still with tag 20, because IOS XR doesn't compare outgoing tags with `encapsulation` by default. The customer's switch expects tag 30. Correct it with `pop 1 symmetric` on both. `ethernet egress-filter strict` only makes the router drop such frames.

| Evidence | Cause |
| --- | --- |
| AC `UP`, pseudowire `DN`, different MTU at the two ends | Rewrite or interface MTU not the same |
| AC `UP`, pseudowire `DN`, same MTU | PW ID, neighbor address or label path |
| Both segments `UP`, frames with two tags missing | Another circuit matches them better, or `exact` excludes them |
| Everything `UP`, frames arrive with the wrong VLAN | Rewrite missing at one point |

On IOS XE, `show ethernet service instance` gives the state and encapsulation of a service instance.

> **Exam tip.** Write the tags at three places: before the PE, inside the service, after the distant PE.

<!-- section: key-points -->
## Key points

- E-Line: two UNIs. E-LAN: all with all. E-Tree: no leaf-to-leaf traffic. E-Access: a UNI and an ENNI, sold to another provider.
- E-Line = point-to-point connection; E-LAN = bridge domain with split horizon between the pseudowires of a VFI.
- `encapsulation` selects frames, `rewrite` changes them. The most specific match wins.
- PW ID and MTU must agree at both ends; VLAN IDs may differ.
- `pop 1 symmetric` removes the tag at the entry and adds it at the exit.
