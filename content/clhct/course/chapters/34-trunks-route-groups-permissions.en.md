The route has been found (chapter 33), and the call still fails. Three controls remain between the decision and the far end: the trunk must work, the route group must choose a trunk that can take the call, and the caller must have permission. Each leaves its own evidence, and this chapter reads them in this order. The running case is a ferry company with offices in Seattle and Portland, which uses Local Gateways for the PSTN.

<!-- section: which-control | objectives: 3.2.5, 3.2.7 -->
## Trunk, route group or permission?

| Observation | Suspect | Next check |
| --- | --- | --- |
| All calls through one gateway fail, in both directions | The trunk | Its status, then the detailed message |
| Some calls fail and others succeed, for the same destination and the same user | The route group | **Outbound trunk** of the failed calls |
| One type of destination fails, always, for one user or one location | A permission | **Verify Call Routing** with this user as the source |
| A call succeeds when it is dialed, and fails when it is forwarded | A permission | The option **Allow transfer/forwards** of the call type |

The call history helps to separate the first cases. Failure reasons such as `SIP503`, `DestinationOutOfOrder` or `NoRouteToDestination` point to the path. `LocalGatewayLoop` is a loop between the gateway and Webex Calling. `UnassignedNumber` isn't a trunk problem at all (chapter 32).

> **Exam trap.** A trunk that is **Online** proves that the connection works. It doesn't prove that the gateway can route the number to the carrier. An online trunk with failing calls sends you to the dial peers of the gateway (chapter 31), not to its certificate.

<!-- section: trunk-status | objectives: 3.2.5 -->
## The four trunk statuses

Webex Calling reaches a gateway from several edge proxies. The status summarizes all of them.

| Status | Meaning | What to do |
| --- | --- | --- |
| **Online** | Every edge proxy is connected to the gateway | Look elsewhere |
| **Impaired** | At least one edge proxy isn't connected | Correct it now: some calls may still work and hide the fault |
| **Offline** | No connection between Webex Calling and the gateway | Open the trunk and read the message |
| **Unknown** | The trunk was added recently, and the connection is in progress | Finish the configuration of the gateway, then refresh |

The status is updated every few minutes. After a correction, wait and use **Refresh** before you conclude that it had no effect.

Some messages, such as those about the transport, the missing name or the OPTIONS of the gateway, appear only when **all** the edge proxies have the problem. A trunk can be **Impaired** without any of them.

Select the trunk to read the detail. For a certificate-based trunk, the message names the step that failed, and also the **direction**. "TLS connection **to** Local Gateway" is opened by Webex. "TLS connection **from** Local Gateway to Webex Calling" is opened by the gateway. Each can fail alone.

<!-- section: trunk-messages | objectives: 3.2.5 -->
## From the message to the correction

The connection is built in layers: name, transport, certificate, then SIP `OPTIONS`. The message tells how far it went.

| Layer | Message (shortened) | Check |
| --- | --- | --- |
| Name | DNS resolution failure of the FQDN | Public A or SRV record of the trunk's name. An FQDN needs an A record, not a CNAME |
| Transport | Transport issue | The resolved address and the port, so the firewall and the address translation too |
| Certificate | Signed by an invalid certificate authority | A certificate from an authority that Webex supports |
| Certificate | Expired, issued by an expired authority, or revoked | Replace the certificate, or the chain |
| Certificate | FQDN is missing from CN or SAN | The certificate must contain the name configured for the trunk |
| SIP | Options sent to the Local Gateway received no response | The gateway must accept OPTIONS and answer |
| SIP | TLS connection and options from Local Gateway have failed | The gateway must send OPTIONS to Webex |
| SIP | Options response indicates a server error or service unavailable | Maintenance mode, or call routing disabled on the gateway |

Two trunks of the ferry company are down on the same morning:

```text
Trunk       Type                Status    Detail
Seattle-A   Certificate-based   Offline   TLS Connection to Local Gateway failed as the
                                          FQDN configured for your gateway is missing
                                          from CN or SAN
Seattle-B   Certificate-based   Offline   SIP options response from the Local Gateway
                                          indicates a Server error or Service Unavailable

Seattle-A   trunk name:       sbc-a.example.com
            certificate SAN:  sbc-a-new.example.com, www.example.com
```

For Seattle-A, DNS and transport work, since Webex received a certificate. Somebody renewed it with another name. The clean correction is a new certificate that contains `sbc-a.example.com`. The name of the trunk can't simply be changed to follow the certificate: a different address means a new trunk, then the deletion of the old one. Two trunks of the organization can't share one address.

For Seattle-B, everything works up to the SIP answer. The gateway received the OPTIONS and answered with an error. The gateway is in maintenance mode, or its call routing is disabled.

To see the certificate as Webex receives it, test from outside the company network:

```bash
openssl s_client -connect sbc-a.example.com:5061 -showcerts
```

> **Exam trap.** "No response to the options" and "server error in the response to the options" look alike. In the first case the message is lost or refused: check that the gateway accepts Webex as a source. In the second, the gateway speaks, and it says that it isn't in service.

<!-- section: trunk-other | objectives: 3.2.5 -->
## Trunk faults without a certificate

A registration-based trunk has no certificate of its own to check: it logs in with credentials. Its faults are different.

| Symptom | Cause | Correction |
| --- | --- | --- |
| The registration fails after somebody recovered the credentials in Control Hub | **Retrieve Username and Reset Password** created a new password | Enter the new values on the gateway. The operation interrupts the service, so plan it |
| Calls fail in both directions through a new trunk, in a location that has no users | The location has no main number, although it contains a trunk | Give it a main number |
| The trunk can't be deleted | A location, a dial plan or a route group still uses it | Replace it there first |

