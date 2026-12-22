With **VPN as a service** (VPNaaS), the remote access VPN gateway is no longer a firewall in your data center: Cisco Secure Access hosts it, in the region closest to the user. The identity and posture rules that you already maintain in Cisco Identity Services Engine (ISE) can stay where they are, because Secure Access can use ISE as a **RADIUS** server. This chapter configures the whole chain: Cisco Secure Client, the VPN profile, the RADIUS group, the path to ISE, and the ISE policy with posture and change of authorization. Questions show one link that is missing and ask which one.

<!-- section: architecture | objectives: 4.6.1 -->
## Who talks to whom

| Component | Role |
| --- | --- |
| **Cisco Secure Client**, VPN module | Opens the VPN (TLS/DTLS or IKEv2) to Secure Access |
| **Secure Access** | VPN gateway and RADIUS client; applies its own access rules to the traffic |
| **Network tunnel group** | Path from Secure Access to the site where ISE and the applications are |
| **ISE** | RADIUS server: authentication, authorization, accounting, posture |
| **ISE Posture module** | Checks the computer and reports to ISE |

Two address ranges must not be confused:

- the **IP pool**: the addresses given to VPN users;
- the **system IP pool**: the source of control traffic, RADIUS included. For ISE, this range is the network device.

ISE is normally on a private address, so RADIUS travels in the **network tunnel** (chapter 45). A resource connector cannot replace it, because it carries only zero trust access.

| From | To | Port | Purpose |
| --- | --- | --- | --- |
| System IP pool | ISE | UDP 1812 | Authentication and authorization |
| System IP pool | ISE | UDP 1813 | Accounting |
| ISE | System IP pool | **UDP 1700** | Change of authorization (CoA) |
| User IP pool | ISE | TCP 8443 | Posture portal and agent provisioning |
| User IP pool | DNS server | TCP and UDP 53 | Name of the ISE portal |

> **Exam trap.** The third line goes in the **opposite direction**. If the firewall in front of ISE allows only the requests that come from Secure Access, users log in normally, but their access never changes after the posture check.

<!-- section: regions-pools | objectives: 4.6.1 -->
## Regions and address pools

A VPN profile works only if each of its regions has an IP pool. For each region, you enter:

- the **DNS servers** given to users;
- the **system IP pool**, which must be able to reach RADIUS, DNS and certificate revocation servers;
- one or more **IP pools** for users;
- optionally, the **RADIUS groups** of the region.

Configure two regions close to each other for failover, and size each pool for its own users **plus** those of the other region. With 150 users per region, plan at least 300 addresses in total for each. Cisco also advises a reserve in case the surviving region loses one of its data centers: 400 addresses for 200 users.

The site must have routes back to both pools through the tunnel. No range may overlap a network that is already in use.

<!-- section: radius-group | objectives: 4.6.1 -->
## The RADIUS group

A **RADIUS group** contains up to eight servers, used in their order. You choose the functions that it provides:

| Function | Settings that matter |
| --- | --- |
| **Authentication** | Port 1812; optional **Microsoft CHAPv2** |
| **Authorization** | Same port as authentication; **Authorization mode only**; **Change of authorization (CoA) mode** |
| **Accounting** | Port 1813; **Single** (one server) or **Simultaneous** (all servers); **Interim accounting update** |

- **Authorization mode only**: the request asks for the rights of a user who has already been authenticated. No password is needed.
- **CoA mode**: Secure Access accepts messages by which ISE changes a session that is already open. It is necessary for posture.
- **Interim accounting update**: Secure Access sends periodic messages about the open sessions.

For each server, enter the address, the shared secret and the ports. The secret must be identical in ISE. By default, Secure Access tries the next server of the group after 3 failed attempts. The **reactivation mode** decides when a failed server is used again: **Depletion** waits until every server of the group is inactive, **Timed** tries it again after 30 seconds.

<!-- section: vpn-profile | objectives: 4.6.1 -->
## The VPN profile

The profile brings the elements together, in four steps.

**1. General settings.** Name, default domain, DNS servers, one IP pool per region, protocol (**TLS/DTLS**, **IKEv2** or both), and an optional **connect time posture** (chapter 24).

**2. Authentication, authorization and accounting.** Authentication uses **SAML**, **RADIUS** or a **certificate**. SAML and RADIUS can be combined with certificates.

