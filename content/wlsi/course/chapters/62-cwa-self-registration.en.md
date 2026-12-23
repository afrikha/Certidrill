Visitors of a hospital create their own account on a page of ISE, then use the internet. The controller never shows a page and never sees the password. It only holds the visitor in a waiting state, sends the browser to ISE and applies the final decision. This chapter covers central web authentication (CWA): the redirect ACL in local mode and in FlexConnect, the ISE rules for self-registration, and a method to find the broken step. Local web authentication is in chapter 63, and the portals of Cisco Spaces in chapter 53.

<!-- section: two-authorizations | objectives: 6.2.1 -->
## One session, two authorizations

Keep this table in mind: almost every fault breaks one of its lines.

| Moment | Controller to ISE | Rule that matches in ISE | Answer | State on the controller |
| --- | --- | --- | --- | --- |
| Association | MAC address (MAB) | Unknown device | **Access-Accept** with a redirect URL and an ACL name | Web Auth Pending |
| Registration and login | Nothing: the browser talks to ISE on port 8443 | — | — | Web Auth Pending |
| End of login | — | — | **CoA** from ISE to the controller | New layer 2 authentication |
| After the CoA | The same MAC address | **Guest Flow** | Access-Accept with the final access | Run |

The first answer contains these attributes, shown here with a shortened URL:

```text
Access-Accept
  cisco-av-pair = url-redirect-acl=REDIRECT
  cisco-av-pair = url-redirect=https://ise1.example.com:8443/portal/gateway?sessionId=...&action=cwa
```

ISE sends the **name** of the ACL, never its lines. The ACL must already exist on the controller, with exactly the same name.

> **Exam trap.** The client is in Web Auth Pending with a valid IP address. This is the normal state before login, not an error.

<!-- section: controller | objectives: 6.2.1 -->
## The controller side

| Where | Setting | Why |
| --- | --- | --- |
| AAA | `aaa authorization network` list to the ISE group | MAC filtering uses an authorization list |
| AAA | `aaa server radius dynamic-author`, with ISE as client | Accepts the CoA, on UDP port 1700 |
| WLAN | `mac-filtering` with this list; no WPA | Starts the MAB request |
| Policy profile | `aaa-override` | Applies what ISE returns |
| Policy profile | `nac` | Triggers the redirection when a URL and an ACL arrive |
| Global | `ip http server`, or `webauth-http-enable` in the global parameter map | The controller must listen on port 80 to redirect |

```text
WLC-1(config)# aaa authorization network ISE-AUTHZ group ISE-GROUP
WLC-1(config)# aaa server radius dynamic-author
WLC-1(config-locsvr-da-radius)# client 10.20.1.21 server-key ExampleSharedSecret
WLC-1(config-locsvr-da-radius)# exit
WLC-1(config)# wlan VISITORS 21 VISITORS
WLC-1(config-wlan)# no security ft adaptive
WLC-1(config-wlan)# no security wpa
WLC-1(config-wlan)# no security wpa wpa2
WLC-1(config-wlan)# no security wpa wpa2 ciphers aes
WLC-1(config-wlan)# no security wpa akm dot1x
WLC-1(config-wlan)# mac-filtering ISE-AUTHZ
WLC-1(config-wlan)# no shutdown
WLC-1(config-wlan)# exit
WLC-1(config)# wireless profile policy VISITOR-POLICY
WLC-1(config-wireless-policy)# aaa-override
WLC-1(config-wireless-policy)# nac
WLC-1(config-wireless-policy)# vlan 80
WLC-1(config-wireless-policy)# no shutdown
```

Some details are often forgotten:

- **The key of the CoA.** Since 17.4, configure it explicitly. Use the shared secret of the RADIUS server: on ISE, both are the same by default.
- **The policy tag.** The default policy tag maps only WLAN IDs 1 to 16. The WLAN above has ID 21, so it needs a tag of its own.
- **The VLAN.** Set it in the policy profile. Without a VLAN there or from ISE, the guide gives the management VLAN in one place and VLAN 1 in another: neither is for visitors.
- **No RADIUS load balancing.** Cisco's note says that CWA doesn't work if the controller itself balances the requests between several servers (no corrected release is given). Without `load-balance`, the group can keep two ISE nodes, and each one is a CoA client.
- **The service port.** RADIUS and CoA can use it since 17.6.1. The CoA client then needs its VRF: `client 10.20.1.21 vrf Mgmt-intf server-key ExampleSharedSecret`.

**No certificate is needed on the controller.** The browser sees only the certificate of the ISE portal. The controller needs one only if it intercepts HTTPS, which Cisco doesn't recommend: more processor load, and a certificate error anyway.

