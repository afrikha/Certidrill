A file download survives a bad network: it only takes longer. A voice call, a video call or a meeting doesn't, because a packet that arrives late is as useless as a packet that never arrives. This chapter shows how to read the data of a poor call and name one cause: the user's device or local network, the shared path, the marking, or the service. The voice tests are configured in chapter 24 and the Endpoint Agent tests in chapter 26. Wi-Fi is detailed in chapter 33, the VPN and the proxy in chapter 34.

<!-- section: symptoms-metrics | objectives: 3.2.3 -->
## From the symptom to the metric

Voice and video travel in RTP, normally over UDP. Nothing is retransmitted at the transport layer, and the receiver plays each packet at a fixed moment. A small **de-jitter buffer** absorbs the variations. It creates a loss of its own: the **discard**.

| Metric of an RTP stream test | What it says |
| --- | --- |
| **Loss** | Packets that never reached the target agent, in percent |
| **Discards** | Packets that arrived too late for the de-jitter buffer, in percent of the packets sent |
| **Latency** | Average time for a packet to travel from sender to receiver |
| **Packet Delay Variation (PDV)** | Variation of the delay from sender to receiver |
| **MOS** | Perceived voice quality from 1 (poor) to 5 (excellent), calculated from the codec, the delay, the loss and the discards |

What users say points to a metric, but doesn't prove it:

| Users say | Look first at |
| --- | --- |
| "Words are missing, the voice is choppy" | Loss and discards |
| "We talk over each other" | Latency |
| "The sound is jumbled" | PDV or jitter, then discards |
| "I can't join the meeting" | Signaling and web access, not the media path |

Cisco's [QoS best practices](https://www.cisco.com/en/US/technologies/tk543/tk759/technologies_white_paper0900aecd80295aa1.pdf) give the usual targets for voice and video: at most **150 ms** of one-way delay, **30 ms** of jitter and **1 %** of loss. An alert threshold follows your own baseline (chapters 12 and 41).

> **Exam trap.** The 150 ms target is a one-way delay. An agent-to-server test and an Endpoint Agent test measure a round trip. A round trip of 180 ms doesn't break the target by itself.

<!-- section: evidence-sources | objectives: 3.2.3 -->
## Which data describes the call

| Source | What it sees | What it doesn't see |
| --- | --- | --- |
| **Dynamic tests** of an Endpoint Agent | The path from the user's device to the server that the meeting really uses, only during the meeting | The quality of the audio as heard |
| **Local network data** of the Endpoint Agent | Signal quality, gateway loss and latency, VPN loss and latency, CPU and memory | The path beyond these points |
| **RTP stream test** between two agents | MOS, loss, discards, latency and PDV of a simulated call, with a chosen codec and DSCP | The user's device and Wi-Fi |
| **Agent-to-agent test** in UDP | Loss, latency and jitter in each direction | MOS |
| **Webex Control Hub**, Troubleshooting | Audio and video quality measured by the Webex client, plus the network path from ThousandEyes | Users without an Endpoint Agent have no network path |

Two points follow from the way a meeting service works.

**The media server isn't the web address.** In [Webex Meetings](https://docs.thousandeyes.com/solution-guides/monitoring-applications-and-services/monitoring-webex-meeting-with-epa), the site address leads to the web zone, which serves scheduling and joining. Audio and video go to a media server in the meeting zone, often in another location. An HTTP server test to the site address explains "I can't join". It says nothing about choppy audio.

