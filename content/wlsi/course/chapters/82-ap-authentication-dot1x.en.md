An access point often hangs in a public corridor, at the end of a cable that leads into the company network. If someone unplugs it and connects a laptop, what does the switch port give them? This chapter covers objective 8.2.1: making the access point prove its identity, first to the **switch** with 802.1X, then to the **controller**. Examples use a Catalyst 9800 with IOS XE 17.18.

<!-- section: two-doors | objectives: 8.2.1 -->
## Two doors: the switch port and the controller

An access point can be checked at two places. One doesn't replace the other.

| | 802.1X on the switch port | Authorization list on the controller |
| --- | --- | --- |
| Question | May this device use the wired network? | May this access point join this controller? |
| Role of the access point | **Supplicant** | CAPWAP client |
| Who enforces | The switch (**authenticator**) | The controller |
| RADIUS client | The **switch** | The **controller**, unless the list is local |
| Proof | User name and password, or a certificate | The MAC address of the access point |

The second door uses `ap auth-list authorize-mac` with a `credential-download` method list, local or RADIUS. With ISE, the **MAC-Filtering** setting of the RADIUS server group decides which object you create: **MAC** = an endpoint; **None** = a user with the MAC address as name **and** password, which Cisco doesn't advise. A MAC address isn't a secret: the list is an inventory check, not a strong authentication. This chapter is mainly about the first door.

With 802.1X, an access point that isn't authenticated can't send or receive ordinary traffic. The port passes only 802.1X frames: no DHCP, so no address, no discovery and no CAPWAP.

> **Exam trap.** ISE refuses the RADIUS requests about the port of an access point because it doesn't know the network device. Add the **switch** as a network device on ISE, not the controller. The controller only gives the access point its credentials.

<!-- section: eap-methods | objectives: 8.2.1 -->
## Choosing the EAP method

The three methods differ by what you must install first.

| | EAP-FAST | EAP-PEAP | EAP-TLS |
| --- | --- | --- | --- |
| Identity of the access point | User name and password | User name and password | Its certificate |
| Identity of the server | PAC (a shared key that builds the tunnel) | Server certificate | Server certificate |
| 802.1X credentials in the AP join profile | Required | Required | Not the proof: the certificate is |
| **LSC** on the access point | **No** | **Yes** | **Yes** |

**LSC** means locally significant certificate: a certificate from your own certification authority (CA), instead of the one that Cisco installs at the factory (MIC).

Why does PEAP need LSC, if the access point uses a password? The access point must check the certificate of the RADIUS server, so it must trust the CA that signed it. LSC provisioning is the way to put this root certificate on the access point. For the same reason, the certificate of ISE must come from the **same CA** as the LSC.

EAP-FAST has a requirement on the server side. After a restart, the access point asks for a new PAC in **anonymous in-band provisioning**. ISE must allow it, and must accept the anonymous cipher suites (ADH) that it uses. You can't import a PAC on the access point by hand. For Wave 2 access points, the guide also asks for a new authentication after this step: set `authentication timer restart` or `authentication timer reauthenticate` on the switch port.

| Requirement | Method |
| --- | --- |
| Close the ports quickly, no CA available | EAP-FAST |
| No password on any access point | EAP-TLS |
| A password for the access point, but a certificate for the server | EAP-PEAP |

> **Exam trap.** "PEAP needs only a server certificate" is true for a laptop that already trusts the CA. For a Cisco access point, PEAP needs the LSC workflow too. Only **EAP-FAST** works with a user name and a password alone.

<!-- section: join-profile | objectives: 8.2.1 -->
## Configuring the access point from the controller

The settings are in the **AP join profile**, and reach the access points through their site tag. A hospital uses EAP-FAST:

```text
WLC-1(config)# ap profile WARD-JOIN
WLC-1(config-ap-profile)# dot1x username ap-wired password 0 Ex4mplePwd
WLC-1(config-ap-profile)# dot1x eap-type EAP-FAST
WLC-1(config-ap-profile)# end
```

- `0` means that you type the password in clear text, `8` that it is already encrypted with AES.
- The same account must exist on ISE. Both values are case sensitive.
- `dot1x username` isn't `mgmtuser`. The second is the account of the administrator who opens a session on the access point.

In the web interface, the method is **EAP Type** in the general AP settings of the join profile, and the account is under the management credentials of the same profile.

