Three people in the same office say that the application is slow. One sits far from the access point, one has a bad cable, and for the third the application really is slow. Endpoint Agents see the first meters of the path, which Cloud and Enterprise Agents can't see for a user's device. This chapter diagnoses the default gateway, the local network and Wi-Fi (objective 3.2.1). DNS, proxy and VPN are in chapter 34, voice and video in chapter 35, alert rules on these metrics in chapter 44.

<!-- section: first-segment | objectives: 3.2.1 -->
## Start next to the user

A flow crosses segments in order. The first bad segment makes all the following ones look bad, so **read from the device outwards** and stop at the first anomaly:

| Order | Segment | Main metrics |
| --- | --- | --- |
| 1 | Device | CPU load, memory, free disk space |
| 2 | Connection | Link speed; for Wi-Fi, signal quality, RSSI, retransmission rate, roaming |
| 3 | Gateway | Gateway loss, gateway latency |
| 4 | VPN or proxy, DNS | Chapter 34 |
| 5 | Internet | Loss, latency, jitter, path |
| 6 | Application | Availability, response time |

The [local networks view](https://docs.thousandeyes.com/product-documentation/end-user-monitoring/viewing-data/endpoint-agent-local-networks-view) of the Endpoint Agents holds segments 2 to 4 under two data types: **Network Access** (gateways, DNS servers, proxies, VPN) and **Wireless** (devices and access points). The view of a single agent shows all the segments of one round, healthy or not.

Three colleagues test the same application in the same minute:

| Agent | Connection | Signal quality | Gateway loss | Gateway latency | Application loss | Application latency |
| --- | --- | --- | --- | --- | --- | --- |
| Ana | Wireless | 36% | 10% | 48 ms | 10% | 75 ms |
| Ben | Wireless | 90% | 0% | 3 ms | 0% | 28 ms |
| Chloe | Ethernet | – | 0% | 1 ms | 0% | 26 ms |

From the gateway to the application, the delay is the same for all: 75 − 48 = 27 ms, 28 − 3 = 25 ms, 26 − 1 = 25 ms. Everything that Ana has in excess is already there **at the gateway**. The Internet, the application and the gateway itself are cleared, since Ben and Chloe use the same ones. Ana's weak radio link is the cause.

> **Exam trap.** Loss towards the application doesn't mean a problem on the Internet. If the gateway shows the same loss, the problem is before or at the gateway. The later segments only inherit it.

<!-- section: gateway-lan | objectives: 3.2.1 -->
## Default gateway and local network

The Endpoint Agent probes its default gateway [every minute](https://docs.thousandeyes.com/product-documentation/global-vantage-points/endpoint-agents/how-endpoint-agents-work/how-does-the-endpoint-agent-work). Who is affected tells you more than the value itself:

| Gateway metrics are bad for | Look first at |
| --- | --- |
| One wired user | Cable, switch port, speed and duplex, the device's network card |
| One wireless user | Signal, distance, adapter and driver |
| All the clients of one access point | Radio channel, but also the **uplink and switch port** of this access point |
| All the wireless clients, wired ones healthy | Radio environment, common wireless configuration |
| Wired and wireless clients behind the same gateway | The gateway, or the switches that lead to it |

This comparison comes before any radio setting. Meraki gives [the same advice](https://documentation.meraki.com/Wireless/Troubleshooting_and_Support/Troubleshooting/Troubleshoot_Wireless_Client_Connection_and_Performance_Issues): if wired and wireless clients suffer in the same way, investigate the LAN, the WAN or the destination first.

**The gateway that doesn't answer.** A gateway can filter probes or give them a low priority:

| Agent | Gateway loss | Application loss | Application latency |
| --- | --- | --- | --- |
| Dana | 100% | 0% | 24 ms |

Dana's traffic crosses this gateway without loss. The gateway forwards packets; it just doesn't answer probes. It's not an incident. The same is true when it answers only some probes: 40% gateway loss with 0% application loss isn't a fault either.

**A physical fault on a wired port** is confirmed on the switch:

```text
SW1# show interfaces GigabitEthernet1/0/14 | include duplex|CRC|output drops
  Full-duplex, 100Mb/s, media type is 10/100/1000BaseTX
  Input queue: 0/2000/0/0 (size/max/drops/flushes); Total output drops: 0
     4127 input errors, 4098 CRC, 0 frame, 0 overrun, 0 ignored
```

The port works at 100 Mb/s, although it supports 1000 Mb/s, and [CRC errors](https://www.cisco.com/c/en/us/support/docs/switches/catalyst-6500-series-switches/12027-53.html) accumulate. There is no output drop, so this isn't congestion. Check the speed and duplex settings at both ends: a duplex mismatch gives very slow and intermittent connections. Then change one element at a time (cable, port, device); the fault stays with the bad one. On the agent's side, the same user shows a link speed of 100 Mbps where the neighbors show 1 Gbps.

**No address.** A device must join the network, authenticate, and get an address before any test can run. Find the last step that worked:

| Last successful step | Suspect |
| --- | --- |
| Sees the network, can't join | Security settings, credentials, RADIUS |
| Joined, no address or a self-assigned one | DHCP server or relay, VLAN of the port or SSID, full address pool |
| Valid address, gateway unreachable | VLAN, gateway, access list |
| Gateway answers, names don't resolve | DNS (chapter 34) |

Three DHCP details decide many tickets:

- If the server is in another subnet, the [relay](https://www.cisco.com/c/en/us/support/docs/ip/dynamic-address-allocation-resolution/27470-100.html) (`ip helper-address`) belongs on the Layer 3 interface of the **clients'** VLAN, and points to the server.
- When many visitors [exhaust the pool](https://documentation.meraki.com/Wireless/Troubleshooting_and_Support/Troubleshooting/Wireless_Issue_Resolution_Guide), a shorter lease frees the addresses of absent devices sooner.
- Capture on both interfaces of the access point. If the Discover leaves by the wired side and no Offer comes back there, the fault is behind the access point, not in the radio.

The Network Access data includes two DHCP metrics: **Time to Offer** and **Failure Count**. If they rise for all the devices of one VLAN, look at the DHCP service or its relay, not at the devices.

<!-- section: wifi-metrics | objectives: 3.2.1 -->
## What the Wi-Fi metrics say

| Metric | Meaning | Watch out for |
| --- | --- | --- |
| **RSSI** | Received signal strength, in dBm | Negative: −55 is stronger than −80 |
| **Signal quality** | Percentage; 0% is about −100 dBm, 100% about −50 dBm | Says nothing about noise |
| **SNR** | Signal minus noise, in dB | Not given by Windows Endpoint Agents |
| **Retransmission rate** | Share of the frames that had to be sent again | High with a good signal: interference or a busy channel |
| **Roaming events** | Changes of BSSID, so of access point | Many for a user who doesn't move: unstable |
| **Channel swap events** | Changes of channel | Can match short interruptions. Causes: automatic channel selection, or [radar detection](https://documentation.meraki.com/Wireless/Troubleshooting_and_Support/Troubleshooting/Troubleshoot_Wireless_Client_Connection_and_Performance_Issues) (DFS) |
| **Transmission rate** | Rate reported by the operating system | It's a radio rate, not the useful throughput |
| **Throughput** | Traffic really exchanged, averaged over five minutes | Low if the user does nothing |

**Signal strength isn't enough.** The [signal-to-noise ratio](https://documentation.meraki.com/Wireless/Design_and_Configure/Architecture_and_Best_Practices/Signal-to-Noise_Ratio_(SNR)_and_Wireless_Signal_Strength) is the difference between the signal and the noise floor:

| Place | Signal | Noise | SNR | Suitable for |
| --- | --- | --- | --- | --- |
| Office | −65 dBm | −90 dBm | 25 dB | Data and voice |
| Workshop | −65 dBm | −80 dBm | 15 dB | Neither |

The signal is the same and the result isn't. Meraki generally recommends at least 20 dB for data and 25 dB for voice. When the signal comes near the noise, frames are damaged and sent again. Retransmissions use airtime, so throughput falls and latency rises for the others too.

> **Exam trap.** A signal quality of 90% doesn't prove that the Wi-Fi is healthy. Check retransmissions and gateway loss. Signal quality comes from the received strength, and noise isn't part of it.

<!-- section: wifi-patterns | objectives: 3.2.1 -->
## From the pattern to the cause

The BSSID table groups the devices by access point. Here is one interval:

| BSSID | Channel | Endpoints | Signal quality | RSSI | Retransmission rate |
| --- | --- | --- | --- | --- | --- |
| 00:00:5e:00:53:10 | 6 | 24 | 86% | −57 dBm | 34% |
| 00:00:5e:00:53:20 | 36 | 6 | 84% | −58 dBm | 5% |
| 00:00:5e:00:53:30 | 44 | 5 | 38% | −81 dBm | 28% |

- **First row.** The signal is good and one frame out of three is sent again, with many clients on a 2.4 GHz channel. Suspect a busy channel or interference. More transmit power wouldn't help.
- **Second row.** Healthy: this is the reference.
- **Third row.** The signal is weak for all five devices: a coverage problem. Check the distance, the obstacles, the power and the position of the access point.

| Pattern | Probable cause | Next check or remedy |
| --- | --- | --- |
| Low RSSI, low SNR | Distance, obstacle | Coverage: move closer, add or move an access point. More power helps one direction only: the client may still be too weak for the access point |
| Good RSSI, low SNR | Noise | Find the source: microwave oven, wireless camera, Bluetooth |
| Good RSSI, many retransmissions, many clients | Busy channel, co-channel access points | [Channel utilization](https://documentation.meraki.com/Wireless/Troubleshooting_and_Support/Troubleshooting/Tools_for_Troubleshooting_Poor_Wireless_Performance), channel plan |
| Low RSSI although a nearer access point exists, no roaming | [Sticky client](https://documentation.meraki.com/Wireless/Troubleshooting_and_Support/Troubleshooting/Wireless_Issue_Resolution_Guide) | Minimum bit rate, transmit power |
| Many roaming events, user at the same desk | Hesitation between two access points | Overlap and power of the two cells |
| One device bad, neighbors on the same BSSID healthy | Adapter, driver, device position | Compare NIC model and driver version |

Two access points on the **same** channel share its capacity. That's the reason why adding access points without a channel plan can make a crowded room worse.

The **sticky client** deserves a second look, because its data resemble poor coverage. The difference is in the neighbors: devices at the same place are served by a near BSSID with a good signal, while this one keeps a distant BSSID and shows zero roaming events. Coverage is fine; the client's choice isn't.

<!-- section: device-scope | objectives: 3.2.1 -->
## The device itself, and the scope

If CPU load is at 98% and the gateway answers in 2 ms without loss, the network isn't slow: the device is. Always look at the system metrics of the same interval before you send someone to check the access point.

Then establish the scope, in this order:

1. **One user or several?** One: device, cable, position. Several: look for what they share.
2. **What do they share?** Filter by BSSID, SSID, gateway, location, then by NIC model or driver version.
3. **When?** Compare with a healthy interval of the same devices. A problem that returns at each busy hour suggests load: channel, uplink or WAN.
4. **Is the wired comparison healthy?** If yes, stay with Wi-Fi. If not, go to the LAN and beyond.

| Data | Diagnosis |
| --- | --- |
| Gateway 0% and 2 ms for all, application 8% loss for all | Beyond the gateway: WAN, Internet or target (chapters 31 and 32) |
| Gateway 12% loss for the 20 devices of one BSSID, radio values good | Uplink or switch port of this access point |
| Gateway 9% loss for wired and wireless users of a floor | Switch or gateway of the floor |
| One laptop bad at the office and at home | The laptop |
| One laptop bad at home, healthy at the office | Home Wi-Fi or home Internet access: read gateway loss at home |

The last row is a classic for remote work. Gateway loss at home points to the user's own network. A clean home gateway with loss further on points to the ISP.

<!-- section: key-points -->
## Key points

- Read from the device outwards. The first bad segment explains the next ones.
- The same loss at the gateway and at the application means a local problem.
- A gateway with 100% loss and an application with 0% loss: the gateway only ignores probes.
- Compare wired and wireless users, then group by BSSID.
- RSSI and signal quality show strength; SNR adds noise; retransmissions show the damage.
- Good signal with many retransmissions is interference or a busy channel, not poor coverage.
- An access point's uplink can imitate a radio problem.
- No address: DHCP or VLAN. CPU at its limit: the device, not the network.
