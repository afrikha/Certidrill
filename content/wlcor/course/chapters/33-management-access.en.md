Before anyone configures a WLAN, an administrator must be able to reach each part of the system, and nobody else should. An access point takes its management access from the controller or from the cloud. The security of the Meraki dashboard depends on accounts and roles. This chapter covers objectives 3.3.1 (access points), 3.3.2 (controller) and 3.3.3 (dashboard). Controller examples use IOS XE 17.18 on `WLC-1`. Switch ports are in chapter 32, the first setup in chapters 41 and 42.

<!-- section: wlc-interfaces | objectives: 3.3.2 -->
## Controller interfaces: in-band and out-of-band

A Catalyst 9800 has two ways in, and they are not interchangeable.

| | Wireless management interface (WMI) | Service port |
| --- | --- | --- |
| Interface | Usually a VLAN interface (SVI) on the data uplinks | `GigabitEthernet0`, in the VRF `Mgmt-intf` (physical appliances) |
| Type of access | In-band | Out-of-band |
| Terminates CAPWAP from access points | Yes, it is the only interface that does | No |
| Mobility traffic between controllers | Yes | No |
| SSH, HTTPS, SNMP, RADIUS, TACACS+, NTP, syslog | Yes, default source of control-plane traffic | Yes, since IOS XE 17.6.1 |
| Routing | Global routing table | Its own route in the VRF |

The WMI is mandatory and there is only **one** per controller. Cisco recommends an SVI in a VLAN dedicated to wireless management. There are two exceptions:

- a 9800-CL in a public cloud uses a Layer 3 port;
- the embedded controller on Catalyst 9000 switches uses a loopback interface.

```text
WLC-1(config)# vlan 20
WLC-1(config-vlan)# name WIRELESS-MGMT
WLC-1(config-vlan)# exit
WLC-1(config)# interface vlan 20
WLC-1(config-if)# ip address 10.10.20.10 255.255.255.0
WLC-1(config-if)# no shutdown
WLC-1(config-if)# exit
WLC-1(config)# ip route 0.0.0.0 0.0.0.0 10.10.20.1
WLC-1(config)# wireless management interface vlan 20
```

The WMI accepts an IPv4 address, an IPv6 address or both. The IPv6 address must be static, because `ipv6 auto-config` is not supported there. If the uplink is a trunk, VLAN 20 must be allowed on it. `show wireless interface summary` displays the interface, its VLAN and its address.

If a high-availability pair uses a redundancy management interface (RMI), the WMI can't simply be moved. Remove the RMI, save and reload; change the WMI, configure the RMI again on the same interface, save and reload.

The service port needs its own default route, because a VRF does not use the global routing table:

```text
WLC-1(config)# ip route vrf Mgmt-intf 0.0.0.0 0.0.0.0 172.16.0.1
```

The requests of the controller must also be sourced from this VRF. For a group of TACACS+ servers, add `ip vrf forwarding Mgmt-intf` in the group.

On a 9800-CL, `GigabitEthernet1` usually plays the out-of-band role (device management), and `GigabitEthernet2` carries the trunk with the wireless management VLAN. The two addresses belong in different subnets.

> **Exam trap.** An administrator can open an SSH session to the service port, but no access point joins. The service port doesn't terminate CAPWAP. Check the WMI, its VLAN and its route, not the address that works for SSH.

<!-- section: wlc-protocols | objectives: 3.3.2 -->
## SSH, HTTPS and local accounts on the controller

| Setting | Recommended state | Command or detail |
| --- | --- | --- |
| Web interface | HTTPS on, HTTP off | `ip http secure-server`, `no ip http server` |
| Certificate of the web interface | Named explicitly, signed by a CA | `ip http secure-trustpoint` |
| CLI | SSH only, no Telnet | `transport input ssh` on the VTY lines |
| Number of VTY lines | 50 | The web interface uses VTY lines too; the default of 15 can run out |
| Addresses that can open the web interface | Trusted subnets only | `ip http access-class ipv4` and the name of an access list; the others get a 403 response |
| Management from a wireless client | Off, the default | `no wireless mgmt-via-wireless` |
| Stored passwords | Encrypted with AES | `key config-key password-encrypt`, then `password encryption aes` |

The access list doesn't affect guest web authentication, so guest subnets stay out of it.

Without a CA trustpoint, the controller generates a self-signed certificate, and browsers display a warning. If the controller has a host name **and** a domain name, this certificate is persistent. If not, it is temporary: each reboot creates another one. Login with a smart card needs a trustpoint with the CA certificate, and a client certificate signed by this CA in the browser.

The certificate of the web interface is not the certificate that access points check when they join: that one belongs to the wireless management trustpoint (chapter 41). Changing one does not repair the other.