**An access point that has never joined** doesn't have these settings. If its port already requires 802.1X, enter the account on its own console:

```text
AP1# capwap ap dot1x username ap-wired password Ex4mplePwd
```

`capwap ap dot1x disable`, followed by a reload, removes it on current access points.

<!-- section: lsc | objectives: 8.2.1 -->
## Giving each access point a certificate (LSC)

For PEAP and EAP-TLS, the controller requests the certificates from the CA on behalf of the access points. First, a trustpoint describes the CA and is authenticated and enrolled (chapter 63). Then:

```text
WLC-1(config)# ap lsc-provision trustpoint HOSP-CA
WLC-1(config)# ap lsc-provision key-size 2048
WLC-1(config)# ap lsc-provision subject-name-parameter country FR state IDF city Paris domain example.com org Hospital email-address pki@example.com
WLC-1(config)# ap lsc-provision join-attempt 10
WLC-1(config)# ap lsc-provision mac-address 0011.2233.4400
WLC-1(config)# ap lsc-provision provision-list
```

| Command | Effect |
| --- | --- |
| `ap lsc-provision` | Provisions **all** access points; disabled by default |
| `ap lsc-provision provision-list` | Only the access points of the list: the right choice for a pilot |
| `join-attempt 10` | Beyond this number of failed joins, the access point comes back with its MIC |
| `ap lsc-provision renew` | Renews the certificates before they expire: 30 days by default (`due-time`) |

The access points **restart** after provisioning. The complete CA chain must be on the controller first.

**Joined, but no SSID.** If the LSC is required for the tunnel and an access point comes back with its MIC, it is in the **LSC fallback** state: the controller pushes no WLAN to it. `show wireless summary` counts these access points. `ap lsc dtls-fallback clear-flag` reloads them with their LSC; `clear-certificate` removes the LSC.

The join profile then says what the LSC is used for:

```text
WLC-1(config)# ap profile WARD-JOIN
WLC-1(config-ap-profile)# dot1x eap-type EAP-TLS
WLC-1(config-ap-profile)# dot1x lsc-ap-auth-state Dot1x-port-auth
```

| Value | The LSC is used for |
| --- | --- |
| `CAPWAP-DTLS` | The tunnel to the controller only |
| `Dot1x-port-auth` | The switch port only |
| `Both` | The two |

If the LSC is only for 802.1X, you don't have to change the trustpoint of the wireless management interface. If you do change it to the LSC, new access points, which have only their MIC, can't join any more. A policy, `ap auth-list ap-cert-policy allow-mic-ap`, permits them again; the virtual controller (9800-CL) also needs its `trustpoint` option.

An access point holds **one** LSC, for both uses. If you disable LSC provisioning globally on the controller, the access points delete it, restart and join without it. There is no revocation check on the certificates of the access point.

> **Exam trap.** The port requires EAP-TLS and an engineer disables `ap lsc-provision`, because every certificate is now installed. The access points delete their LSC, and lose what they need to authenticate on the switch.

<!-- section: switch-port | objectives: 8.2.1 -->
## Configuring the switch

The switch is an ordinary 802.1X authenticator:

```text
SW1(config)# aaa new-model
SW1(config)# radius server ISE-1
SW1(config-radius-server)# address ipv4 10.10.50.11 auth-port 1812 acct-port 1813
SW1(config-radius-server)# key Ex4mpleKey
SW1(config-radius-server)# exit
SW1(config)# aaa authentication dot1x default group radius
SW1(config)# aaa authorization network default group radius
SW1(config)# dot1x system-auth-control
SW1(config)# interface GigabitEthernet1/0/5
SW1(config-if)# switchport mode access
SW1(config-if)# switchport access vlan 10
SW1(config-if)# authentication order dot1x
SW1(config-if)# authentication port-control auto
SW1(config-if)# dot1x pae authenticator
SW1(config-if)# spanning-tree portfast
```

`dot1x system-auth-control` enables 802.1X on the whole switch. Without `authentication port-control auto`, the port keeps its default, `force-authorized`: it is open to everyone.

**How many MAC addresses are behind the port?** This decides the host mode.

| Access point | What the switch sees | Host mode |
| --- | --- | --- |
| Local mode, or FlexConnect with central switching only | The access point: client data is inside CAPWAP | The default, one host, is enough with a single cable |
| FlexConnect with **local switching** | The access point, then the MAC address of **each wireless client** | `authentication host-mode multi-host` |
| Model with two Ethernet ports, even if only one is used | Several addresses of the access point itself: a base address for CAPWAP, and one for the 802.1X of each port | `authentication host-mode multi-host` |

