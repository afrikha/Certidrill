Wireless 802.1X is the most common ISE use case: an enterprise SSID where each user or machine authenticates with EAP, and ISE decides the VLAN and ACL of each client. Topic 2.3 asks you to configure it end to end: the EAP method, the certificates on both sides, the Cisco 9800 Series Wireless Controller (WLAN, policy profile, policy tag, AAA) and the ISE network device, policy set and authorization profile. Exam items give a client symptom ("the iPhone asks to trust a certificate", "users land in the default VLAN despite the ISE profile") and ask which setting is missing. The EAP methods and certificate validation taught here also apply to wired 802.1X (chapters 24 and 25).

<!-- section: wireless-roles | objectives: 2.3.1 -->
## The three roles on a wireless network

| Role | Device | What it does |
| --- | --- | --- |
| Supplicant | The client (Windows, macOS, iOS, Android supplicant or Cisco Secure Client Network Access Manager) | Runs the EAP method and holds the credentials |
| Authenticator | The 9800 controller, WLC1 | Relays EAP between the client (EAP over LAN on the air, through the AP) and ISE (EAP inside RADIUS); applies the result |
| Authentication server | ISE1, a PSN | Terminates the EAP method, checks credentials, sends Access-Accept or Access-Reject with authorization attributes |

The exchange: the client associates to the SSID, the controller starts EAP, and every EAP message travels to ISE in the RADIUS **EAP-Message** attribute. ISE answers each step with an **Access-Challenge**, and ends with an **Access-Accept** carrying EAP-Success and the authorization attributes (VLAN, ACL, session timeout). The successful EAP method also produces the keying material that the controller and client use for WPA2 or WPA3 encryption, which is why 802.1X on wireless always goes with an Enterprise security mode.

> **Exam trap.** The AP is not the RADIUS client in local mode: the controller is. The network device to add in ISE is WLC1, with the IP address of the interface that sends RADIUS (by default its management interface), and the shared secret configured on WLC1.

<!-- section: eap-methods | objectives: 2.3.1 -->
## Choosing the EAP method

ISE enables EAP methods per **Allowed Protocols** service in **Policy > Policy Elements > Results > Authentication > Allowed Protocols**. The default service, **Default Network Access**, allows Process Host Lookup, PAP/ASCII, EAP-MD5, EAP-TLS, PEAP, EAP-FAST and EAP-TTLS.

| Method | Client credential | Server certificate | Typical use |
| --- | --- | --- | --- |
| PEAP (EAP-MS-CHAPv2 inner) | User name and password, checked in AD or internal users | Yes, TLS tunnel built from the ISE certificate | Most common password-based method; default inner method is MS-CHAPv2 |
| PEAP (EAP-GTC inner) | Password or one-time password | Yes | Token servers, LDAP |
| EAP-TLS | Client certificate | Yes, mutual certificate authentication | Strongest; managed devices with a PKI |
| EAP-FAST | Password or certificate, with or without PACs | Optional with PACs | Cisco method; supports EAP chaining |
| TEAP | Inner EAP-MS-CHAPv2 or EAP-TLS | Yes | Standards-based tunnel; EAP chaining of machine and user |
| EAP-TTLS | Inner PAP, CHAP, MS-CHAPv1, MS-CHAPv2, EAP-MD5 or EAP-MS-CHAPv2 | Yes | Clients that send PAP inside the tunnel, for example to a token server |
| EAP-MD5 | Password | No server authentication | Legacy; also used for MAB host lookup (chapter 25) |
| LEAP | Password | No certificate | Legacy Cisco Aironet method |

Options worth knowing in the Allowed Protocols service:

- **PEAP**: inner methods EAP-MS-CHAPv2, EAP-GTC and EAP-TLS, each EAP-MS-CHAPv2 and EAP-GTC with **Allow Password Change** (the 3.5 release notes list, under cumulative patch 3, Windows Server 2025 support with password changes over these methods disabled by default); retry attempts 0 to 3; **Require Cryptobinding TLV** (the EAP peer and server both take part in the inner and outer authentications); **Allow PEAPv0 Only for Legacy Clients**, for legacy supplicants that do not conform to PEAPv1 and whose PEAP conversations would otherwise be dropped.
- **EAP-FAST**: **Use PACs** or **Don't Use PACs**, and **Enable EAP Chaining**.
- **TEAP**: **Accept Client Certificate during Tunnel Establishment**, **Enable EAP Chaining**, **Allow Downgrade to MSK**.
- **EAP-TLS**: **Allow authentication of expired certificates to allow certificate renewal in Authorization Policy**, which requires an authorization rule that only allows the renewal; **Enable Stateless Session Resume**.
- **Preferred EAP Protocol**: the method ISE proposes first; EAP-TLS when none is chosen.

