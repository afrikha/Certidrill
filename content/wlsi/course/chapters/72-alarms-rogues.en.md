An unknown access point announces your SSID. Another one is plugged into a socket of the meeting room. A third belongs to the bakery next door. The access points hear all three, and somebody must decide: ignore, watch, find or stop. This chapter covers objectives 7.2.1 and 7.2.2: turn on the right alarms, let the rules sort the rogues on the Catalyst 9800 and on Catalyst Center, and use containment only when it is allowed and useful. Rogues on a map are in chapter 43, attack signatures (aWIPS) in chapter 55, and RF interferers in chapter 73.

<!-- section: two-consoles | objectives: 7.2.1, 7.2.2 -->
## Two consoles, two vocabularies

The same rogue has one name on the controller and another on Catalyst Center. This is the first difficulty.

| | Catalyst 9800 | Catalyst Center |
| --- | --- | --- |
| Sees | The rogues heard by its own access points | The rogues of all its controllers, by site |
| Sorts by | **Classification**: Friendly, Malicious, Custom, Unclassified | **Type**: Rogue on wire, Honeypot, Interferer, Neighbor, or your own rule |
| Urgency | State: Alert, Threat, Contained... | **Threat level**: High, Potential, Informational |
| Rules | On each controller | In a profile assigned to sites |
| Wired side | Marks a rogue found on the wired network | Names the **switch port**, and can shut it down |

The numbers of the two consoles can differ. Catalyst Center groups the threats, and shows for each BSSID only the strongest access point of each controller. The controller shows all of them.

<!-- section: controller-alarms | objectives: 7.2.1 -->
## Alarms of the controller

The controller doesn't wait for you to look: it can send **SNMP traps**. By default, only the access point traps are enabled. Rogue alarms must be turned on:

```text
WLC-1(config)# snmp-server host 10.10.10.50 version 2c ExampleCommunity
WLC-1(config)# snmp-server enable traps wireless rogue
WLC-1(config)# trapflags rogue-ap
WLC-1(config)# trapflags rogue-client
WLC-1(config)# snmp-server enable traps wireless AP
WLC-1(config)# trapflags ap register
```

Three elements work together: a **destination** (`snmp-server host`), a **category** (`snmp-server enable traps wireless`), and a **flag** (`trapflags`). Without a destination, nothing leaves. `show run | section trapflag` lists the active flags.

Too many alarms are as bad as none. Reduce them at the source, in the AP join profile and in the global settings:

| Setting | Effect |
| --- | --- |
| `rogue detection min-rssi -75` | Ignores rogues that are heard more weakly |
| `rogue detection min-transient-time 900` | Ignores rogues present for less than 15 minutes |
| `wireless wps rogue ap timeout 1200` | A silent rogue stays 20 minutes before it is removed, so it doesn't appear and disappear |
| `wireless wps rogue ap notify-rssi-deviation 10` | Reports a change of signal only from 10 dB |

Cisco recommends these four values for a controller that reports to Catalyst Center. They are a compromise: a rogue that is used for five minutes is no longer reported.

**Security level.** `wireless wps rogue security-level` sets several values together. The default level is **custom**, where you choose each one. The best practices guide recommends at least **high**: minimum RSSI −80 dBm, and removal after 1,200 seconds. The values of **low**, **high** and **critical** are fixed. To change one of them, go back to custom and set each value.

**Entries that stay.** The timeout removes rogues in the states Alert and Threat. The states Internal, External, Contained and Contained Pending never expire.

**Rogue clients.** `wireless wps rogue client client-threshold 20` sends a trap when a rogue has 20 clients. `wireless wps rogue client aaa` checks the MAC address of each rogue client on the AAA server, which shows the company's own devices on a foreign network.

<!-- section: classification-rules | objectives: 7.2.1 -->
## Classification on the controller

For each report, the controller decides in this order:

1. Is the MAC address in the **friendly** list? Then *Friendly*.
2. Otherwise, the **rules**, by priority. The first one that matches decides.
3. No match: **Unclassified**, state Alert.

One case ignores the rules: a rogue detected **on the wired network** becomes *Malicious*, state **Threat**.

By default, **no rule is active**. You can create up to 64. This one marks as malicious any foreign access point that uses an SSID of the company:

```text
WLC-1(config)# wireless wps rogue rule OUR-SSID priority 1
WLC-1(config-rule)# classify malicious state alert
WLC-1(config-rule)# condition infrastructure
WLC-1(config-rule)# match any
WLC-1(config-rule)# no shutdown
WLC-1(config-rule)# exit
```

| Condition | Meaning |
| --- | --- |
| `infrastructure` | The SSID is known to this controller |
| `ssid`, `wildcard-ssid` | A name, or a part of a name |
| `rssi` | From −95 to −50 dBm: a **minimum**, but a **maximum** in a friendly rule |
| `client-count`, `duration` | At least this number of clients, or this time |
| `encryption` | Open, or a type of security |

`match all` needs every condition, `match any` only one. Rules for rogues with your SSID are always justified. A rule on RSSI alone is only for isolated buildings: in a city center, it would condemn all the neighbors.

**By hand.** Known devices leave the list of unknown ones:

```text
WLC-1(config)# wireless wps rogue ap friendly 0200.5e10.0b02 state external
WLC-1(config)# wireless wps rogue ap malicious 0200.5e10.0a01 state alert
```

| Class | States |
| --- | --- |
| Friendly | **Internal**: yours, such as a lab. **External**: a neighbor's. **Alert** |
| Malicious | **Alert**, **Threat** (on the wired network), **Contained**, **Contained Pending** |
| Unclassified | **Alert**, **Contained**, **Contained Pending** |
| Custom | **Alert**, **Contained**. Given by a rule only, never by hand |

After detection, a rogue stays about **three minutes** in a waiting state. When you add or change a rule, the controller classifies the rogues in the state **Alert** again. Rules don't apply to rogues that were classified by hand, to rogue clients, or to ad hoc networks. The clients of a *Friendly* rogue are no longer tracked.

> **Exam trap.** The rule is correct, and rogues remain *Unclassified*. Check that the rule was enabled with `no shutdown`, and that a rule with a better priority doesn't match first. To change a priority, disable the rule first.

<!-- section: catalyst-center-types | objectives: 7.2.2 -->
## Classification on Catalyst Center

The **Rogue and aWIPS** application is a separate package. For an access point that it doesn't manage, Catalyst Center asks these questions:

| Question | Type | Threat level |
| --- | --- | --- |
| Does it announce one of **your SSIDs**? | **Honeypot** | High |
| Is it connected to **your wired network**? | **Rogue on wire** | High |
| Heard **above** −75 dBm? | **Interferer** | Potential |
| Heard at **−75 dBm or below**? | **Neighbor** | Informational |

*Rogue on wire* needs Cisco switches that are **managed by Catalyst Center**. When the proof is the MAC address of a rogue client or of the gateway, the type stays for **seven days** after the client has gone. Otherwise, the personal router in the meeting room, heard loudly, is only an *Interferer*.

You can adapt the result in three ways:

| Tool | Use | Limits |
| --- | --- | --- |
| **Allowed access point list** | Known devices, by MAC address, one by one or by file | Not for impersonation or beacon attacks |
| **Allowed vendor list** | A vendor's devices are no longer *High*: choose *Potential* or *Informational* | The vendor name is case sensitive |
| **Rogue rule** | A threat level of your choice for interferers and neighbors | Conditions: SSID, RSSI, encryption, channel width, minimum number of clients |

A rule does nothing alone. It belongs to a **rule profile** (five rules at most), and the profile is assigned to a **site**. A site has one profile. Floors inherit it, and a profile assigned directly to a floor wins. New rules apply to **new** data: a rogue that was already classified doesn't change. The controller does the opposite for its rogues in the state Alert. If an allowed vendor and a rule profile apply to the same site, the **vendor** wins.

> **Exam trap.** *Interferer* on Catalyst Center is a **rogue access point** heard loudly, with a BSSID. A microwave oven is an RF interferer, and belongs to chapter 73.

<!-- section: containment | objectives: 7.2.1, 7.2.2 -->
## Containment: what it does, and its limits

**Wireless containment** sends deauthentication and disassociation frames, so that clients leave the rogue. **Wired containment** shuts down the switch port.

| | Wireless containment | Wired containment |
| --- | --- | --- |
| From | Controller, or Catalyst Center (**Start Containment**) | Catalyst Center (**Shutdown Switchport**) |
| For which type | Honeypot, Interferer, Neighbor, and custom rules of level High or Potential | Rogue on wire only |
| Condition | – | Port in **access** mode; a trunk must be handled by hand |
| To undo | **Stop Containment** | By hand, on the switch |