**With a guest anchor**, the foreign controller sends the MAB request and the accounting. The anchor applies the redirect ACL to the traffic. The ACL must exist on both controllers with the same name. The policy profile of the anchor is the same as the foreign one, with two differences: **Export Anchor** is enabled, and there is no accounting list.

<!-- section: redirect-acl | objectives: 6.2.1 -->
## The redirect ACL

It is a **punt** ACL. It selects the traffic that goes to the processor of the controller to be redirected. It isn't a security ACL.

```text
WLC-1(config)# ip access-list extended REDIRECT
WLC-1(config-ext-nacl)# deny tcp any host 10.20.1.21 eq 8443
WLC-1(config-ext-nacl)# deny tcp host 10.20.1.21 eq 8443 any
WLC-1(config-ext-nacl)# deny udp any any eq domain
WLC-1(config-ext-nacl)# deny udp any eq domain any
WLC-1(config-ext-nacl)# permit tcp any any eq 80
```

| Entry | What it does | What it doesn't do |
| --- | --- | --- |
| `permit` | Sends the packet to the redirection | It doesn't open access |
| `deny` | Leaves the packet alone | It doesn't drop it |

- **ISE on port 8443 only.** Many examples exempt all traffic to ISE. Cisco's note warns that guests could then reach the administration interface of ISE.
- **HTTP only.** An ACL that ends with `permit ip any any` also redirects HTTPS, and the visitor sees certificate errors.
- **Real filtering is elsewhere.** To limit a client before login, Cisco's note advises a restrictive ACL, replaced by a per-user ACL after the login. The same note asks you not to configure an ACL in the policy profile.
- **IPv6.** ISE returns one redirect ACL in an authorization profile, IPv4 or IPv6. For clients with both, the guide recommends a default IPv6 ACL that denies everything.

> **Exam trap.** "The redirect ACL has `deny` for ISE, so guests can't reach the portal" is wrong. The `deny` is what lets them reach it.

<!-- section: flexconnect | objectives: 6.2.1 -->
## CWA with FlexConnect local switching

Guest traffic now leaves at the access point, so the access point needs the ACL. ISE still sends only a name. Put the ACL in the **flex profile** and mark it for central web authentication:

```text
WLC-1(config)# wireless profile flex CLINIC-FLEX
WLC-1(config-wireless-flex-profile)# acl-policy REDIRECT
WLC-1(config-wireless-flex-profile-acl)# central-webauth
```

What changes, and what doesn't:

- **The meaning is inverted on the access point.** With `central-webauth`, the controller converts each `permit` to `deny` and each `deny` to `permit` when it pushes the ACL. Write the ACL once, with the logic of the controller. Don't invert it yourself.
- **No object group.** The inversion isn't done for an ACL that contains an object group. The redirection can then fail.
- **Both directions.** Write the lines to ISE and from ISE. In local mode, the return lines aren't always necessary. Here they are: the ACL ends with an implicit deny.
- **The controller still redirects.** The access point sends the HTTP packets that must be redirected inside CAPWAP, and the controller answers. The HTTP service of the controller is therefore needed here too.
- **The right profile.** The flex profile must be the one of the site tag of the access point.

On the access point, `show ip access-list` shows the inverted entries. That is correct.

To open names instead of addresses before login, link a **URL filter** to the ACL in the flex profile. The access point learns the addresses from the DNS answers. A filter holds up to 20 URLs. Chapter 64 uses it for an application store.

> **Exam trap.** The same SSID works at headquarters (local mode) and shows no portal in a clinic (FlexConnect local switching). ISE sends the same answer to both. Look at the flex profile: ACL absent, or present without `central-webauth`.

<!-- section: ise-rules | objectives: 6.2.1 -->
## What ISE needs

**Authentication rule.** Wireless MAB, internal endpoints, and **If user not found: Continue**. A new visitor's device is unknown. With the default reject, the visitor is refused before any redirect.

**Authorization profile.** Web redirection of type **Centralized Web Auth**, the ACL name `REDIRECT`, and the **self-registered guest portal**.

**Authorization rules**, in this order:

| Order | Condition | Result |
| --- | --- | --- |
| 1 | Use case equals **Guest Flow** | Guest access: internet only |
| 2 | Wireless MAB, SSID of the visitors | Redirect profile |
| 3 | Default | Deny |

The order matters because the first match wins. After the CoA, the client sends the same MAC address. If the redirect rule is first, it matches again, and the visitor returns to the portal in a loop.

**A condition on the SSID.** The controller puts the SSID in the Called-Station-ID attribute, together with the MAC address of the access point. A rule that says "equals VISITORS" never matches. Use **contains**.

