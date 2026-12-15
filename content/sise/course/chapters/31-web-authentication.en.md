Topic 3.1 covers web authentication: giving a browser-based login to devices that have no 802.1X supplicant, such as guest laptops and phones. The exam contrasts **central web authentication (CWA)**, where ISE hosts the portal and the switch or wireless controller only redirects, with **local web authentication (LWA)**, where the network device runs the login exchange, and asks about the redirect ACL, the authorization rules, the CoA that ends the flow, and the switch commands that make redirection work. Guest portal types and guest accounts are chapter 32; portal pages and sponsors are chapter 33.

<!-- section: webauth-options | objectives: 3.1.1 -->
## Web authentication options

| Option | Who shows the login page | Who sends RADIUS for the credentials | ISE portals | Typical use |
| --- | --- | --- | --- | --- |
| Central WebAuth (CWA) | ISE PSN | ISE itself (portal); the device only sends MAB | All guest portals (Hotspot, Self-Registered, Sponsored) | The default design for wired and wireless guests |
| Local WebAuth (LWA) | The switch or controller redirects to an ISE credentialed portal (or serves its own page) | The switch or controller, after the portal posts the credentials back to it | Credentialed portals only | Devices or designs that must authenticate the web user at the NAD |
| Device Registration WebAuth (DRW) | ISE Hotspot portal | ISE (MAB after registration) | Hotspot only | Accept-the-terms access without credentials |
| Switch native web authentication | The switch's internal or custom pages | The switch | None (ISE is only the RADIUS server) | Small sites, fallback when MAB fails |

Native switch web authentication on a Catalyst 9300 has three types: `webauth` (credentials), `consent` (accept a banner, no credentials, also called web-passthrough), and `webconsent` (a combination of the two). External web authentication, where the switch redirects the client to another web server for the login page, is not supported by the switch's own web authentication; that need is met by CWA.

> **Exam trap.** LWA works only with **credentialed** ISE portals (Sponsored-Guest and Self-Registered), because the NAD must receive a user name and password to send in its own RADIUS request. A Hotspot portal has no credentials to post back, so it is CWA or DRW only.

<!-- section: cwa-flow | objectives: 3.1.1 -->
## The central web authentication flow

CWA is built on MAB. The endpoint has no supplicant, so the switch or controller sends its MAC address to ISE:

1. The NAD sends a MAB request. The MAB authentication rule uses Internal Endpoints with **If user not found: Continue**, so an unknown MAC goes on to authorization.
2. An authorization rule for unknown MAB endpoints returns a **restricted profile**: Access-Accept with a web redirection (Centralized Web Auth to a chosen portal) and a redirect ACL name, often with a DACL that allows only DHCP, DNS and the ISE PSN.
3. The NAD applies the redirect. When the browser opens an HTTP page, the NAD answers with a redirect to `https://<PSN FQDN>:8443/guestportal/gateway?sessionId=...&portal=...&action=cwa`. The session ID in the URL ties the browser to the RADIUS session.
4. The guest logs in (or accepts the AUP) on the PSN. Port 8443 is the default portal port; any port from 8000 to 8999 can be set per portal.
5. ISE sends a **CoA** (reauthenticate) to the NAD. The NAD sends a new MAB request for the same session.
6. This time ISE knows the session came from a guest login: the request matches a rule with **Guest_Flow** (NetworkAccess UseCase equals Guest Flow), or a rule on the guest's identity group or the GuestEndpoints endpoint group, and returns the final access.

If the final profile changes the VLAN, the portal can release and renew the client IP address (VLAN DHCP Release) so the endpoint gets an address in the new subnet. The ISE 3.5 guide limits it to Windows devices, says it does not work on mobile devices (the guest must renew the address manually), and ties the release and renew to Internet Explorer, a browser Microsoft has retired. For mobile users Cisco recommends returning an ACL rather than changing the VLAN after the portal.

| Authorization rule (top to bottom) | Condition | Result |
| --- | --- | --- |
| Guest final access | Guest_Flow, or GuestEndpoints, or the guest identity group | PermitAccess, guest DACL or VLAN, Guest SGT |
| Redirect unknown endpoints | Wired_MAB or Wireless_MAB (endpoint not yet authorized) | Profile with Centralized Web Auth redirect and redirect ACL |
| Default | none | DenyAccess |

> **Exam trap.** If the redirect rule is above the final-access rule, or the final rule's condition never matches after the CoA, the guest logs in successfully and is redirected to the portal again. Check the rule order and the Live Log of the second MAB request: it must hit the guest rule.

A known issue: if the browser opens several tabs during redirection, ISE redirects every tab and cannot authorize the session; the user must close all but one.

