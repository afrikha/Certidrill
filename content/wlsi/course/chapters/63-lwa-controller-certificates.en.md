In central web authentication, the controller only redirects. In local web authentication (LWA), it does much more: it holds the redirect URL, shows the page or points to it, receives the user name and password, and has them checked. For this reason it also needs something that central web authentication doesn't: a certificate that the browsers of the visitors trust. This chapter compares the ways to build LWA, with ISE or with the controller alone, then installs a certificate on a Catalyst 9800 and binds it to the login page. The certificate of the access points (LSC) is in chapter 82.

<!-- section: variants | objectives: 6.2.2 -->
## Three designs for LWA

"Local" describes who runs the exchange, not where the accounts are. Two choices are independent: who shows the page, and who checks the login.

| Design | Page | Accounts | Typical requirement |
| --- | --- | --- | --- |
| LWA with local accounts | Controller | Controller | One site, no server |
| LWA with a RADIUS server | Controller | ISE, by RADIUS | Keep the page of the controller, manage the accounts in ISE |
| External web authentication | Another web server | Controller, or ISE by RADIUS | A branded page on your own server |

In all three designs, the credentials **come back to the controller**. With an external page, the browser sends the form to the virtual IP address of the controller. This is the difference from central web authentication:

| | LWA with ISE | CWA with ISE |
| --- | --- | --- |
| Redirect URL and ACL | Configured on the controller | Sent by ISE |
| Order | IP address, page, then a RADIUS request with the **user name** | RADIUS request with the **MAC address**, IP address, then the page |
| WLAN setting | `security web-auth` | `mac-filtering` |
| Method list | `aaa authentication login` | `aaa authorization network` |
| CoA to end the login | Not needed | Required |
| Certificate on the controller | **Yes**, for the login page | No |

> **Exam trap.** An ISE live log with the user name `visitor7` and no MAB before it is LWA. A live log that starts with a MAC address and a redirect is CWA. The answer to a question about a missing CoA or a missing redirect ACL from ISE depends on this first reading.

<!-- section: lwa-ise | objectives: 6.2.2 -->
## LWA with accounts in ISE

The page is on the controller. ISE only answers yes or no.

```text
WLC-1(config)# aaa authentication login WEB-ISE group ISE-GROUP
WLC-1(config)# aaa authorization network WEB-AUTHZ group ISE-GROUP
WLC-1(config)# parameter-map type webauth global
WLC-1(config-params-parameter-map)# type webauth
WLC-1(config-params-parameter-map)# virtual-ip ipv4 192.0.2.1
WLC-1(config-params-parameter-map)# exit
WLC-1(config)# wlan HOTEL 31 HOTEL
WLC-1(config-wlan)# no security ft adaptive
WLC-1(config-wlan)# no security wpa
WLC-1(config-wlan)# no security wpa wpa2
WLC-1(config-wlan)# no security wpa wpa2 ciphers aes
WLC-1(config-wlan)# no security wpa akm dot1x
WLC-1(config-wlan)# security web-auth
WLC-1(config-wlan)# security web-auth authentication-list WEB-ISE
WLC-1(config-wlan)# security web-auth parameter-map global
WLC-1(config-wlan)# no shutdown
```

| Point | Rule |
| --- | --- |
| Type of the list | `login`. A `dot1x` list isn't used for a web page |
| Local accounts | The list points to `local`, and `aaa authorization network default local` must exist. Each guest user has a maximum of simultaneous logins: 0 to 64, and 0 means no limit |
| ISE | The controller is a network device; a policy set matches these requests, and a rule returns Access-Accept |
| Wrong password | ISE sends Access-Reject, and the client doesn't reach **Run** |
| No parameter map on the WLAN | The global one applies |

Only the **global** parameter map holds the virtual IP address, the certificate, the interception of HTTPS and the watch list. A named map is for what changes between WLANs: the type, the external URL, the custom pages, the sleeping client timer.

Three settings of a parameter map are easy to misread:

- **Sleeping client.** The controller remembers a client that has logged in, so that it doesn't see the page at each return. The timer is 720 minutes by default (10 to 43,200) and starts when the client leaves, for example at the idle timeout. It doesn't work with central web authentication. A device that copies the MAC address can be accepted by mistake.
- **Consent after 802.1X or MAB.** By default, the consent policy **replaces** the policies already received. The VLAN of ISE is lost, and the client can be disconnected. `consent activation-mode merge` keeps both.
- **`redirect on-success`.** The address must begin with its protocol, for example `https://`.

The client details show both the method and the state:

```text
WLC-1# show wireless client mac-address 0011.2233.4455 detail
...
Client Username : visitor7
Last Policy Manager State : Webauth Pending
Policy Manager State: Run
Webauth State : Authz
Webauth Method : Webauth
```

