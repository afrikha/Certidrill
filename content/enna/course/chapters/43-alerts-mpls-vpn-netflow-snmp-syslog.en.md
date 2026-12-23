ThousandEyes tests show what users feel. Routers and switches know why: an interface is down, a tunnel has stopped, one application fills the link. Objective 4.1.3 covers alerts on MPLS, VPN, NetFlow, SNMP and syslog data. ENCOR teaches how these protocols work. Here the question is **which platform raises the alert**, on which field, and what it can't see. The structure of an alert rule is in chapter 41.

<!-- section: who-alerts | objectives: 4.1.3 -->
## Who raises the alert

| Data | ThousandEyes feature | Other source of alerts |
| --- | --- | --- |
| MPLS | Path trace rule, **MPLS Label** | SNMP notifications of the provider edge router |
| VPN | Tests through the tunnel; events of Endpoint Agents (chapter 44) | SNMP notifications, syslog, Meraki alerts |
| NetFlow, IPFIX | **Traffic Insights** rule | A flow collector |
| SNMP | **Device** or **Interface** rule | An SNMP manager, by polling or notifications |
| Syslog | **None documented** | A log platform such as Splunk |

ThousandEyes can *send* its alerts to Splunk with a webhook, but its alert metrics contain no syslog field. A requirement such as "alert on `%LINK-3-UPDOWN` messages" needs a log platform.

> **Exam trap.** Don't confuse the direction. Catalyst Center can **send** its event notifications by syslog. This doesn't make it the tool that searches the syslog messages of all your devices.

<!-- section: snmp-device-rules | objectives: 4.1.3 -->
## SNMP: device and interface rules

The Device Layer uses an **Enterprise Agent** to poll your devices with SNMP. The order is fixed:

1. Allow SNMP queries from the agent to the device: UDP 161, with the address of the agent in the ACLs.
2. Create the credentials: SNMPv2c or SNMPv3, read-only.
3. Run a **discovery**. A device that answers without valid credentials stays *Pending* and can't be monitored.
4. Select the interfaces to monitor.
5. Create the alert rule and choose the devices or the interfaces.

The agent polls every **5 minutes**. The first interface metrics come about 15 minutes after the discovery.

| Condition | Direction or value | Unit |
| --- | --- | --- |
| **Throughput** | In, out, either | bps, kbps, Mbps or % |
| **Discards**, **Errors**, or both together | In, out, either | Packets per second or % |
| **Operational Status** | Offline, Online | |
| **Admin Status** | Disabled, Enabled | |
| **State** | Changed, Unchanged | |

- A rule of type **Device** applies to **Any interface** of the chosen devices, or to **Any interface matching** a name, a type or an address. A rule of type **Interface** targets chosen interfaces.
- Device rules have **no severity**. If the on-call process depends on the severity, define the priority in the tool that receives the notification.
- To detect a failure, combine **Operational Status** Offline **and Admin Status** Enabled. An interface that an administrator has shut down is then ignored.

A poll reads a value every five minutes and can miss a short event. A notification is sent by the device at the moment of the event:

| | Polling | Trap or inform |
| --- | --- | --- |
| Who starts | The manager, UDP 161 | The device, UDP 162 |
| Good for | Trends, thresholds, capacity | Events: link, tunnel, VRF |
| Weak point | Blind between two polls | A lost trap isn't sent again (an inform is) |
| ThousandEyes Device Layer | **Yes** | Not described for its rules |

> **Exam trap.** An interface rule compares polled values. Don't count on it alone to report a device that no longer answers: add an agent-to-server test to its address.

<!-- section: mpls | objectives: 4.1.3 -->
## MPLS: labels seen from outside, VRFs seen from inside

From outside, a **Path Trace** rule can use **MPLS Label**, for any hop, a given hop or the last one. It answers a question of path: "does my traffic cross an MPLS tunnel, or the label that I expect?" It also combines with **ASN** or **Delay**.

It depends on what the provider's routers show (chapter 31):

| Tunnel | What the trace shows |
| --- | --- |
| Explicit | Every hop with its label |
| Implicit | The hops, but usually **no label** |
| Opaque | A single hop with a label |
| Invisible | **Nothing**: the tunnel isn't detected |

So the absence of a label doesn't prove the absence of a tunnel. Use a label rule as information, and put the emergency on loss and latency.

