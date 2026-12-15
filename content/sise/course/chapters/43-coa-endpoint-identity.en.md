Topics 4.3 and 4.4 cover what ISE does once it knows more about an endpoint than it did at authentication time. Change of Authorization (CoA) lets ISE act on a session that is already up, whether the trigger is a new profile, a guest login, a posture result, an Adaptive Network Control (ANC) action or an administrator. Endpoint identity groups and the Endpoints pages decide which group an endpoint is in and whether the profiler may move it. Exam items give a symptom or a requirement and ask for the setting, CoA type or group assignment that explains or meets it.

<!-- section: coa-in-ise | objectives: 4.3.1 -->
## CoA in ISE: RFC 5176, ports and the network device profile

CoA is defined by RFC 5176 (Dynamic Authorization Extensions to RADIUS). The roles are reversed compared with authentication: ISE is the client that sends the request, and the switch or wireless controller is the server that listens for it. RFC 5176 defines two request types, each answered by an ACK or a NAK:

| Message | Code | Purpose |
| --- | --- | --- |
| Disconnect-Request, Disconnect-ACK, Disconnect-NAK | 40, 41, 42 | End the session |
| CoA-Request, CoA-ACK, CoA-NAK | 43, 44, 45 | Change the session's authorization (on Cisco devices, also carry commands such as reauthenticate) |

The RFC uses UDP port 3799. In ISE, how CoA is sent to a type of device comes from the **Change of Authorization (CoA)** template of its **network device profile** (Administration > Network Resources > Network Device Profiles):

| Field | Meaning |
| --- | --- |
| CoA by | RADIUS, SNMP or Not supported |
| Default CoA Port | 1700 for Cisco devices, 3799 for devices from other vendors; overridable on the Network Device page |
| Timeout Interval, Retry Count | Wait for a response, then retry |
| Send Message-Authenticator | Enabled by default |
| Message Authenticator Required On Response | Rejects responses without Message-Authenticator; not enabled by default after an upgrade to 3.5 (Blast RADIUS mitigation); a missing Message-Authenticator is recorded in Live Logs |
| Disconnect | RFC 5176 (end the session, port ready for a new one), Port Bounce, Port Shutdown |
| Re-authenticate | Cisco devices only: Basic, Rerun (restart from the first method), Last (last successful method) |

The **CoA by SNMP** variant finds the port through the Nas-Port or Nas-Port-ID RADIUS attribute and offers Reauthenticate, Port Bounce and Port Shutdown as disconnect methods. For third-party devices, flows such as guest, posture and BYOD rely on the CoA settings of their profile; a device without URL redirection can use an authentication VLAN instead.

The device identifies the target session from the attributes in the request, such as Acct-Session-Id, the Cisco audit session ID, Calling-Station-Id or Framed-IP-Address. A Catalyst switch rejects the request with a NAK when the identifiers do not all point to the same session (Error-Cause Invalid Attribute Value) or when no session matches (Session Context Not Found). RFC 5176 also tells the device to silently discard requests from unknown clients or with an invalid Message-Authenticator, so a wrong shared secret produces no response at all, not a NAK.

> **Exam trap.** The CoA port is a property of the network device profile (Cisco 1700, others 3799), not a global ISE setting, and it can be overridden per network device. A third-party switch that ignores every CoA while authentication works points to its profile (CoA by, port) or to the device's own dynamic authorization settings.

<!-- section: coa-triggers | objectives: 4.3.1 -->
## What triggers CoA and which type is sent

| Trigger | Typical CoA |
| --- | --- |
| Guest login or hotspot AUP accepted | Reauthenticate (or Terminate, set per portal for Hotspot) so the next authorization rule applies |
| Sponsor suspends a guest account | Terminate |
| Posture result or BYOD onboarding finished | A CoA, so the compliant or registered rule matches |
| Profiler: profile or endpoint identity group changed | Global or per-policy profiler CoA type (No CoA, Port Bounce, Reauth) |
| ANC policy assigned or unassigned | Quarantine, Port_Bounce, Re_Authenticate or Shut_Down action |
| Administrator on Operations > RADIUS > Live Sessions | Reauthenticate or terminate the session, with port bounce or shutdown options |

