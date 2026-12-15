On Catalyst switches, wired 802.1X and MAB are configured in one of two styles: the **legacy** `authentication` commands, or **Identity-Based Networking Services (IBNS) 2.0**, which describes the behaviour of each port with control policies written in the Cisco Common Classification Policy Language (C3PL). Topic 2.4.4 asks you to configure the **host mode**, which decides how many endpoints a port authenticates and how. This chapter covers the IBNS 2.0 building blocks (class maps, policy maps, service and interface templates), the switch prerequisites, and the host modes. The EAP methods are in chapter 23, and the monitor, low-impact and closed modes and MAB in chapter 25. Examples use a Catalyst 9300 named SW1 and ISE1 at 10.10.10.21.

<!-- section: legacy-and-ibns | objectives: 2.4.4 -->
## Legacy mode and IBNS 2.0

| | Legacy (IBNS 1.0) | IBNS 2.0 (new-style) |
| --- | --- | --- |
| Port commands | `authentication port-control`, `authentication host-mode`, `authentication order`, `authentication event` | `access-session port-control`, `access-session host-mode`, `access-session closed`, plus a control policy |
| Behaviour before authentication | Closed by default | **Open by default**; `access-session closed` closes it |
| Default host mode | Single-host | **Multi-auth** |
| Method sequence | Fixed by `authentication order` and `authentication priority` | Written in the control policy; methods can run one after another or concurrently |
| IPv6 web authentication, concurrent methods | Not supported | Supported |

The switch starts in legacy display mode. `authentication display new-style` shows the configuration converted to IBNS 2.0 and `authentication display legacy` returns to legacy, as long as no IBNS 2.0 command has been entered. The first explicit IBNS 2.0 command (a control class or policy) converts the configuration **permanently** after a confirmation prompt; `authentication convert-to new-style` does the same on purpose. `authentication display config-mode` shows the current mode.

> **Exam trap.** The defaults are opposite. A legacy port with `authentication port-control auto` blocks everything except EAPOL until authentication succeeds; an IBNS 2.0 port with `access-session port-control auto` is open until you add `access-session closed`. An item that "converted the switch to IBNS 2.0 and now unauthenticated hosts reach the network" is missing `access-session closed`.

<!-- section: switch-prerequisites | objectives: 2.4.4 -->
## Global switch configuration

```text
SW1(config)# aaa new-model
SW1(config)# aaa session-id common
SW1(config)# radius server ISE1
SW1(config-radius-server)# address ipv4 10.10.10.21 auth-port 1812 acct-port 1813
SW1(config-radius-server)# automate-tester username dummy ignore-acct-port probe-on
SW1(config-radius-server)# key ExampleSharedSecret
SW1(config-radius-server)# exit
SW1(config)# aaa group server radius ISE-GROUP
SW1(config-sg-radius)# server name ISE1
SW1(config-sg-radius)# exit
SW1(config)# aaa authentication dot1x default group ISE-GROUP
SW1(config)# aaa authorization network default group ISE-GROUP
SW1(config)# aaa accounting Identity default start-stop group ISE-GROUP
SW1(config)# aaa server radius dynamic-author
SW1(config-locsvr-da-radius)# client 10.10.10.21 server-key ExampleSharedSecret
SW1(config-locsvr-da-radius)# exit
SW1(config)# radius-server dead-criteria time 5 tries 3
SW1(config)# radius-server deadtime 3
SW1(config)# radius-server attribute 8 include-in-access-req
SW1(config)# radius-server attribute 25 access-request include
SW1(config)# radius-server attribute 31 mac format ietf upper-case
SW1(config)# dot1x system-auth-control
```

What each part is for:

- `aaa authorization network` is required for ISE to download VLANs and downloadable ACLs; `aaa accounting Identity` sends the session accounting that ISE uses for its session directory.
- `aaa server radius dynamic-author` accepts Change of Authorization from ISE.
- `automate-tester` probes the server with a test user so that a dead server is detected and revived without waiting for client traffic; dead criteria and deadtime decide when the switch declares ISE unreachable and moves to critical authorization.
- Attribute 8 sends the client IP address (Framed-IP-Address), attribute 25 the Class, and attribute 31 formats the Calling-Station-ID MAC address.
- `dot1x system-auth-control` enables 802.1X globally.
- **SISF device tracking** must be enabled for 802.1X on current releases (`device-tracking policy` with `tracking enable`, attached to the access ports); SISF is how the switch learns the IP addresses of its clients.

