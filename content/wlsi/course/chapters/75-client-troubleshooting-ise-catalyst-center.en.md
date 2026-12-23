The controller says "Access-Reject". It doesn't say why. ISE knows the reason, because it made the decision. Cisco Catalyst Center says whether 80 other people had the same problem since Tuesday. This chapter examines client failures from these two places. Objective 7.4.2 is ISE: live logs, failure reasons, live sessions and diagnostic tools. Objective 7.4.3 is Catalyst Center: onboarding failures, Client 360 and Intelligent Capture. Chapter 74 covers the evidence of the controller, and chapter 62 the faults of a guest portal.

<!-- section: who-knows-what | objectives: 7.4.2, 7.4.3 -->
## Three witnesses, one failure

| Question | Controller | ISE | Catalyst Center |
| --- | --- | --- | --- |
| How far did the client go? | **Yes**, state by state | Only authentication and authorization | Yes, as steps on a timeline |
| Why was it refused by policy? | No, only the reject | **Yes**, with the rule and the steps | Yes, if ISE is integrated |
| Did it get an IP address? | Yes | Not the place to look | Yes |
| What happened three days ago? | Only if the traces go back that far | Reports | **Yes**: up to 7 days, or a chosen period |
| Who else is affected? | Counters | Reports by failure reason | **Impact analysis** |

The usual path: Catalyst Center for the size of the problem, ISE if the failed step is authentication, the controller for the exact detail.

> **Exam trap.** A client that waits in IP Learn has already passed 802.1X. ISE has nothing more to say. Read the failed **step** before you choose the console.

<!-- section: live-logs | objectives: 7.4.2 -->
## RADIUS live logs on ISE

Open **RADIUS Live Logs** on the **primary administration node**: the other nodes don't offer the page. Filter on the MAC address (**Endpoint ID**) and read the line from left to right.

```text
Time      Status  Identity   Endpoint ID        Authorization Policy     Authorization Profiles
------------------------------------------------------------------------------------------------
09:12:40  Passed  mlopez     00:00:5E:00:53:11  Wireless >> Staff        STAFF-VLAN20
09:12:58  Failed  INVALID    00:00:5E:00:53:12
09:13:21  Failed  USERNAME   00:00:5E:00:53:13
```

| Column | What it tells you |
| --- | --- |
| **Status** | Green: passed. Red: failed |
| **Identity** | `INVALID`: the name isn't in any identity store. `USERNAME`: the authentication failed for **another** reason |
| **Authentication Policy, Authorization Policy** | Which rules matched |
| **Authorization Profiles** | What ISE sent to the controller |
| **Network Device** | Which controller, or which access point, asked |
| **Policy Server** (in the details) | Which ISE node answered. An unexpected node suggests a failover or a timeout: check the state of the servers on the controller |
| **Failure Reason** | The reason in words, with a code |
| **Repeat Count** | Identical requests in the last 24 hours, without a new line |

To see the real name behind `INVALID` during a diagnosis, enable **Disclose Invalid Usernames** in the security settings of ISE.

The **Details** icon opens the full report: the attributes received, the rule, the result, and the **steps**, in order. The last steps before the failure are the explanation.

The live log shows the recent past only, about 24 hours. For last week, use the report **RADIUS Authentications**. The report **RADIUS Errors** lists dropped requests, unknown network devices and EAP timeouts, for the past **five days** only.

> **Exam trap.** Green doesn't mean "connected". It means that ISE accepted. If the profile contains a VLAN that the controller doesn't have, the log is green and the client is excluded (chapter 74). Compare the authorization **profile** with the client detail on the controller.

<!-- section: failure-reasons | objectives: 7.4.2 -->
## Failure reasons and who must act

| Event and reason | Meaning | Who corrects |
| --- | --- | --- |
| **5405** RADIUS Request dropped, **11007** Could not locate Network Device or AAA Client | The request comes from an address that ISE doesn't know | ISE administrator: add the device, with the address that it really uses |
| **11036** The Message-Authenticator RADIUS attribute is invalid | The **shared secret** is different on the two sides. ISE drops the request silently, so the controller sees no answer | Both |
| **5400** Authentication failed | General event: open the details for the reason | Depends on the reason |
| **12514** EAP-TLS failed: unknown CA in the **client** certificates chain | **ISE** doesn't trust the certificate of the client | ISE: import the CA into the trusted certificates |
| **5411** Supplicant stopped responding to ISE | The client is silent | Client: often it doesn't trust the certificate of **ISE**. Also check the EAP timeout of the controller |
| **5440** Endpoint abandoned EAP session and started new | The client began again before the end | Same checks |