**Reauthenticate** keeps the link up: the switch runs authentication again and ISE returns a new result. It is enough when the new result changes only a DACL or an SGT, and it is the safe choice when several endpoints share the port. **Port Bounce** shuts the port briefly and enables it again, so the endpoint renews its DHCP lease; it is needed when the new result changes the VLAN of an endpoint that will not notice it otherwise (printers, cameras). **Disconnect** ends the session; **Port Shutdown** disables the port until an administrator enables it again.

From **Operations > RADIUS > Live Sessions**, Cisco's guidance follows the same logic: use Session reauthentication to troubleshoot or to push an updated policy, but never to restrict access (use the shutdown option for that); use termination with port bounce for endpoints without a supplicant after a VLAN change. Some devices send no Accounting Stop after a reload, so the session directory can show two sessions for one endpoint, one of them expired: always act on the most recent session.

> **Exam tip.** A VLAN change for a device without a supplicant needs a Port Bounce (or a disconnect) so the endpoint requests a new IP address. A DACL or SGT change needs only a Reauthenticate.

<!-- section: switch-coa | objectives: 4.3.1 -->
## The switch side of CoA

On a Catalyst switch running IOS XE, the dynamic authorization server must list ISE as a client. ISE1 is at 10.1.50.21:

```text
SW1(config)# aaa server radius dynamic-author
SW1(config-locsvr-da-radius)# client 10.1.50.21 server-key ExampleCoAKey
SW1(config-locsvr-da-radius)# port 1700
SW1(config-locsvr-da-radius)# auth-type any
SW1(config-locsvr-da-radius)# exit
SW1(config)# radius-server vsa send authentication
```

`client` names each PSN allowed to send CoA, with its key (`server-key` can also set one key for all clients); `port` sets the listening port and must match the CoA port ISE uses for the device; `auth-type` sets how requests from clients are authorized (any, all or session-key); `ignore server-key` makes the switch ignore the key. `authentication command bounce-port ignore` and `authentication command disable-port ignore` make the switch refuse those two commands, which turns ISE Port Bounce or Port Shutdown into a NAK.

The commands ISE sends to Cisco switches are carried in cisco-av-pair attributes: `subscriber:command=reauthenticate`, `subscriber:command=bounce-host-port` (the port is disabled for about ten seconds), `subscriber:command=disable-host-port` (administrative shutdown) and `subscriber:command=session-query`. Session termination is the standard Disconnect-Request.

<!-- section: profiler-coa | objectives: 4.3.1 -->
## Profiler CoA: global and per-policy settings

The profiler issues CoA so that a newly profiled endpoint is authorized again with its new profile. The global setting is at **Administration > System > Settings > Profiling**, **CoA Type**: **No CoA** (default), **Port Bounce** or **Reauth**. Each endpoint profiling policy has an **Associated CoA Type**: the global setting (default), No CoA, Port Bounce or Reauth.

- With the global **No CoA**, no profiler CoA is sent at all, whatever the policies say.
- With a global Port Bounce or Reauth, a policy left on the global setting inherits it, and a policy with its own type overrides it (a mobile device policy can be set to No CoA, for example).

The profiler sends CoA in these cases (ISE 3.5 use cases):

- An endpoint is profiled for the first time (unknown to a known profile) and is not statically assigned.
- An exception action fires. The Cisco-provided **Endpoint Delete** action, for example, issues a CoA "when an endpoint is deleted from the system in the Endpoints page, or reassigned to the unknown profile from the edit page".
- The endpoint is added to or removed from an endpoint identity group that an authorization policy uses: when the profiler moves a dynamically profiled endpoint, and also when the **static assignment flag is set to true for a dynamic endpoint** and its group changes as a result.
- Its profiling policy changes and that policy is in a logical profile used in an authorization policy (after a new match or a static assignment to that policy).

