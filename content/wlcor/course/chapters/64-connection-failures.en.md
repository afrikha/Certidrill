A connection can stop at six places: the client doesn't see the network, doesn't associate, doesn't authenticate, gets no address, never passes the portal, or is connected but reaches nothing. This chapter goes through them in order, for the Catalyst 9800 and the Meraki dashboard. Chapter 24 describes the frames of a normal connection, and chapter 63 the tools that produce the evidence shown here.

<!-- section: overview | objectives: 6.3.1 -->
## The map of failures

| Stage | Where the client stops | Usual causes |
|---|---|---|
| Discovery | No trace of the client | SSID not broadcast here, band or security that the device doesn't support, coverage |
| Association | Association refused or repeated | Incompatible settings, client balancing, weak signal |
| Layer 2 security | **Authenticating** | Wrong passphrase, certificate, credentials, RADIUS |
| Authorization | Excluded just after a RADIUS success | VLAN or ACL that the controller doesn't have |
| Address | **IP Learn** | VLAN, trunk, relay, empty scope |
| Portal | **Webauth Pending** | Redirect, DNS, change of authorization, the user |
| After connection | **Run** | DNS, gateway, ACL, group policy |

**Association comes before the key exchange**, so a client with a wrong passphrase associates correctly, then fails.

<!-- section: before-auth | objectives: 6.3.1 -->
## The client doesn't see the SSID, or can't associate

If the controller has no trace of the MAC address, the client never asked. Compare with a device that works in the same place.

| Check | Catalyst 9800 | Meraki dashboard |
|---|---|---|
| Is the SSID active on this access point? | WLAN and policy profile enabled; policy tag of the access point (chapter 41) | SSID enabled; **SSID availability**, which can depend on access point tags |
| Is it on a band that the device has? | Radio policy of the WLAN | Band selection |
| Can the device use this security? | WPA3, PMF, 802.11r settings | The same |
| Is the name hidden? | Broadcast option | SSID availability |

Three classic cases:

- **A 6 GHz only SSID.** WPA2 isn't allowed in this band. An older device can't see the SSID, even with a perfect signal.
- **Failures that start after a change**, such as WPA3, PMF or 802.11r. Some older clients don't support them. Turn off one feature at a time on a **test** SSID and compare.
- **A replaced access point that lost its tag.** On the dashboard, tags are case-sensitive: `Floor2` and `floor2` are different, and the SSID isn't broadcast.

Client balancing also refuses associations on purpose, to send the client to a less loaded access point. The event log then shows "association rejected for client balancing". One such event is normal; many in a short time are not.

<!-- section: psk | objectives: 6.3.1 -->
## Layer 2 security: the passphrase

With WPA2 and a passphrase, a wrong value is discovered during the 4-way handshake. The client's second message carries an integrity code (MIC) made with the wrong key:

```text
Client state transition: S_CO_ASSOCIATING -> S_CO_L2_AUTH_IN_PROGRESS
Failed to validate eapol mic. MIC mismatch.
```

The fix is on the client, or in the WLAN if somebody changed the key there. On the dashboard, the sign is an association followed by "802.11 disassociation: previous authentication expired". This event is less precise: a client that leaves without warning produces it too.

In a capture, look for messages 1 and 2 that repeat, and never message 3.

> **Exam trap.** `MIC mismatch` has nothing to do with a certificate, RADIUS or the signal level. The two sides don't have the same key. If **one** client fails, correct that client. If **all** clients fail since this morning, compare the key of the WLAN with the documented one.

<!-- section: dot1x | objectives: 6.3.1 -->
## Layer 2 security: 802.1X

With 802.1X, three actors can be at fault: the client, the controller (or the access point on the dashboard) and the RADIUS server. The log of the server separates them:

| RADIUS server log | Meaning | Next step |
|---|---|---|
| **Nothing** | The request didn't arrive | `show aaa servers`, route, firewall, server address and ports |
| Request ignored or refused as an unknown device | The network device isn't registered, or its secret is wrong | Register the controller; for the dashboard, **each access point** |
| **Reject** | The server knows why | Read the reason: user, password, certificate, rule |
| Session started, never finished | The client stopped answering | Trust in the server certificate, driver |
| **Accept** | Authentication is good | Go to the next stage |