For the last two, Cisco advises an EAP timeout of at least 5 seconds on the network device, then a check of the latency to the ISE node. A capture gives the proof of a trust problem: if the client never sends its own certificate, it doesn't trust the one of ISE.

**The address behind 11007.** With central authentication, ISE sees the controller. With FlexConnect **local** authentication, it sees each **access point**. A site that changes to local authentication produces 11007 for every access point that isn't declared.

> **Exam trap.** 12514 and 5411 are mirror images. 12514: ISE rejects the client's certificate, so import a CA on **ISE**. 5411 with a certificate problem: the client rejects the certificate of ISE, so install the CA on the **client**.

<!-- section: nothing-in-the-log | objectives: 7.4.2 -->
## No line at all in the live log

No line has several explanations. Test them in this order.

1. **Which node does the controller use?** It may have declared the first one dead: `show aaa servers`.
2. **Did the request arrive?** Run **TCP Dump** from the diagnostic tools of ISE on this node, with a filter such as `ip host 10.10.20.10`. No packet: look at routing, the firewall, the server address and ports on the controller.
3. **Is the log suppressed?** ISE can hide repeated failures and successes. A **collection filter** can also keep messages out of the log. Enable an **event suppression bypass filter** for the MAC address or the user: it shows everything for that identity. It lasts 50 minutes by default, and at most 8 hours.
4. **Is the client rejected automatically?** ISE can **reject** the requests of a client with repeated failures without evaluating them again, and these requests leave **no line** in the logs. When this option is on, the default is 5 failures, then 5 minutes (up to 180). A corrected password still fails during this time. **Release Rejected**, in **Context Visibility > Endpoints**, ends it. Add the exclusion on the controller: that makes two waiting times to check.
5. **Packet in the capture, still nothing in the logs?** Cisco advises checking the UDP checksum: a packet with a wrong one can be discarded before RADIUS processing.

> **Exam trap.** Don't combine a collection filter on **passed** authentications with the setting that disables inactive accounts. ISE may not register the logins, and may disable an account that is used every day.

<!-- section: ise-tools | objectives: 7.4.2 -->
## Sessions and diagnostic tools

**Live sessions** show who is connected **now**, not who tried. The action icon sends a CoA to the controller: **reauthentication** or **disconnection**. After you correct a policy, reauthenticate one session as a test. If the live log shows no new authentication, the CoA path is broken: UDP port 1700 or the key.

| Need | Tool |
| --- | --- |
| "It passed, but it should have failed", or the opposite | **RADIUS Authentication Troubleshooting** |
| Which rule would match for this user and this SSID? | **Session Trace Test Cases**: runs the policy with attributes that you choose, or those of a line of the live log |
| Is the configuration of a network device as ISE expects? | **Evaluate Configuration Validator** |
| Does the packet reach this node? | **TCP Dump** |

A session trace is the right tool **before** a change: test the new rule with the attributes of staff, then of guests.

<!-- section: client-health | objectives: 7.4.3 -->
## Catalyst Center: how many, where, since when

Begin on the **Client** health page. For wireless clients, these charts guide you:

| Chart | Healthy limit used by Catalyst Center |
| --- | --- |
| Client onboarding times | Less than 10 seconds in total |
| Connectivity RSSI | Above −72 dBm |
| Client roaming times | Less than 3 seconds |
| Onboarding failures | Shares by reason: AAA, DHCP, other |

Open the details of a chart. The lists **Top locations, access points, device types, SSIDs, bands** say what the failures have in common. That is the scope. In the table of clients, active clients have a score from 1 to 10. **0** means inactive and `--` means new: neither is a fault.

In the onboarding failures, choose **AAA**. Two sources appear: the reasons of the **wireless controller** and the **top ISE failure reasons**. The numbers can differ, because clients try again and ISE limits its reports.

> **Exam tip.** The filter for onboarding steps uses 5 seconds for association, authentication and DHCP. A client that connects in 12 seconds, of which 9 for DHCP, isn't refused by anything. It is slow, and the DHCP server is the lead.