<!-- section: switch-cwa | objectives: 3.1.1 -->
## Switch configuration for CWA

On a Catalyst switch the port already runs MAB (chapter 25). CWA adds a redirect ACL, the HTTP server that performs the redirect, CoA, and device tracking so the switch knows the client's IP address.

```text
SW1(config)# ip access-list extended REDIRECT-ACL
SW1(config-ext-nacl)# deny ip any host 10.10.1.21
SW1(config-ext-nacl)# deny udp any any eq domain
SW1(config-ext-nacl)# permit tcp any any eq www
SW1(config-ext-nacl)# exit
SW1(config)# ip http server
SW1(config)# aaa server radius dynamic-author
SW1(config-locsvr-da-radius)# client 10.10.1.21 server-key Rad1usK3y
SW1(config-locsvr-da-radius)# exit
SW1(config)# radius-server vsa send authentication
SW1(config)# interface GigabitEthernet1/0/10
SW1(config-if)# device-tracking
```

| Element | Why |
| --- | --- |
| Redirect ACL (name sent by ISE as `url-redirect-acl`) | Selects which traffic is redirected; it must exist on the switch with exactly that name |
| `permit` in the redirect ACL | The packet is sent to the CPU and redirected |
| `deny` in the redirect ACL | The packet is not redirected and is forwarded (to the DACL or port ACL); it is **not** dropped |
| Neither permit nor deny | Processed by the next DACL; with no DACL, the implicit deny drops it |
| `ip http server` | The switch must listen on HTTP to intercept and redirect |
| No HTTPS redirect | The Catalyst 9300 guide states that HTTPS traffic interception for the CWA redirect is not supported, so the redirect ACL permits TCP 80 only; an old Cisco tech note that also permits 443 and enables `ip http secure-server` predates this statement. `ip http secure-server` is needed for switch LWA (below), not for the CWA redirect |
| `aaa server radius dynamic-author` | Accepts the CoA that ends the flow (UDP 1700 for Cisco devices) |
| `radius-server vsa send authentication` | Lets the switch process the cisco-av-pair attributes (url-redirect, url-redirect-acl) |
| `device-tracking` | SISF device tracking, a prerequisite for web authentication; disabled by default |

The deny for the PSN prevents a redirect loop when the browser reaches the portal itself; the deny for DNS lets name resolution pass untouched. Access control is the job of the DACL in the same profile: deny entries in the redirect ACL do not block traffic.

The session then shows the redirect (layout of `show authentication sessions interface` on a Catalyst switch):

```text
SW1# show authentication sessions interface GigabitEthernet1/0/10
            Interface:  GigabitEthernet1/0/10
          MAC Address:  0050.56a1.2b3c
           IP Address:  192.168.33.201
            User-Name:  00-50-56-A1-2B-3C
               Status:  Authz Success
               Domain:  DATA
        Authorized By:  Authentication Server
              ACS ACL:  xACSACLx-IP-GUEST-PRE-AUTH-51519b43
     URL Redirect ACL:  REDIRECT-ACL
         URL Redirect:  https://ise1.example.com:8443/guestportal/gateway?
                        sessionId=C0A82102000002D8489E0E84&portal=7d4d5c40&action=cwa
    Common Session ID:  C0A82102000002D8489E0E84
Runnable methods list:
       Method   State
       mab      Authc Success
```

MAB shows **Authc Success** and **Authz Success** even though the MAC was unknown: ISE accepted the request with a restricted, redirecting profile. That is normal for CWA.

> **Exam tip.** Most broken CWA designs fail at one of four points: the redirect ACL name differs between ISE and the switch, `ip http server` is missing, the client cannot resolve the PSN FQDN in the redirect URL (use the Static IP/Host Name/FQDN option or fix DNS), or CoA is not accepted. The first three leave the user without a portal; the last leaves the user on the portal after a successful login.

<!-- section: wireless-cwa | objectives: 3.1.1 -->
## CWA on a Catalyst 9800 wireless controller

On Cisco 9800 Series Wireless Controllers the same flow applies, configured in the GUI:

- The ISE RADIUS server is defined with **Support for CoA** enabled and a CoA server key, its server group is used by an authorization method list, and an accounting method list is optional.
- The guest WLAN has WPA security removed and uses only **MAC Filtering** with the authorization list, so the controller sends MAB to ISE.
- The policy profile enables **AAA Override** and **NAC State** (RADIUS NAC), which let the controller apply the redirect URL and ACL that ISE returns and accept CoA.
- The redirect ACL on the controller denies traffic to the ISE PSNs (ideally only port 8443) and DNS, and permits TCP port 80. For a redirect ACL, deny means "do not redirect" and permit means "redirect". Ending with a permit of all IP also redirects HTTPS, which produces certificate warnings because the controller presents its own certificate.
- HTTP must be enabled for redirection (`ip http server` globally or the web-auth HTTP option in the parameter map). HTTPS interception is possible but not recommended: it loads the controller CPU and still produces certificate errors.
- In FlexConnect local switching, the ACL is pushed to the APs as a policy ACL with the Central Web Auth option.

