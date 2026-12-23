A college shares one internet line between teachers, students and a softphone service. The line is full every day at noon. A DSCP value doesn't say which application fills it: most of the traffic arrives as best effort over HTTPS. Topic 2.3 asks you to implement **Application Visibility and Control (AVC)**: name the applications, then mark, limit or drop them. This chapter covers the classification engine, the configuration of both halves, the differences in FlexConnect, and what to check when nothing appears. Chapter 21 owns DSCP and user priority, and chapter 22 owns client policies and rate limits.

<!-- section: visibility-and-control | objectives: 2.3.1 -->
## Two halves: visibility, then control

AVC on a Catalyst 9800 combines three tools. You configure them in different places, and one can work without the last.

| Tool | Job | Where you configure it |
| --- | --- | --- |
| **NBAR2** (Network-Based Application Recognition) | Inspects packets and names the application of each flow | Started by the AVC settings of the policy profile |
| **Flexible NetFlow (FNF)** | Counts the flows per application and exports the result | Flow exporter and flow monitor, attached to the policy profile |
| **QoS policy (MQS)** | Acts on the application: mark, police, drop | Class map with `match protocol`, policy map, `service-policy` in the policy profile |

The first two give **visibility**: a graph of who uses what. The third gives **control**. A flow monitor alone changes nothing for the user.

Cisco's technical note asks for visibility first. Only an application that is recognized can be used in a control rule. The practical order is therefore: observe, decide, then write the rule.

NBAR2 recognizes about 1,500 applications, including many encrypted ones and ones with changing ports. The list comes from a **protocol pack**. You can load a newer pack without a new IOS XE image, and Cisco documents no service disruption during that upgrade. `show ip nbar protocol-pack active` shows the pack in use.

Recognition has limits. End-to-end encryption, QUIC and DNS over HTTPS can hide what NBAR2 needs to see.

> **Exam trap.** "The graph shows the video application, but the video isn't limited" isn't a classification fault. The flow monitor is attached, and the QoS policy is missing or attached to the wrong target or direction.

<!-- section: where-nbar-runs | objectives: 2.3.1 -->
## Where the engine runs

The engine runs where client traffic is switched. Learn this table first:

| Deployment | NBAR runs on | FNF configuration sent to the AP | Consequence |
| --- | --- | --- | --- |
| Local mode, central switching | **The controller** | No | The AP model doesn't matter |
| FlexConnect AP, WLAN with central switching | **The controller** | No | Same as local mode for that WLAN |
| FlexConnect AP, WLAN with local switching | **The AP** | Yes | The AP must support AVC; its limits apply |
| SD-Access fabric | **The AP** | Yes | No flow monitor cache on the AP |

The QoS policy follows the same logic. With central switching, the controller applies it. With local switching or in a fabric, the AP applies the policy that you defined on the controller.

General restrictions of the feature:

- **Multicast traffic** isn't supported. A multicast video stream needs the tools of chapter 32.
- AVC isn't supported on the management port of the controller.
- **Layer 2 roaming between controllers** isn't supported. In local mode, Layer 3 roaming is: the traffic keeps passing through the anchor controller.
- With a foreign and an anchor controller, the application data is visible on the **anchor**.
- AVC inspection costs throughput. Cisco's best practices speak of up to 30 %, and advise against AVC on a controller that already runs close to its maximum forwarding capacity.

> **Exam trap.** The access point mode isn't enough to find the engine. A FlexConnect AP can carry one WLAN with central switching and another with local switching. Read the switching mode of the **policy profile**.

<!-- section: configure-visibility | objectives: 2.3.1 -->
## Configure visibility

The college uses local mode and central switching. The controller itself will be the collector.

```text
WLC-1(config)# flow exporter LOCAL-EXP
WLC-1(config-flow-exporter)# destination local wlc
WLC-1(config-flow-exporter)# exit
WLC-1(config)# flow monitor AVC-V4
WLC-1(config-flow-monitor)# exporter LOCAL-EXP
WLC-1(config-flow-monitor)# record wireless avc ipv4 basic
WLC-1(config-flow-monitor)# cache timeout active 60
WLC-1(config-flow-monitor)# cache timeout inactive 60
WLC-1(config-flow-monitor)# exit
WLC-1(config)# wireless profile policy STUDENT-POL
WLC-1(config-wireless-policy)# shutdown
WLC-1(config-wireless-policy)# ipv4 flow monitor AVC-V4 input
WLC-1(config-wireless-policy)# ipv4 flow monitor AVC-V4 output
WLC-1(config-wireless-policy)# no shutdown
```