It needs session data to do so: the RADIUS probe (faster), or the Monitoring persona REST API.

It does not send CoA, or sends a different one, in these cases:

| Situation | Result |
| --- | --- |
| Endpoint disconnected (accounting Stop) | No CoA |
| Authenticated wired endpoint that is EAP-capable | No CoA |
| Several active sessions on the same switch port, Port Bounce configured | Reauth instead, to protect the other sessions |
| Wireless endpoint, Port Bounce configured | Packet of Disconnect (Terminate Session) for the wireless controller |
| Authorization profile with **Suppress Profiler CoA for endpoints in Logical Profile** | No CoA for that logical profile |
| Identity group change on an endpoint whose static assignment is already true | No CoA |
| Missing RADIUS attributes | No CoA |

> **Exam trap.** "The printer is now profiled correctly but keeps its restricted access until someone unplugs it" usually means the global profiler CoA is still on its default, No CoA. Setting a policy's Associated CoA Type alone does not help while the global setting is No CoA.

<!-- section: anc | objectives: 4.3.1 -->
## Adaptive Network Control

ANC changes an endpoint's authorization without editing the policy. It runs on the Administration node, needs an Advantage license, supports wired and wireless sessions, and can be invoked from the GUI or by third-party systems through pxGrid (a SIEM, for example).

1. **Operations > Adaptive Network Control > Policy List**: create an ANC policy with an action: **Quarantine**, **Shut_Down**, **Port_Bounce** or **Re_Authenticate**. Only Quarantine and Re_Authenticate can be combined.
2. Create an authorization profile for the quarantined state, for example ACCESS_ACCEPT with the DACL DENY_ALL_TRAFFIC.
3. Add an authorization exception rule with the condition `Session:ANCPolicy EQUALS Quarantine` that returns that profile, so it is evaluated before the standard rules.
4. **Operations > Adaptive Network Control > Endpoint Assignment**: assign the policy to the endpoint's MAC or IP address.

Assigning or unassigning a Quarantine, Port_Bounce or Re_Authenticate policy triggers a CoA. Assigning Shut_Down triggers a CoA that shuts the switch interface, but unassigning it sends nothing: the port must be enabled again manually, and shutdown applies to wired endpoints only. The RADIUS Live Sessions page shows each session's ANC Status (Quarantine, Unquarantine or Shutdown). An ANC operation fails when the endpoint's active session does not contain the address or identifier used (IP address, MAC address or session ID); ISE then reports "No active session found for this MAC address, IP Address or Session ID".

> **Exam trap.** Assigning a Quarantine ANC policy changes nothing on the network unless an authorization rule tests `Session:ANCPolicy`. The ANC policy only labels the session; the rule and its profile restrict it.

<!-- section: endpoint-identity-groups | objectives: 4.4.1 -->
## Endpoint identity groups

Endpoint identity groups are created at **Administration > Identity Management > Groups > Endpoint Identity Groups** (name without spaces, optional parent group). System groups can only have their description edited:

| Group | Contents |
| --- | --- |
| Blocked List | Endpoints assigned statically, and devices blocked in the device registration portal; a default authorization profile redirects them to an Unauthorized Network Access page |
| GuestEndpoints | Devices of guest users (default group of the hotspot portal) |
| Profiled, with children Cisco-IP-Phone and Workstation | Endpoints that match a profiling policy |
| RegisteredDevices | Devices registered by employees in the device portals; statically assigned, but still profiled |
| Unknown | Endpoints that match no profile |

A profiling policy with **Create Matching Identity Group** adds a child group of Profiled, which cannot be deleted while the policy maps to it.