On the controller, the last number is the containment level, here two access points:

```text
WLC-1(config)# wireless wps rogue ap malicious 0200.5e10.0a01 state contain 2
```

Manual containment uses one to four access points and has the highest priority. Containment by a rule comes next, and uses one access point. Auto-containment comes last.

**Before you start.** Cisco warns that containment has legal implications and is illegal in some countries. It also costs airtime on access points that serve clients. The best practices guide advises you to evaluate automatic containment carefully, or to avoid it. A strong signal isn't a proof that a device attacks you.

**When it stays "Pending".** Three causes:

| Cause | Explanation |
| --- | --- |
| **PMF** on the rogue | Its clients refuse forged frames, so by default the controller doesn't start. Since IOS XE 17.12.1, `rogue detection containment pmf-denial` is an option for access points in local mode with centrally switched WLANs |
| **DFS channel** | Containment isn't allowed there; it starts if the rogue changes channel |
| **No free resource** | A radio that serves clients contains three BSSIDs at most, a monitor mode radio six |

*Partial* means that some BSSIDs of the rogue are contained or pending, and others are open.

On Catalyst Center, **automatic** containment is possible only for *Honeypot* and for rules with the level *High*. aWIPS threats can't be contained.

<!-- section: issues-events | objectives: 7.2.2 -->
## Issues and notifications on Catalyst Center

Rogues have their own dashboard. Other alarms are **issues** of Assurance, such as an access point that leaves its controller or restarts again and again.

| Priority | Meaning |
| --- | --- |
| **P1** | Critical, wide impact |
| **P2** | Major, several devices or clients |
| **P3** | Minor, local impact |
| **P4** | Warning |

For each issue, you can change the priority, the threshold (when there is one), or disable it. In the list, choose **Resolve** when it is corrected, or **Ignore** for a number of hours, for example during planned work. Disabling an issue to hide one night of work would hide the real failure of the next week too.

To be informed of rogues, subscribe to **rogue events**. The destinations are webhook, PagerDuty, Webex and syslog; the guide doesn't name email. These events concern the **High** level only: a new threat, a deleted one, a change to or from High, or a change of type while the level stays High. A new *Neighbor* sends none.

> **Exam trap.** "We receive no notification for the access point of the shop next door." It is *Informational*, so this is normal. If it must alert you, a rogue rule has to give it the level *High*.

<!-- section: case | objectives: 7.2.1, 7.2.2 -->
## Case: three rogues, three answers

```text
WLC-1# show wireless wps rogue ap summary
MAC Address     Classification  State   #APs  #Clients  Highest-RSSI-Det-AP  RSSI  Channel
-------------------------------------------------------------------------------------------
0200.5e10.0a01  Malicious       Alert   3     4         0200.5e20.0010       -52   36
0200.5e10.0b02  Unclassified    Alert   1     0         0200.5e20.0030       -83   6
0200.5e10.0c03  Malicious       Threat  2     1         0200.5e20.0020       -47   11
```

(Some columns are removed. This controller has a lower minimum RSSI than the −75 dBm above, so it still reports the second rogue.)

| Rogue | Reading | Action |
| --- | --- | --- |
| `…0a01` | The rule `OUR-SSID` matched. On Catalyst Center: **Honeypot**. Four clients | Urgent. Find it near `…0010`, and warn the four users. Containment only after a legal decision |
| `…0b02` | One access point hears it weakly, no client. **Neighbor** | Friendly, External |
| `…0c03` | **Threat**: on the wired network. **Rogue on wire** | Open **Switch Port Detail** in Threat 360, then **Shutdown Switchport**, and remove the device |

For the third one, wireless containment is the wrong tool. The device would stay connected to the network.

<!-- section: key-points -->
## Key points

- Controller: friendly list, then rules by priority, then Unclassified. A rogue on the wired network is *Malicious*, *Threat*, whatever the rules say.
- No rule is active by default, and rogue traps are off by default.
- Catalyst Center: your SSID = Honeypot; managed switch port = Rogue on wire; above −75 dBm = Interferer; the rest = Neighbor.
- Rules of Catalyst Center live in a profile assigned to a site, and apply to new data.
- Wired containment shuts an access port and is undone by hand. Wireless containment stays pending with PMF, on a DFS channel or without a free radio.
- Containment has legal implications. Automatic containment: Honeypot and High rules only.
- Rogue events are sent for the High level only.