In multi-host mode, the first device authenticates and opens the port; the other addresses follow without a check. Cisco therefore recommends 802.1X on the WLAN itself.

FlexConnect local switching also needs a trunk (chapter 11). Cisco supports 802.1X for access points on a trunk port in multi-host mode. It isn't supported on dynamic ports, on EtherChannel ports or for mesh access points.

> **Exam trap.** A branch moves a WLAN from central to local switching. The access point still authenticates, but the traffic of its clients is blocked on the port. The port is still in single-host mode, and the client addresses now appear on it.

<!-- section: rollout-order | objectives: 8.2.1 -->
## The order that avoids losing the access points

The settings travel through CAPWAP. The port must therefore stay open until the access point has them.

1. Create the account, the authentication rule and the allowed EAP method on ISE. Add the switches as network devices.
2. For PEAP or EAP-TLS: provision the LSC and wait until the access points have restarted and joined again.
3. Set the method, and the account if needed, in the AP join profile.
4. Check on the controller that the access points have the settings.
5. Enable 802.1X on **one** switch port, then on the others.

For step 4, these lines are extracts of `show ap profile name WARD-JOIN detailed`, then of `show ap name WARD-AP1 config general`:

```text
Dot1x EAP Method            : EAP-FAST
LSC AP AUTH STATE           : CAPWAP DTLS

AP 802.1X User Mode         : Global
AP 802.1X User Name         : ap-wired
```

**New access points later.** The ports are now closed. Prepare a new access point with a staging port without 802.1X, **MAB** (MAC authentication bypass), or the account typed on the console. After staging, reload the access point or restart 802.1X on the port.

**Migration from AireOS.** Access points lose their 802.1X credentials when they move from an AireOS controller to a Catalyst 9800. Open the ports, or use MAB, first.

<!-- section: verify-recover | objectives: 8.2.1 -->
## Verifying and recovering

| Where | Command | What it shows |
| --- | --- | --- |
| Switch | `show authentication sessions` | MAC address, method `dot1x` and status of the port |
| Switch | `show dot1x all` | `Sysauthcontrol`, `PortControl`, `HostMode` |
| ISE | RADIUS live logs | The request and the reason of a refusal |
| Access point | `show ap authentication status` | Its 802.1X state |

**Concrete case.** On Monday, someone changes the password in `WARD-JOIN`, but not on ISE. The access points receive the new one. On Tuesday, a switch restarts, and its twelve access points don't come back. The live logs show rejected passwords. An engineer corrects the profile on `WLC-1`: nothing changes. The access points can't reach the controller, so the correction never arrives.

This is a documented limit: the controller can't repair a wrong password or an invalid certificate on the access point. **Disable 802.1X on the switch port**, let the access point join and receive the right settings, then enable 802.1X again.

| Symptom | Probable cause |
| --- | --- |
| No request at all in ISE | Switch not declared, wrong shared secret, no route to ISE, or 802.1X not enabled globally |
| EAP-FAST fails after a restart, the password is right | Anonymous PAC provisioning not allowed on ISE |
| PEAP or EAP-TLS fails, valid certificate on ISE | ISE certificate signed by another CA than the LSC |
| Access point reset to its factory configuration, then refused | EAP method and LSC erased: repeat the staging |
| Joins, but only its clients are blocked | Local switching without `multi-host` |

> **Exam tip.** Change a password on both sides in the same maintenance window. An access point that is connected hides the error until the next authentication.

<!-- section: key-points -->
## Key points

- 802.1X protects the switch port: access point = supplicant, switch = authenticator and RADIUS client. The authorization list protects the controller.
- EAP-FAST: user name and password, no certificate, anonymous PAC provisioning on ISE. PEAP and EAP-TLS: LSC first, same CA for ISE.
- Method, account and use of the LSC are in the AP join profile (`dot1x eap-type`, `dot1x username`, `dot1x lsc-ap-auth-state`).
- LSC provisioning restarts the access points; disabling it globally deletes the certificate.
- Local switching or two Ethernet ports: `multi-host`. No support on EtherChannel, dynamic ports or mesh.
- Settings first, closed port last. To recover, open the port: the controller can't reach the access point.