| Requirement | Combination |
| --- | --- |
| ISE checks the password and decides the access | RADIUS authentication, authorization and accounting |
| Single sign-on and MFA by an identity provider, and ISE decides the access | **SAML** authentication, **RADIUS** authorization and accounting |
| Only company computers, and a password checked by ISE | RADIUS and certificate |

Cisco strongly discourages a RADIUS password as the only factor. Add a certificate, or use SAML with MFA. One identity provider can serve several VPN profiles, but its metadata, certificate and re-authentication settings must then be identical in all of them. **Forced re-authentication** asks for a new sign-in at each VPN connection.

For each function, map every region to a RADIUS group. If a region has none, you cannot go to the next step.

**3. Traffic steering.**

| Tunnel mode | What enters the VPN | Exceptions |
| --- | --- | --- |
| **Connect to Secure Access** | All traffic | Destinations that go out directly |
| **Bypass Secure Access** | Nothing | Destinations that enter the VPN |

With **Bypass Secure Access**, list the private networks **and** what posture needs: the address of ISE, and `enroll.cisco.com`, used for posture provisioning.

**Local LAN Access** lets a user reach the home network, for example a printer, during the session. It is enabled in step 4 and also needs a traffic steering exception for `0.0.0.0/32`.

**4. Secure Client settings.**

- **Session Timeout** (4 hours by default) ends the session even if it is in use. **Idle Timeout** ends a session without activity.
- **Automatic VPN Policy** detects trusted networks and starts or stops the VPN. **Always on VPN** needs it: outside a trusted network, the computer has no internet access without a VPN session, except to the hosts that you list.

**For all profiles.** If you clear **Allow manual host entries**, users can select only the VPN gateways of your profiles. Secure Access also blocks a source address **temporarily** after repeated failed logins; the threshold cannot be changed. An address that you block by hand stays blocked until you remove it.

**On the computer.** The VPN module needs the XML profile of your organization. Download it from the VPN page of Secure Access and place it in the VPN profile folder of Secure Client, usually with a device management tool.

> **Exam trap.** The mode names the default, the list names the opposite. An application added to the exceptions of **Connect to Secure Access** leaves the VPN; the same entry under **Bypass Secure Access** enters it.

<!-- section: ise-policy | objectives: 4.6.1 -->
## Configuring ISE

1. **Network device.** Create an entry for Secure Access with the addresses of the **system IP pool**, the shared secret and the Cisco device profile. Leave the CoA port at 1700, the port that Secure Access uses.
2. **Identities.** Use the user groups of ISE. The user name must correspond to a user known to Secure Access, because its access rules use this identity.
3. **Policy set.** Create one for these requests, with the name of the network device as condition.
4. **Authorization profiles.** Each returns an accept with a **downloadable ACL** (DACL), or a refusal.
5. **Authorization policy.** Associate conditions with profiles. ISE checks the rules in their order: a rule on the group alone, above the posture rules, would give everybody its result.

```text
Policy set "VPNaaS"   Condition: Network Device Name = SecureAccess-EU
Rule  Conditions                                 Result
1     Group = Employees, posture Compliant       Full-Access (DACL: permit ip any any)
2     Group = Employees, posture Unknown         Posture-Redirect (limited DACL, redirection)
3     Group = Employees, posture NonCompliant    DenyAccess
Default                                          DenyAccess
```

**Two policies apply.** ISE says whether the session is accepted and with which ACL. The **private access rules** of Secure Access then decide which user reaches which resource. An ISE result "full access" opens nothing that the default private rule still blocks.

**Another integration, another subject.** Secure Access can also receive security group tags from ISE through **pxGrid Cloud** and use them as sources in rules. Cisco states that remote access VPN sessions do not receive these tag mappings directly through RADIUS.

<!-- section: posture-coa | objectives: 4.6.1 -->
## Posture with change of authorization

The first request reaches ISE before anybody has checked the computer. ISE therefore gives a limited access, then changes it.

