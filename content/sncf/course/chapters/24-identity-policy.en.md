Access control rules can match users and groups instead of addresses, but only if the firewall knows who is behind each address. The **identity policy** says how to find out, for which traffic, and against which directory. Questions give a requirement (no login prompt, guests must log in, several domains, security group tags only) or a symptom (users appear as Unknown) and ask for the source, the rule action or the missing step.

<!-- section: building-blocks | objectives: 2.2.3 -->
## The pieces and how they fit

| Piece | Role |
| --- | --- |
| **Realm** | Connection between the Management Center and a directory: type, base DN, directory servers, credentials. Users and groups are downloaded through it |
| **Identity source** | Tells the Management Center which user has which IP address: ISE/ISE-PIC, passive identity agent, TS Agent, remote access VPN, captive portal |
| **Identity policy** | Ordered rules: this traffic uses this action and this realm |
| **Access control policy** | Associates the identity policy, and uses users and groups as rule conditions |

A distinction that Cisco makes throughout the guide:

- **User awareness**: seeing users in events and in the user database.
- **User control**: allowing or blocking by user or group. It needs an identity policy associated with a **deployed** access control policy.

The order of configuration follows from the dependencies:

1. Create the realm and its directory; test the connection.
2. Download users and groups, and enable the realm.
3. Configure the identity source.
4. Create the identity policy and its rules.
5. Associate the identity policy with the access control policy.
6. Create access control rules with user or group conditions, then deploy.

> **Exam trap.** An identity policy blocks nobody. It only attaches a user to a connection. If guests must be denied, the denial is an access control rule.

<!-- section: realms | objectives: 2.2.3 -->
## Realms and realm sequences

| Realm type | Use |
| --- | --- |
| **AD** | Microsoft Active Directory: passive and active authentication, all captive portal methods |
| **LDAP** | Other LDAP directories: captive portal only |
| **Microsoft Entra ID** (formerly Azure AD) | Passive authentication with ISE, and active authentication (captive portal) through **SAML** |
| **LOCAL** | Local accounts for remote access VPN authentication |

Points that decide questions:

- The directories inside one realm must all be Active Directory or all be LDAP. Several domain controllers of the same domain are several directories of one realm.
- Each AD realm needs a **unique AD Primary Domain**. In a forest with trusts, create one realm for each domain that contains users you care about.
- Use **LDAPS** or **STARTTLS** to protect the connection. The directory hostname must match the name in the server's certificate.
- A user deleted from the directory is not removed from the Management Center automatically.
- User downloads can run on a schedule or on demand. Rules on a group match only users that the Management Center has downloaded: the realm's **included and excluded groups** limit the download, and a user who belongs to no group is not downloaded. A Global Catalog server cannot be a realm directory.

A **realm sequence** is an ordered list of two or more AD realms, searched from first to last. You need it because of this behavior: if a user is not found in the realm of the matching identity rule, the user is marked **Unknown** and **no further identity rules are evaluated**.

> **Exam trap.** Two identity rules for the same subnet, one per domain, do not work: the first rule matches the traffic and users of the second domain become Unknown. Use one rule with a realm sequence. Entra ID realms cannot be part of a sequence.

<!-- section: identity-rules | objectives: 2.2.3 -->
## Identity rules and their three actions

Identity rules are evaluated top-down and the first match handles the traffic. Conditions are zones, networks, VLAN tags and ports; FQDN network objects are not allowed.

| Action | How the user is known | User experience |
| --- | --- | --- |
| **Passive Authentication** (default) | From a source that saw a login elsewhere: ISE/ISE-PIC, passive identity agent, TS Agent | Nothing to do |
| **Active Authentication** | The user logs in on the **captive portal** of the device | A login page or browser prompt |
| **No Authentication** | Not looked up | Nothing; for traffic that you exempt, such as servers |

If remote access VPN is in use, the VPN identity is checked **first**, whatever the action of the rule. The rule's action applies to sessions without a VPN identity.

A passive rule has a fallback option: **Use active authentication if passive or VPN identity cannot be established**. It fits "domain computers silently, everyone else by login page" in one rule.

```text
#  Name           Source network   Action   Realm       Fallback to active
1  Servers        10.1.50.0/24     None     -           -
2  Employees      10.1.20.0/22     Passive  SEQ-CORP    Yes
3  Meeting-rooms  10.1.60.0/24     Active   corp.local  -
```

With this policy, a contractor's laptop in 10.1.20.0/22 has no passive mapping, so it gets the login page. The servers are never prompted because rule 1 matches first.

<!-- section: passive-sources | objectives: 2.2.3 -->
## Choosing a passive source

| Source | What it provides | Choose it when |
| --- | --- | --- |
| **ISE** | User sessions through pxGrid, **security group tags**, endpoint profile, location | The network already authenticates with 802.1X on ISE |
| **ISE-PIC** | User sessions only: no SXP mappings, no ISE attributes | It is already installed: no longer sold since November 2025, support ends in November 2027; Cisco recommends ISE |
| **pxGrid Cloud identity source** | ISE data through the cloud, for dynamic objects and users | ISE is connected to pxGrid Cloud |
| **Passive identity agent** | Logins read from the Kerberos events of domain controllers | No ISE; agent installed on a Windows machine of the domain |
| **TS Agent** | Which user owns a connection on a shared terminal server | Many users behind one IP address |

Details to remember:

- ISE does not report failed logins or the activity of ISE Guest Services users.
- A **machine** authentication session has no user identity: user rules cannot match it, but its security group tag and endpoint profile can be used.
- The passive identity agent does not process logoffs: the mapping stays until the realm's session timeout or a manual deletion. It requires Management Center 7.6 or later.
- If TS Agent and another passive source report the same activity from the same IP address, only the TS Agent data is kept.
- **Traffic-based detection** in the network discovery policy sees logins in network traffic. It is non-authoritative: awareness only, never control.