**EAP chaining** (EAP-FAST or TEAP) runs a machine authentication and a user authentication in the same tunnel. The result is available in the authorization condition **NetworkAccess:EapChainingResult**, so a rule can give full access only when both the corporate machine and the user succeeded.

> **Exam tip.** "Only company-owned laptops used by employees get full access, and the same user on a personal device gets internet only" is EAP chaining with TEAP or EAP-FAST, and an authorization rule on the chaining result.

<!-- section: certificate-validation | objectives: 2.3.1 -->
## Certificate validation on both sides

Every tunnel method (PEAP, EAP-FAST with certificates, TEAP, EAP-TTLS) and EAP-TLS start with the PSN presenting its **EAP Authentication** system certificate. The client must validate it:

- The supplicant must trust the issuing CA. Managed devices get the CA and the expected server name through their management profile (Group Policy, MDM), so the user is never asked.
- Without that profile, many clients show the certificate and ask the user to accept it. Training users to accept any certificate is the weakness that lets a rogue access point with a fake RADIUS server collect credentials. Server validation is the defense: configure the trusted CA and the server name on every managed supplicant.
- All PSNs that can answer for the SSID must present certificates the client trusts. Using the same public or enterprise CA chain on all of them avoids failures after a PSN failover.

For EAP-TLS, ISE validates the client certificate in turn: chain to a CA in **Trusted Certificates** with **Trust for client authentication and Syslog** checked, validity dates, and revocation through OCSP or CRL (chapter 22). The identity is extracted by the certificate authentication profile used in the authentication rule.

| Symptom | Likely cause |
| --- | --- |
| Client prompts to trust a certificate, or silently fails after a PSN was added | The new PSN's EAP Authentication certificate is from a CA the clients do not trust |
| EAP-TLS fails with an unknown CA, PEAP works | Client CA (or its intermediate) missing from ISE trusted certificates, or not trusted for client authentication |
| All EAP-TLS users of one CA fail at once | CRL not received or expired with the bypass options unchecked |
| ISE reports **Supplicant Stopped Responding** (an alarm in the Troubleshoot chapter: ISE sent its last message to the client 120 seconds ago with no answer) | Cisco's Troubleshoot chapter lists generic causes: a supplicant not set up for a full EAP conversation with ISE, a NAS that does not relay the EAP messages, or a short EAP timeout on the supplicant or NAS. The message does not by itself name a certificate problem |

<!-- section: wlc-configuration | objectives: 2.3.1 -->
## Cisco 9800 controller configuration

The 9800 uses three building blocks: the **WLAN profile** (SSID and security), the **policy profile** (VLAN, AAA override, NAC, switching) and the **policy tag**, which maps WLAN profiles to policy profiles and is assigned to APs. AAA is configured globally.

```text
WLC1(config)# aaa new-model
WLC1(config)# radius server ISE1
WLC1(config-radius-server)# address ipv4 10.10.10.21 auth-port 1812 acct-port 1813
WLC1(config-radius-server)# key ExampleSharedSecret
WLC1(config-radius-server)# exit
WLC1(config)# aaa group server radius ISE-GROUP
WLC1(config-sg-radius)# server name ISE1
WLC1(config-sg-radius)# exit
WLC1(config)# aaa server radius dynamic-author
WLC1(config-locsvr-da-radius)# client 10.10.10.21 server-key ExampleSharedSecret
WLC1(config-locsvr-da-radius)# exit
WLC1(config)# aaa authentication dot1x CORP-DOT1X group ISE-GROUP
WLC1(config)# radius-server dead-criteria time 5 tries 3
WLC1(config)# radius-server deadtime 5
```

`aaa server radius dynamic-author` accepts Change of Authorization from ISE (chapter 43); in the GUI it is **Support for CoA** and **CoA Server Key** on the RADIUS server, under **Configuration > Security > AAA > Servers / Groups > RADIUS > Servers**. The method list is under **Configuration > Security > AAA > AAA Method List > Authentication**.

The WLAN profile, here with WPA3-Enterprise:

```text
WLC1(config)# wlan CORP 1 CORP
WLC1(config-wlan)# no security wpa akm dot1x
WLC1(config-wlan)# no security wpa wpa2
WLC1(config-wlan)# security wpa akm dot1x-sha256
WLC1(config-wlan)# security wpa wpa3
WLC1(config-wlan)# security dot1x authentication-list CORP-DOT1X
WLC1(config-wlan)# no shutdown
```

For WPA2-Enterprise, the WLAN uses WPA2 (AES-CCMP) with the 802.1X AKM, the two settings that the WPA3 procedure removes first, plus `security dot1x authentication-list`. WPA3 makes **Protected Management Frames** mandatory (`security pmf mandatory` on the WLAN). Some APs, such as the C9115 and C9120, do not support WPA3-Enterprise with SUITEB192-1X.