**The media server changes.** It depends on the user's location and connection. That's why a [dynamic test](https://docs.thousandeyes.com/product-documentation/end-user-monitoring/viewing-data/endpoint-agent-dynamic-tests-view) detects the destination instead of using a fixed target. One agent can have several destinations in the same interval, so the timeline counts measurements, not agents. In the **Table** tab, grouping by agent aggregates these destinations; group by agent and destination IP to find one bad server.

> **Exam trap.** A green HTTP server test to the meeting site and poor audio aren't a contradiction. The two results describe two different servers.

<!-- section: rtp-reading | objectives: 3.2.3 -->
## Loss, discards or delay: reading an RTP stream test

A regional hospital runs an RTP stream test from the Enterprise Agent of each clinic to an Enterprise Agent in its data center. Codec G.711, de-jitter buffer 40 ms, DSCP EF. Same round:

| Source agent | MOS | Loss | Discards | Latency | PDV |
| --- | --- | --- | --- | --- | --- |
| Clinic A | 4.4 | 0 % | 0 % | 35 ms | 4 ms |
| Clinic B | 3.9 | 4.0 % | 0 % | 38 ms | 6 ms |
| Clinic C | 3.9 | 0.1 % | 3.9 % | 38 ms | 55 ms |
| Clinic D | 3.4 | 0.2 % | 0 % | 310 ms | 7 ms |

B and C have the same MOS and the same delay, for opposite reasons:

- **Clinic B loses packets in the network.** Open the path visualization, find the hop where forwarding loss starts and continues (chapter 31), and check the queue or the link there.
- **Clinic C receives its packets, but too late.** The PDV, 55 ms, is larger than the 40 ms buffer. The usual suspect is a queue that fills and empties: compare with the interface load and the voice class.
- **Clinic D has a delay problem.** Loss and variation are good, but 310 ms is twice the target. Look at the route: a detour, a distant site, a satellite link.

A larger buffer would reduce the discards of clinic C. It also adds delay to every packet, so it treats the symptom. As a rule, the [buffer should be as large as the PDV](https://docs.thousandeyes.com/product-documentation/tests/voice-tests/using-the-rtp-stream-view).

> **Exam trap.** MOS tells you that a call is bad, never why. Two streams with the same MOS can need opposite actions. The deciding columns are loss, discards, latency and PDV.

<!-- section: local-or-shared | objectives: 3.2.3 -->
## The user's side or the shared path

Before you open the path, exclude the local connection. Exhibit: four Endpoint Agents in the same Webex meeting, same interval.

| Agent | Connection | Signal quality | Gateway loss | VPN loss | Loss to the media server | Latency |
| --- | --- | --- | --- | --- | --- | --- |
| LT-101 | Wireless | 38 % | 7 % | No VPN | 7 % | 48 ms |
| LT-102 | Wireless | 92 % | 0 % | No VPN | 0 % | 41 ms |
| LT-103 | Wired | – | 0 % | 6 % | 6 % | 95 ms |
| LT-104 | Wired | – | 0 % | 0 % | 0 % | 88 ms |

- **LT-101**: the loss is already there at the gateway, the first hop, with a weak signal. The cause is the Wi-Fi link. LT-102, wireless with a good signal, is fine.
- **LT-103**: the gateway is clean, the loss appears up to the VPN gateway. The cause lies between the home router and the VPN gateway. LT-104 also uses the VPN without loss, so the gateway isn't failing for everybody.

The rule is the same as in chapters 33 and 34: walk outwards from the device, and stop at the **first** segment that shows the full loss. Everything beyond it inherits the loss.

Then look at who is affected:

| Pattern | Most likely place |
| --- | --- |
| One user, other users of the same site are fine | Device, Wi-Fi link or home network |
| All users of one access point or SSID | Wireless network |
| All users of one site, wired and wireless | WAN or internet link of the site |
| Users of several sites, same hop with loss in their paths | The provider network that owns the hop |
| Users of all sites, clean paths up to the last hop | The meeting service or its edge |

The agent also reports **CPU load** and **memory load**. If the network is clean everywhere and the CPU of one laptop stays near 100 % during the call, examine the device before the network.

A [Wi-Fi change logged](https://docs.thousandeyes.com/product-documentation/global-vantage-points/endpoint-agents/monitoring-and-support/epa_events) at the minute of the complaint, followed by a drop in signal quality, points to the local environment.

<!-- section: control-hub | objectives: 3.2.3 -->
## Reading the network path in Control Hub

With the integration of chapter 14, a participant's page in Control Hub shows two lines that candidates confuse:

| | **Audio quality** | **Network path** |
| --- | --- | --- |
| Measured by | The Webex client | The ThousandEyes Endpoint Agent |
| Loss | After error recovery by the application | Round trip, before error recovery |
| Best use | Judge what the user heard | Find where the loss or delay appears |

So a network path with loss and good audio quality is possible: the client recovered the missing packets. [Cisco's article](https://help.webex.com/en-us/article/nymfj2d/Integrate-ThousandEyes-with-Troubleshooting-in-Control-Hub) says that the audio quality value is the better indicator of the user's experience.

On the network path, an interval is **poor** (red) when latency exceeds 400 ms or round-trip loss exceeds 5 %. Latency under 300 ms together with loss under 3 % is good. Details that explain an "empty" screen:

- Data can take up to five minutes to appear after the start of a meeting.
- **Unknown** (gray) means that Control Hub has no data.
- A Webex Calling call that stays inside the same network may not pass through the Webex cloud. It then has no visible path.

<!-- section: marking-transport | objectives: 3.2.3 -->
## Marking and transport problems

**Compare two markings.** Run the same RTP stream test twice between the same agents, once with DSCP EF (46) and once with DSCP 0, during the busy hour:

| Result | Diagnosis |
| --- | --- |
| EF good, DSCP 0 poor | The link is congested, and the voice class does its job. If real calls are still poor, check their marking |
| Both equally poor | Marking lost or ignored on the way, or a cause that no queue can cure, such as a faulty link |
| EF poor, DSCP 0 good | The priority class itself is suspect: too small for the voice traffic, so that its policer drops |
| Both good | The problem is outside the path between the two agents: go back to the user's side |

The comparison is conclusive only on a network whose QoS policy you know, not across the internet. Audio is usually marked EF, video AF41 (34) and signaling CS3 (24), so test video with its own marking.

**Check the transport.** Webex media prefers UDP and can fall back to TCP or TLS. The [network requirements for Webex](https://help.webex.com/en-us/article/WBX000028782) advise against both for media: retransmission turns loss into extra latency and jitter. TLS media with a configured proxy also goes through that proxy, which can become a bottleneck. If quality drops after a firewall change and the media now uses TLS on port 443, restore the UDP ports.

> **Exam tip.** Answer with the smallest change that removes the cause shown: signal problem, wireless fix; discards with a high PDV, queue and priority class; lost UDP, firewall rule. More bandwidth is the answer only when the data shows a full link.

<!-- section: key-points -->
## Key points

- Late packets are lost packets for a call. Loss happens in the network, discards happen at the de-jitter buffer.
- Voice and video targets: 150 ms one way, 30 ms jitter, 1 % loss.
- MOS ranks the calls; loss, discards, latency and PDV give the cause.
- A web test to the meeting site doesn't measure the media server. A dynamic test follows the real destination during the meeting.
- Walk outwards from the device: signal, gateway, VPN, then the path. The first segment with the full loss is the suspect.
- In Control Hub, audio quality is measured after error recovery, the network path before it.
- Compare EF with DSCP 0 to separate congestion, lost marking and an undersized priority class.
- Media that falls back to TCP gains latency and jitter: check that UDP is allowed.
