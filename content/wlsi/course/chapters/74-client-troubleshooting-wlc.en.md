A retail chain moves its stores to a new controller. On Monday, three tickets arrive: scanners without an IP address in one store, office laptops refused at headquarters, and calls that drop when people walk. The Catalyst 9800 can explain all three, if you ask it the right question. This chapter covers objective 7.4.1: which evidence the controller has, in which cases it has none, how to read a radioactive trace line by line, and how to prove a cause. WLCOR teaches the general method. Chapter 75 examines the same failures from ISE and Catalyst Center.

<!-- section: what-the-controller-sees | objectives: 7.4.1 -->
## What the controller can and can't see

Before you type a command, write down two settings of the WLAN: the **switching mode** and the **authentication mode** (chapter 11). They decide where the evidence is.

| Client traffic | Local mode, or central switching | FlexConnect, local switching |
| --- | --- | --- |
| 802.1X with central authentication | RADIUS exchange visible on the controller | The same |
| 802.1X with **local** authentication | Not applicable to local mode | The **access point** talks to the RADIUS server |
| DHCP and data packets | Cross the controller: trace and capture | Go straight to the **switch of the site** |
| Client state, association, exclusion | On the controller | On the controller |

With local authentication, declare each access point as a network device in the RADIUS server; CoA isn't supported. The controller receives little information about these clients: an empty access VLAN, VLAN name or cipher in the client detail is **normal**.

Three lines of the client detail confirm the modes of a FlexConnect client:

```text
WLC-1# show wireless client mac-address 0000.5e00.5311 detail | include FlexConnect
  FlexConnect Data Switching        : Local
  FlexConnect Dhcp Status           : Local
  FlexConnect Authentication        : Central
```

> **Exam trap.** A capture on the uplink of the controller shows no DHCP packet from a client. With local switching, this is **normal** and proves nothing. Capture at the access point or on its switch port.

<!-- section: states | objectives: 7.4.1 -->
## From many clients to one

Start wide. The counters of `show wireless stats client detail` say where clients are waiting:

```text
WLC-1# show wireless stats client detail | include Authenticating|IP Learn__|Webauth Pending|Run__
Authenticating                      : 2
IP Learn                            : 41
Webauth Pending                     : 5
Run                                 : 212
```

Run the command two or three times. A client crosses each state in a moment, so a **number that stays high** is the symptom. Here, 41 clients wait for an address: this is a VLAN or DHCP problem, not 41 broken scanners.

| Next question | Command |
| --- | --- |
| Which clients aren't in Run? | `show wireless client summary` with `exclude _Run_` |
| Only one WLAN? | `show wlan name <name> client stats` |
| Has a client VLAN failed DHCP too often? | `show wireless vlan details`: look for a VLAN marked **dirty** |
| Why do sessions end? | `show wireless stats client delete reasons` |
| Who is blocked? | `show wireless exclusionlist` |
| Which address does the controller link to this MAC address? | `show wireless device-tracking database mac` |

Use `term exec prompt timestamps` before you begin. Each output then carries its time, and you can compare it with the logs of ISE.

<!-- section: exclusion | objectives: 7.4.1 -->
## Excluded clients: the second failure hides the first

After repeated failures, the controller stops answering a client for a while. The user corrects the password, tries again, and still fails.

```text
WLC-1# show wireless exclusionlist
MAC Address      Description    Exclusion Reason     Time Remaining
-------------------------------------------------------------------
0000.5e00.5327                  IP address theft     48
```

| Reason | What really happened | Correction |
| --- | --- | --- |
| Repeated 802.1X or association failures | Wrong credentials, untrusted certificate, incompatible settings | Find the **first** failure in the trace |
| **VLAN failure**, **ACL failure** | RADIUS accepted the client and returned a name that the controller doesn't have | Create the object, or correct the ISE result |
| **IP address theft** | The address already belongs to another device | See below |
| Manually excluded | An administrator blocked it | Remove the entry |

**IP theft** isn't always an attack. The controller ranks the ways to learn an IPv4 address: **DHCP** is more credible than **ARP**, and ARP more than data packets. **Wired** devices always win against wireless ones, even if the wireless client has its address from DHCP. Typical innocent cases are a device with a static address inside the DHCP range, and an old entry in the device tracking database.