The policy profile:

```text
WLC1(config)# wireless profile policy CORP-POLICY
WLC1(config-wireless-policy)# vlan 20
WLC1(config-wireless-policy)# aaa-override
WLC1(config-wireless-policy)# nac
WLC1(config-wireless-policy)# no shutdown
```

Then `wireless tag policy CORP-TAG` with `wlan CORP policy CORP-POLICY` maps the SSID to the policy profile, and `policy-tag CORP-TAG` under `ap` followed by the AP's Ethernet MAC address assigns the tag. Changing an AP's policy tag makes it rejoin the controller. In local mode, the policy profile uses central switching.

| Policy profile setting | Needed when |
| --- | --- |
| `aaa-override` | ISE returns per-client attributes: VLAN, ACL, QoS, session timeout. Without it, the controller ignores them and uses the profile's VLAN |
| `nac` | ISE returns a URL redirect and redirect ACL (central web authentication, posture, BYOD); together with AAA override |
| `vlan` | Default VLAN for clients that get no VLAN from ISE |

> **Exam trap.** "ISE Live Logs show the authorization profile with VLAN 30, but clients still get addresses from VLAN 20" means **AAA override** is not enabled on the policy profile. The Access-Accept is right; the controller ignores it.

<!-- section: ise-configuration | objectives: 2.3.1 -->
## ISE configuration for the SSID

1. **Network device**: **Administration > Network Resources > Network Devices > Add**, with WLC1's RADIUS source address, the shared secret, and network device groups (type Wireless, location) that policy sets can match.
2. **Policy set**: in **Policy > Policy Sets**, a condition such as the smart condition **Wireless_802.1X** (Normalized Radius RadiusFlowType equals Wireless802_1x), the network device group, `Radius:NAS-IP-Address EQUALS` the controller address, or `RADIUS:Called-Station-ID ENDS_WITH` the SSID name, as in Cisco's 9800 802.1X configuration example. The 9800 can change the Called-Station-ID format with `radius-server attribute wireless authentication call-station-id` (options such as `policy-tag-name`), so check the format WLC1 sends before matching on the SSID. Select the Allowed Protocols service that contains the methods you use.
3. **Authentication policy**: EAP-TLS requests (condition **EAP-TLS**: Network Access EapAuthentication equals EAP-TLS) to a certificate authentication profile; password methods to the AD join point or an identity source sequence.
4. **Authorization profile** in **Policy > Policy Elements > Results > Authorization > Authorization Profiles**: access type ACCESS_ACCEPT and the common tasks needed, such as **VLAN** (sends Tunnel-Type 64 = VLAN (13), Tunnel-Medium-Type 65 = 802 (6) and Tunnel-Private-Group-ID 81 with the VLAN ID or name) and **Airespace ACL Name** for an ACL defined on the controller.
5. **Authorization rules**: AD group, EAP chaining result or certificate attribute conditions, ending with the default **DenyAccess** rule.

The 9800 accepts a VLAN ID, a VLAN name or a VLAN group name in attribute 81, and also the Airespace interface name attribute. Behind a load balancer, RADIUS from the 9800 must be balanced per client using the Calling-Station-ID, not the UDP source port.

> **Exam tip.** To troubleshoot, start in **Operations > RADIUS > Live Logs** on ISE: it shows which policy set, authentication rule and authorization rule matched, and the failure reason. On WLC1, `show wlan summary`, `show wireless profile policy detailed CORP-POLICY` and `show wireless tag policy detailed CORP-TAG` verify the configuration.

<!-- section: key-points -->
## Key points

- The controller is the authenticator and RADIUS client; ISE terminates EAP. Add WLC1, not the APs, as a network device.
- PEAP with EAP-MS-CHAPv2 needs only a server certificate; EAP-TLS needs certificates on both sides; TEAP and EAP-FAST add EAP chaining of machine and user.
- Clients must validate the ISE EAP Authentication certificate (trusted CA and server name); accepting any certificate exposes passwords to rogue access points.
- For EAP-TLS, ISE needs the client CA trusted for client authentication and working revocation checks.
- On the 9800: RADIUS server, server group, `aaa authentication dot1x` method list, WLAN with the authentication list, policy profile with `aaa-override` (and `nac` for redirects), policy tag mapping WLAN to policy profile, tag on the APs.
- WPA3-Enterprise uses the 802.1X-SHA256 AKM and mandatory PMF.
- ISE policy sets match Wireless_802.1X, the device group, NAS-IP-Address or the SSID in Called-Station-ID; VLAN assignment uses attributes 64, 65 and 81.