Encrypted passwords can't be decrypted. Before you restore the configuration on a replacement controller, configure the same key there. SNMPv3 users aren't in the configuration file: create them again.

**Privilege levels** decide what an administrator sees in the web interface:

| Privilege level | Web interface |
| --- | --- |
| 15 | Full access |
| 1 to 14 | Monitoring tab only |
| 0 | No access |

> **Exam trap.** A laptop on the wired network opens the web interface, but the same laptop on Wi-Fi can't. Management over wireless is disabled by default. This is protection, not a fault.

<!-- section: wlc-aaa | objectives: 3.3.2 -->
## Central accounts: RADIUS and TACACS+ for the web interface and the CLI

Local accounts don't scale. The controller can ask a RADIUS or TACACS+ server, such as Cisco ISE. The method lists must be connected to the **right entry points**.

```text
WLC-1(config)# aaa new-model
WLC-1(config)# tacacs server ISE-1
WLC-1(config-server-tacacs)# address ipv4 10.10.50.11
WLC-1(config-server-tacacs)# key Ex4mpleKey
WLC-1(config-server-tacacs)# exit
WLC-1(config)# aaa group server tacacs+ TAC-GRP
WLC-1(config-sg-tacacs+)# server name ISE-1
WLC-1(config-sg-tacacs+)# exit
WLC-1(config)# aaa authentication login ADMIN-AUTHE group TAC-GRP local
WLC-1(config)# aaa authorization exec ADMIN-AUTHO group TAC-GRP local
WLC-1(config)# line vty 0 15
WLC-1(config-line)# login authentication ADMIN-AUTHE
WLC-1(config-line)# authorization exec ADMIN-AUTHO
WLC-1(config-line)# exit
WLC-1(config)# ip http authentication aaa login-authentication ADMIN-AUTHE
WLC-1(config)# ip http authentication aaa exec-authorization ADMIN-AUTHO
```

The two named lists are **authentication** (who are you) and **exec authorization** (which privilege level do you get). Two places use them: the VTY lines for SSH, and `ip http authentication` for the web interface.

After a change to the HTTP authentication, restart the web service (`no ip http secure-server`, then `ip http secure-server`).

| Point | Fact |
| --- | --- |
| `group TAC-GRP local` | The local database is used only if the server doesn't respond. A rejected password is an answer: the login fails |
| `local group TAC-GRP` | The controller checks the local accounts first, then the server |
| RADIUS result for a full administrator | The attribute `shell:priv-lvl=15` |
| TACACS+ result for a full administrator | A profile with privilege level 15 |
| Command sets on TACACS+ | Not supported as a limit on a level 15 user of the web interface, who can still change the configuration there |
| NETCONF over SSH (port 830) | By default, it uses the **default** method lists. Since IOS XE 17.9.1, `yang-interfaces aaa authentication method-list` and `yang-interfaces aaa authorization method-list` can name others (chapter 72) |

**Concrete case.** A hospital moves its administrators to TACACS+. SSH works with the new accounts, so the server and the accounts are valid, but the web interface refuses them. The two `ip http authentication` lines are missing: the web interface never uses the named lists of the VTY lines. `debug aaa authentication` shows which method list the controller selects.

> **Exam trap.** A user who logs in but sees only the monitoring pages has passed authentication. The problem is **authorization**: the exec method list is missing from the HTTP configuration, or the server returns a level below 15.

<!-- section: ap-access | objectives: 3.3.1 -->
## Access points: managed by a controller

An access point in WLC management mode takes its configuration from the controller. Direct access is for troubleshooting, for example when it doesn't join.

**Management address.** The access point gets an address by DHCP or keeps a static one. It uses it for CAPWAP and for SSH. **DHCP fallback** is enabled by default in the AP join profile: an access point with a static address can switch to DHCP. Disable it (`no ip dhcp fallback`) if the static address must stay.

**Credentials.** They are set in the AP join profile, and apply to all access points whose site tag uses this profile:

```text
WLC-1(config)# ap profile BRANCH-JOIN
WLC-1(config-ap-profile)# mgmtuser username apadmin password 0 Ex4mplePwd secret 0 Ex4mpleSecret
WLC-1(config-ap-profile)# ssh
WLC-1(config-ap-profile)# no telnet
```

- The password opens the session, and the secret gives privileged access.
- `ssh` has an effect only if the credentials are not the default ones. Telnet doesn't work on 802.11ac Wave 2, 802.11ax and 802.11be access points, even if the profile allows it: use SSH.
- If you change `default-ap-profile`, every access point that uses this profile gets the credentials. A separate join profile gives a group of access points its own.

