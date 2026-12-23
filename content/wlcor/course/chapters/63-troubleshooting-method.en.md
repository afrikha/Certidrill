"The Wi-Fi doesn't work" can mean twenty different faults. A method avoids trying them one after the other: limit the scope, find the last step that succeeded, then collect the one piece of evidence that separates the remaining causes. This chapter gives the method and its tools on the Catalyst 9800 and on the Meraki dashboard. Chapter 62 shows where client states are displayed, chapter 64 explains the failures and their fixes.

<!-- section: scope | objectives: 6.3.1 -->
## First, limit the scope

Write down facts, not opinions: MAC address used on this SSID, SSID, access point, exact time, what the user saw. Take the MAC address from the device **for this network**: with a randomized address, the label on the laptop is useless (chapter 54).

Then ask who else is affected:

| Affected | Investigate first |
|---|---|
| One client, one SSID | Saved profile, credentials, driver, capabilities of the client |
| Many clients, one SSID | Security settings, RADIUS, client VLAN, DHCP |
| Clients of one access point | Its switch port, its uplink, its radio |
| Several SSIDs or access points of a site | Shared services: switching, DHCP, RADIUS, WAN |
| One application | The application, its server, a firewall |
| Some hours only | Load, channel changes, scheduled jobs |

Two comparisons are worth a lot of commands. A **wired** client in the same VLAN with the same problem clears the radio. A **second client** on the same access point and SSID separates "the device" from "the network".

Also ask what changed. The change log of the dashboard, or the configuration archive of the controller, often gives the answer in a minute.

<!-- section: last-good-step | objectives: 6.3.1 -->
## Find the last step that succeeded

A connection is a chain. A client that has an IP address has passed association and authentication, so don't test the password again. Look just after the last success.

The controller writes this chain in its traces, as state transitions:

| State in the trace | Stage | It ends when |
|---|---|---|
| `S_CO_ASSOCIATING` | Association | The association is accepted |
| `S_CO_MACAUTH_IN_PROGRESS` | MAC filtering, if configured | RADIUS or the local list answers |
| `S_CO_L2_AUTH_IN_PROGRESS` | Key exchange, 802.1X | The client has its keys |
| `S_CO_MOBILITY_DISCOVERY_IN_PROGRESS` | Is the client known elsewhere? | The mobility peers have been checked |
| `S_CO_DPATH_PLUMB_IN_PROGRESS` | The client is installed in the data path | The data path is ready |
| `S_CO_IP_LEARN_IN_PROGRESS` | Address | The controller sees an address |
| `S_CO_L3_AUTH_IN_PROGRESS` | Web authentication, if configured | The user logs in |
| `S_CO_RUN` | Connected | |

On the dashboard, the chain is shorter: association, authentication, DHCP, DNS.

> **Exam trap.** The visible symptom is often **later** than the cause. A client in the wrong VLAN fails at DHCP, but the wrong VLAN was given at authentication. The last good step tells you where to start reading, not where to stop thinking.

<!-- section: always-on | objectives: 6.3.1 -->
## Always-on traces: the past

The controller records the life of every client at **notice** level, all the time. So you can study a failure that is already over:

```text
WLC-1# show logging profile wireless start last 2 hours filter mac 0000.5e00.5303 to-file bootflash:client5303.txt
WLC-1# more bootflash:client5303.txt
```

Without `start last`, the command goes back **10 minutes** only. How far the traces reach depends on the volume of logs: from some hours to several days. Copy them soon after the incident. Remember that debugs left active fill the same buffers and shorten this history.

Use always-on traces first. They need no preparation and no second failure. If the notice level doesn't explain the failure, go to the next tool.

<!-- section: radioactive | objectives: 6.3.1 -->
## Radioactive traces: one client in detail

A **radioactive trace** follows one MAC address through all the processes of the controller, with much more detail than the always-on traces. Other clients are not traced, so the load stays small. The failure must happen **again** while the trace runs.