<!-- section: client-360 | objectives: 7.4.3 -->
## Client 360: one client over time

Search for the MAC address, the IP address or the user name. The user name is known through ISE, so this search needs the integration. Then use the window from top to bottom:

| Part | Use |
| --- | --- |
| **Timeline** | 3 hours, 24 hours, 7 days or your own period. Bars of 5 minutes: green for successful events, red for failures |
| **Issues** | Description, affected clients, suggested actions |
| **Onboarding** | Path from client to SSID, access point and controller, with the AAA and DHCP services. The failed point is marked |
| **Event Viewer** | Events in order, with access point, controller and error message. **Show ISE Events** lists the RADIUS steps of ISE, with codes |
| **Path Trace** | The path between two addresses, hop by hop |
| **Detail information** | Connectivity charts (data rate, retries, DNS), and **RF** for wireless clients |

A user name with three devices has **one** score, the lowest of the three.

**Impact Analysis**, in the details of an issue, names the access points, SSIDs and bands that are affected and counts the other clients.

After a failover of the Catalyst Center cluster, the health data can take up to one hour to return. For a guest who is anchored on another controller, add **both** controllers, foreign and anchor.

<!-- section: intelligent-capture | objectives: 7.4.3 -->
## Intelligent Capture

The client window can also capture packets. The access points send them directly to Catalyst Center.

| | Onboarding capture | Full packet capture |
| --- | --- | --- |
| Content | 802.11 management frames, EAP, DHCP | All the data of the client |
| Start | Live, or scheduled in advance | On demand |
| Duration | 30 minutes by default, up to 8 hours | 30 minutes by default |
| Simultaneous | 16 slots, one for each client | **One** session |
| Controllers | Up to 3 for one client | Up to 3 |

- Access points must be in **local** or **FlexConnect** mode, and support the function.
- They need TCP ports **443** and **32626** toward Catalyst Center. The warning "GRPC link is not ready" concerns this second link.
- The button **Intelligent Capture** is missing? Check that the model of the access point is supported, and that this access point is assigned to a location.
- **Anomaly capture** keeps the packets of failed connections, even when nobody has started a capture. It is the answer to "it happens once a week". Enable it for whole **controllers** (new access points are then included) or for chosen **access points**. The two exclude each other: disable one before you use the other.
- An export to a PCAP file contains the first **2,000 packets**, starting with the oldest. Choose a first event close to the failure.
- **OTA Sniffer Capture** records the air. If the radio doesn't support the sniffer role, the whole access point changes to sniffer mode and its clients are disconnected.

> **Exam trap.** To study an unpredictable connection failure, don't choose the full packet capture. Only one can run, and it stops after its duration. Choose anomaly capture, or a scheduled onboarding capture if the client is known.

<!-- section: case | objectives: 7.4.2, 7.4.3 -->
## Three users, three answers

A hospital opens a new building. WLAN `STAFF`: 802.1X with central authentication and local switching.

| User | Catalyst Center | ISE live log | Conclusion |
| --- | --- | --- | --- |
| **Ana** | Onboarding fails at AAA; 34 other clients, same device type | 5411, steps stop after the certificate of ISE | These devices don't trust the new certificate of ISE: install the CA on them |
| **Ben** | Onboarding fails at DHCP; all clients of two access points | Passed, profile `STAFF-VLAN20` | ISE is cleared. Check the trunk of the two access points for VLAN 20 |
| **Chloé** | Onboarding successful, RSSI −79 dBm | Passed | Not a connection failure: coverage in this room |

The same complaint had three scopes: one device type, two access points, one room.

<!-- section: key-points -->
## Key points

- ISE explains a refusal. Catalyst Center shows how many, where and since when. The controller gives the exact state.
- Live log: `INVALID` = unknown name, `USERNAME` = another failure. Details and steps give the reason. Green means accepted, not connected.
- 11007: unknown network device. 11036: shared secret. 12514: import the CA on ISE. 5411: look at the client and its trust.
- No line: server used, TCP Dump, suppression, automatic rejection, checksum.
- Live sessions send a CoA. Session trace tests a policy without a client.
- Anomaly capture for rare failures; only one full packet capture at a time.