RADIUS and remote access VPN logins are authoritative, but only the VPN source is offered for user control.

<!-- section: sgt | objectives: 2.2.3 -->
## Security group tags without an identity policy

With ISE as an identity source, access control rules can match **source and destination security group tags**. This needs **neither a realm nor an identity policy**: only the ISE connection and the access control rule. By contrast, conditions on endpoint profile or endpoint location need a deployed identity policy.

When a device evaluates a tag, it uses this priority:

1. The **source tag carried in the packet**, if switches and routers insert it.
2. The tag assigned to the **user session**, from the ISE session directory.
3. The **IP-to-tag mapping** learned through SXP.

Only methods 2 and 3 give a destination tag. For method 3, ISE must publish SXP bindings on pxGrid; ISE-PIC cannot.

> **Exam trap.** A switch that adds tag 0 to untagged frames defeats SXP mappings, because the tag in the packet has priority. If you rely on SXP, the next hop must not insert a tag.

<!-- section: captive-portal | objectives: 2.2.3 -->
## Active authentication with the captive portal

The captive portal needs more parts than any other source:

| Requirement | Why |
| --- | --- |
| A device with a **routed interface** | The user is redirected to it; use a zone condition if the device also has inline interfaces |
| An internal **server certificate** (RSA; DSA and ECDSA are not supported) | The login page is served over TLS |
| An access control rule that **allows TCP port 885**, the default, to the device address (the port can be 885 or 1025 to 65535, so never 443) | Otherwise the browser times out on the redirect |
| A decryption policy with a **Decrypt - Resign** rule for the **Unknown** user | An HTTPS request can be redirected only if it was decrypted |
| Identity and decryption policies both associated with the access control policy | Neither works alone |

Authentication happens on **HTTP and HTTPS traffic only**. A new user who starts with another protocol is treated as Unknown, and the access control rules apply. HTTP/3 over QUIC is not supported.

| Method | Realm | Notes |
| --- | --- | --- |
| **HTTP Basic** | An LDAP or AD realm, or a sequence | Browser prompt |
| **HTTP Response Page** | An LDAP or AD realm, or a sequence | Customizable login page |
| **NTLM** | One AD realm | Not available for an LDAP realm |
| **Kerberos** | One AD realm with LDAPS, AD Join Username and Password | Device hostname under 15 characters, DNS name required |
| **HTTP Negotiate** | One AD realm | Tries Kerberos, then falls back to NTLM |

> **Exam trap.** A realm sequence works only with **HTTP Basic** and **HTTP Response Page**. If the requirement combines Kerberos and two domains, one of the two must change.

Other options: after a number of failed logins (3 by default) a user can be identified as a **guest**; applications can be excluded by HTTP User-Agent; and authenticated sessions can be shared between managed devices, otherwise users log in again on each one. Adding the first active authentication rule, or removing the last, restarts Snort at deployment if no decryption policy is in use.

<!-- section: users-in-rules | objectives: 2.2.3 -->
## Special identities and user conditions

| Special identity | Who |
| --- | --- |
| **Unknown** | No identity found, or the user is not in the realm |
| **Guest** | Failed the captive portal and was accepted as guest |
| **Failed Authentication** | Failed the captive portal |
| **No Authentication Required** | Matched a No Authentication rule |

These identities can be used in access control rules, so that nothing is left to chance: for example a limited Internet rule for Guest and a block for Failed Authentication. A user condition applies to the user who **initiates** the connection.

A user session ends when a source reports a logoff, when someone deletes it, or when the realm's timeout expires: 1440 minutes (24 hours) by default for each user type. After a timeout the user is Unknown until a new login is seen, except failed captive portal users.

<!-- section: troubleshooting | objectives: 2.2.3 -->
## Troubleshooting by symptom

| Symptom | Check |
| --- | --- |
| Everyone is Unknown, sessions exist on ISE | Identity policy not associated or not deployed; users not downloaded; clocks not synchronized between ISE and the Management Center |
| Users of one domain only are Unknown | Missing realm, or no realm sequence |
| Users are seen in events but a group rule never matches | Group not downloaded (excluded, or not in the included groups), or user not a member in the downloaded data |
| Login page never appears on HTTPS sites | No Decrypt - Resign rule for Unknown users |
| `ERR_CONNECTION_TIMED_OUT` after the redirect | Port 885 not allowed, or the redirect name resolves to the wrong interface |
| Some users lose their mapping on a small device | Too many mappings: limit them with an **identity mapping filter** in the identity policy |

On the device, `system support captive-portal-debug` helps with the portal, and `system support firewall-engine-debug` shows the user and tag used to evaluate each connection. Fastpathed traffic is never identified.

<!-- section: key-points -->
## Key points

- Realm, identity source, identity policy, association, access control rule, deployment: a missing link gives Unknown users.
- Passive: no prompt. Active: captive portal. No Authentication: exempt. VPN identity is checked first.
- User not in the realm: Unknown, and evaluation stops. Several AD domains need a realm sequence.
- ISE gives users, tags and attributes; ISE-PIC gives users only; TS Agent is for shared servers; the passive identity agent reads domain controller events.
- Tag conditions need no realm and no identity policy. Priority: packet, session, SXP.
- Captive portal: routed interface, TCP 885 allowed, Decrypt - Resign for Unknown, HTTP and HTTPS only.
- Realm sequence: HTTP Basic or HTTP Response Page only.
- The identity policy identifies; the access control policy allows or blocks.
