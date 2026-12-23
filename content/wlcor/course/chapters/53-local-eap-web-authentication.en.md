A shop has one controller, thirty users and no RADIUS server. It still needs more than a shared key. The Catalyst 9800 can do part of the work of an authentication server itself: run EAP with its own user list, check MAC addresses, and show a login page. This chapter covers these three mechanisms and their Meraki equivalent, which runs in the access points. External RADIUS and LDAP are in chapter 51, keys in chapter 52, and the portal of ISE, anchors and splash pages in chapter 56.

<!-- section: overview | objectives: 5.2.1 -->
## Three mechanisms, three moments

| | Local EAP | MAC filtering | Local web authentication (LWA) |
| --- | --- | --- | --- |
| Layer | 2 | 2 | 3 |
| When | After association, before the IP address | During association | **After** the IP address |
| What is checked | User name and password, or a certificate | The MAC address | A login, an acceptance, or both |
| Who runs it | The controller, as EAP server | The controller, or a RADIUS server | The controller shows the page |
| Encryption on the air | Yes, WPA2 or WPA3-Enterprise | None by itself | None by itself |
| Typical use | Small site, or a backup when RADIUS is down | Devices without a keyboard | Visitors |

"Local" has two meanings, and questions play on it. In **local EAP**, the EAP method runs on the controller; the users may be in an LDAP directory. In **local web authentication**, the page comes from the controller; the accounts may be on a RADIUS server.

<!-- section: local-eap | objectives: 5.2.1 -->
## Local EAP on the Catalyst 9800

The controller is the authenticator **and** the authentication server. It supports **EAP-FAST, EAP-TLS and PEAP**. The parts are an EAP profile, method lists, users and the WLAN:

```text
WLC-1(config)# aaa new-model
WLC-1(config)# aaa authentication dot1x default local
WLC-1(config)# aaa authorization credential-download default local
WLC-1(config)# aaa local authentication default authorization default
WLC-1(config)# aaa authorization network default local
WLC-1(config)# eap profile SHOP-EAP
WLC-1(config-eap-profile)# method peap
WLC-1(config-eap-profile)# pki-trustpoint SHOP-CERT
WLC-1(config-eap-profile)# exit
WLC-1(config)# wlan SHOP 40 SHOP
WLC-1(config-wlan)# security dot1x authentication-list default
WLC-1(config-wlan)# local-auth SHOP-EAP
WLC-1(config-wlan)# no shutdown
```

| Line | Role |
| --- | --- |
| `aaa authentication dot1x ... local` | 802.1X is handled by the controller |
| `aaa authorization credential-download ... local` | Where the credentials are read: here the local users, otherwise an LDAP group |
| `aaa local authentication ... authorization ...` | Ties the two lists together for local EAP |
| `local-auth` | Attaches the EAP profile to the WLAN |

Users are created on the command line with the type **network user**:

```text
WLC-1(config)# user-name cashier1
WLC-1(config-user-name)# password 0 ExamplePassword
WLC-1(config-user-name)# type network-user description cashier1
```

The limits decide many questions:

- **No attributes per user.** A per-user ACL or session timeout can't be configured with local EAP. A requirement such as "a different ACL for each user" needs a RADIUS server.
- **The certificate.** Clients don't trust the default certificate of the controller. Install one from a CA that they trust, and name its trustpoint in the profile.
- **Scale.** Cisco doesn't recommend local EAP in an enterprise production network.
- **LEAP** is weak. Don't choose it.

> **Exam trap.** All clients refuse the new local EAP SSID, and the passwords are correct. Look at the certificate before the user list. Without `pki-trustpoint` and a certificate that clients trust, PEAP stops in the tunnel, before any password is sent. A wrong password gives another trace: a failure with the reason **Cred Fail**.

<!-- section: meraki-local | objectives: 5.2.1 -->
## Meraki Local Auth

The Meraki dashboard has no controller, so each **access point** runs a small RADIUS server. The SSID setting is **Enterprise with Local Auth**. Its purpose is continuity: 802.1X keeps working in a branch whose WAN link is down.