1. The user connects. Posture is **Unknown**: rule 2 applies.
2. ISE returns the limited DACL and a **redirection** to its client provisioning portal. The redirection ACL is already present in Secure Access, with the name `redirect`: enter exactly this name in the authorization profile.
3. The browser opens the portal, and the user installs the ISE Posture module if it is missing.
4. The module checks the requirements (antimalware, for example) and reports to ISE. If a requirement fails, it guides the user to correct the problem.
5. The status changes, and ISE sends a **CoA** to Secure Access.
6. **Compliant**: full DACL. **Noncompliant**, time expired or check cancelled by the user: refused, and the user is disconnected.

Cisco recommends one agent configuration and one client provisioning policy for each operating system. With a rule for Windows only, a Mac receives no agent.

The limited DACL must allow what the check itself needs:

```text
permit udp any any eq 67
permit udp any any eq 68
permit udp any any eq 53
permit tcp any any eq 80
permit tcp any host 10.10.5.20 eq 8443
```

In Secure Access, define ISE as a **private resource** for VPN connections and allow it in a private access rule. Otherwise the default rule blocks the portal, whatever the DACL says.

| | Connect time posture of Secure Access | ISE posture |
| --- | --- | --- |
| When | Before the connection is accepted | After authentication |
| Device that fails | Cannot connect | Limited access and remediation, then full access or refusal |
| Requires | A VPN posture profile | RADIUS authorization, CoA, ISE Posture module |

> **Exam trap.** "Devices that fail must be able to correct the problem while connected" is ISE posture. "Devices that fail must never connect" is connect time posture.

<!-- section: saml-with-ise | objectives: 4.6.1 -->
## SAML sign-in with ISE authorization

This is a frequent design: Cisco Duo or another identity provider authenticates, ISE authorizes.

1. Secure Client opens the sign-in page of the identity provider. The user signs in with MFA.
2. Secure Access receives the SAML assertion.
3. Secure Access sends ISE a RADIUS request with the **user name only**, without a password.
4. ISE finds the user and applies the authorization policy. Posture continues as above.

**Authorization must be enabled** in the VPN profile, with **Authorization mode only** and **CoA mode** in the RADIUS group. Without RADIUS authorization, ISE never sees the user: no DACL, no posture. ISE must find the same user name as the one sent after the SAML sign-in. With Active Directory, the authentication property chosen in Secure Access can be the user principal name, the email address or the SAM account name.

> **Exam trap.** In this design, a missing password in the ISE log is not an error. The identity provider has already checked it.

<!-- section: troubleshooting | objectives: 4.6.1 -->
## Troubleshooting

Compare two logs: the **Remote Access Log** in Secure Access and the RADIUS **Live Logs** in ISE.

| Symptom | Likely cause |
| --- | --- |
| Nothing in the ISE logs | The tunnel is down, no return route to the system IP pool, or UDP 1812 blocked |
| ISE ignores requests from an unknown device | The network device entry does not contain the system IP pool |
| SAML succeeds, posture never starts | RADIUS authorization not enabled |
| The user stays in limited access although compliant | CoA mode off, or UDP 1700 from ISE blocked |
| The portal does not open | TCP 8443 or DNS blocked, ISE missing from traffic steering, no private access rule for ISE |
| Full access in ISE, application unreachable | Private access rule, traffic steering or return route to the IP pool |
| Users of one region only are refused | RADIUS group or system IP pool of this region |
| Failed reason `AUTHORIZATION-CHECK` or `CERT-AUTH-CHECK` in the VPN log | The check that refused the connection: authorization (read the ISE logs) or certificate |

Secure Access also has a RADIUS **connection test**, by server and by region. It needs a connected tunnel, a provisioned test user, a RADIUS group assigned to the region and a VPN profile deployed there.

<!-- section: key-points -->
## Key points

- Secure Access is the VPN gateway and the RADIUS client; ISE is reached through a network tunnel.
- The system IP pool is the source of RADIUS and the network device in ISE. The IP pool is for users.
- UDP 1812 and 1813 go to ISE, UDP 1700 comes from ISE, TCP 8443 goes from users to the portal.
- Posture requires RADIUS authorization, CoA mode, a limited DACL, and the redirection ACL `redirect`.
- SAML can authenticate while ISE authorizes: the request contains the user name only.
- Traffic steering: **Connect** sends all except the list, **Bypass** sends only the list, which must include ISE.
- ISE accepts the session, private access rules still decide the resources.
- Connect time posture refuses at the door; ISE posture limits, corrects, then changes the authorization.