```text
WLC-1# clear platform condition all
WLC-1# debug wireless mac 0000.5e00.5303 monitor-time 3600
   (reproduce the problem)
WLC-1# no debug wireless mac 0000.5e00.5303
WLC-1# dir bootflash: | include ra_trace
WLC-1# more bootflash:ra_trace_MAC_00005e005303_<time>.log
```

What to remember:

- Without `monitor-time`, the trace stops after **1,800 seconds** (30 minutes).
- Nothing appears on the terminal. The result is a file in bootflash, written when the time ends or when you stop the trace.
- In the web interface, the tool is **Radioactive Trace**, in the troubleshooting pages: add the MAC address, start, reproduce, stop, generate.
- Several clients can be traced, but Cisco advises no more than ten at once.
- The same tool follows an access point, with its radio and Ethernet MAC addresses, or a mobility peer, with its IP address.
- Finish with `clear platform condition all`.

For a support case, the **client debug bundle** (`debug wireless bundle client`) collects the trace, `show` outputs, access point logs and, as an option, a packet capture in one archive. It isn't supported on an SSO pair.

A shortened example:

```text
Association received. BSSID 0000.5e00.53a0, WLAN CORP, Slot 1 AP 0000.5e00.53a0, AP2
Client state transition: S_CO_INIT -> S_CO_ASSOCIATING
Client state transition: S_CO_ASSOCIATING -> S_CO_L2_AUTH_IN_PROGRESS
L2 Authentication of station is successful
Client state transition: S_CO_L2_AUTH_IN_PROGRESS -> S_CO_MOBILITY_DISCOVERY_IN_PROGRESS
Client state transition: S_CO_MOBILITY_DISCOVERY_IN_PROGRESS -> S_CO_DPATH_PLUMB_IN_PROGRESS
Client state transition: S_CO_DPATH_PLUMB_IN_PROGRESS -> S_CO_IP_LEARN_IN_PROGRESS
```

The last line is the last state reached. Radio, password and RADIUS are cleared in seven lines. The client waits for an address, and a trace can't show whether the DHCP server ever received the request. Now a **packet capture** is useful.

<!-- section: capture-point | objectives: 6.3.1 -->
## Choose the capture point

A trace says what the controller **decided**. A capture shows what was really **on the wire or in the air**. Choose the place according to the question:

| Question | Capture | Limit |
|---|---|---|
| Did the client's DHCP request reach the controller, and leave it? | **Embedded packet capture** on the controller | Sees only what crosses the controller |
| Do RADIUS packets leave and return? | Embedded packet capture, filter on the server | Nothing about the air |
| Which frames does the access point exchange with this client? | **AP packet capture**, started from the controller | One client at a time per site; file sent to an FTP server |
| What is in the air, including frames not addressed to our access points? | An access point in **sniffer mode**, or a laptop in monitor mode | The sniffer access point serves no client; data frames stay encrypted |
| What happened during onboarding, with charts? | **Intelligent Capture** in Catalyst Center | Local or FlexConnect mode; access points connect directly to Catalyst Center |
| What did the client itself send? | Wireshark on the client | You need access to the device |

**The path of the data decides.** With central switching, client traffic crosses the controller, and the embedded capture sees it. With FlexConnect **local switching**, client data goes from the access point to the switch (chapter 31). An empty capture on the controller is then normal: capture at the access point or on the switch port.

> **Exam trap.** "The capture on the controller shows no DHCP packet, so the client sends none." True only for a centrally switched WLAN. Look for the switching mode in the stem before you accept this conclusion.

<!-- section: epc | objectives: 6.3.1 -->
## Embedded packet capture on the controller

Capture on the uplink, in both directions. If the uplink is a port channel, name the port channel:

```text
WLC-1# monitor capture DHCP1 interface Port-channel1 both
WLC-1# monitor capture DHCP1 match any
WLC-1# monitor capture DHCP1 buffer size 100
WLC-1# monitor capture DHCP1 inner mac 0000.5e00.5303
WLC-1# monitor capture DHCP1 start
   (reproduce the problem)
WLC-1# monitor capture DHCP1 stop
WLC-1# monitor capture DHCP1 export flash:DHCP1.pcap
```