| | Password authentication | Certificate authentication |
| --- | --- | --- |
| EAP method | EAP-TTLS/PAP (default) or PEAP-GTC. **Not** MSCHAPv2 | EAP-TLS |
| Checked with | One LDAP server, with STARTTLS | The CA of the client certificates, plus optional LDAP and OCSP checks |
| Cached after a success | A hash of the credentials | A hash of the certificate, if LDAP or OCSP is used |
| When the servers are unreachable | A user with a cached login connects | The same. Without LDAP and OCSP, no server is ever needed |

The cache lasts 24 hours by default, which is also the maximum for this mode.

Two consequences: a user who **never connected before** the outage is refused if a check by LDAP is required. And clients must trust the certificate of the access points, which comes from a public CA.

Two limits: the LDAP check can't detect an Active Directory account that is **locked or disabled**, and without the OCSP check a **revoked** certificate is still accepted.

A second option, **Local Auth Fallback**, belongs to an SSID with your own RADIUS server. The access point remembers earlier authentications (EAP-TLS or MAC-based) and uses them when the RADIUS server is down.

> **Exam trap.** Windows laptops use PEAP-MSCHAPv2 and fail on an SSID with Local Auth. The password isn't the problem: the method isn't supported. Use certificates, or configure one of the two supported methods on the clients.

<!-- section: mac-filtering | objectives: 5.2.1 -->
## MAC filtering

The controller takes the MAC address as the identity of the client and checks it **during association**. The list can be local:

```text
WLC-1(config)# aaa authorization network MAC-LOCAL local
WLC-1(config)# username 0011223344aa mac
WLC-1(config)# wlan SENSORS 41 SENSORS
WLC-1(config-wlan)# mac-filtering MAC-LOCAL
```

Three points to check:

- The list type is **`authorization network`**, not authentication.
- The address is written in **lowercase, without separators**. `00:11:22:33:44:AA` doesn't match.
- Local MAC entries use `username ... mac`. Network users and guests use `user-name`, with a hyphen.

To use a RADIUS server, point the authorization list to its server group, and enable `aaa-override` in the policy profile. Keep the latency to this server low: the client receives its association response only after the check, and may give up before.

**It isn't security by itself.** A MAC address is visible in every frame and can be copied. And many phones use a **random** address, so a known phone may look new. Combine MAC filtering with a key or with 802.1X.

On the dashboard, **MAC-based access control** asks a RADIUS server with the MAC address as user name **and** password. This option doesn't encrypt; recent firmware can combine it with OWE.

<!-- section: lwa-flow | objectives: 5.2.1 -->
## Local web authentication: what happens

1. The client associates and gets an IP address. Its state on the controller is **Webauth Pending**.
2. Before login, only DHCP and DNS pass, plus what a pre-authentication ACL allows.
3. The browser opens an HTTP page. The controller intercepts it and redirects it to its **virtual IP address**.
4. The user fills in the page.
5. The controller checks the credentials with the method list, and the client moves to **Run**.

The **parameter map** decides what the user does on the page:

| Type | The user | Accounts needed |
| --- | --- | --- |
| `webauth` | Enters a user name and password | Yes |
| `consent` | Accepts the conditions (web passthrough) | No |
| `webconsent` | Does both | Yes |

DNS matters: if the client can't resolve a name, the browser never sends the HTTP request, and no page appears.

> **Exam trap.** A client in **Webauth Pending** has already passed association and DHCP. Changing the pre-shared key, the VLAN or the DHCP pool won't help. Look at DNS, the HTTP service, the virtual IP address and the method lists.

<!-- section: lwa-config | objectives: 5.2.1 -->
## Configuring local web authentication

```text
WLC-1(config)# aaa new-model
WLC-1(config)# aaa authentication login LWA-AUTHC local
WLC-1(config)# aaa authorization network default local
WLC-1(config)# parameter-map type webauth global
WLC-1(config-params-parameter-map)# type webauth
WLC-1(config-params-parameter-map)# virtual-ip ipv4 192.0.2.1
WLC-1(config-params-parameter-map)# trustpoint PORTAL-CERT
WLC-1(config-params-parameter-map)# webauth-http-enable
WLC-1(config-params-parameter-map)# exit
WLC-1(config)# wlan VISIT 42 VISIT
WLC-1(config-wlan)# no security wpa
WLC-1(config-wlan)# no security wpa wpa2
WLC-1(config-wlan)# no security wpa wpa2 ciphers aes
WLC-1(config-wlan)# no security wpa akm dot1x
WLC-1(config-wlan)# security web-auth
WLC-1(config-wlan)# security web-auth authentication-list LWA-AUTHC
WLC-1(config-wlan)# security web-auth parameter-map global
WLC-1(config-wlan)# no shutdown
```