From inside, on your provider edge router, IOS XE sends notifications about the VRFs:

| Keyword | Notification |
| --- | --- |
| `vrf-down` | A VRF is removed from an interface, or its interface goes down |
| `vrf-up` | An interface with a VRF comes up |
| `mid-threshold` | The number of routes crosses the warning threshold |
| `max-threshold` | A route is refused, because the VRF is full |
| `illegal-label` | Illegal labels are received on a VRF interface |

```text
PE1(config)# vrf definition CUST-A
PE1(config-vrf)# address-family ipv4
PE1(config-vrf-af)# maximum routes 10000 80
PE1(config-vrf-af)# exit
PE1(config-vrf)# exit
PE1(config)# snmp-server enable traps mpls vpn max-threshold mid-threshold vrf-down vrf-up
PE1(config)# snmp-server host 10.1.99.10 version 3 priv nocuser
```

The limit is 10,000 routes and the warning comes at 80 %, so at 8,000 routes. The [IOS XE guide](https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/mpls/b-mpls/m_mp-vpn-snmp-notify.html) says that the threshold notification is sent only when the threshold is crossed. It isn't repeated while the number stays above: the monitoring platform must keep the alert open. If no route may be refused, `maximum routes 10000 warning-only` only writes a syslog message above the limit.

<!-- section: vpn | objectives: 4.1.3 -->
## Site-to-site VPN: state and quality

A tunnel can be up and useless. Two alerts complete each other:

| Question | Source |
| --- | --- |
| Is the tunnel up? | SNMP notification, syslog message or Meraki alert |
| Does it carry traffic correctly? | ThousandEyes test **through** the tunnel, from an Enterprise Agent to a private address |

On IOS XE, for the state of the ISAKMP tunnels:

```text
R1(config)# snmp-server enable traps isakmp tunnel start
R1(config)# snmp-server enable traps isakmp tunnel stop
R1(config)# snmp-server host 10.1.99.10 version 3 priv nocuser
```

In syslog, the change of a crypto session gives a message of **severity 5**: `%CRYPTO-5-SESSION_STATUS: Crypto session is DOWN`.