<!-- section: external | objectives: 6.2.2 -->
## An external page

```text
WLC-1(config)# parameter-map type webauth HOTEL-PAGE
WLC-1(config-params-parameter-map)# type webauth
WLC-1(config-params-parameter-map)# redirect for-login https://portal.example.com/login.html
WLC-1(config-params-parameter-map)# redirect portal ipv4 198.51.100.20
WLC-1(config-params-parameter-map)# redirect append wlan-ssid tag ssid
WLC-1(config-params-parameter-map)# redirect append client-mac tag client_mac
```

- `redirect portal ipv4` does two jobs. It names the portal, and the controller **creates the ACLs** that open this address before login: DNS, DHCP, HTTP and HTTPS to the portal. You don't write one.
- With **several portal addresses, or another port** such as 8443, this isn't enough: only one address can be set here. Use a **URL filter**, or a pre-authentication ACL on the WLAN (`ip access-group web`) with rules in both directions.
- The fonts, images and scripts of the page must be on the portal itself. A file on another server is blocked before login.
- The page must send the login back to the **virtual IP address**, in the form that the controller expects: the user name, the password and the field `buttonClicked` with the value 4. A page that keeps the login for itself never opens the network.
- After a change of the redirect URL, disable the WLAN and enable it again. Before that, the old address is still used.

In FlexConnect, the site tag must not be a local site, and the policy profile decides the switching. For local switching, the ACL and the optional URL filter go in the flex profile.

<!-- section: http-https | objectives: 6.2.2, 6.2.4 -->
## HTTP, HTTPS and the page

The web server of the controller serves two purposes: the administration interface and the web authentication. A hardening task often turns off the first and breaks the second.

| Need | Setting |
| --- | --- |
| Redirect visitors, without HTTP for administrators | `no ip http server`, and `webauth-http-enable` in the global parameter map |
| Login page in HTTPS | `ip http secure-server` |
| Administration in HTTPS, login page in HTTP, with `ip http server` | `secure-webauth-disable` in the global parameter map |
| The same, with `no ip http server` | `webauth-http-enable` **and** `secure-webauth-disable` |
| Redirect visitors who open an HTTPS address | `intercept-https-enable`: possible, not recommended |

When HTTPS is active, the login page always uses it, even if the visitor opened an HTTP address, unless `secure-webauth-disable` is set. The certificate then becomes visible to every visitor.

> **Exam trap.** After an audit, someone enters `no ip http server`, and the login page of the visitors no longer appears. The answer isn't to restore HTTP for everybody. `webauth-http-enable` opens it for web authentication only.

<!-- section: which-certificate | objectives: 6.2.4 -->
## Which certificate for which service

A **trustpoint** is the container of a certificate and its key. Each service of the controller chooses its own.

| Service | Set with | Without a choice |
| --- | --- | --- |
| Web administration | `ip http secure-trustpoint` | Self-signed certificate |
| Login page of web authentication | `trustpoint` in the global parameter map | Self-signed certificate |
| Join of the access points | `wireless management trustpoint` | Physical controller: the factory certificate (MIC). 9800-CL: a self-signed certificate that must be generated (Day 0 wizard, web interface or script) |
| Local EAP | `pki-trustpoint` in the EAP profile | — |

These choices are independent. A new certificate for the login page doesn't change how the access points join. `show wireless management trustpoint` shows the certificate of the join only: it says nothing about a warning in the browser of a visitor.

A self-signed certificate encrypts, but no authority signed it. The browser shows a warning, and visitors learn to ignore warnings. For visitors, use a **public** authority: you can't install your own root on their phones. For the administrators only, an internal authority is enough.

<!-- section: enroll | objectives: 6.2.4 -->
## Getting a certificate on the controller

| Method | Where the key is created | Choose it when |
| --- | --- | --- |
| **CSR on the controller** | On the controller | The private key must not travel |
| **PKCS#12 file** (`.pfx`) | On a computer, with OpenSSL | The certificate exists already, or must go on several devices |
| **SCEP**, with `enrollment url` in the trustpoint | On the controller | An internal authority offers a SCEP server |

The first method, with a root and one intermediate authority:

```text
WLC-1(config)# crypto pki trustpoint ROOT-CA
WLC-1(ca-trustpoint)# enrollment terminal
WLC-1(ca-trustpoint)# chain-validation stop
WLC-1(ca-trustpoint)# revocation-check none
WLC-1(ca-trustpoint)# exit
WLC-1(config)# crypto key generate rsa general-keys label WEB-KEY exportable
WLC-1(config)# crypto pki trustpoint WEB-CERT
WLC-1(ca-trustpoint)# enrollment terminal pem
WLC-1(ca-trustpoint)# subject-name CN=guest.example.com, O=Example Corp
WLC-1(ca-trustpoint)# subject-alt-name guest.example.com
WLC-1(ca-trustpoint)# rsakeypair WEB-KEY
WLC-1(ca-trustpoint)# revocation-check none
WLC-1(ca-trustpoint)# chain-validation continue ROOT-CA
WLC-1(ca-trustpoint)# exit
WLC-1(config)# crypto pki enroll WEB-CERT
WLC-1(config)# crypto pki authenticate ROOT-CA
WLC-1(config)# crypto pki authenticate WEB-CERT
WLC-1(config)# crypto pki import WEB-CERT certificate
```

| Command | What you paste or get |
| --- | --- |
| `crypto pki enroll WEB-CERT` | Get the request (CSR) to send to the authority |
| `crypto pki authenticate ROOT-CA` | Paste the **root** certificate |
| `crypto pki authenticate WEB-CERT` | Paste the **intermediate** certificate, the one that signs yours |
| `crypto pki import WEB-CERT certificate` | Paste **your** signed certificate |

The request comes first in Cisco's procedure: the authority can then send its own certificates with the answer. With SCEP, the order is different: authenticate the authority, then enroll. Each further intermediate authority needs one more trustpoint.

- **Names.** Chrome wants the name of the page in the alternative names (SAN), not only in the common name. The controller can add them to a request since 17.8.1; before, make the key and the request on a computer. Wildcard names are supported.
- **Web interface.** With TACACS+ command authorization, a request made in the web interface can hang. The command line isn't affected.

With a file, one command does everything:

```text
WLC-1(config)# crypto pki import WEB-CERT pkcs12 bootflash:guest.pfx password ExamplePassword1
```

If the import fails with **bad HMAC**, look at the password: characters such as `*`, `^`, `+` or brackets aren't accepted. If the message says that the CA certificate isn't found, the file doesn't contain the chain: build it again with the intermediate and root certificates.

<!-- section: bind | objectives: 6.2.4 -->
## Binding it to the login page

```text
WLC-1(config)# parameter-map type webauth global
WLC-1(config-params-parameter-map)# trustpoint WEB-CERT
WLC-1(config-params-parameter-map)# virtual-ip ipv4 192.0.2.1 virtual-host guest.example.com
WLC-1(config-params-parameter-map)# exit
WLC-1(config)# no ip http secure-server
WLC-1(config)# ip http secure-server
```

Three names must agree: the `virtual-host`, the name in the certificate, and the DNS record that visitors resolve, which gives the **virtual IP address** and not the management address. Use another name than the one of the administration interface.

The restart of the web service is part of the procedure. Until then, the controller can still present the old certificate. It also interrupts the administration page, so plan it. Cisco's notes don't name the same service: one restarts `ip http server` for the login page and `ip http secure-server` for the administration, another restarts HTTPS for both. If the HTTP service is on, restart it too.

On a high availability pair, the certificates are copied to the standby controller, even if the key isn't exportable. You don't install them twice. A controller outside the pair needs its own certificate.

<!-- section: diagnose | objectives: 6.2.2, 6.2.4 -->
## Reading the symptom

| Symptom | Cause |
| --- | --- |
| Warning: unknown authority | Self-signed certificate: no `trustpoint` in the global map, or no restart |
| Warning: the name doesn't match | No `virtual-host`, or a name that differs from the certificate |
| Page doesn't open after the redirect to a name | DNS doesn't give the virtual IP address |
| No redirect at all | HTTP off without `webauth-http-enable`, or DNS |
| Page opens, every login fails | Wrong list type, or no policy in ISE for these requests |
| External page without images | Files on another server |
| External page opens, login does nothing | The form doesn't go back to the virtual IP address |

**Case.** A hotel buys a certificate for `guest.example.com`. The administrator enters `ip http secure-trustpoint WEB-CERT`. The administration page now shows the new certificate, and guests still get the warning. The certificate is good, but it is bound to the wrong service. The login page takes its trustpoint from the global parameter map, and `show parameter-map type webauth global` shows it.

<!-- section: key-points -->
## Key points

- LWA: the controller receives the credentials, whoever shows the page. `login` list, `security web-auth`, no CoA.
- `redirect portal` opens one portal address; for several, use a URL filter.
- `webauth-http-enable` gives HTTP to web authentication without giving it to administrators.
- Each service has its own trustpoint: administration, login page, AP join, local EAP.
- CSR on the controller, PKCS#12 file or SCEP. Authenticate the authorities before you import your certificate. The name must be in the SAN.
- `virtual-host` = name in the certificate = DNS record of the virtual IP address; then restart HTTPS.