<!-- section: route-group | objectives: 3.2.5 -->
## Route groups: one call in two fails

A route group holds trunks with a priority. **1 is the highest.** Among the trunks of the same priority, the choice is random. The next priority is used only when all the trunks of the higher one have failed.

```text
Route group RG-Seattle        Destination: +1 206 555 0142
Trunk       Priority   Status    Answer of the gateway
Seattle-A   1          Online    404 Not Found
Seattle-B   1          Online    200 OK
Seattle-C   2          Online    (never tried)
```

About half of the calls to this number fail. In the call history, every failed call shows Seattle-A as the outbound trunk. The group doesn't repair the problem, because of the code. Webex Calling tries another trunk only for some answers:

| Answer of the gateway | Another trunk is tried? |
| --- | --- |
| No answer until the SIP timeout | Yes |
| Any 5xx, for example 503 | Yes |
| 403, 404, 410, 413, 484, 486 | **No** |
| 401, 470, 480, 606 | Yes, if no 18x (ringing) came before |
| The other 4xx | Yes |

A 5xx speaks about the gateway, and another gateway may do better. A 404 or a 486 speaks about the **destination**: the number is unknown or busy. So the correction isn't in Control Hub. The dial peers of Seattle-A don't cover the number, and they must match those of Seattle-B.

If the whole gateway is lost, the group does its work. A certificate-based trunk that the OPTIONS show as unavailable is skipped at once.

The slow case is a gateway that answers the OPTIONS but not the calls. The trunk stays **Online**, so every call tries it first and waits for the SIP timeout: 12 seconds, according to the Preferred Architecture of August 2025. A 5xx answer would move the call at once.

> **Exam trap.** Priority isn't a percentage. Two trunks with priorities 1 and 2 don't share the load: the second receives calls only when the first can't take them. To share, give both the same priority.

When a location, a dial plan or the unknown extensions point directly to a trunk, there is no second choice. Cisco recommends a route group everywhere, even with one trunk.

<!-- section: permission-order | objectives: 3.2.7 -->
## Permissions: which rule spoke?

Outgoing permissions are checked last, when the destination and the call type are known. A rule can come from four places, and the order explains most surprises:

1. digit patterns of the user, workspace or virtual line;
2. digit patterns of the location;
3. call type, with the custom settings of the user if there are any, otherwise those of the location.

A digit pattern always comes before the call type, and it has its own option for transfers and forwards. Among the patterns of one level, the one with the fewest expansions wins. The settings of the location also apply to its features, such as a hunt group.

Each rule can allow, block, ask for an authorization code or transfer the call to a chosen number. Enter the codes and the transfer numbers first: a rule can only select what exists. **Reset All** brings back the default values, in which International is blocked.

| Evidence | Cause | Correction |
| --- | --- | --- |
| All international calls are refused in a new location | The call type International is blocked by default, like the premium services | Allow the type, or allow only the necessary patterns |
| International is blocked, and calls from Seattle to Canada succeed | Calls between the United States, Canada and Puerto Rico aren't treated as international | Block them with a digit pattern if necessary |
| International is allowed, one country is refused | A digit pattern blocks it | Correct the pattern, not the type |
| The user calls abroad, but can't forward calls to the same number | **Allow transfer/forwards** is off for this type | Turn it on, if the policy allows it |

> **Exam trap.** A call to the premises that matches a dial plan has the type **Internal**, whatever its number looks like. Blocking national calls doesn't block it.

<!-- section: permission-case | objectives: 3.2.7 -->
## One user is refused, the colleagues aren't

The Seattle office blocks international calls, except to a shipyard in France. Everybody can call it, but not Mia Olsen.

```text
Location Seattle
  Permissions by type           International: Block
  Permissions by digit pattern  Shipyard   +3319900XXXX   Allow

User Mia Olsen
  Permissions by type           Location Settings
  Permissions by digit pattern  Custom settings only      (no pattern)

Call from Mia Olsen to +33199001234   refused
```

For the digit patterns, the choice at the level of the user decides whether the location is still read:

| Choice for the user | Patterns that apply |
| --- | --- |
| **Location and custom settings** | Those of the user first, then those of the location |
| **Custom settings only** | Those of the user, and nothing else |

The same choice exists for the authorization codes.

Mia's list is empty, and it hides the pattern Shipyard. No pattern matches, so the call type decides, and International is blocked. The smallest correction is to select **Location and custom settings**. Allowing International for Mia would also repair the call, and would open every country.

**Verify Call Routing**, with Mia as the source and the number as the destination, shows the decision without a real call.

Incoming permissions exist too. When one blocks a call, the caller is disconnected **without any announcement**.

One refusal can't be removed by a permission: a caller of the premises system can't leave again to the PSTN through Webex Calling. Chapter 53 explains these classes.

<!-- section: key-points -->
## Key points

- **Impaired** means that at least one edge proxy has lost the gateway. **Online** proves the connection, not the routing behind it.
- Read the direction and the layer in the message: name, transport, certificate, SIP. A layer that is reached proves the ones below it.
- "No response" to the OPTIONS is a filter or a missing configuration. A "server error" is a gateway in maintenance or with call routing disabled.
- A changed trunk address means a new trunk. New registration credentials must be entered on the gateway.
- Equal priorities share the calls at random. A lower level is used only when the higher one has failed.
- 5xx and timeouts move the call to another trunk. 403, 404 and 486 don't.
- Digit patterns come before call types, and the patterns of the user before those of the location. **Custom settings only** hides the location.
- Transfers and forwards have their own option for each call type.
