An employee brings a private phone. The company wants 802.1X with a certificate, and nobody in the support team has time to configure the phone. Native supplicant provisioning solves this: ISE registers the device, gives it a certificate and a Wi-Fi profile, and the phone connects again by itself with EAP-TLS. The SISE course teaches the ISE side: the certificate authority, the portals and the life of the certificate. This chapter covers what a wireless engineer decides: one SSID or two, the settings of the Catalyst 9800, what each operating system needs before it is registered, and where the process stops. The redirect ACL and the CoA are explained in chapter 62.

<!-- section: one-or-two | objectives: 6.2.3 -->
## One SSID or two

| | Single SSID | Dual SSID |
| --- | --- | --- |
| WLANs | One, with 802.1X | An open one for registration, and one with 802.1X |
| First connection | PEAP with the employee's user name and password | MAC filtering, then a login on a web page |
| What ISE returns first | Redirect to the **BYOD portal** (native supplicant provisioning) | Redirect to a **guest portal** where employees may register devices (central web authentication) |
| Final connection | EAP-TLS, on the **same** SSID | EAP-TLS, on the **other** SSID |
| The user must | Accept the certificate of ISE and type a password in the Wi-Fi settings | Choose the open SSID, then move to the secure one |
| Encryption during registration | Yes, by 802.1X and WPA2 | None on the air; the portal itself uses HTTPS |

How to choose from a requirement:

- "No open network" or "as few SSIDs as possible": **single**.
- "The guest SSID already exists, and employees also use it": **dual**. The same portal can offer registration to employees and simple access to guests.
- "Users can't configure 802.1X by hand, even once": **dual**. With one SSID, the first connection is already an 802.1X connection.

> **Exam trap.** Dual SSID doesn't mean that the device uses both networks. The open one is used once. After the registration, the device belongs on the secure SSID, and the rules of the open SSID must not give employee access.

<!-- section: two-passes | objectives: 6.2.3 -->
## What happens, step by step

The single SSID flow for a Windows laptop:

1. The laptop connects with **PEAP**. ISE checks the password.
2. The device isn't registered. ISE returns an **Access-Accept** with a redirect URL and the name of a redirect ACL.
3. The browser is sent to the BYOD portal. The employee gives a name to the device.
4. The employee downloads and starts the **Network Setup Assistant**. It creates the certificate request, installs the certificate and writes the Wi-Fi profile.
5. ISE sends a **CoA**.
6. The laptop connects again, now with **EAP-TLS**. ISE finds the device registered and gives the full access.

In the dual SSID flow, steps 1 and 2 are a MAC address request and a web login, and step 6 takes place on the other SSID.

The live log therefore shows two authentications of the same device with two different methods. This is the best evidence of a successful registration:

| Live log | Single SSID | Dual SSID |
| --- | --- | --- |
| First line | PEAP, redirect profile | MAB, redirect profile |
| Then | CoA | CoA |
| Last line | EAP-TLS, access profile | EAP-TLS, access profile, other SSID |

<!-- section: controller | objectives: 6.2.3 -->
## The controller: dual SSID

This example has both WLANs. For a single SSID, keep only the second one, and put the redirect settings in its policy profile.

```text
WLC-1(config)# wlan REGISTER 41 REGISTER
WLC-1(config-wlan)# no security ft adaptive
WLC-1(config-wlan)# no security wpa
WLC-1(config-wlan)# no security wpa wpa2
WLC-1(config-wlan)# no security wpa wpa2 ciphers aes
WLC-1(config-wlan)# no security wpa akm dot1x
WLC-1(config-wlan)# mac-filtering ISE-AUTHZ
WLC-1(config-wlan)# no shutdown
WLC-1(config-wlan)# exit
WLC-1(config)# wlan STAFF 42 STAFF
WLC-1(config-wlan)# security dot1x authentication-list ISE-DOT1X
WLC-1(config-wlan)# no shutdown
WLC-1(config-wlan)# exit
WLC-1(config)# wireless profile policy REGISTER-POLICY
WLC-1(config-wireless-policy)# aaa-override
WLC-1(config-wireless-policy)# nac
WLC-1(config-wireless-policy)# vlan 81
WLC-1(config-wireless-policy)# no shutdown
WLC-1(config-wireless-policy)# exit
WLC-1(config)# wireless profile policy STAFF-POLICY
WLC-1(config-wireless-policy)# aaa-override
WLC-1(config-wireless-policy)# nac
WLC-1(config-wireless-policy)# vlan 40
WLC-1(config-wireless-policy)# no shutdown
WLC-1(config-wireless-policy)# exit
WLC-1(config)# wireless tag policy OFFICE
WLC-1(config-policy-tag)# wlan REGISTER policy REGISTER-POLICY
WLC-1(config-policy-tag)# wlan STAFF policy STAFF-POLICY
```