**No VLAN change at the end.** Cisco advises against a new VLAN in the final Access-Accept. The controller can apply it: it disassociates the client, which should then send a new DHCP request, and the client details show `Vlan Override after L3 Auth`. But the network can't make every device renew its address reliably, so the result depends on the device. The portal option **VLAN DHCP Release** works for Windows devices only. Give the final rule an ACL, and keep visitors in one VLAN from the start.

<!-- section: self-registration | objectives: 6.2.1 -->
## The self-registration portal

With this portal, the login page has a link to a form. The visitor creates the account; no employee types it. The settings that change the behavior on the wireless side:

| Need | Portal or guest type setting | Effect |
| --- | --- | --- |
| Only people in the building | **Registration code** | The form needs a code shown at the desk |
| Only some organizations | Allowed or blocked **email domains** | The form refuses the other addresses |
| A host confirms each visitor | **Require guests to be approved** | No login before the approval. The request goes to fixed sponsor addresses or to the **person being visited** |
| A real phone number or address | Send the credentials by **SMS** or **email** | The password isn't shown on the screen |
| Access for one day | The **guest type** and the validity of the account | ISE returns the remaining time as a session timeout |
| No password to type | Direct login from the **success page** | A Login button replaces the login page |
| No portal tomorrow | **Register the device automatically**, with a rule on the endpoint group | The MAC address is known: access without the page |

Two of these settings have a consequence for the time before login:

- If the password arrives **by email**, the visitor must be able to read the email without this network, for example over the mobile network. SMS avoids the problem.
- If a sponsor must approve, the client waits in Web Auth Pending. It isn't kept there forever: for CWA, the controller removes the client after **three times the init-state timeout plus five seconds**. With 120 seconds, that is 365 seconds. The visitor then associates again and logs in with the approved account.

For the last line of the table, add a rule above the redirect: endpoint group **GuestEndpoints** gives guest access. The guest type sets the maximum number of devices: at the limit, automatic registration removes the oldest one. A phone that uses a new random MAC address is unknown to this group, and sees the portal again.

> **Exam trap.** "Self-registered" doesn't mean "no account". There is an account, with an owner and an end date. If the requirement is only to accept conditions, the answer is a **hotspot** portal.

<!-- section: troubleshooting | objectives: 6.2.1 -->
## Finding the broken step

Start with the state of the client and the ISE live log. They divide the problem in two.

| Symptom | Likely cause | Check |
| --- | --- | --- |
| Access-Reject for the first MAB | "User not found" isn't set to Continue, or no rule matches the SSID | Live log, Called-Station-ID condition |
| Accept with redirect in ISE, client **not** in Web Auth Pending | `aaa-override` or `nac` missing | `show wireless profile policy detailed` |
| Log message `Redirect ACL Failure` | The name differs, even by one letter | `show ip access-lists` |
| No page, but `http://10.0.0.1` opens the portal | DNS | DNS server given by DHCP |
| No page in both cases | HTTP service, or ACL without `permit` for port 80 | `show ip http server status` |
| Redirected, then a timeout | Port 8443 to ISE is blocked, or the client can't resolve the name of ISE | Capture on the client VLAN |
| Certificate warning on the portal | Certificate of **ISE**, not of the controller | Portal certificate |
| Login accepted, then the portal again | Redirect rule above the Guest Flow rule | Order of the rules |
| Login accepted, nothing changes | CoA: key, port 1700, or ISE not listed as client | CoA in the live log |

**Case.** Visitors at a clinic register, receive the password and log in. ISE shows "authentication passed" for the guest. The phone still has no internet, and there is no second MAB request. The portal, the ACL and DNS work, since the visitor logged in. The rules aren't the cause either: without a second request, ISE had nothing to evaluate. What is missing is the CoA. The clinic was moved to a second ISE node last week, and only the first one is a client under `dynamic-author`.

<!-- section: key-points -->
## Key points

- Two MAB requests: the first gets a redirect, the second, after the CoA, gets the final access.
- Controller: authorization list, MAC filtering, `aaa-override`, `nac`, CoA client with its key, HTTP. No certificate.
- Redirect ACL: `permit` redirects, `deny` lets pass. Same name on ISE. Exempt port 8443 of ISE only.
- FlexConnect local switching: ACL in the flex profile with `central-webauth`; inverted automatically, except with object groups; the controller still redirects.
- ISE: Continue for unknown devices, Guest Flow rule above the redirect rule, "contains" for the SSID, no VLAN change at the end.
- Self-registration: code, approval, SMS or email, guest type, automatic device registration.