**Console.** Access points that leave the factory with 17.12.1 or later, or are reset with it, use **115200** bit/s. Older ones keep 9600.

> **Exam trap.** The account of the controller doesn't open a session on an access point. The controller uses `username` or AAA, the access point uses `mgmtuser` in its join profile.

<!-- section: ap-cloud-access | objectives: 3.3.1 -->
## Access points: managed by the dashboard

A cloud-managed access point opens an outbound tunnel to the Meraki cloud. The administrator works on the dashboard, and no inbound firewall rule is needed. Two local features remain.

**Local status page.** It is a small web page on the access point itself. It shows the state of the connection and sets the IP address, the VLAN or a proxy. Use it when the access point can't reach the cloud, for example without DHCP.

| Question | Answer |
| --- | --- |
| How do you reach it? | Join an SSID of this access point, then open `ap.meraki.com` or `my.meraki.com` |
| Through the LAN address? | Only if remote access to the page is enabled on the network's general settings |
| Through a cable to a new access point? | No, not out of the box or after a factory reset |
| Default account, recent firmware (MR 32 and later) | User `admin`, password = serial number (Cloud ID), in capitals and with dashes |
| Networks created after 1 August 2025 | An administrator must set the password on the dashboard; it applies to all devices of the network |

If nobody sets that password, the access point receives a generated one that nobody can see, and the page stays closed until an administrator chooses one. If the page is disabled and the access point has an address that can't reach the cloud, only a factory reset helps.

**Alternate management interface.** By default, an access point sends RADIUS, SNMP and syslog traffic from the same address as its cloud traffic. This feature gives those services another VLAN and address, for example if servers must be isolated from the VLAN with internet access. The tunnel to the dashboard stays on the main address. An access point working as a mesh repeater does not support the feature.

<!-- section: dashboard-access | objectives: 3.3.3 -->
## Dashboard administrators

The dashboard has two kinds of administrator:

- **Organization** administrators: none, read-only or full access to the whole organization.
- **Network** administrators: rights on chosen networks, or on all networks that carry a given tag.

| Need | Role |
| --- | --- |
| Create networks and administrators, change security settings | Organization, **Full** |
| Audit everything, change nothing | Organization, **Read-only** |
| Run one site | Network, **Full** on that network |
| See part of the monitoring pages only | Network, **Monitor-only** |
| Reception desk that creates guest accounts | Network, **Guest ambassador** |

Rights are **additive**: the highest one wins. A person with read-only access to the organization and full access to one network can change that network. Keep at least two full organization administrators, in case one account is locked.

Security settings of the organization:

- **Two-factor authentication** can be forced for all users.
- **Login IP ranges** limit the source addresses, with two options: dashboard and API together, or API only. An authorized OAuth 2.0 integration ignores them: revoke it to stop it.
- **Account lockout**, password length and password expiration protect local accounts. The person who unlocks an account needs rights at least equal to those of the account.
- **Idle timeout** disconnects inactive sessions. With several organizations, the shortest value applies.

**SAML single sign-on** sends administrators to the company's identity provider. The organization stores the SHA-1 fingerprint of the provider's certificate and a list of **SAML roles**. The provider sends a role name, and the dashboard grants the rights of the role with the same name. If it sends several, the first match is used, and only that one.

- When the provider's certificate changes, enter the new fingerprint.
- SAML administrators get no e-mail or alert from the dashboard and can't use its API.
- Local and SAML accounts can exist together, but not with the same user name. At least one local organization administrator must remain.
- To start the login from the Meraki mobile app, configure **SP-initiated SAML**, with an SSO subdomain for the organization.

> **Exam trap.** Apart from the idle timeout, the organization's security settings do **not** apply to SAML administrators. A two-factor rule on the dashboard doesn't protect them: configure it on the identity provider. If a SAML user authenticates but gets no access, compare the spelling of the role on both sides.

<!-- section: key-points -->
## Key points

- One WMI per controller, normally an SVI: it terminates CAPWAP. The service port is out-of-band, in the VRF `Mgmt-intf`.
- HTTPS and SSH on, HTTP and Telnet off, 50 VTY lines, management over wireless off (the default).
- Web interface: level 15 = full, 1 to 14 = monitoring only, 0 = none.
- AAA lists must be applied to the VTY lines **and** to `ip http authentication`. NETCONF uses the default lists, unless a `yang-interfaces aaa` command names others.
- Access point credentials come from `mgmtuser` in the AP join profile; SSH needs non-default credentials.
- Cloud-managed access point: local status page through its own SSID.
- Dashboard: additive rights, at least two full organization administrators. Security settings other than the idle timeout don't cover SAML users.