Read it from the bottom up:

- The **policy profile** has the monitor in both directions: `input` is upstream, from the client; `output` is downstream, to the client. With only `input`, you would miss most of a download.
- The **monitor** uses the ready-made record `wireless avc ipv4 basic`. IPv6 needs a second monitor, with `record wireless avc ipv6 basic`, attached with `ipv6 flow monitor`. FlexConnect and fabric modes don't support `record wireless avc ipv4 basic`: use `record wireless avc basic` there. In local mode, the two are the same.
- Both cache timeouts are **60 seconds**. Cisco says that the default values don't give good AVC performance in local and FlexConnect modes.
- The **exporter** says who receives the records.

| Collector | Exporter setting | Use |
| --- | --- | --- |
| Controller | `destination local wlc` | Graphs in the controller GUI and `show avc` commands |
| External NetFlow collector | IP address, `transport udp` and a port | The port must match the collector |
| Catalyst Center | Pushed by Catalyst Center when you enable application telemetry | Application health |

In the GUI, **Application Visibility** does the same work: select the policy profile and choose a local or external collector. An exporter created there uses UDP port 9995, so a collector that listens elsewhere stays empty.

The policy profile must be shut down for the change, which disconnects its clients. Plan it.

The policy tag then links the WLAN to this policy profile. Don't map the same WLAN to a profile with AVC in one tag and to a profile without AVC, or with other AVC settings, in another tag. `show avc status wlan` reports that error.

<!-- section: configure-control | objectives: 2.3.1 -->
## Configure control: mark, police, drop

The report shows two video sites far ahead. The college decides:

| Traffic | Decision |
| --- | --- |
| Softphone audio | Mark EF |
| YouTube and Netflix | Limit to 2 Mbps |
| Everything else | Reset the DSCP to default |

```text
WLC-1(config)# class-map match-any VOICE-APPS
WLC-1(config-cmap)# match protocol jabber-audio
WLC-1(config-cmap)# exit
WLC-1(config)# class-map match-any VIDEO-SITES
WLC-1(config-cmap)# match protocol youtube
WLC-1(config-cmap)# match protocol netflix
WLC-1(config-cmap)# exit
WLC-1(config)# policy-map STUDENT-APPS
WLC-1(config-pmap)# class VOICE-APPS
WLC-1(config-pmap-c)# set dscp ef
WLC-1(config-pmap-c)# class VIDEO-SITES
WLC-1(config-pmap-c)# police cir 2000000
WLC-1(config-pmap-c-police)# conform-action transmit
WLC-1(config-pmap-c-police)# exceed-action drop
WLC-1(config-pmap-c-police)# exit
WLC-1(config-pmap-c)# class class-default
WLC-1(config-pmap-c)# set dscp default
```

```text
WLC-1(config)# wireless profile policy STUDENT-POL
WLC-1(config-wireless-policy)# shutdown
WLC-1(config-wireless-policy)# service-policy client input STUDENT-APPS
WLC-1(config-wireless-policy)# service-policy client output STUDENT-APPS
WLC-1(config-wireless-policy)# no shutdown
```

Four details decide whether it works:

1. **`match-any`**. A flow is YouTube **or** Netflix. With `match-all`, one flow would have to be both, and the class would stay empty. A class map without a keyword is `match-all`. To match a whole family of applications, use `match protocol attribute` with `category`, `sub-category` or `application-group`.
2. **Direction**. Video comes mainly downstream, so the `output` line does most of the work.
3. **Target**. `service-policy client` applies to each client. `service-policy input` and `output`, without the word `client`, apply to the SSID on one AP.
4. **The default class**. Traffic that matches no class ends there.

To **block** an application, the GUI has a **Drop** box in an **AVC** class map. It writes a policer that drops both conforming and exceeding traffic. With **Drop** selected, the marking and policing fields are disabled, because there is nothing left to mark.

Cisco's pages disagree on this half. The restrictions of the AVC chapter (17.18) allow NBAR-based QoS policies on wired physical ports only, while the QoS chapter and a support note use `match protocol` in wireless policies, as here.

Only one policy is possible per target and direction, and hierarchical policies aren't supported. A rate limit per client can exist beside the limits per application; the limit per client takes precedence. If RADIUS returns a QoS policy and AAA override is enabled, it replaces the client policy of the policy profile (chapter 22).

<!-- section: flexconnect-limits | objectives: 2.3.1 -->
## What changes in FlexConnect local switching

