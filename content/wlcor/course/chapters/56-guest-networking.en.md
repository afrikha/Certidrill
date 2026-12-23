A visitor opens a laptop in the lobby. They should reach the internet after a simple step, reach nothing internal, and leave a trace of who invited them. Topic 5.5 asks you to configure that on the wireless side: the guest SSID, central web authentication with Cisco ISE, an anchor controller that keeps guest traffic away from the campus, and the splash pages of the Meraki dashboard. Local web authentication, with the portal on the controller, is in chapter 53. The portals and guest accounts of ISE belong to the SISE course.

<!-- section: choosing | objectives: 5.5.1 -->
## Choosing a guest method

Start with two questions: who shows the page, and what does the guest have to prove?

| Method | Who shows the page | What the guest gives | Platform |
| --- | --- | --- | --- |
| **Local web authentication (LWA)** | The controller, or an external server it points to | Account checked by the controller, locally or by RADIUS | 9800 |
| **Central web authentication (CWA)** | ISE | Account, self-registration or acceptance, checked by ISE | 9800, dashboard |
| **Click-through** | Dashboard splash page | Acknowledgment only | Dashboard |
| **Sponsored guest login** | Dashboard splash page | Name, email address and the address of a sponsor, who approves | Dashboard |
| **Sign-on** | Dashboard splash page | User name and password (Meraki, RADIUS, LDAP, Active Directory, Google) or SMS code | Dashboard |

A portal identifies people; it doesn't encrypt. On an open SSID, frames cross the air in clear text. **OWE** adds encryption without a password, but doesn't authenticate anyone (chapter 52).

Guest traffic also needs a boundary: its own VLAN, rules that block internal networks, and client isolation if guests must not reach each other.

<!-- section: cwa-flow | objectives: 5.5.1 -->
## Central web authentication, step by step

CWA combines a MAC-based RADIUS request, which nobody sees, with a web login.

1. The guest associates to an SSID that has **MAC filtering** and, usually, no WPA key. Cisco also supports a passphrase (PSK) with CWA, which encrypts the frames.
2. The controller sends the MAC address to ISE in an Access-Request.
3. ISE doesn't know the device, but answers **Access-Accept** with two attributes: a **redirect URL** and the **name of a redirect ACL**.
4. The client gets an IP address by DHCP and resolves names.
5. The browser, or the captive portal assistant of the phone, opens an HTTP page. The controller answers with the redirect URL.
6. The guest logs in on the ISE portal.
7. ISE sends a **change of authorization (CoA)** to the controller.
8. The controller sends the MAC address again. This time ISE matches the guest rule and returns the final access.

> **Exam trap.** The first Access-Accept doesn't mean that the guest logged in. It is normal for an unknown device: ISE must accept the request in order to send the redirect. An Access-Reject at this step points to the ISE rules for unknown devices: in the authentication rule, **If user not found** must be set to **Continue**.

<!-- section: cwa-9800 | objectives: 5.5.1 -->
## Configuring CWA on a Catalyst 9800

The RADIUS server is already defined, as in chapter 51. CWA needs a network **authorization** list, CoA, a redirect ACL and two settings of the policy profile.

```text
WLC-1(config)# aaa authorization network CWA-AUTHZ group radius
WLC-1(config)# aaa server radius dynamic-author
WLC-1(config-locsvr-da-radius)# client 10.10.1.21 server-key ExampleSharedSecret
WLC-1(config-locsvr-da-radius)# exit
WLC-1(config)# ip access-list extended REDIRECT
WLC-1(config-ext-nacl)# deny ip any host 10.10.1.21
WLC-1(config-ext-nacl)# deny ip host 10.10.1.21 any
WLC-1(config-ext-nacl)# deny udp any any eq domain
WLC-1(config-ext-nacl)# deny udp any eq domain any
WLC-1(config-ext-nacl)# permit tcp any any eq 80
WLC-1(config-ext-nacl)# exit
WLC-1(config)# wlan GUEST 30 GUEST
WLC-1(config-wlan)# mac-filtering CWA-AUTHZ
WLC-1(config-wlan)# no security ft adaptive
WLC-1(config-wlan)# no security wpa
WLC-1(config-wlan)# no security wpa wpa2
WLC-1(config-wlan)# no security wpa wpa2 ciphers aes
WLC-1(config-wlan)# no security wpa akm dot1x
WLC-1(config-wlan)# no shutdown
WLC-1(config-wlan)# exit
WLC-1(config)# wireless profile policy GUEST-POLICY
WLC-1(config-wireless-policy)# aaa-override
WLC-1(config-wireless-policy)# nac
WLC-1(config-wireless-policy)# vlan 90
WLC-1(config-wireless-policy)# no shutdown
```

A policy tag then maps the WLAN to the policy profile (chapter 41).