When the client stops answering, the controller trace says so:

```text
Authentication failed for client (0000.5e00.5302) with reason (Timeout)
```

This is a **timeout**, not a refusal. The usual cause is a client that doesn't trust the certificate of the RADIUS server and silently gives up. Recent Android versions refuse PEAP if the server certificate can't be validated (chapter 54). If the client is only slow, a longer EAP request timeout helps:

```text
WLC-1(config)# wireless security dot1x request timeout 30
WLC-1(config)# wireless security dot1x request retries 2
```

| Symptom | Probable cause |
|---|---|
| All clients fail since a given day | RADIUS server certificate expired or replaced, or server unreachable |
| Clients of one operating system fail | Profile or trusted CA of that system |
| One user fails on every device | Account |

If a RADIUS server stops answering, the controller must notice it before it uses the next one. `radius-server dead-criteria time 5 tries 3` and `radius-server deadtime 5` set this behavior: mark the server as dead, then try it again after five minutes.

<!-- section: authorization | objectives: 6.3.1 -->
## Accepted by RADIUS, refused by the controller

The server returns Access-Accept with a VLAN or an ACL **name**, and the controller must have an object with this name.

```text
L2 Authentication of station is successful
EPM Vlan PLUG-IN Status: Activate Failure
Add client to exclusionlist ... reason: VLAN failure, timeout: 60
```

| Trace | Cause | Fix |
|---|---|---|
| `EPM Vlan PLUG-IN Status: Conflict` or `Activate Failure`, then `reason: VLAN failure` | The VLAN from RADIUS doesn't exist on the controller | Create it, or correct the RADIUS rule |
| `EPM ACL PLUG-IN Status: Activate Failure` | The ACL from RADIUS doesn't exist on the controller | Create it, or correct the name |
| `Unable to get active_feature_ctx for vlan group name` | The VLAN of the **policy profile** isn't valid | Correct the policy profile |

In the first two cases, the client is **excluded**. The user sees a failure, the server shows a success. For a missing VLAN only, `aaa-override vlan fallback` in the policy profile changes this: the client gets the VLAN of the profile instead. A VLAN **name** in a policy profile is case-sensitive, so write names the same way everywhere.

The opposite case also exists. If **AAA override** is missing in the policy profile, the controller ignores the VLAN from RADIUS. The client connects, but in the default VLAN of the profile.

<!-- section: address | objectives: 6.3.1 -->
## No IP address

The controller gives a client **120 seconds** in IP Learn. This value is fixed. Work from the client toward the server:

| Check | Central switching | FlexConnect local switching | Dashboard, bridge mode |
|---|---|---|---|
| Where client DHCP enters the network | At the **controller** | At the **access point** | At the access point |
| VLAN must exist | On the controller | In the **flex profile** | VLAN tag of the SSID |
| Trunk to check | Controller to switch | **Access point** to switch | Access point to switch |
| Relay | On the client VLAN interface, or the policy profile | On the local router or switch | On the local router or switch |

When the controller relays, the client VLAN needs an interface with an address. Three details can stop the relay: only the **first two** `ip helper-address` lines are used; an uplink switch with a reverse path check can drop the request, until `ip dhcp relay source-interface` sets the right source; a server that reads only the standard option 82 needs `ip dhcp compatibility suboption link-selection standard`.

Then read the packets:

- **Discover, no Offer.** VLAN not allowed on a trunk, relay missing, server stopped, or no free address left in the scope. On the dashboard, the event log shows `no_offers_received`. A small scope with long leases runs out during the day: enlarge it, or shorten the lease. An SSID tagged with the **native VLAN** of the trunk fails too, if the switch drops frames tagged with its native VLAN: remove the tag.
- **Request, then NAK.** The client asks for the address that it had on another SSID. Enable `ipv4 dhcp required` in the policy profile, so the client must do a full DHCP exchange. Side effect: devices with a **static** address no longer work. Don't use it on voice or video WLANs.
- **An address of the wrong subnet.** With FlexConnect, compare the native VLAN of the flex profile and of the switch port. If they differ, clients can receive addresses of the management VLAN.
- **Excluded with an IP theft reason.** Two devices use one address: a static address, a rogue DHCP server, or an old entry on the controller, which you clear. Two branches with the same FlexConnect subnets give the same symptom; `ip overlap` in the flex profile solves it.

