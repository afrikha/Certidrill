The controller and the dashboard can apply rules of their own (chapter 46). In a company, the decision usually comes from elsewhere: **Cisco ISE** knows the user, the device and the place, and the **mobile device management** (MDM) platform knows whether the device is managed and healthy. This chapter covers objectives 4.5.4 and 4.5.6: what ISE sends, what the wireless side must be ready to apply, and how the compliance state from the MDM changes the access. The configuration of 802.1X is in chapter 51, guest portals in chapter 56, integrations in chapter 65.

<!-- section: decision-chain | objectives: 4.5.4 -->
## Who decides, who applies

| Role | Component | What it does |
| --- | --- | --- |
| Decides | ISE | Compares the request with its authorization rules, from top to bottom, and returns the **authorization profile** of the first rule that matches |
| Transports | RADIUS | Access-Accept with attributes; later, change of authorization (CoA) |
| Applies | Controller or access point | Puts the client in the VLAN, applies the ACL or the group policy |

ISE sends **names and numbers**. The wireless platform must be willing to apply them, and must know the objects that they name. Most faults are in this second half, while ISE reports a success.

**Concrete case.** A hospital has one SSID, `Clinic-Staff`, with 802.1X. Its needs become a table of rules in ISE:

| Order | Condition | Result |
| --- | --- | --- |
| 1 | Certificate valid, MDM: registered and compliant | VLAN `STAFF`, full access |
| 2 | Certificate valid, MDM: registered, not compliant | ACL that permits only remediation |
| 3 | Group `Contractors` | VLAN `CONTRACTORS` |
| Last | Anything else | Refused |

One SSID and four results: adding SSIDs isn't necessary. The order matters: if a general rule "certificate valid = full access" is above rule 2, noncompliant devices never reach rule 2.

<!-- section: ise-wlc | objectives: 4.5.4 -->
## What the Catalyst 9800 needs

```text
WLC-1(config)# aaa authorization network default group ISE-GROUP
WLC-1(config)# aaa server radius dynamic-author
WLC-1(config-locsvr-da-radius)# client 10.10.50.21 server-key Ex4mpleKey
WLC-1(config-locsvr-da-radius)# exit
WLC-1(config)# wireless profile policy STAFF-POLICY
WLC-1(config-wireless-policy)# shutdown
WLC-1(config-wireless-policy)# vlan 110
WLC-1(config-wireless-policy)# aaa-override
WLC-1(config-wireless-policy)# nac
WLC-1(config-wireless-policy)# no shutdown
```

| Setting | Needed when | Symptom if it is missing |
| --- | --- | --- |
| `aaa-override` | ISE sends a VLAN, an ACL, a redirection, a QoS policy or a duration | The client connects, but keeps the settings of the policy profile |
| `nac` | ISE sends a redirection to a portal (guest, registration, posture), then a CoA | The policy profile doesn't accept the CoA that opens the access |
| `dynamic-author` | ISE must change a session that is already open | The new decision waits for the next authentication |
| `authorization network` | ISE sends a downloadable ACL | The controller can't download it |

**A VLAN** arrives in three attributes: 64 (type: VLAN), 65 (medium: 802) and 81 (number or name). The VLAN must exist on the controller and be allowed on its uplink.

**In the other direction**, the request can tell ISE where the client is. `radius-server attribute wireless authentication call-station-id ap-macaddress-ssid-sitetagname` puts the access point, the SSID and the site tag in Called-Station-ID. The NAS-ID combines up to three elements in a wireless AAA policy, which you attach to the policy profile.

**An ACL** can arrive in two ways:

| | Named ACL | Downloadable ACL |
| --- | --- | --- |
| Where is its content? | On the controller; ISE sends only the name | In ISE; the controller downloads it |
| To change a rule | Change it on each controller | Change it once in ISE; it applies at the client's next authentication |
| FlexConnect local switching | Possible, if the access point has the ACL through its flex profile | **Not supported** |

> **Exam trap.** The ISE live log shows the right profile with VLAN 130, but the client has an address from VLAN 110. ISE did its work. The policy profile has no `aaa-override`: the controller received the attribute and ignored it.

