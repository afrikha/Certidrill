Topic 5.2 asks you to configure BYOD onboarding with the internal ISE certificate authority, on Cisco switches and Cisco wireless LAN controllers. Onboarding touches four places: the certificate services of ISE, client provisioning (what to configure on the device), the authorization policy (when to redirect and when to grant access) and the network access device (redirect ACL, AAA override, CoA). Exam items show one of these pieces and a symptom, and ask which setting is missing. The concepts (portals, attributes, single and dual SSID) are in the previous chapter; certificate templates and revocation are in the next one.

<!-- section: build-order | objectives: 5.2.1 -->
## The configuration tasks in order

The ISE 3.5 procedure "Configure Cisco ISE to Use Certificates for Authenticating Personal Devices" gives this order:

1. Put the employees in a user group (internal Employee group or an Active Directory group).
2. Create a **certificate authentication profile** (or edit `Preloaded_Certificate_Profile`), with **Subject - Common Name** as the principal user name.
3. Create an **identity source sequence** that selects the certificate authentication profile and lists the store that holds the users.
4. Prepare client provisioning: check the CA settings (none to configure for the internal CA), create the CA **certificate template**, create the **native supplicant profile**, download the wizards from Cisco, and create the **client provisioning policy** rules.
5. Update the **Dot1X authentication rule** so that TLS authentications use the identity source sequence.
6. Create the **authorization profiles** (redirect to provisioning, full access) and the **authorization rules**, above the default rule.

Before starting, back up the ISE CA certificates and keys from the primary PAN. The NAD side (redirect ACL, AAA override, CoA) must be ready before the first test, because ISE returns only the **name** of the redirect ACL.

<!-- section: client-provisioning-byod | objectives: 5.2.1 -->
## Native supplicant profile and client provisioning policy

The native supplicant profile (Policy > Policy Elements > Results > Client Provisioning > Resources > Add > Native Supplicant Profile) describes the network the wizard configures:

| Field | Values |
| --- | --- |
| Name, Operating System | The operating systems the profile applies to (ALL is possible) |
| Wireless Profile (one per SSID) | **SSID Name**, optional proxy settings, **Security** (WPA or WPA2), **Allowed Protocol** (PEAP or EAP-TLS), **Certificate Template** (for TLS) |
| Wired Profile | Allowed Protocol and Certificate Template |
| Optional, Windows | Authentication Mode (User, Machine or both), do not prompt to authorize new servers, hidden SSID, Fast Reconnect, quarantine checks, cryptobinding TLV |
| Optional, iOS | **Enable if target network is hidden** |
| Optional, Android | Certificate Enrollment Protocol: **EST** or **SCEP** |

With a single SSID, the SSID in the profile must be the SSID the device is already on; with a dual SSID it is the secure SSID. The wizard configures only interfaces that are active when it runs.

The client provisioning policy (Policy > Client Provisioning) maps the profile to the device. Each rule has a behavior (**Enable**, **Disable**, **Monitor**), identity groups, operating systems and other conditions, and a result:

| Rule | Operating system | Result |
| --- | --- | --- |
| iOS | Apple iOS All | The native supplicant profile (iOS is provisioned over the air, no wizard) |
| Android | Android | The native supplicant profile (the wizard comes from Google Play) |
| Windows, macOS | Windows All, MACOSX | **Native Supplicant Configuration**: Config Wizard (the supplicant provisioning wizard downloaded with Add > Agent resources from Cisco site) and Wizard Profile (the native supplicant profile) |

The global setting (Administration > System > Settings > Client Provisioning) decides what happens when **no client provisioning resource matches** the device: **Allow Network Access** (register without the wizard) or **Apply Defined Authorization Policy** (standard authentication and authorization, outside native supplicant provisioning).

> **Exam trap.** A Windows or macOS rule whose result has a Wizard Profile but no Config Wizard leaves the employee without a download. iOS and Android rules need no wizard from the ISE resources: iOS uses the over-the-air profile, Android installs the Network Setup Assistant from Google Play.

<!-- section: authorization-byod | objectives: 5.2.1 -->
## Authorization profiles and rules

The redirect for onboarding is set in an authorization profile: under Common Tasks, **Web Redirection** (the 3.5 guide writes it "(CWA, MDM, NSP, CPP)" in most procedures and "(CWA, DRW, MDM, NSP, CPP)" in its Common Tasks field list), type **Native Supplicant Provisioning**, the **redirect ACL name** as it exists on the NAD, and the BYOD portal. A full-access profile then gives the employee VLAN, downloadable ACL or SGT. ISE ships the `NSP_Onboard` profile, used by its default onboarding rule.

The default policy set contains two BYOD rules, **disabled by default**:

| Rule | Conditions | Result |
| --- | --- | --- |
| `Employee_Onboarding` | `Wireless_802.1X` AND `EAP-MSCHAPv2` | `NSP_Onboard`, security group `BYOD` |
| `Employee_EAP-TLS` | `Wireless_802.1X` AND `BYOD_is_Registered` AND `EAP-TLS` AND `MAC_in_SAN` | `PermitAccess`, security group `BYOD` |

The ISE CA service reference adds rules for the other cases, all above the default rule:

| Rule | Conditions | Profile |
| --- | --- | --- |
| Corporate assets | `Corp_Assets` AND `Wireless_802.1X` AND authentication method MSCHAPv2 | `PermitAccess` (corporate laptops are not onboarded) |
| Android, single SSID | `Wireless_802.1X` AND MSCHAPv2 AND `Session:Device-OS EQUALS Android` | Supplicant provisioning with an ACL that also reaches Google Play |
| Android, dual SSID | `Wireless_MAB` AND `Session:Device-OS EQUALS Android` | Central web authentication with the Google Play ACL |
| CWA (dual SSID) | `Wireless_MAB` | Central web authentication with the provisioning ACL |
| NSP | `Wireless_802.1X` AND MSCHAPv2 | Supplicant provisioning with the provisioning ACL |
| EAP-TLS | `Wireless_802.1X` AND `Network Access:AuthenticationMethod EQUALS x509_PKI` | `PermitAccess` |

Order matters: rules are first match, so the corporate-asset rule sits above the onboarding rule, and the Android rules above the generic NSP rule. For a dual SSID, the provisioning SSID can have its own policy set (MAB, redirect), and the secure SSID a policy set whose authentication uses the certificate profile; the portal used for the MAB redirect must be a credentialed Guest portal with **Allow employees to use personal devices on the network** checked, or employees are never offered BYOD.

> **Exam trap.** After onboarding, the device authenticates with EAP-TLS. If the policy set's allowed protocols do not permit EAP-TLS, or the Dot1X authentication rule does not use the identity source sequence with the certificate authentication profile, onboarding succeeds but the second authentication fails, and the device loops back to the portal.

For wired onboarding, the rules use the `Wired_802.1X` and `Wired_MAB` conditions instead of the wireless ones, and the native supplicant profile must contain a wired profile.

<!-- section: wlc-configuration | objectives: 5.2.1 -->
## Cisco wireless LAN controller settings

On a Catalyst 9800 controller, the policy profile must allow ISE to override the session and to drive it with CoA. The 17.15 configuration guide states that both **NAC** and **AAA override** must be configured in the policy profile for central web authentication, the redirect mechanism BYOD also relies on: AAA override is needed to apply the policies that ISE returns, and NAC is what triggers the redirection when ISE returns a redirect URL and redirect ACL. A single SSID uses an 802.1X WLAN:

```text
WLC1(config)# aaa new-model
WLC1(config)# radius server ISE1
WLC1(config-radius-server)# address ipv4 10.1.100.21 auth-port 1812 acct-port 1813
WLC1(config-radius-server)# key ExampleKey1
WLC1(config-radius-server)# exit
WLC1(config)# aaa group server radius ISE-GROUP
WLC1(config-sg-radius)# server name ISE1
WLC1(config-sg-radius)# exit
WLC1(config)# aaa authentication dot1x ISE-DOT1X group ISE-GROUP
WLC1(config)# aaa authorization network ISE-AUTHZ group ISE-GROUP
WLC1(config)# aaa server radius dynamic-author
WLC1(config-locsvr-da-radius)# client 10.1.100.21 server-key 0 ExampleKey1
WLC1(config-locsvr-da-radius)# exit
WLC1(config)# wlan CORP-BYOD 2 CORP-BYOD
WLC1(config-wlan)# security dot1x authentication-list ISE-DOT1X
WLC1(config-wlan)# no shutdown
WLC1(config-wlan)# exit
WLC1(config)# wireless profile policy BYOD-POLICY
WLC1(config-wireless-policy)# aaa-override
WLC1(config-wireless-policy)# nac
WLC1(config-wireless-policy)# no shutdown
```

The WLAN and the policy profile are tied by a policy tag (`wireless tag policy`, then `wlan CORP-BYOD policy BYOD-POLICY`) assigned to the access points. For a dual SSID, the provisioning WLAN is open with MAC filtering (`mac-filtering ISE-AUTHZ`, `no security wpa`), so that the controller sends MAB requests to ISE.

The redirect ACL must be **predefined on the controller** (and on the access point for FlexConnect local switching): ISE sends only its name. On the 9800, a `deny` entry means "do not redirect, let it pass" and a `permit` entry means "send to the control plane for redirection". The redirection needs the controller to listen for HTTP on port 80: enable `ip http server` globally, or `webauth-http-enable` under the web authentication parameter map (Cisco tech note on CWA with the 9800). Redirecting HTTPS URLs needs `intercept-https-enable` in the parameter map, which Cisco does not recommend (CPU load, certificate errors); the ACL below redirects TCP 80 only:

```text
WLC1(config)# ip access-list extended BYOD-REDIRECT
WLC1(config-ext-nacl)# deny ip any host 10.1.100.21
WLC1(config-ext-nacl)# deny ip host 10.1.100.21 any
WLC1(config-ext-nacl)# deny udp any any eq domain
WLC1(config-ext-nacl)# deny udp any eq domain any
WLC1(config-ext-nacl)# permit tcp any any eq 80
```

> **Exam trap.** Without `nac` in the policy profile the controller does not act on the redirect that ISE returns; without `aaa-override` the VLAN or ACL that ISE returns is not applied. Both are policy profile settings, not WLAN settings.

<!-- section: switch-configuration | objectives: 5.2.1 -->
## Cisco switch settings

A Catalyst 9000 switch running 802.1X or MAB (IBNS 2.0 policies are covered in the wired chapters) needs four extra things for onboarding:

```text
SW1(config)# aaa server radius dynamic-author
SW1(config-locsvr-da-radius)# client 10.1.100.21 server-key ExampleKey1
SW1(config-locsvr-da-radius)# exit
SW1(config)# ip http server
SW1(config)# ip access-list extended BYOD-REDIRECT
SW1(config-ext-nacl)# deny ip any host 10.1.100.21
SW1(config-ext-nacl)# deny udp any any eq domain
SW1(config-ext-nacl)# permit tcp any any eq www
```

- **CoA** (`aaa server radius dynamic-author`): without it, ISE cannot force the switch to re-authenticate the device after onboarding.
- **HTTP server**: the switch intercepts the web request to redirect it; the 17.15 guide states that the HTTP server must be enabled for web-based authentication and that HTTPS traffic interception for central web authentication redirect is not supported, which is why the redirect ACL permits TCP 80.
- **Redirect ACL**, defined locally with the name ISE returns: packets matching `permit` are sent to the CPU and redirected, packets matching `deny` are forwarded normally. Traffic to the PSN and DNS must not be redirected.
- **Device tracking**: the 17.15 guide makes SISF-based device tracking a prerequisite for web authentication, because the switch must learn the endpoint's IP address.

What the endpoint may actually reach during onboarding is decided by the port ACL or the downloadable ACL from ISE, not by the redirect ACL; that access must include DHCP, DNS, the PSN portal and wizard ports (8443 by default, 8905), and Google Play for Android devices.

<!-- section: verify-troubleshoot | objectives: 5.2.1 -->
## Verifying and troubleshooting onboarding

Expected Live Logs sequence: an Access-Accept carrying the redirect URL and redirect ACL (PEAP or MAB), the portal and provisioning events, a CoA, then an EAP-TLS Access-Accept matching the full-access rule. Reports: **Supplicant Provisioning** (registrations with SPW version, failure reason and status) and **Registered Endpoints** (endpoints registered by employees).

| Symptom | Likely cause |
| --- | --- |
| Live Logs show the redirect, but the browser never reaches the portal | Redirect ACL missing on the NAD or named differently from the profile; switch HTTP server disabled; DNS redirected |
| Portal and wizard succeed, device stays restricted | CoA not configured, or ISE not listed as CoA client |
| EAP-TLS rejected after provisioning | EAP-TLS not allowed, no certificate authentication profile in the sequence, Endpoint Sub CA chain incomplete or CA service down |
| Device matches the onboarding rule again after EAP-TLS | Rule order: the EAP-TLS rule is below a rule that matches every 802.1X session |
| Android cannot install the wizard | ACL does not allow Google Play; use the Google variants of the profiles |
| Registered Android 10 device rejected by `Employee_EAP-TLS` | Random MAC address per connection profile: remove `BYOD_is_Registered` and `MAC_in_SAN` from the rule for Android clients |

<!-- section: key-points -->
## Key points

- Order: users and groups, certificate authentication profile, identity source sequence, template, native supplicant profile, wizards, client provisioning policy, Dot1X rule, authorization profiles and rules.
- Native supplicant profile: SSID, WPA or WPA2, PEAP or EAP-TLS, certificate template; Android EST or SCEP; iOS hidden-network option only for hidden networks.
- Client provisioning: Windows and macOS need a Config Wizard plus a Wizard Profile; iOS and Android only the profile.
- Default rules `Employee_Onboarding` (MSCHAPv2 → `NSP_Onboard`) and `Employee_EAP-TLS` (registered, EAP-TLS, `MAC_in_SAN` → `PermitAccess`) are disabled by default; first match decides.
- 9800: `aaa-override` and `nac` in the policy profile, CoA with `aaa server radius dynamic-author`, HTTP enabled for the redirect (`ip http server` or `webauth-http-enable`), redirect ACL predefined (deny = not redirected).
- Switch: CoA, `ip http server`, locally defined redirect ACL (permit = redirect), device tracking; HTTPS interception for the CWA redirect is not supported.