Assignment is **dynamic** (the profiler places the endpoint according to its matched policy) or **static** (an administrator, a portal or an import sets it, and the profiler cannot move it). Adding an endpoint to a group from the group's page moves it there; removing a dynamically assigned endpoint only makes the profiler put it back in its group.

> **Exam tip.** Authorization rules should test the endpoint identity group or a logical profile, not individual MAC addresses. A policy used through its group must be standalone or keep its parent policies enabled.

<!-- section: endpoint-management | objectives: 4.4.1 -->
## Managing endpoints: static assignment, import, custom attributes and purge

**Work Centers > Network Access > Identities > Endpoints** lists the endpoints. **Add** takes a MAC address and offers **Policy Assignment** with **Static Assignment** (the profile no longer changes) and **Identity Group Assignment** with **Static Group Assignment**. Statically assigned endpoints keep their assigned profile, although the profiling service still computes the matched profile for them.

**Import**: Context Visibility > Endpoints > Import, from a CSV file built on the ISE template (MAC address required; only about 30 attributes are importable, so a full export from another deployment cannot be imported as is). Imported endpoints with the Unknown profile are profiled again. Endpoints can also be imported from an LDAP server.

**Endpoint custom attributes** (Administration > Identity Management > Settings > Endpoint Custom Attributes, Advantage license): up to 100 attributes of type String, Int, Long, Boolean or Float. Values are set on the endpoint in Context Visibility > Endpoints or by import, and authorization rules use them from the Endpoints dictionary, for example `EndPoints:deviceType` with the operator Contains.

**Endpoint purge** (Administration > Identity Management > Settings > Endpoint Purge): rules built on identity groups and conditions such as **InactivityDays** (no profiling activity), **ElapsedDays** (since creation, for guest and contractor devices), **PurgeDate** (a fixed date for an event), **IsRandomMAC** and **MessageCode** (5400 for a failed authentication). The default schedule runs daily at 3:00 a.m. in the primary PAN's time zone, and the default policy removes endpoints and registered devices older than 30 days; each run deletes at most 50,000 endpoints and continues an hour later.

> **Exam trap.** An endpoint that must stay in a group whatever its profile (a kiosk PC in a restricted group) needs **Static Group Assignment**, not only a manual move: without the static flag, the next profiling event can put it back in its dynamic group.

<!-- section: key-points -->
## Key points

- CoA (RFC 5176): Disconnect and CoA requests with ACK and NAK, ISE as client. Default CoA port per network device profile: 1700 for Cisco, 3799 for others, overridable per device.
- Profile CoA template: CoA by RADIUS, SNMP or Not supported; Disconnect (RFC 5176, Port Bounce, Port Shutdown); Re-authenticate (Basic, Rerun, Last) for Cisco only; Send Message-Authenticator on by default.
- Switch: `aaa server radius dynamic-author`, `client` with key, `port` matching ISE. NAK Session Context Not Found means no session; a wrong key gives a timeout.
- Reauthenticate for DACL or SGT changes; Port Bounce when the VLAN changes for a device without a supplicant.
- Profiler CoA: global default No CoA overrides every policy; per-policy type overrides a global Port Bounce or Reauth. Wireless gets a Disconnect, multiple sessions on a port get Reauth, authenticated wired EAP endpoints get none.
- ANC: Quarantine, Shut_Down, Port_Bounce, Re_Authenticate; exception rule on `Session:ANCPolicy`; Shut_Down unassignment sends no CoA.
- Endpoint identity groups: Blocked List, GuestEndpoints, Profiled (Cisco-IP-Phone, Workstation), RegisteredDevices, Unknown. Static assignment stops the profiler from moving an endpoint.
- Endpoint management: static policy and group assignment, CSV or LDAP import, up to 100 custom attributes, purge rules (InactivityDays, ElapsedDays, PurgeDate, IsRandomMAC, MessageCode), default schedule daily at 3:00 a.m.