In the Meraki dashboard, the network alert **A VPN connection comes up or goes down** has a limit: on an MX, only **Auto VPN** connections are monitored. For a tunnel to a non-Meraki peer, use a test through the tunnel. Meraki groups the alerts of the same type during 10 minutes in one email, so this delay is normal. Several types, VPN changes included, are also [limited to 25 alerts](https://documentation.meraki.com/Platform_Management/Product_Information/Network_Alerts_and_Notifications) per 10 minutes for each type and network, webhooks included; the event log keeps them all.

For the quality, a rule on the test in the tunnel uses **Packet Loss**, **Latency** and, if large packets disappear, **Path MTU**. A second test, to the public address of the peer, follows the path outside the tunnel:

| Test in the tunnel | Test to the public address | Conclusion |
| --- | --- | --- |
| Fails | Correct | The tunnel, its keys, its routes or its policy |
| Fails | Fails | The internet path or the peer |
| Loss | The same loss | The provider: the tunnel only suffers from it |

<!-- section: netflow | objectives: 4.1.3 -->
## NetFlow: alerts on the traffic itself

SNMP says that a link carries 95 Mbps. Flow records say **who** uses it. In ThousandEyes, **Traffic Insights** receives NetFlow v9 or IPFIX. The router exports its flows to an Enterprise Agent enabled as a **forwarder**, which sends them to the cloud platform. The forwarder accepts only [allow-listed](https://docs.thousandeyes.com/product-documentation/traffic-insights/traffic-insights-management/allow-listing-managing-traffic-monitors) devices, and a device appears in the list only after its flows have reached the forwarder. An SNMP discovery is recommended, to link the flows with the devices of the path visualization.

A flow record that lacks one mandatory field is **ignored**: addresses, ports, protocol, input and output interface, bytes. The application name isn't mandatory, but without application recognition a rule per application has nothing to compare.

| Element of the rule | Choices |
| --- | --- |
| **Scope** | Devices, Applications, Subnet Tags, Geolocations |
| **Metric** | Ingress, Egress or Total Throughput; Connections Per Second |
| **Operator** | ≤ or ≥ |
| **Notification** | **Custom webhooks only** |

Examples of requirements:

- "Warn us when the backup takes more than 60 Mbps": scope Applications, Total Throughput ≥ 60 Mbps.
- "Warn us when a subnet opens an abnormal number of connections": scope Subnet Tags, Connections Per Second ≥ a value. The connection rate exists for TCP flows only.

> **Exam trap.** A team that wants an email from a Traffic Insights alert must go through a custom webhook to a tool that sends the email. And after a change of the **flow consolidation** setting, the computed throughput changes: review the thresholds.

<!-- section: syslog | objectives: 4.1.3 -->
## Syslog: from message to alert

A syslog server only stores messages. The alert comes from a platform that searches them. Three points decide whether it works.

**1. The message must leave the device.** The severity is a number: 0 emergency, 1 alert, 2 critical, 3 error, 4 warning, 5 notice, 6 informational, 7 debug. `logging trap` sends the chosen level **and the lower numbers**.

```text
R1(config)# logging host 10.1.99.20
R1(config)# logging trap warnings

%LINK-3-UPDOWN: Interface GigabitEthernet0/0/1, changed state to down
%LINEPROTO-5-UPDOWN: Line protocol on Interface GigabitEthernet0/0/1, changed state to down
%BGP-5-ADJCHANGE: neighbor 192.0.2.1 Down Interface flap
%CRYPTO-5-SESSION_STATUS: Crypto session is DOWN. Peer 198.51.100.7:500
```

With `warnings` (4), the server receives only the first message. An alert on the tunnel or on the BGP neighbor will never trigger. `logging trap notifications` (5) corrects it. Log messages sent as [SNMP notifications](https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/snmp/configuration/xe-17-x/snmp-xe-17-book/nm-snmp-cfg-snmp-support.html) don't follow this command, but `logging history` and, on IOS XE 17, `logging snmp-trap` (0 to 4 by default).

**2. The platform must search and decide.** In Splunk, an alert is a saved search with a trigger:

| Setting | Effect |
| --- | --- |
| **Scheduled** or **real-time** | The search runs at intervals, or continuously |
| **Trigger condition** | For example, more than 5 results |
| Once or per result | One alert for the whole search, or one for each event |
| **Throttle** | No new trigger during a period, possibly for each value of a field such as the host |

For a link that goes up and down, trigger per result and throttle on the host and the interface for 10 minutes: one alert for each link, not two hundred.

**3. Silence must not look like health.** Syslog often uses UDP, without acknowledgment. Add an alert when a device sends **no** message for a day (in Splunk, a search that [counts the events](https://help.splunk.com/en/splunk-enterprise/alert-and-respond/alerting-manual/10.0/manage-alert-trigger-conditions-and-throttling/configure-alert-trigger-conditions) and triggers at 0), and keep the clocks on NTP so that events can be correlated.

On Meraki devices you choose **roles** to send: the MX can send its event log, flows, URLs and security events, an MS switch only its event log. Catalyst Center sends its events by REST, email, Webex, PagerDuty, syslog or SNMP, but its **assurance** events don't support SNMP.

<!-- section: choose | objectives: 4.1.3 -->
## Choose the source

| Requirement | Source |
| --- | --- |
| Outgoing drops on the WAN interface above 1 % | SNMP: Interface rule, **Discards**, out |
| The name of the application that fills the link | NetFlow |
| An IPsec tunnel that stops for 20 seconds | SNMP notification or syslog, not a 5-minute poll |
| A VRF close to its route limit | SNMP notification `mid-threshold` |
| Five failed logins on a router in one minute | Syslog and a log platform |
| Users of a site see a slow application, all counters are normal | ThousandEyes test: the fault may be outside your devices |

<!-- section: key-points -->
## Key points

- ThousandEyes alerts on SNMP data (Devices), flow data (Traffic Insights) and MPLS labels (path trace), not on syslog.
- Device rules need a discovery with valid credentials; they poll every 5 minutes and have no severity.
- Operational Status Offline with Admin Status Enabled finds real failures.
- No label in the trace doesn't mean no MPLS tunnel: implicit and invisible tunnels hide it.
- A VPN needs two alerts: its state, and its quality with a test through the tunnel. Meraki monitors only Auto VPN on the MX.
- Traffic Insights ignores incomplete flow records and notifies only by custom webhook.
- `logging trap warnings` drops the severity 5 messages: line protocol, BGP neighbor, crypto session.