| Setting | Single SSID | Dual SSID |
| --- | --- | --- |
| Method lists | `aaa authentication dot1x` | `aaa authentication dot1x` for the secure WLAN, `aaa authorization network` for the open one |
| `aaa-override` and `nac` | On the 802.1X WLAN: it receives the redirect | On the open WLAN; also on the secure one if ISE returns a VLAN, an ACL or a CoA |
| Redirect ACL and HTTP service | Needed | Needed |
| CoA (`dynamic-author`) | Needed | Needed |
| Certificate on the controller | Not needed | Not needed |

The certificates of this process are on **ISE** (portal, EAP) and on the **device**. The controller carries EAP; it doesn't read the certificates.

> **Exam trap.** Single SSID: PEAP succeeds, ISE shows the redirect profile, and the laptop has a network without any portal. The 802.1X WLAN was created for normal employees, and its policy profile has no `nac`. The redirect arrives, and the controller doesn't act on it.

<!-- section: before-registration | objectives: 6.2.3 -->
## What the device needs before it is registered

During the registration, the device must reach DHCP, DNS and ISE. The ACL excludes the whole ISE address from the redirection, so that it doesn't depend on the port of the portal:

```text
WLC-1(config)# ip access-list extended BYOD-REDIRECT
WLC-1(config-ext-nacl)# deny ip any host 10.20.1.21
WLC-1(config-ext-nacl)# deny ip host 10.20.1.21 any
WLC-1(config-ext-nacl)# deny udp any any eq domain
WLC-1(config-ext-nacl)# deny udp any eq domain any
WLC-1(config-ext-nacl)# permit tcp any any eq 80
```

Then each operating system adds its own need:

| System | How the profile is installed | What to prepare |
| --- | --- | --- |
| **Windows** | Assistant downloaded from ISE | The user needs **administrator rights** on the laptop. Otherwise, distribute the certificate by Group Policy |
| **macOS** | Assistant downloaded from ISE | The user must allow the download (10.15 and later) |
| **iOS** | Profile sent over the air, no assistant | See the captive portal window below |
| **Android** | Assistant installed from **Google Play** | The device needs access to the store **before** it is registered |

**Android and the store.** If an ACL limits the device before the registration, the store must be open in it. The addresses of a store aren't fixed, so an ACL with addresses isn't practical. A **URL filter** works with names: the access point reads the DNS answers and opens the addresses that it learns.

| Switching | Type of filter | Where to attach it |
| --- | --- | --- |
| Local mode, central switching | Standard: `urlfilter list` | Policy profile, as a pre-authentication filter, or name returned by ISE (`url-filter-preauth`) |
| FlexConnect, local switching | Enhanced: `urlfilter enhanced-list` | Flex profile, linked to the ACL |

```text
WLC-1(config)# urlfilter list ANDROID-STORE
WLC-1(config-urlfilter-params)# action permit
WLC-1(config-urlfilter-params)# url play.google.com
WLC-1(config-urlfilter-params)# exit
WLC-1(config)# wireless profile policy REGISTER-POLICY
WLC-1(config-wireless-policy)# shutdown
WLC-1(config-wireless-policy)# urlfilter list pre-auth-filter ANDROID-STORE
WLC-1(config-wireless-policy)# no shutdown
```

One name isn't enough for a real store: take the full list from Google. You can write more than 20 names in a filter, but only the first **20** are used, and an ACL accepts at most 16 names with a wildcard. If the DNS answer uses an alias (CNAME), the address isn't learned.

**iOS and the captive portal window.** An iPhone that detects a portal opens a small window, the Captive Network Assistant, instead of the browser. Cisco warns that this window may not work correctly with an ISE portal. `captive-bypass-portal`, in the web authentication parameter map, stops the detection. The user must then open the browser. Tell them, or they will wait for a page that doesn't come.