The branch of the college uses local switching. The access point does the work, with stricter limits:

| Subject | FlexConnect local switching |
| --- | --- |
| Access point | Must support AVC |
| AVC profiles per AP | **One** |
| Rules in the profile | **23 at most**, with the default DSCP rule; above that, the policy isn't sent to the AP |
| Policer in an **SSID** policy | **Not supported** |
| Class that matches an ACL | Not supported |
| Policer in a class other than the default one | Per **flow**, not per client |
| IPv6 classification | Not supported, according to the 17.18 guide |

The per-flow line surprises people. A policer of 2 Mbps in the class VIDEO-SITES gives 2 Mbps to **each flow**. A client with three video flows can receive 6 Mbps. A real limit per client needs a client policy that has the default class only, or a value returned by RADIUS (chapter 22).

"One profile per AP" also has a consequence. If the branch AP serves two locally switched WLANs that need different application rules, the design must change: one common profile, or central switching for one of the WLANs.

> **Exam tip.** For a rule that works at the campus but not at the branch, compare in this order: switching mode, AP support, number of rules, ACL in a class, policer on the SSID.

<!-- section: selective-reanchoring | objectives: 2.3.1 -->
## Selective reanchoring

After a Layer 3 roam between two controllers, the client stays anchored to the first one. Its traffic makes a detour, which voice doesn't like. Anchored clients can also use up the available IP addresses. **AVC-based selective reanchoring** uses the application statistics to decide which clients move:

| While it roams between the controllers, the client | Result |
| --- | --- |
| Sends no traffic for the listed applications | It is **deauthenticated**, to be anchored again on the new controller |
| Sends traffic for a listed voice or video application | Its reanchoring is deferred |

- It works in **local mode only**, and not with guest tunneling or an export anchor.
- The applications are listed in a class map with a fixed name, **`AVC-Reanchor-Class`**, with `match any` and `match protocol` lines. A class map with another name is ignored. If it doesn't exist at boot, the controller creates it with default applications.
- It needs a flow monitor and the local exporter seen above.
- After the reanchoring, the old IP address stays reserved until its lease ends.

<!-- section: verify-troubleshoot | objectives: 2.3.1 -->
## Verify and troubleshoot

Wait about **90 seconds** after the clients start to send traffic.

| Question | Command |
| --- | --- |
| Is AVC complete on this WLAN? | `show avc status wlan STUDENTS` |
| Which applications lead on the WLAN? | `show avc wlan STUDENTS top 5 applications aggregate` |
| What does this client use? | `show avc client 0050.5600.1a2b top 5 applications downstream` |
| Who uses this application? | `show avc wlan STUDENTS application youtube top 5 aggregate` |
| Which policy did the client get? | `show wireless client mac-address 0050.5600.1a2b service-policy output` |
| What does a FlexConnect AP classify? | `show avc nbar statistics`, on the AP |

The first command answers `AVC configuration complete: YES` when the pieces are in place.

| Symptom | Likely cause |
| --- | --- |
| No statistics at all | Monitor not attached to the policy profile that the policy tag uses, or less than 90 seconds of traffic |
| Upload visible, download missing | Monitor attached with `input` only |
| GUI graphs correct, external collector empty | Exporter port or address different from the collector |
| Statistics correct, no limit | Policy map not attached, or attached in the wrong direction |
| Branch only: the policy never reaches the AP | More than 23 rules |
| Two applications in one class, no match | Class map created as `match-all` |
| Application named only in general terms | Encryption or QUIC |

An example: at the branch, `show avc nbar statistics` on the AP lists YouTube, but the SSID policy with a policer has no effect. Classification works. The cause is the target: a policer on the SSID isn't supported with local switching. Move it to a client policy.

<!-- section: key-points -->
## Key points

- NBAR2 names the application, Flexible NetFlow reports it, a QoS policy acts on it. A flow monitor alone never limits anything.
- Central switching: the engine and the policy run on the controller. Local switching and fabric: on the AP.
- The flow monitor goes in the policy profile, input and output, with timeouts of 60 seconds.
- Use `match-any` to put several applications in one class.
- FlexConnect local switching: one AVC profile per AP, 23 rules, no policer on the SSID, no ACL in a class, per-flow policing outside the default class.
- Selective reanchoring moves the clients that do **not** use the listed applications.
- No multicast. Up to 30 % less throughput: avoid AVC on a controller that is almost full.
- Wait 90 seconds, then use `show avc status wlan` and the `top` commands.