Some devices use a new MAC address on each WLAN, but keep the same **IPv6 link-local** address. If one leaves a WLAN out of range and comes back on another, its old session looks like the owner of the address. Cisco advises a **shorter idle timeout**.

Another case concerns chains: two FlexConnect sites use the **same** subnet. The controller sees one address twice. The answer is `ip overlap` in the flex profile (conditions in chapter 12), not a longer exclusion time.

Exclusion is enabled by default, for **60 seconds**. The duration is in the policy profile (`exclusionlist timeout`). Attention: **0** means *no end*, not *no exclusion*. The `no` form of the command disables exclusion. The remaining time can show a small negative value for a few seconds; this isn't a fault.

<!-- section: read-trace | objectives: 7.4.1 -->
## Reading a radioactive trace

The controller always keeps notice-level traces, and a radioactive trace adds detail for one MAC address:

```text
WLC-1# show logging profile wireless start last 2 hours filter mac 0000.5e00.5331 to-file bootflash:c5331.txt
WLC-1# debug wireless mac 0000.5e00.5331 monitor-time 600
   (reproduce the problem)
WLC-1# no debug wireless mac 0000.5e00.5331
WLC-1# dir bootflash: | include ra_trace
```

If the failure is over, use the first command: without `start last`, it goes back 10 minutes. If you can reproduce it, use the second. In the web interface, the tool is **Radioactive Trace**. It accepts MAC addresses; for a mobility peer, use the CLI with its IP address.

A trace has hundreds of lines. Each one carries the name of the process that wrote it, in brackets. Search by name instead of reading everything:

| Process | Tells you | Line to look for |
| --- | --- | --- |
| `client-orch-state` | How far the client went | `S_CO_... -> S_CO_...`; the last one is your starting point |
| `radius` | What was asked and answered | `Send Access-Request to`, `Access-Accept`, `Access-Reject` |
| `mab` | MAC filtering | `MAB authentication started` |
| `auth-mgr` | Result and applied attributes | `Authc success from`, `User Profile applied successfully` |
| `client-iplearn` | The address | `Client IP learn successful. Method: DHCP` |
| `client-auth` | Web authentication | `L3 Authentication initiated. CWA` |
| `aaa-coa` | Change of authorization | `CoA response sent` |

The number after `id` pairs a request with its answer: `id 0/51` is answered by `id 1812/51`. A request with **no** answer means a network or registration problem. An answer moves the question to its content.

Now the refused laptops. The WLAN uses 802.1X with central authentication and central switching:

```text
Client state transition: S_CO_ASSOCIATING -> S_CO_L2_AUTH_IN_PROGRESS
RADIUS: Send Access-Request to 10.20.1.21:1812 id 0/51
RADIUS: Received from id 1812/51 10.20.1.21:0, Access-Accept
EPM Vlan PLUG-IN Status: Activate Failure
... reason: VLAN failure, timeout: 60
```

ISE said **Accept**. The controller refused, because the VLAN in the answer doesn't exist on it. The old controller had this VLAN; nobody created it on the new one. Password, certificate and ISE policy are cleared by one line.

> **Exam trap.** "Authentication failed" on the user's screen doesn't prove a RADIUS failure. If the trace shows Access-Accept, then an exclusion, the fault is in **authorization**: a VLAN or an ACL that the controller doesn't know.

Four other signatures:

| Line | Cause |
| --- | --- |
| `Failed to validate eapol mic. MIC mismatch` | Wrong pre-shared key |
| `Authentication failed for client ... reason (Timeout)` | The **client** stopped answering EAP: often it doesn't trust the certificate |
| `Unable to get active_feature_ctx for vlan group name` | The VLAN of the **policy profile** isn't valid. VLAN names are case-sensitive |
| `Authc failure from WebAuth, Auth event no-response` | The user didn't finish the web login in the allowed time |

Some reasons for a deleted client are **normal**. Change a timer only if users complain:

| Delete reason | What happened |
| --- | --- |
| Session timeout | The session reached its maximum duration |
| Idle timeout | The client sent nothing. With an **idle threshold**, it sent fewer bytes than this value during the timeout |
| WLAN change | The client moved to another SSID |
| Radio reset, channel change | The access point changed its channel or power. All its clients leave together: a longer DCA interval makes this less frequent |

<!-- section: capture | objectives: 7.4.1 -->
## When the trace isn't enough: capture

A trace shows what the controller decided. A capture shows whether a packet passed. For a **centrally switched** client, the trace already gives a first answer about DHCP:

```text
RX: DHCPv4 from interface capwap_90000005 on vlan 20 Src MAC: 0000.5e00.5340 ... SISF_DHCPDISCOVER
TX: DHCPv4 from interface capwap_90000005 on vlan 20 Src MAC: 0000.5e00.5340 ... SISF_DHCPDISCOVER
```

The request arrived in the tunnel (**RX**), and the controller sent it on (**TX**). The answer should follow: `SISF_DHCPOFFER`, received from a **wired** interface such as `Tw0/0/0`. If it never comes, look beyond the controller. An **embedded packet capture** on the uplink with `inner mac` proves it, because this filter reads the client address inside CAPWAP.

For a **locally switched** client, these lines and this capture are of no use. Ask the access point:

```text
WLC-1(config)# wireless profile ap packet-capture STORE-CAP
WLC-1(config)# ap profile STORE-JOIN
WLC-1(config-ap-profile)# packet-capture STORE-CAP
WLC-1(config-ap-profile)# end
WLC-1# ap packet-capture start 0000.5e00.5311 auto
WLC-1# ap packet-capture stop 0000.5e00.5311 all
```

- The access point captures on its own channel and sends the file to an **FTP server**.
- `auto` lets the system choose the access points near the client; `static` uses the ones that you name.
- Only **one client at a time** for each site.

It shows the client side of the access point. To know whether the packet leaves on the wire, capture on the **switch port** of the access point.

<!-- section: roaming | objectives: 7.4.1 -->
## Clients that work until they move

A client in Run can still have a roaming problem. Compare two moments: `show wireless client mac-address <mac> mobility history`, and the **Mobility History** tab in the web interface, give each access point, with the time and the type of roam.

| Observation | Meaning |
| --- | --- |
| Type **802.11i Fast** | Fast secure roaming with OKC |
| Full authentication at each access point | From 120 ms to some seconds: a call suffers |
| Role **Anchor** on one controller, **Foreign** on the other | Layer 3 roam between controllers: the client keeps its address |
| Role **Local** | Layer 2 roam, or no roam between controllers |

The dropped calls come from the third ticket. Laptops and phones roam well inside the offices, and badly between the offices and the warehouse. The two zones have different policy tags, with two policy profiles, `OFFICE-POL` and `DEPOT-POL`. By default, when the policy profile differs, the client is deauthenticated: new authentication, new DHCP exchange. No RADIUS or radio setting repairs this. Use the same policy profile in both zones. IOS XE also has an option for roaming **across policy profiles**, for profiles that differ only in settings such as the VLAN; it isn't supported with FlexConnect.

> **Exam tip.** If a roam fails only between two groups of access points, compare their **tags** first. If it fails everywhere, look at the security settings of the WLAN.

<!-- section: case | objectives: 7.4.1 -->
## The complete case: scanners without an address

One store, SSID `SCAN`, FlexConnect, WPA2 with a pre-shared key, local switching. The 41 clients in IP Learn are all there.

1. **Scope.** The other stores work with the same WLAN and policy profile. So look for something specific to this site.
2. **Last good step.** The trace shows `L2 Authentication of station is successful`, then `S_CO_IP_LEARN_IN_PROGRESS`. The key is right.
3. **Mode.** Data switching: Local. DHCP doesn't cross the controller, so no capture there.
4. **Access point.** The AP capture shows Discover packets, with no Offer.
5. **Wire.** On the switch port of the access point, the trunk allows VLAN 10 only. The scanners use VLAN 30.
6. **Correction and proof.** Allow VLAN 30, watch the number of clients in IP Learn fall, then test one scanner.

Afterwards, run `clear platform condition all`. Forgotten debug conditions produce more logs, and the history of the other clients becomes shorter.

<!-- section: key-points -->
## Key points

- Switching and authentication modes decide where the evidence is. Local switching: DHCP and data never cross the controller.
- A state count that stays high names the step. Repeat the command.
- Exclusion hides the first failure. VLAN or ACL failure: ISE accepted, the controller doesn't have the object. Default 60 seconds; 0 means without end.
- Trace: search by process, pair the RADIUS `id` numbers, read the last state.
- Always-on traces for the past, radioactive trace for a failure that you can reproduce.
- Central switching: embedded capture with `inner mac`. Local switching: AP packet capture, then the switch port.
- Different policy profiles on two access points: slow roam by default.