`show wireless vlan details` tells whether the controller has marked a VLAN **dirty** after DHCP failures.

> **Exam trap.** VLAN 1 in a policy profile isn't "VLAN 1". In local mode, it means the **wireless management VLAN**; in FlexConnect, the **native VLAN**. Clients that appear in the management subnet often come from this value.

<!-- section: portal | objectives: 6.3.1 -->
## Stopped at the portal

In **Webauth Pending**, the client has an address and waits for the login. Test in this order:

1. **Does it have an address and a working DNS server?** Open `http://10.0.0.1` in the browser. If the portal appears, but not with a name, DNS is the fault.
2. **Are the redirect URL and ACL present** in the detail of the client? If not, look at AAA override and NAC in the policy profile, and at the ACL name (chapter 56).
3. **Does the browser get an answer on port 80?** If the capture shows only repeated SYN packets, HTTP isn't enabled on the controller.
4. **Does the client reach the portal?** It must resolve the name of the portal and reach its port, 8443 by default on ISE.
5. **Does the login change something?** If the user logs in and sees the portal again, the change of authorization doesn't arrive (UDP 1700, key), or the guest rule on ISE is **below** the redirect rule.

A web login must finish in about 120 seconds. After that, the client is removed and starts again. With local web authentication, correct credentials that always fail can mean that the default **network authorization** list is missing on the controller.

<!-- section: after-run | objectives: 6.3.1 -->
## Connected, but nothing works

Test the gateway, then a name, then the application.

| Result | Direction |
|---|---|
| Gateway doesn't answer | VLAN, routing, client isolation, ACL |
| Address works, names don't | DNS server |
| Everything works except one application | Firewall, group policy, the application itself |

On the dashboard, open the client and read its **policy**. A **blocked** client can still associate, get an address and resolve names. The four connection steps are green, yet nothing passes.

<!-- section: disconnections | objectives: 6.3.1 -->
## Clients that disconnect

The delete reason says who ended the session. Most of these are normal:

| Delete reason or log | What happened | Action |
|---|---|---|
| `CO_CLIENT_DELETE_REASON_SESSION_TIMEOUT` | The session lasted as long as the policy profile allows | Lengthen the timeout if it disturbs users |
| `CO_CLIENT_DELETE_REASON_MN_IDLE_TIMEOUT` | The client was silent too long | Normal for a device that sleeps |
| `CO_CLIENT_DELETE_REASON_WLAN_CHANGE` | The device moved to another SSID | Remove the extra saved network |
| `CO_CLIENT_DELETE_REASON_BSSID_DOWN` | The WLAN or its policy profile was changed or disabled, or the radio was reset | Change profiles in a maintenance window |
| `CO_CLIENT_DELETE_REASON_ADMIN_RESET` | An administrator removed the client | None |
| `Interface UP for Channel Change`, with `BSSID_DOWN` | The radio was reset to change channel | Look at RRM and DFS events (chapter 23) |

**A final exercise.** Three clients can't work on SSID `CORP`:

| Client | State | Other evidence | Fault |
|---|---|---|---|
| A | Authenticating | Server log: session started, never finished | Client doesn't trust the server certificate |
| B | Excluded | Server log: Accept, VLAN `FINANCE`; the controller only has `ACCOUNTING` | VLAN from RADIUS missing on the controller |
| C | IP Learn | Capture: Discover, no Offer; other VLANs work | Trunk, relay or scope of this VLAN |

<!-- section: key-points -->
## Key points

- Association succeeds before the key exchange: a wrong passphrase appears later, as `MIC mismatch`.
- 802.1X: start with the RADIUS log. Nothing = path or registration; Reject = read the reason; Timeout = client, often certificate trust.
- An Accept isn't the end: a VLAN or ACL unknown to the controller excludes the client. `aaa-override vlan fallback` avoids it for a VLAN.
- IP Learn: 120 seconds. Central switching: check the controller trunk. Local switching: check the access point trunk and the flex profile.
- Webauth Pending: address, DNS, redirect, HTTP, change of authorization, in this order.
- Session, idle and administrator delete reasons are normal events, not faults.