**Hidden SSID.** Android needs version 11 or a WLAN that **broadcasts** its SSID. In the ISE profile, the option for a hidden network must match the reality: set by mistake, it makes some iOS devices fail.

<!-- section: ise | objectives: 6.2.3 -->
## What ISE must return

The **native supplicant profile** contains the SSID, the security, the protocol (EAP-TLS or PEAP) and the certificate template. The SSID is the network of the **final** connection: the same one with a single SSID, the secure one with two. It must be written exactly as in the WLAN: a different capital letter makes another network.

A **client provisioning policy** chooses the profile by operating system. Then come the authorization rules:

| Order | Condition | Result |
| --- | --- | --- |
| 1 | 802.1X, **EAP-TLS**, `BYODRegistration` equals **Yes** | Employee access for a private device |
| 2 | 802.1X, **PEAP**, company laptop | Company access, no registration |
| 3 | 802.1X, **PEAP** | Redirect to the BYOD portal (single SSID) |
| 4 | MAB on the open SSID | Redirect to the login portal (dual SSID) |

If rule 2 is missing, company laptops that use PEAP are sent to the portal as well. For rule 4, the portal must allow employees to use personal devices. Otherwise, they log in and receive guest access, without any registration.

> **Exam trap.** The certificate contains the MAC address of the device. Some rules compare it with the address of the session. Android 10 creates a new random address with each new connection profile, so the comparison fails after a perfect registration. The ISE guide removes the conditions on the MAC address and on the registration from the rule for these devices.

<!-- section: flexconnect | objectives: 6.2.3 -->
## In a FlexConnect branch

With central authentication and local switching, three points change:

- The redirect ACL is in the flex profile, with `central-webauth` (chapter 62).
- The names for the store are in an **enhanced** URL filter, linked to this ACL. After the login, a URL filter isn't supported for locally switched clients.
- A downloadable ACL can't be used for the final access. Return the **name** of an ACL that the flex profile contains, or a VLAN that the access point knows (chapter 66). This ACL filters and doesn't redirect, so it is added **without** `central-webauth`. If it is missing, the client is excluded just after a perfect EAP-TLS login.

<!-- section: diagnose | objectives: 6.2.3 -->
## Where the process stopped

Ask first how far the device went. The last step that worked excludes everything before it.

| Last thing that worked | Next check |
| --- | --- |
| PEAP or MAB accepted, no portal | `nac`, `aaa-override`, ACL name, HTTP service, DNS |
| Portal shown, no download on Android | Access to the store: URL filter |
| Assistant downloaded, installation refused on Windows | Administrator rights |
| Login on the guest portal, no registration offered | Option for employee devices in this portal |
| Certificate installed, still limited access | CoA: client address, key, port 1700 |
| Certificate installed, EAP-TLS refused | EAP-TLS in the allowed protocols; certificate authentication profile in ISE |
| EAP-TLS accepted, portal again | Access rule placed below a redirect rule that matches all 802.1X logins, or a condition on the MAC address |
| Dual SSID: the device stays on the open network | iOS users must choose the secure SSID by hand; SSID in the profile |

**Case.** A company opens a dual SSID design. Windows laptops register without problem. Android phones reach the portal and the employees log in, but the installation of the assistant never starts. The portal works for all devices, so the redirect, DNS and ISE are correct. The rules are the same for both systems. The difference is the source of the assistant: ISE for Windows, Google Play for Android. The access before the registration contains only ISE. The solution is a URL filter for the store, not a change in the certificate template.

<!-- section: key-points -->
## Key points

- Single SSID: PEAP, redirect, CoA, EAP-TLS on the same WLAN. Dual SSID: MAB and web login on an open WLAN, then EAP-TLS on the secure one.
- `aaa-override` and `nac` go on the WLAN that receives the redirect: the 802.1X one with a single SSID.
- The controller needs no certificate: ISE and the device have them.
- Android needs the store before registration; Windows needs administrator rights; iOS may need the captive bypass.
- Standard URL filter in the policy profile (local mode), enhanced filter in the flex profile (FlexConnect local switching).
- The SSID in the ISE profile is the final network, written exactly.