**Read the redirect ACL the right way.** It doesn't say what is allowed. It says what is **redirected**:

| Entry | Meaning in the redirect ACL |
| --- | --- |
| `permit` | Send this traffic to the redirect |
| `deny` | Don't redirect: let it pass |

So ISE and DNS are in `deny` lines, and HTTP in a `permit` line. If the entry for ISE is missing, the portal itself is redirected and never opens.

| Setting missing or wrong | Symptom |
| --- | --- |
| `aaa-override` or `nac` in the policy profile | ISE sends the redirect, the controller doesn't apply it |
| ACL name differs from the one that ISE returns | No working redirect |
| HTTP disabled on the controller | No redirect; enable `ip http server`, or HTTP for web authentication only |
| CoA client or key; with several ISE nodes, each one that sends CoA must be listed | The guest logs in, and stays on the portal |
| ISE rule for guests who logged in placed below the redirect rule | After the CoA, ISE sends the redirect again and the portal comes back |
| Name of the portal unknown to the DNS server of the guests | The browser is redirected, but the page never opens |
| HTTPS redirected as well | Certificate warnings and processor load; Cisco doesn't recommend it |

When only HTTP is redirected, the browser sees a single certificate, the one of the ISE portal. To avoid a warning, install a certificate from a public CA on ISE, not on the controller.

To check, `show wireless profile policy detailed GUEST-POLICY` shows the policy settings, `show ip access-lists REDIRECT` the ACL, and `show wireless client mac-address` followed by the address and `detail` what the client received.

With FlexConnect local switching, the access point applies the ACL. Add it to the flex profile as a policy ACL with **central web authentication** enabled. That option inverts the entries for the access point, so write the ACL as above, once.

```text
WLC-1(config)# wireless profile flex BRANCH-FLEX
WLC-1(config-wireless-flex-profile)# acl-policy REDIRECT
WLC-1(config-wireless-flex-profile-acl)# central-webauth
```

<!-- section: anchor | objectives: 5.5.1 -->
## Anchor controllers

Without an anchor, guest traffic leaves the campus controller in a campus VLAN. With an anchor, it enters the wired network somewhere else, usually in the DMZ:

- The **foreign** controller has the access points. It receives the guest's frames.
- The **anchor** controller receives them through the mobility tunnel (UDP 16666 and 16667, chapter 55) and puts them in the guest VLAN. The guest's IP address belongs to that VLAN.

The firewall between the two needs only the tunnel, not guest addresses.

```text
WLC-1(config)# wireless profile policy GUEST-POLICY
WLC-1(config-wireless-policy)# shutdown
WLC-1(config-wireless-policy)# mobility anchor 192.0.2.10
WLC-1(config-wireless-policy)# no shutdown

WLC-DMZ(config)# wireless profile policy GUEST-POLICY
WLC-DMZ(config-wireless-policy)# shutdown
WLC-DMZ(config-wireless-policy)# mobility anchor
WLC-DMZ(config-wireless-policy)# vlan 900
WLC-DMZ(config-wireless-policy)# no shutdown
```

On the foreign, `mobility anchor` has the address of the anchor. On the anchor, it has **no address**: this is the **Export Anchor** checkbox of the web interface. Never set both in one policy profile.

What must be the same on both controllers:

- the names of the WLAN profile and of the policy profile;
- the security settings of the WLAN;
- the policy profile settings such as `nac` and `aaa-override`.

The **VLAN may differ**. The one that counts is on the anchor. The two controllers must also be mobility peers: another address is refused as an anchor. A policy profile with Export Anchor doesn't broadcast the SSID, so if the anchor also has its own access points for this SSID, it needs a second policy profile.

Several anchors can be listed with a priority. The available anchor with the highest priority receives the guests; anchors with the same priority share them in turn. If the anchor in use fails, its guests are disconnected and join another one.

Two precautions:

- On the foreign, use a **black hole VLAN**, from which nothing can be reached. If an error lets guest traffic leave there, it goes nowhere.
- The tunnel adds headers, so full-size TCP segments are fragmented and some websites may never finish loading. A smaller TCP maximum segment size on the access points avoids this.

<!-- section: who-does-what | objectives: 5.5.1 -->
## Which controller does what

This table decides where you look for a fault:

| Step | LWA with an anchor | CWA with an anchor |
| --- | --- | --- |
| Association and layer 2 step | Foreign | Foreign |
| MAC-based RADIUS request | None | **Foreign** |
| DHCP exits toward the network | Anchor | Anchor |
| Redirect applied to the browser | Anchor | **Anchor** |
| Login page and check of the account | Anchor | ISE, reached through the anchor |
| CoA received | None | **Foreign** |
| RADIUS accounting | Foreign | Foreign |

For CWA, ISE must therefore know the **foreign** controller as a network device, and the redirect ACL must exist on **both** controllers with the same name. The anchor applies the entries.

