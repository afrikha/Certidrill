The SSID is correct, the RADIUS server answers, and one laptop still refuses to connect. The missing piece is then on the client: its radio, its saved profile, the certificate that it trusts or the MAC address that it presents. Topic 5.3 asks you to configure client connectivity in different operating systems. This chapter covers Windows, Apple devices, Android and Linux, seen from the wireless side. Chapter 51 describes the EAP methods and the RADIUS server, and chapter 52 describes PSK, SAE, OWE and protected management frames (PMF).

<!-- section: what-a-client-needs | objectives: 5.3.1 -->
## What every client needs

Whatever the operating system, a client profile answers the same questions.

| Item | What must match | If it doesn't |
| --- | --- | --- |
| Radio | Band and Wi-Fi generation of the SSID | The SSID isn't in the list, for example 6 GHz only with a 5 GHz adapter |
| SSID name | Exact name, case-sensitive; "hidden" must be stated in the profile | The client never tries to join |
| Security type | WPA2 or WPA3, Personal or Enterprise, OWE; PMF | The SSID is visible, but association or authentication fails |
| Credential | Passphrase, user name and password, or client certificate | Rejected during SAE, the 4-way handshake or EAP |
| Trust | CA certificate and name of the RADIUS server | EAP stops before the credential is sent, or the user gets a prompt |
| MAC address | Hardware or random address, if a rule uses it | MAC filtering fails, or the client looks new |

The trust row exists only with 802.1X.

**The client side of certificates.** With PEAP, the client needs no certificate of its own, but it must trust the certificate of the RADIUS server. With EAP-TLS, it needs both: trust in the server, and its own certificate with the private key. The check of the server has two parts:

1. **The issuer**: the server certificate chains to a CA that the profile names.
2. **The name**: the name in the certificate is one that the profile expects.

If the name isn't checked, any server with a certificate from the same CA is accepted. With a public CA, that is a large group.

> **Exam trap.** "Turn off server validation" makes the connection work and is the wrong answer. Microsoft warns that users may then connect to a rogue network without knowing it. The fix is to install the CA certificate and to enter the server name.

<!-- section: windows | objectives: 5.3.1 -->
## Windows

Windows stores each network as a WLAN profile. An administrator can create it by hand, by Group Policy, by mobile device management, or by importing an XML file.

```powershell
netsh wlan show drivers
netsh wlan show profiles
netsh wlan export profile name="CORP" folder="C:\WiFiProfiles"
netsh wlan add profile filename="C:\WiFiProfiles\Wi-Fi-CORP.xml" user=all
netsh wlan connect name="CORP"
netsh wlan show wlanreport
```

- `show drivers` tells what the adapter supports: **Radio types supported** (802.11ax, 802.11be) and the list of authentications and ciphers, where WPA3 must appear.
- `export profile` and `add profile` move a profile from one computer to another. With `key=clear`, the exported file shows the passphrase in clear text.
- `show wlanreport` generates a report of recent wireless sessions, with the reasons for the disconnections.
- `set profileparameter name="CORP"` changes one value of a saved profile: `nonBroadcast=yes` for a hidden SSID, `randomization=daily` for a random MAC address that changes every day.
- `add filter permission=block ssid="GUEST" networktype=infrastructure` forbids one SSID, even if the user selects it.

For a manual 802.1X profile, choose the Enterprise security type, then the EAP method and its settings. These settings decide most cases:

| Setting | Effect |
| --- | --- |
| **Verify the server's identity by validating the certificate** | Turns server validation on |
| **Connect to these servers** | Names accepted for the RADIUS server, separated by `;`, or a regular expression with at least one `*`, such as `nps.*\.example\.com`; if empty, only the CA is checked |
| **Trusted Root Certification Authorities** | The CA or CAs accepted for this profile |
| **Don't ask user to authorize new servers or trusted CAs** | An unknown server fails without a prompt |
| **Specify authentication mode** | User, computer, or user or computer authentication |
| **Enable identity privacy** | Hides the user name sent before the tunnel; with an empty value, only `@example.com` is sent |
| **Automatically use my Windows logon name and password** | Sends the account of the Windows session; clear it on a computer outside the domain |

**Computer authentication** connects the machine before anyone signs in, so that a new user can reach the domain. With user authentication only, the network comes up after sign-in.

Two changes explain many tickets after an upgrade:

- **Windows 11 is stricter on server trust.** Windows 10 could sometimes accept a server because its root CA was in the Windows store. Windows 11 also wants the thumbprint of the trusted root certificate (or of the server certificate) in the profile. PEAP or EAP-TLS that fails on every Windows 11 computer, with the same profile as before, points to that setting.
- **Credential Guard blocks single sign-on with MS-CHAPv2.** PEAP-MSCHAPv2 can't use the Windows password silently, so the user is asked for credentials. Microsoft recommends certificates (EAP-TLS or PEAP-TLS), which Credential Guard doesn't block.

> **Exam trap.** The two symptoms look alike, but the evidence differs. A certificate that isn't trusted stops EAP before the password is used. With Credential Guard, authentication succeeds when the user types the password; only the automatic sign-in is lost.

<!-- section: apple | objectives: 5.3.1 -->
## iPhone, iPad and Mac

Apple devices support WPA2 and WPA3, Personal and Enterprise, and EAP-TLS, EAP-TTLS, PEAP and EAP-FAST among others. OWE needs iOS 16, iPadOS 16.1 or macOS 13, and a recent enough model.

**Trust is given for a purpose.** A certificate from a well-known CA isn't enough: the certificate must also be trusted for the RADIUS service. There are two ways:

- The user joins the network and accepts the certificate that is shown.
- A **configuration profile** contains the trust, and nobody is asked. It lists **trusted certificates** (the connection is pinned to them), or **trusted server certificate names**, where a wildcard such as `*.example.com` is accepted.

With names, a second RADIUS server or a renewed certificate works without a new profile. With a pinned server certificate, a renewal requires a new profile first.

On a Mac, the profile also sets the 802.1X mode:

| Mode | Who authenticates |
| --- | --- |
| User | The user, after login, from the Wi-Fi menu |
| System | The computer, before login, usually with its certificate |
| System+User | The computer before login, then the user from the Wi-Fi menu |
| Login Window | The user, with the name and password typed at the login window |

All these modes except User require a device management service. Login Window mode passes the password only when the login window first appears. If the idle session expires on the controller while the Mac sleeps, the user must log out or restart.

**Private Wi-Fi address.** An Apple device uses a different MAC address for each network. Since iOS 18, iPadOS 18 and macOS 15, the user chooses between three values:

| Setting | Behavior | Default for a new network |
| --- | --- | --- |
| **Off** | Hardware MAC address | No |
| **Fixed** | One private address for this network, no rotation | With WPA2 or stronger security |
| **Rotating** | A new private address every two weeks | With weak or no security |

A Fixed address still changes if the user resets the network settings, or forgets the network and joins it again more than 24 hours later. On a network known before the upgrade to macOS 15, a Mac that is refused with its private address returns at once to the hardware address.

**One SSID for all bands.** If the 6 GHz band has its own SSID, an Apple device reports a network with limited compatibility and proposes the 5 GHz one. Apple recommends the same name in all bands.

<!-- section: android | objectives: 5.3.1 -->
## Android

Menus vary with the manufacturer, but an 802.1X network has the same fields: EAP method, phase 2 authentication, CA certificate, domain, identity and password.

- **CA certificate**: **Use system certificates** if a public CA signed the RADIUS certificate. For a private CA, install its certificate first, then select it.
- **Domain**: it must match the name in the server certificate.
- **Identity**: the user name. Some manufacturers expect it in the anonymous identity field.

From Android 11 QPR1, server validation is required for WPA2-Enterprise with PEAP. The old choice that skipped validation is gone. A user with a correct password therefore fails if the CA isn't trusted or if the domain doesn't match.

A case: a clinic has a private CA. PEAP fails on its new Android phones only, and the RADIUS server records no wrong password. The old phones had been set to skip validation. The lasting solution is to deliver the CA certificate, the domain and the SSID through mobile device management.

Android 10 and later also present a **randomized MAC address** by default. The user finds it in the settings of the network, and a management profile can impose the device MAC address when a rule needs it. By default, the random address is persistent: each network has its own, and it stays the same until a factory reset, even if the user forgets the network.

<!-- section: linux | objectives: 5.3.1 -->
## Linux

Many distributions use NetworkManager, whose command line is `nmcli`. A network with a passphrase takes one command; an 802.1X network needs a profile.

```bash
nmcli device wifi list
nmcli device wifi connect CORP-PSK --ask
nmcli connection add type wifi ifname wlan0 con-name CORP \
  802-11-wireless.ssid CORP \
  802-11-wireless-security.key-mgmt wpa-eap \
  802-1x.eap tls \
  802-1x.identity laptop7@example.com \
  802-1x.ca-cert /etc/pki/corp/ca.crt \
  802-1x.domain-suffix-match radius.example.com \
  802-1x.client-cert /etc/pki/corp/client.crt \
  802-1x.private-key /etc/pki/corp/client.key \
  802-1x.private-key-password ExampleKeyPass
nmcli connection up CORP
```