<!-- section: wrong-object | objectives: 4.5.4 -->
## When the object doesn't exist

With override enabled, a wrong name isn't ignored. If the controller can't apply what ISE requires, it doesn't let the client in with fewer restrictions than planned: it **excludes** it.

```text
ACL STAFF_LIMITED is missing in configuration for mac 3c22.fb10.4e5a
... reason: ACL failure, timeout: 60
```

ISE has sent `STAFF_LIMITED`; the controller has an ACL called `STAFF-LIMITED`. Correct one of the two names. A VLAN that doesn't exist gives the same result, with the reason *VLAN failure*.

For VLANs only, there is a safety net: `aaa-override vlan fallback` in the policy profile. If the VLAN sent by ISE isn't defined at the site, the client gets the VLAN of the policy profile. Use it when one ISE rule serves many sites that don't all have the same VLANs. Make sure that the fallback VLAN is acceptable for these clients.

**FlexConnect with local switching.** The access point puts the client in the VLAN, so the VLAN must be declared in the **flex profile** of the site. This is the first check when a rule works at headquarters and not in a branch. If the VLAN isn't there and the fallback is configured, the client gets the VLAN of the policy profile. ISE can also send a VLAN **name**: each flex profile maps it to the ID used at its site, so one rule serves all the branches.

**Reading the result.** On the controller, the details of the client separate three blocks:

```text
WLC-1# show wireless client mac-address 3c22.fb10.4e5a detail
...
Local Policies:
  Service Template : wlan_svc_STAFF-POLICY_local (priority 254)
      VLAN             : VLAN0110
      Absolute-Timer   : 28800
Server Policies:
      VLAN             : 130
Resultant Policies:
      VLAN Name        : VLAN0130
      VLAN             : 130
      Absolute-Timer   : 28800
```

*Local* comes from the policy profile, *server* from ISE, and *resultant* is what the client really has. Here, ISE changed the VLAN, and the duration is still the local one.

> **Exam tip.** Empty *Server Policies*: look at ISE or at the override. Correct *Server Policies* and no connectivity: look at the VLAN on the uplink, its gateway and its DHCP scope.

<!-- section: ise-dashboard | objectives: 4.5.4 -->
## ISE with Meraki access points

Here each **access point** is the RADIUS client. ISE must therefore know the addresses of the access points, not of a controller. The results are applied differently:

| ISE sends | Setting on the SSID | Effect |
| --- | --- | --- |
| Attributes 64, 65 and 81 | **RADIUS override** of the VLAN tag, SSID in bridged mode | VLAN of the client |
| Filter-Id, Airespace-ACL-Name, Reply-Message or Aruba-User-Role | *RADIUS attribute specifying group policy name*: choose the **same** attribute | Group policy with this **exact name** |
| CoA | Automatic with the ISE splash option, otherwise enable CoA support | Session authenticated again or disconnected |

RADIUS override works with Enterprise security and MAC-based access control, not with a simple password.

Look at Airespace-ACL-Name in particular. On a Catalyst 9800, its value is the name of an **ACL** configured on the controller. On the dashboard, it is the name of a **group policy**, which can contain firewall rules, a VLAN and a bandwidth limit. The same ISE rule therefore can't always serve both platforms: use the type of network device as a condition, and one authorization profile for each.

For CoA, ISE must be able to reach the access points on UDP 1700. The access point accepts a CoA only from an address that is configured on the SSID as a RADIUS server. Behind a load balancer, a CoA from the real address of the ISE node is ignored.

> **Exam trap.** ISE sends `Contractors` and the dashboard has a group policy called `Contractor`. The client connects without the policy planned for it. Compare the spelling before you change a rule.

<!-- section: mdm-role | objectives: 4.5.6 -->
## Mobile device management: preparing the device

MDM is a function that several products offer, such as Microsoft Intune or Ivanti. Cisco no longer sells its own product, Meraki Systems Manager. For wireless access, the MDM has two different jobs:

1. **Before the connection**, it installs what the device needs.
2. **During the life of the device**, it says whether the device is *registered* and *compliant*.

For the first job, it sends a **Wi-Fi profile**. For an EAP-TLS network, three elements go together:

| Element | Use |
| --- | --- |
| Trusted root certificate | The device checks the certificate of the RADIUS server |
| Client certificate (SCEP or PKCS profile) | The device proves its identity |
| Wi-Fi profile | SSID, security, EAP type, names of the RADIUS servers, automatic connection |

Send the three to the **same groups**. A device that receives the Wi-Fi profile without the certificates knows the network but can't authenticate. With the server names and the root certificate in the profile, the user doesn't have to approve an unknown certificate.

Cleaning a device is an MDM action. In Intune, **Retire** removes the company's settings and data and keeps the personal content; **Wipe** resets the device to its factory settings. The wireless network doesn't erase anything: it only refuses access.

<!-- section: mdm-compliance | objectives: 4.5.6 -->
## Compliance: a state that ISE reads

The MDM compares the device with its rules: PIN code, encryption, system version, jailbreak. ISE asks for the **result** and uses it in a rule. The access point and the controller never talk to the MDM.

| Attribute in ISE | Values | Value if the MDM gives none |
| --- | --- | --- |
| `DeviceRegisterStatus` | Registered, UnRegistered | UnRegistered |
| `DeviceCompliantStatus` | Compliant, NonCompliant | NonCompliant |
| `MDMServerReachable` | Reachable, UnReachable | Reachable |

The sequence for a new phone:

1. It connects to the SSID; ISE asks the MDM about it.
2. It isn't registered: ISE sends a redirection to the registration page. The ACL must leave DNS, DHCP, ISE and the MDM reachable (redirect ACLs: chapter 56).
3. The user registers it.
4. ISE asks again. If the device is compliant, it receives normal access.

**A change during the session.** ISE asks the MDM for noncompliant devices every **240 minutes** by default. It then sends a CoA for those with an open session. So a phone on which the user removes the PIN code at 10:00 can keep its access for some time: the MDM must notice the change, and ISE must learn it. This delay isn't a fault of the controller.

A shorter interval isn't always possible: Intune accepts the request for **all** noncompliant devices once every four hours at most, and answers more frequent ones with an HTTP error 503.

The MDM can also add a delay itself. In Intune, a device is marked noncompliant immediately by default, but an administrator can configure a grace period.

**Which device is it?** ISE must find the same device in the MDM. The MAC address was the usual key, but phones now present a **random** address to each network, unknown to the MDM. Two solutions:

- better: a client certificate that contains the identifier (GUID) given by the MDM, preferably in the *subject alternative name*. ISE 3.1 and later can use it, only with certificate authentication;
- otherwise: a Wi-Fi profile that disables address randomization for this SSID, on managed devices.

> **Exam trap.** All iPhones are compliant in the MDM, yet ISE treats them as *UnRegistered*. The rule and the MDM connection are correct: laptops work. ISE searches with a random MAC address that the MDM doesn't know. Use the identifier in the certificate.

<!-- section: diagnosis | objectives: 4.5.4, 4.5.6 -->
## Which component is at fault?

| Symptom | Look first at |
| --- | --- |
| Wrong rule in the ISE live log | Order and conditions of the rules |
| Right rule, client keeps the default VLAN | `aaa-override`, or RADIUS override on the dashboard |
| Right rule, client excluded | Name of the VLAN or ACL on the controller |
| Works at headquarters, not in the branch | Flex profile; downloadable ACL with local switching |
| Right after reconnection, wrong before it | CoA: configuration, key, UDP port |
| Compliant device seen as unregistered | Identifier: random MAC address, GUID |
| Device doesn't even try to connect | Wi-Fi profile and certificates from the MDM |

<!-- section: key-points -->
## Key points

- ISE decides, the wireless platform applies. The 9800 needs `aaa-override`, plus `nac` and `dynamic-author` when a CoA changes the access.
- A missing ACL or VLAN excludes the client; `aaa-override vlan fallback` covers VLANs only.
- Downloadable ACLs don't work with FlexConnect local switching.
- On the dashboard, an attribute names a **group policy**; the names must be identical.
- The MDM prepares the device and gives its state; ISE reads this state, by default every 240 minutes for changes.
- With random MAC addresses, identify the device by the GUID in its certificate.