<!-- section: class-maps | objectives: 2.4.4 -->
## Control class maps

A control class map is a condition. It is declared with `class-map type control subscriber` and one of **match-all** (every condition true), **match-any** (at least one) or **match-none** (none true). Conditions use `match` or `no-match`:

| Condition | Matches |
| --- | --- |
| `method {dot1x \| mab \| webauth}` | The method that produced the event |
| `result-type [method ...]` | The result of a method, such as `authoritative`, `agent-not-found`, `method-timeout`, `aaa-timeout`, `success` or `none`. No fetched Cisco page defines them in a sentence; Cisco's examples use `authoritative` in the DOT1X_FAILED and MAB_FAILED classes (credentials rejected), `agent-not-found` in DOT1X_NO_RESP (no supplicant answered) and `aaa-timeout` in the AAA-server-down classes |
| `authorization-status {authorized \| unauthorized}` | Whether the session is already authorized |
| `authorizing-method-priority`, `current-method-priority` | Priority comparisons, for concurrent methods |
| `client-type {data \| voice \| switch \| video}` | The domain of the client |
| `activated-service-template` | A service template applied to the session |
| `mac-address`, `username`, `port-type`, `tag`, `timer` | Session attributes |

```text
SW1(config)# class-map type control subscriber match-all DOT1X_NO_RESP
SW1(config-filter-control-classmap)# match method dot1x
SW1(config-filter-control-classmap)# match result-type method dot1x agent-not-found
SW1(config-filter-control-classmap)# exit
SW1(config)# class-map type control subscriber match-all AAA_SVR_DOWN_UNAUTHD_HOST
SW1(config-filter-control-classmap)# match authorization-status unauthorized
SW1(config-filter-control-classmap)# match result-type aaa-timeout
```

The other classes of the policy below are built the same way: **DOT1X_FAILED** (`method dot1x` and `result-type method dot1x authoritative`), **DOT1X_TIMEOUT** (`method-timeout`), **MAB_FAILED** (`method mab` and `result-type method mab authoritative`), and **IN_CRITICAL_AUTH** (match-any) and **NOT_IN_CRITICAL_AUTH** (match-none), which both test `activated-service-template` for the two critical templates.

<!-- section: control-policies | objectives: 2.4.4 -->
## Control policy maps

A control policy (`policy-map type control subscriber`) is a list of **events**. Under each event, numbered **classes** are evaluated, and under each class, numbered **actions** run in order:

- **Event** keywords: `match-all` (the default; the CLI help says "Evaluate all the classes") or `match-first` ("Evaluate the first class"). Cisco's failure events use `match-first`, so that the first class that matches is the one that acts.
- **Class** keywords: `do-until-failure` (the default, "Execute actions until one of them fails"), `do-all` ("Execute all the actions") or `do-until-success` ("Execute actions until one of them is successful"). `class always` matches every time.
- **Class map** keywords, in the same CLI help: `match-all` is true if everything matches, `match-any` if anything matches, `match-none` if nothing matches. A `match-any` class that contains `match method dot1x` is therefore true for every 802.1X failure, whatever the result type.
- **Events** include `session-started`, `authentication-failure`, `authentication-success`, `agent-found` (an EAPOL frame was seen), `aaa-available` (ISE reachable again) and `inactivity-timeout`.
- **Actions** include `authenticate using {dot1x | mab | webauth}` with `priority` and `retries`, `terminate`, `authorize`, `unauthorize`, `activate service-template`, `deactivate`, `authentication-restart`, `pause reauthentication`, `resume reauthentication`, `clear-session`, `err-disable`, `protect`, `restrict` and `replace`.

A typical closed-mode policy, 802.1X first then MAB, as it appears in the running configuration:

```text
policy-map type control subscriber DOT1X_MAB
 event session-started match-all
  10 class always do-until-failure
   10 authenticate using dot1x retries 2 retry-time 0 priority 10
 event agent-found match-all
  10 class always do-until-failure
   10 terminate mab
   20 authenticate using dot1x priority 10
 event authentication-failure match-first
  10 class AAA_SVR_DOWN_UNAUTHD_HOST do-until-failure
   10 activate service-template CRITICAL_DATA
   20 activate service-template CRITICAL_VOICE
   30 authorize
   40 pause reauthentication
  20 class DOT1X_FAILED do-until-failure
   10 terminate dot1x
   20 authenticate using mab priority 20
  30 class DOT1X_NO_RESP do-until-failure
   10 terminate dot1x
   20 authenticate using mab priority 20
  40 class DOT1X_TIMEOUT do-until-failure
   10 authenticate using mab priority 20
  50 class MAB_FAILED do-until-failure
   10 terminate mab
   20 authentication-restart 60
  60 class always do-until-failure
   10 terminate dot1x
   20 terminate mab
   30 authentication-restart 60
 event aaa-available match-all
  10 class IN_CRITICAL_AUTH do-until-failure
   10 clear-session
  20 class NOT_IN_CRITICAL_AUTH do-until-failure
   10 resume reauthentication
```

Read it event by event: a new session starts 802.1X; a host that turns out to have a supplicant (agent-found) is moved to 802.1X even if MAB was running; on failure, an unreachable ISE gives critical access, a rejected or silent 802.1X falls back to MAB, a rejected MAB waits 60 seconds and restarts; when ISE comes back, sessions in critical access are cleared so they authenticate normally, and the others resume reauthentication. Priority numbers range from 1 to 254, the lower number being the higher priority; by default 802.1X has priority over MAB, which has priority over web authentication, so a later 802.1X success replaces a MAB authorization.

> **Exam tip.** Read a control policy through its failure classes, as Cisco's examples use them: `agent-not-found` for a host where no supplicant answered (fall back to MAB), `authoritative` for credentials that ISE rejected, and `aaa-timeout` for an ISE that did not answer at all (critical authorization with service templates).

<!-- section: templates | objectives: 2.4.4 -->
## Service templates and interface templates

A **service template** is a set of local settings that a policy activates on a session: `vlan`, `voice vlan`, `access-group`, `inactivity-timer`, `absolute-timer`, `redirect url`, `sgt`, `tag`. ISE can also download one by name. The critical templates used above:

```text
SW1(config)# service-template CRITICAL_DATA
SW1(config-service-template)# vlan 99
SW1(config-service-template)# exit
SW1(config)# service-template CRITICAL_VOICE
SW1(config-service-template)# voice vlan
```

An **interface template** groups the port configuration, so hundreds of access ports share one definition and ISE can even push a different template to a port. Cisco warns that stateful switchover fails when `access-session` commands and `switchport mode access` are both in an interface template: configure `switchport mode access` on the interface instead.

```text
SW1(config)# template ACCESS-PORT
SW1(config-template)# dot1x pae authenticator
SW1(config-template)# mab
SW1(config-template)# access-session port-control auto
SW1(config-template)# access-session host-mode multi-domain
SW1(config-template)# access-session closed
SW1(config-template)# service-policy type control subscriber DOT1X_MAB
SW1(config-template)# exit
SW1(config)# interface GigabitEthernet1/0/10
SW1(config-if)# switchport mode access
SW1(config-if)# source template ACCESS-PORT
SW1(config-if)# spanning-tree portfast
```

`access-session port-control` accepts `auto`, `force-authorized` (the default, no authentication) and `force-unauthorized`; `access-session control-direction` is `both` by default.

<!-- section: host-modes | objectives: 2.4.4 -->
## Host modes

`access-session host-mode` requires `access-session port-control auto`. The IBNS 2.0 default is **multi-auth**; the legacy `authentication host-mode` default is single-host.