A case: guests associate at the campus, get an address in VLAN 900, but the browser shows no portal. The ISE log shows an Access-Accept with the redirect. The RADIUS part and the tunnel therefore work. Look at the anchor: the redirect ACL is absent, or has another name. If the client had never reached the anchor, you would have started on the foreign, with the RADIUS exchange.

Read the client state on both controllers:

| Foreign | Anchor | Meaning |
| --- | --- | --- |
| `Associating` | No entry | ISE hasn't answered the MAC request; the client isn't exported yet |
| `Run` | `Webauth Pending` | The client is exported, but the guest hasn't logged in |

> **Exam trap.** "The anchor is in the DMZ, so ISE talks to the anchor" is wrong for CWA. RADIUS and CoA stay between ISE and the foreign controller. Only the guest's web traffic to the portal leaves through the anchor, and the DMZ firewall must let it reach ISE on the portal port.

**Guest accounts on the controller.** For web authentication with local accounts, a **lobby ambassador** (account type `lobby-admin`) can create and delete guest accounts and set their password and lifetime. This account can't create WLANs or web authentication policies.

<!-- section: meraki-splash | objectives: 5.5.1 -->
## Guest access on the Meraki dashboard

There is no controller to configure: the splash page is a setting of the SSID, under access control.

**Sponsored guest login.** The administrator enters the allowed **sponsor email domains** and the maximum duration, from 30 minutes to 6 weeks. The guest types the address of a sponsor in one of these domains; the sponsor receives a link, valid for 24 hours. The dashboard checks the **domain only**: anyone with an address in it can approve. To limit sponsors to a few people, use a separate domain.

**Before sign-on**, two settings control what a guest can reach:

| Setting | Effect |
| --- | --- |
| **Captive portal strength**: block all access until sign-on is complete | Only the walled garden can be reached |
| **Captive portal strength**: allow non-HTTP traffic prior to sign-on | Only HTTP is held; the rest passes, HTTPS included |
| **Walled garden** | Addresses and domains open before sign-on |

An external portal must be in the walled garden, or the guest never sees it. Only an HTTP request can be redirected: with the first strength, an HTTPS page is blocked without a redirection. With the second strength on a click-through SSID, the SSID firewall rules don't apply before sign-on either.

**After sign-on**, these rules decide:

- **Duration**: the splash frequency, unless RADIUS returns a Session-Timeout, which has priority. A new frequency doesn't shorten an authorization already given; revoke it on the page of the client.
- **Cloud unreachable**: by default, click-through lets clients in without the page (**Open**), and sign-on admits only those already authorized (**Restricted**).
- **Accounts**: a self-registered account has no access until an administrator or a guest ambassador authorizes it.

**Client addressing.** In **NAT mode**, the access point gives each client an address in 10.0.0.0/8 and translates it to its own; wireless clients of the SSID are isolated from each other. It suits a small guest network, but there is no VLAN tag, and wired hosts remain reachable unless the SSID firewall blocks them. In **bridge mode**, the client is in the VLAN of the SSID. An SSID can also be tunneled to a concentrator, an MX appliance: its traffic then enters the network there, much like with an anchor.

**CWA with ISE** uses the same flow as on the 9800, with four settings: **MAC-based access control**, the RADIUS server with **CoA support**, the splash option **Cisco Identity Services Engine (ISE) Authentication**, and the ISE address in the walled garden. There is no redirect ACL to write. Each access point is a RADIUS client, so ISE must know the addresses of the access points. Some phones contact the portal again after the login: if the SSID firewall denies the local LAN, allow ISE above that rule.

> **Exam trap.** On the ISE side, the usual condition **Guest Flow** isn't supported with Meraki access points: the guest would have to log in again at each roam. The Meraki guide matches the endpoint group **GuestEndpoints** instead.

A sign-on splash page (user name and password) isn't compatible with MAC-based access control or with Enterprise security: use it with an open or passphrase SSID. With this page, the Meraki cloud, not the access point, sends the RADIUS request, so the firewall of the server must permit the cloud. Devices without a browser, such as a console, need a group policy that bypasses the splash page.

<!-- section: key-points -->
## Key points

- CWA: MAC filtering, first Access-Accept with redirect URL and ACL name, login on ISE, CoA, second MAC request.
- On a 9800: authorization list, `mac-filtering`, `aaa-override`, `nac`, CoA client, redirect ACL, HTTP enabled.
- In the redirect ACL, `permit` redirects and `deny` lets pass. ISE and DNS go in `deny` lines.
- Foreign: access points, MAC request, CoA, accounting. Anchor: redirect and guest VLAN.
- `mobility anchor` with an address on the foreign, without one on the anchor. Same names and security; only the VLAN may differ.
- Dashboard: click-through, sponsored, sign-on or ISE; walled garden for what must open before sign-on; sponsors are limited by domain only.