**Why `inner mac`?** Between access point and controller, client frames travel inside CAPWAP. The outer header carries the addresses of the access point and the controller. A filter on the outer header never matches a client; `inner mac` looks inside. You can give up to ten addresses, five at most on one command line. They can't be changed while the capture runs: stop, change, start. The **packet trace** of the data plane has no such option: its MAC or IP filter reads only the outer header.

In the web interface, the same tool is **Packet Capture**. For a rare fault, a **circular** buffer keeps the most recent packets: let it run, and stop it just after the failure.

<!-- section: dashboard-tools | objectives: 6.3.1 -->
## The same method on the dashboard

There is no radioactive trace for cloud-managed access points. The **Timeline** of the client and the **event log** play this role: they name the failed step and often the reason.

For packets, **Packet capture** (or **Intelligent Capture**) offers two interfaces for each access point. For an SSID in **bridge mode**, the pair locates a DHCP fault:

| Wireless capture | Wired capture | Conclusion |
|---|---|---|
| No Discover | No Discover | The client doesn't ask: look at the client, or at an earlier step |
| Discover | No Discover | The access point doesn't forward it: SSID settings |
| Discover | Discover, no Offer | Switch port, VLAN, relay or DHCP server |
| Discover, no Offer | Discover **and** Offer | The answer is lost between the access point and the client |

In **NAT mode**, the access point answers DHCP itself, so no DHCP on the wire is normal. It is also the DNS proxy of its clients: their queries leave with the address of the access point. Start both captures at the same time and compare the same attempt. Useful display filters in Wireshark are `eapol`, `dhcp`, `dns`, `arp`, and the MAC address of the client. The administrator needs full rights on the network: a read-only account can't capture.

A **proactive capture** can start by itself when a client fails. It solves the classic problem of the fault that never happens when you look.

<!-- section: case | objectives: 6.3.1 -->
## A complete case

A clinic reports that new tablets don't get online on SSID `CARE`. Laptops work on the same access points. The WLAN is centrally switched by `WLC-1`.

1. **Scope.** One type of device, one SSID, all access points. The radio and the shared services are unlikely.
2. **Last good step.** `show wireless client summary`, repeated three times, keeps the tablets in **IP Learn**. So the password and RADIUS are good.
3. **Compare.** The detail of a laptop shows VLAN 40; the detail of a tablet shows VLAN 45.
4. **Hypothesis.** RADIUS returns VLAN 45 for tablets, and VLAN 45 doesn't work.
5. **Test.** An embedded capture with `inner mac` shows the Discover arriving in CAPWAP and leaving on the trunk in VLAN 45, with no Offer. The controller does its job.
6. **Cause.** On the switch, VLAN 45 isn't in the list of allowed VLANs of the trunk to the controller.
7. **Fix and proof.** Allow the VLAN, then connect one tablet: Discover, Offer, state **Run**. Test a laptop too.

Each step removed a group of causes. Nobody changed the channel plan, restarted an access point or typed the password again.

**Change one thing at a time**, and test with the same client in the same place. If you change three settings and the fault disappears, you don't know which one to document. Then remove what you added: trace conditions, captures, test SSIDs. Keep captures private, because they contain user data.

<!-- section: key-points -->
## Key points

- Scope first: one client, one SSID, one access point or everything. A wired test and a second client separate the causes quickly.
- Find the last good step, then look just after it.
- Always-on traces: the past, notice level, 10 minutes by default if you don't use `start last`.
- Radioactive trace: one MAC address, more detail, 30 minutes by default, result in a bootflash file, and the fault must be reproduced.
- Trace = decisions of the controller. Capture = packets. Use `inner mac` for a client inside CAPWAP.
- Local switching: the controller doesn't see client data. Capture at the access point or on the switch.
- Dashboard: compare the wireless and wired captures of the same access point.