| Host mode | Endpoints authenticated | Use case |
| --- | --- | --- |
| `single-host` | One endpoint on the port; any other MAC is a violation | A port that must only ever have one device |
| `multi-domain` (MDA) | One device in the **data** domain and one in the **voice** domain, each authenticated separately | IP phone with a PC behind it |
| `multi-auth` | Every endpoint authenticated separately; several data devices, and one voice device when a voice VLAN is configured (the 17.18 command reference; the 17.15 configuration guide speaks of multiple authenticated clients on both the voice and data VLANs) | Phones with PCs, hubs, virtualized desktops, unmanaged mini-switches |
| `multi-host` | The first endpoint authenticates; once authorized, every other MAC on the port gets access | A trusted device in front of others; legacy hubs |
| `multi-host peer` | Only the peer device connected to the port is authenticated first (IOS XE 17.7.1 and later, fabric edge mode) | Extended nodes or APs on trunk ports in SD-Access |

A phone is placed in the **voice domain** only when ISE returns the attribute `device-traffic-class=voice` (the **Voice Domain Permission** check box in the ISE authorization profile). Without it, the phone is treated as a data device: in MDA, it takes the single data slot and the PC behind it then causes a violation.

When a host mode's limit is exceeded, the port reacts with its **violation** action. In legacy mode, `authentication violation {shutdown | restrict | protect | replace}` sets it, **shutdown** (error-disable) being the default; in IBNS 2.0, the control policy uses the `err-disable`, `restrict`, `protect` or `replace` actions on a violation. **MAC move** is allowed by default in IBNS 2.0 (the 17.18 command reference gives "MAC move is enabled" as the default of `access-session mac-move deny`): a host that moves to another authentication-enabled port is reauthenticated there. `access-session mac-move deny` turns that into a violation. The same reference gives the opposite default ("MAC move is disabled") for the legacy `authentication mac-move permit` command.

> **Exam trap.** Multi-host authorizes all hosts on the result of the first one. It is the weakest mode: an attacker plugging a hub behind an authenticated device gets access without credentials. If each endpoint must prove its identity, the answer is multi-auth (or MDA for one phone and one PC).

<!-- section: verification | objectives: 2.4.4 -->
## Verifying sessions

`show access-session` lists the sessions of the switch, one line per endpoint:

```text
SW1# show access-session interface Gi1/0/10
Interface    MAC Address     Method  Domain  Status  Fg  Session ID
--------------------------------------------------------------------------------------------
Gi1/0/10     6cef.1122.3344  dot1x   DATA    Auth        09FE1FAC000000948FF60A2F
```

The **Method** column shows the method that authorized the session (dot1x or mab), **Domain** shows DATA or VOICE (the voice domain appears only when ISE sent the voice permission), and **Session ID** is the audit session ID that ISE Live Logs show for the same session. Adding `details` shows the full session, including the user name, the addresses, the authorization received from ISE and the status of each method that ran. `show policy-map type control subscriber` and `show class-map type control subscriber` display the control policies and classes.

<!-- section: key-points -->
## Key points

- IBNS 2.0 replaces `authentication` port commands with `access-session` commands and C3PL control policies; the first IBNS 2.0 command makes the conversion permanent.
- Legacy ports are closed by default and single-host; IBNS 2.0 ports are open by default (add `access-session closed`) and multi-auth.
- Switch prerequisites: `aaa new-model`, RADIUS server and group, `aaa authentication dot1x`, `aaa authorization network`, `aaa accounting Identity`, `aaa server radius dynamic-author`, `dot1x system-auth-control`, SISF device tracking.
- Class maps (match-all, match-any, match-none) test the method, result type, authorization status and other session attributes.
- Policy maps: event (match-all by default, or match-first), class (do-until-failure by default), actions such as `authenticate using`, `terminate`, `authorize`, `activate service-template`.
- Service templates carry local VLAN, voice VLAN or ACL settings, used for critical authorization; interface templates share the port configuration.
- Host modes: single-host one device, MDA one data plus one voice, multi-auth every device individually, multi-host first device opens the port; voice needs `device-traffic-class=voice` from ISE.
- `show access-session` shows method, domain, status and the session ID that links the switch to ISE Live Logs.