| Property | Question answered |
| --- | --- |
| `key-mgmt` | Security type: `wpa-psk`, `sae`, `owe`, `wpa-eap` (WPA2 and WPA3 Enterprise), `wpa-eap-suite-b-192` |
| `802-1x.ca-cert`, `802-1x.domain-suffix-match` | Trust: which CA, and which server name |
| `802-1x.client-cert`, `802-1x.private-key` | Client certificate, for EAP-TLS |
| `802-11-wireless-security.pmf` | Protected management frames: `disable`, `optional` or `required` |
| `802-11-wireless.bssid`, `band`, `channel` | Limits to one access point radio, band or channel; leave them empty for a client that moves |

A value in `bssid` prevents roaming. `802-1x.domain-suffix-match` is compared with the end of the server name, and `;` separates several values.

For PEAP, the last lines become `802-1x.eap peap`, `802-1x.phase2-auth mschapv2` and `802-1x.identity`, plus a password. If `ca-cert` is absent, the profile names no CA: the server isn't tied to yours.

Linux also applies a **regulatory domain**. `iw reg get` shows the country in use. If automatic detection fails, the setting can be wrong for the country; on Red Hat Enterprise Linux, the administrator can set the country code.

<!-- section: random-mac | objectives: 5.3.1 -->
## Random MAC addresses seen from the network

A random address is a **locally administered address**: the second least significant bit of the first byte is 1. In hexadecimal, the second digit is then 2, 6, A or E. `da:41:7f:10:22:9c` is locally administered; `d8:41:7f:10:22:9c` isn't.

| Network function | Effect of a random address |
| --- | --- |
| MAC filtering, MAC-based RADIUS rules | The registered address no longer matches |
| Guest "remember my device" | With a rotated address, the device is unknown and sees the portal again |
| DHCP | One device can take several leases; shorten the lease if the pool runs out |
| Client counts and history | One device can appear as several clients |
| 802.1X | The identity is the user or the certificate, so authentication itself doesn't rest on the address |

On a Catalyst 9800, a WLAN can refuse these addresses. The function is off by default:

```text
WLC-1# configure terminal
WLC-1(config)# wlan SCANNERS 12 SCANNERS
WLC-1(config-wlan)# shutdown
WLC-1(config-wlan)# local-admin-mac deny
WLC-1(config-wlan)# no shutdown
```

To check, `show wlan name SCANNERS | begin locally` must show `Deny LAA clients : Enabled`. Use it on an SSID of managed devices whose hardware addresses are registered. On a guest SSID, it would refuse most recent phones. For managed devices, the cleaner way is to turn the private address off for this SSID in the management profile.

> **Exam tip.** The better answer is often to stop using the MAC address as an identity: 802.1X with certificates for managed devices, a portal for guests.

<!-- section: deploy | objectives: 5.3.1 -->
## Choosing how to deliver the profile

| Situation | Method |
| --- | --- |
| Windows computers in an Active Directory domain | Group Policy |
| Managed phones, tablets and laptops of several systems | Mobile device management (chapter 47) |
| One isolated Windows computer | Import of an exported XML profile |
| Visitors | No profile: open or OWE SSID with a portal (chapter 56) |

With EAP-TLS, three objects go to the same group of devices: the trusted root certificate, the client certificate and the Wi-Fi profile.

When you prepare a change of the RADIUS certificate, change the clients first. Add the new CA or name to the profile, wait until the devices have received it, then change the server. In the other order, clients that validate the server refuse it.

<!-- section: key-points -->
## Key points

- A profile must match the SSID in band, name, security type, credential and server trust.
- PEAP needs trust in the server certificate. EAP-TLS needs that and a client certificate with its private key.
- Check both the CA and the server name. Never "solve" a failure by disabling validation.
- Windows: `netsh wlan show drivers` for the capabilities of the adapter, `export profile` and `add profile` to copy a profile. Windows 11 wants the trusted root in the profile. Credential Guard blocks single sign-on with MS-CHAPv2.
- Apple: trust comes from the user or from a configuration profile. The private address is Fixed by default with WPA2 or stronger, Rotating on weak or open networks.
- Android 11 QPR1 and later: validation is required with PEAP, so CA and domain must be right.
- Linux: `key-mgmt wpa-eap` and the `802-1x` properties in `nmcli`.
- A second hexadecimal digit of 2, 6, A or E marks a locally administered address. `local-admin-mac deny` refuses such clients on a 9800 WLAN.