| Setting | Why |
| --- | --- |
| List of type `login` | Web authentication uses `login`, not `dot1x`. It can point to a RADIUS or LDAP group instead of `local` |
| `aaa authorization network default local` | The local login list doesn't work without it |
| **Global** parameter map | Holds the virtual IP address and the trustpoint. Other parameter maps change the page and its behavior for one WLAN |
| Virtual IP `192.0.2.1` | An address that isn't routed anywhere. Don't use 1.1.1.1: it's a real public address |
| Trustpoint | The certificate of the page. A self-signed one gives a browser warning, and so does a virtual host name that differs from the common name of the certificate |
| `webauth-http-enable` | HTTP for web authentication, when the HTTP server of the controller is disabled |

A visitor account is a network user with a lifetime of at most one year:

```text
WLC-1(config)# user-name visitor7
WLC-1(config-user-name)# password 0 ExamplePassword
WLC-1(config-user-name)# type network-user description visitor guest-user lifetime year 0 month 0 day 2 hour 0
```

**Don't intercept HTTPS** (`intercept-https-enable`) unless you have to. It loads the processor of the controller.

**Another page.** `custom-page` replaces the four internal pages (login, success, failure, expired) with your files. Configure all four: with fewer, the controller shows its internal pages. `redirect for-login` and `redirect portal` send the user to an **external** web server. The address in `redirect portal` creates access lists that permit HTTP and HTTPS to this server, DHCP and DNS before the login. If the page needs another server, permit it too.

With an external page, the browser sends the form to the virtual IP address, and the controller still checks the credentials: that is the difference from central web authentication (chapter 56).

<!-- section: combinations | objectives: 5.2.1 -->
## Combinations and timers

A WLAN can use layer 2 and layer 3 security together: a passphrase or 802.1X first, then the page. A useful combination is **web authentication on MAC filter failure**:

```text
WLC-1(config-wlan)# mac-filtering MAC-LOCAL
WLC-1(config-wlan)# security web-auth on-macfilter-failure
```

A known address goes to Run without a page. An unknown one isn't refused: it goes to Webauth Pending and sees the login page.

A **sleeping client** is a device that logged in, slept and came back. With `sleeping-client timeout` in the parameter map, it doesn't log in again: 10 to 43,200 minutes, 720 when enabled without a value. The controller recognizes it by its MAC address, so a copied address is accepted too.

| Symptom | First check |
| --- | --- |
| No page, client in Webauth Pending | DNS, then HTTP for web authentication |
| Page shown with a certificate warning | Trustpoint of the global parameter map, virtual host name |
| Page shown, every local login fails | The `authorization network` list |
| Known device sees the page | Format of the MAC address, or a randomized address |
| Visitors log in again after each pause | Session timeout, sleeping client |

<!-- section: case | objectives: 5.2.1 -->
## Case: a museum with one controller

A museum has a Catalyst 9800 and no server. Three needs, three WLANs:

- **Staff laptops**, 12 accounts, encryption required: local EAP with PEAP, and a certificate from a public CA so that the laptops trust the controller.
- **Ticket scanners**, no 802.1X: a passphrase (chapter 52). MAC filtering can be added as an inventory check, but the key is what protects the network.
- **Visitors**, no accounts to manage: web authentication of type `consent`.

Later, the director wants a different ACL for each staff member. Local EAP can't do that. The museum now needs a RADIUS server: the `dot1x` list points to its group, and `local-auth` is removed from the WLAN.

<!-- section: key-points -->
## Key points

- Local EAP: EAP-FAST, EAP-TLS, PEAP on the controller; users local or in LDAP; no attributes per user; a certificate that clients trust.
- Meraki Local Auth runs in the access points, caches logins for up to 24 hours, and doesn't support MSCHAPv2.
- MAC filtering: `authorization network` list, lowercase address without separators, identification only.
- LWA: after DHCP, Webauth Pending, redirect to the virtual IP address, then Run.
- Lists: `dot1x` for 802.1X, `login` for web pages, `network` for MAC filtering and authorization.
- `consent` needs no account. `on-macfilter-failure` shows the page only to unknown devices.
- External page: the controller still checks the login.