On ISE, the predefined **Cisco_WebAuth** profile and the default policy rule **Wi-Fi_Redirect_to_Guest_Login** (Wireless_MAB to Cisco_WebAuth) give the redirect; the redirect ACL name in the profile must be the controller ACL name.

<!-- section: local-webauth | objectives: 3.1.1 -->
## Local web authentication

**LWA on a wireless controller.** The controller redirects the browser to the ISE credentialed portal; after the AUP and optional password change, the portal makes the browser POST the credentials back to the controller, which authenticates the guest with a RADIUS request to ISE and then sends the browser to its original URL.

**LWA on a switch with an ISE portal.** A `login.html` file containing an HTML redirect to the ISE portal is uploaded to the switch and set as the login page; the portal posts the credentials back to the switch over HTTPS (so the switch needs `ip http secure-server`), and the switch authenticates them with ISE. The portal's authentication source and the identity source sequence used by the authentication policy must contain the same identity stores. In the authorization rule, the profile with **Web Authentication (Local Web Auth)** returns `priv-lvl=15` together with a DACL.

**Native switch web authentication** is configured with IBNS 2.0 (chapter 24) and a parameter map:

```text
SW1(config)# parameter-map type webauth WEBAUTH-FALLBACK
SW1(config-params-parameter-map)# type webauth
SW1(config-params-parameter-map)# exit
SW1(config)# ip admission max-login-attempts 3
```

The control policy then uses `authenticate using webauth parameter-map WEBAUTH-FALLBACK priority 30` after MAB fails. The global parameter map (`parameter-map type webauth global`) holds settings such as the virtual IP and the watch list; custom pages are loaded with `custom-page login device flash:login_page.htm` and the matching success, failure and login expired pages. `ip admission max-login-attempts` defaults to 5. Web authentication runs on access ports only, not on trunk ports, dynamic trunk ports or EtherChannel member ports; it can be configured on a Layer 2 EtherChannel interface, which applies it to all members. It cannot be combined with NEAT on the same port, and it requires SISF device tracking.

| Decision | CWA | LWA |
| --- | --- | --- |
| Portal and its certificate | ISE PSN | ISE portal (credentialed) or NAD pages |
| RADIUS for the web credentials | Not sent by the NAD; MAB plus CoA | Sent by the NAD |
| Required on the NAD | Redirect ACL, CoA, HTTP server | Login page or redirect to ISE, HTTPS server, RADIUS |
| Hotspot portal, Client Provisioning (posture) in the guest flow | Supported | Not supported |

<!-- section: troubleshooting-webauth | objectives: 3.1.1 -->
## Troubleshooting

| Symptom | Likely cause |
| --- | --- |
| No redirect, browser times out | Redirect ACL missing on the NAD or HTTP server not enabled; client has no IP (device tracking, DHCP) |
| Redirect to a name the client cannot reach | PSN FQDN not in DNS for clients; Static IP/Host Name/FQDN not set |
| Certificate warning on every site | HTTPS is being redirected on a wireless controller (redirect ACL ending with permit ip any any, or HTTPS interception enabled) |
| Login succeeds, portal reappears | CoA not accepted, or the post-login rule is below the redirect rule |
| Live Log shows DenyAccess for the first MAB | MAB rule set to Reject on user not found |

<!-- section: key-points -->
## Key points

- CWA: MAB, unknown endpoint continues, redirect profile (url-redirect and url-redirect-acl), portal on the PSN (default port 8443), CoA reauthenticate, second MAB hits the Guest_Flow or guest group rule.
- LWA: the NAD authenticates the web credentials; credentialed portals only; `priv-lvl=15` with a DACL in the ISE profile.
- DRW: Hotspot only, registers the endpoint in an endpoint identity group, no credentials.
- Redirect ACL: permit means redirect, deny means do not redirect (not drop); the name must match the NAD exactly.
- Switch: `ip http server`, `aaa server radius dynamic-author`, `radius-server vsa send authentication`, device tracking; no HTTPS interception for CWA on Catalyst 9300.
- 9800: MAC Filtering on the WLAN, AAA Override and NAC State in the policy profile, CoA support on the RADIUS server, redirect only port 80.
- Native switch types: webauth, consent, webconsent; access ports or a Layer 2 EtherChannel interface, never member ports; `ip admission max-login-attempts` default 5.
