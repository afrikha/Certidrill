Most ISE deployments authenticate users and machines against Microsoft Active Directory, and many also read a directory over LDAP. ISE can use Active Directory in two ways: **natively**, by joining the domain as a computer (a **join point**), or as a plain **LDAP** server. Topic 2.1 asks you to configure both; topic 2.2 asks you to describe what each identity store can and cannot do. Exam items give an authentication method, a directory layout (one forest, several untrusted domains, a non-Microsoft directory) and a symptom ("PEAP fails against the LDAP store", "nested group never matches", "user found in two domains") and ask which store, setting or step fixes it. PKI, multifactor, local stores and identity source sequences are in chapter 22.

<!-- section: ad-or-ldap | objectives: 2.2.1, 2.2.2 -->
## Native Active Directory or LDAP

Both stores are added in **Administration > Identity Management > External Identity Sources**. The authentication protocol often decides between them, because LDAP only checks a plain-text password with a bind:

| Protocol | Internal users | Active Directory | LDAP |
| --- | --- | --- | --- |
| PAP, EAP-GTC (plain-text password) | Yes | Yes | Yes |
| MS-CHAPv1/v2, EAP-MSCHAPv2 (inner method of PEAP, EAP-FAST, EAP-TTLS or TEAP), LEAP | Yes | Yes | No |
| EAP-MD5 | Yes | No | No |
| EAP-TLS, PEAP-TLS (certificate retrieval) | No | Yes | Yes |

For EAP-TLS and PEAP-TLS no identity store is required: one can be added for authorization conditions or for a binary comparison of the certificate (chapter 22).

| | Native Active Directory (join point) | LDAP identity source |
| --- | --- | --- |
| How ISE connects | Each ISE node joins the domain and gets its own machine account; the join credentials are not stored for network access (only the **Store credentials** option of the Join Domain dialog keeps them, for passive identity monitoring of domain controllers) | Bind with an Admin DN and password (or anonymous); those credentials are stored and used for searches |
| User authentication | MS-RPC by default, or Kerberos for plain-text authentications; MS-CHAP and PAP also check disabled, locked, expired accounts and logon hours | Search for the user entry, then bind with the user's DN and password |
| Password change | With PEAP and EAP-FAST (inner MS-CHAPv2 or EAP-GTC), if enabled | With PAP (device administration) and EAP-GTC, if enabled, using grace logins |
| Groups | Primary, direct and nested groups, resolved by SID | Direct membership only when Active Directory is used as LDAP; the primary group does not match |
| Machine Access Restrictions (MAR) | Yes | Not available |
| Several domains | Trusts followed from one join point; up to 50 join points | One subtree for users and one for groups per LDAP instance |

> **Exam trap.** PEAP-MSCHAPv2 against an LDAP identity source always fails: LDAP authentication is a bind with the plain-text password, which MS-CHAP never sends. Use a native AD join point, or another method (EAP-GTC, EAP-TLS).

<!-- section: ad-prerequisites | objectives: 2.1.1, 2.2.2 -->
## Before joining Active Directory

| Prerequisite | Detail |
| --- | --- |
| Time | ISE and the domain controllers synchronized by NTP (configured from the ISE CLI) |
| DNS | ISE's DNS servers resolve forward and reverse queries for the domains and answer SRV queries for DCs, GCs and KDCs; without SRV records the join can fail |
| Global catalog | At least one global catalog server reachable in the joined domain |
| No NAT | ISE does not support domain controllers behind NAT |
| Accounts | An AD account allowed to search, create the machine account and set its attributes; not set to change password at next logon. In ISE, Super Admin or System Admin |
| Ports from ISE to the DCs | DNS, Kerberos 88, LDAP 389, global catalog 3268, MSRPC 445, NTP 123 |

Once joined, the ISE machine account is a member of Authenticated Users, which Pre-Windows 2000 Compatible Access contains by default: removing it causes authentication failures unless ISE gets the Read Remote Access Information permission. ISE changes its machine account password regularly; on Windows Server 2016 and later, the "Network access: Restrict clients allowed to make remote calls to SAM" policy can block this, raising the **AD: ISE password update failed** alarm (also written "AD: ISE account password update failed" in the guide), and authentications then stop.

<!-- section: ad-join-point | objectives: 2.1.1 -->
## Creating a join point and joining the nodes

1. **Administration > Identity Management > External Identity Sources > Active Directory > Add**: enter the join point name and the domain name, then **Submit**.
2. Answer **Yes** to join now. With **No**, the configuration is saved for the whole deployment but no node is joined yet.
3. In the join/leave table, select the ISE nodes and click **Join**. You can join several nodes at once only if the same AD account is used for all of them.
4. Enter the AD credentials (a user from another domain is written in UPN form, such as `admin@example.com`). Optionally check **Specify Organizational Unit** to create the machine account in an OU other than `CN=Computers`, written as a full DN. You may also pre-create the machine account: if its SAM name matches the ISE hostname, ISE reuses it.
5. **OK**. A failure shows per node, with a link to its detailed log. After the join, ISE updates the groups' SIDs; let that process finish.

The join is **per node**: the join point configuration is replicated to the whole deployment, the join is not, so every PSN that authenticates users against the domain must be joined.

**Leave.** Select the node and click **Leave**, with credentials allowed to delete the machine account. Without credentials (**No Credentials Available**) the node leaves but the machine account stays in AD for an AD administrator to remove. Resetting the configuration from the CLI or restoring a backup also performs a leave, without removing the machine account.

**Check it works.** **Test User** (per join point, or **Advanced Tools > Test User for All Join Points**) authenticates or looks up a user on a chosen node, optionally retrieves groups and attributes, and shows each step with its duration. **Advanced Tools > Diagnostic Tools** checks networking, firewall, clock and authentication per node and join point. The **AD Connector Operations** report logs background work such as password refresh, Kerberos tickets and DC discovery.

> **Exam tip.** "AD users authenticate on PSN1 but fail on PSN2, which was added last week": the new node was never joined to the domain.

<!-- section: ad-groups-attributes | objectives: 2.1.1 -->
## Groups and attributes for authorization

AD groups and attributes are not usable in policy until you add them to the join point:

- **Groups tab**: **Add > Select Groups From Directory** (filter such as `admin*`, then **Retrieve Groups**; at most 500 groups per retrieval), or **Add > Add Group** with a name and SID (**Fetch SID**). ISE matches groups by **SID**, so a group deleted and recreated with the same name needs **Update SID Values**.
- **Attributes tab**: **Add > Select Attributes From Directory**, giving a sample user, or a sample machine written `host/name` or in `SAM$` form, then **Retrieve Attributes**.

In an authorization rule you pick the **join point**, then its group or attribute. Conditions can match the user's or computer's primary group, direct groups and nested groups; domain local groups outside the account's domain are not supported, and group names with special characters such as `/`, `!`, `@` or `#` make the rule fail. Groups and attributes are always retrieved **per join point**.

<!-- section: ad-multi-join | objectives: 2.1.1, 2.2.2 -->
## Several domains: trusts, join points and scopes

One join point reaches every domain that trusts the joined domain. When domains have no two-way trust between them (two companies after a merger, a partner forest), add more **join points**: ISE supports **up to 50 joins**, including several domains of the same forest, and can join domains with one-way trust.

| Term | Meaning |
| --- | --- |
| Join point | One independent join to a domain; an identity store usable in authentication policy, with its own dictionary of groups and attributes for authorization |
| Scope | A named set of join points (**Scope Mode**) used in authentication policy or in an identity source sequence, so one rule authenticates against several join points; no dictionary, so not usable in authorization conditions |
| Initial_Scope | Created when you switch to scope mode; holds the existing join points |
| All_AD_Instances | Built-in pseudo scope selecting every join point, visible only as an authentication result |

Settings that keep multi-domain lookups fast and unambiguous, on each join point:

- **Authentication Domains**: by default ISE authenticates against every trusted domain. Uncheck **Use all Active Directory domains for authentication** and enable only the domains you need: it is more secure, and faster for usernames without a domain. Unusable domains (one-way trust, selective authentication) are listed separately.
- **Identity resolution** (Advanced Settings), for names without domain markup such as a SAM name: **Reject the request**, **Only search in the "Authentication Domains" from the joined forest** (default), or **Search in all the "Authentication Domains" sections**. A second setting decides what happens when some global catalogs are unreachable: **Proceed with available domains** or **Drop the request**.
- **Identity rewrite** (Advanced Settings): rules that change the identity before it reaches AD; the first matching rule applies. For example, `ACME\[IDENTITY]` rewritten as `[IDENTITY]@ACME.com` turns NetBIOS form into UPN form. Rewrite rules apply per join point, even when a scope is selected, and also to identities taken from certificates.

Pitfalls documented by Cisco:

- A user found and authenticated in **two** join points fails when the rule uses the all-join-points sequence: the identity is ambiguous. Use fully qualified names (UPN or `DOMAIN\user`) or authentication domains.
- Group retrieval fails when authentication and authorization use **different** join points.
- An alternate UPN suffix configured on one join point only restricts the lookup to that join point: configure it on all of them.

Each PSN can reserve resources for up to **ten join points** (**Advanced Tools > Join Point Prioritization**), so that a slow domain does not slow authentications against the others.

> **Exam trap.** A scope cannot appear in an authorization condition. "Authorize users of either domain by AD group with one rule" needs a condition per join point dictionary; the scope only simplifies authentication.

<!-- section: ad-advanced-settings | objectives: 2.1.1 -->
## Machine authentication, MAR and lockout protection

On the join point's **Advanced Settings** tab:

| Setting | Effect |
| --- | --- |
| Enable Machine Authentication | Computers authenticate with their AD machine account |
| Enable Machine Access Restrictions | Combines user and machine authentication before authorization: ISE caches the Calling-Station-IDs of authenticated machines (MAR cache) |
| Enable Password Change | Lets users change an expired password through PEAP or EAP-FAST |
| Enable dial-in check | Rejects users whose AD dial-in permission is denied |
| Use Kerberos for Plain Text Authentications | Kerberos instead of the default MS-RPC; needed for AD-protected accounts |

With MAR enabled, an authorization rule uses **WasMachineAuthenticated is True** together with the user's group: machine authentication must happen before the user's. In a PSN node group, **Enable MAR Cache Distribution** replicates the cache to the other members, so a user who reaches another PSN is not refused.

**Prevent Active Directory User Lockout** (**Enable Failed Authentication Protection**) compares the AD **badPwdCount** of the user with a maximum you set, lower than the AD lockout threshold; at the maximum, ISE stops sending that user's authentications to AD. It works for RADIUS and TACACS+, but only when the policy uses that **specific join point**, not a scope or a sequence scope.

**Advanced Tools > Advanced Tuning** (registry keys, meant for use under Cisco TAC guidance) sets preferred domain controllers per domain and the search attribute: **sAMAccountName** by default, CN or both with `IdentityLookupField`.

<!-- section: ldap-identity-source | objectives: 2.1.1, 2.2.1 -->
## Configuring an LDAP identity source

**Administration > Identity Management > External Identity Sources > LDAP > Add** creates an **LDAP instance**: one primary server (and optional secondary) with one user subtree and one group subtree. Different subtrees or directories need separate instances.

| Tab | Key settings |
| --- | --- |
| General | **Schema**: Active Directory, Sun Directory Server, Novell eDirectory or Custom (editing a predefined schema creates a Custom one); Subject Objectclass, **Subject Name Attribute** (should be indexed), Group Objectclass, **Group Map Attribute**; membership direction: **Group Objects Contain Reference To Subjects** (default; members stored as DN by default) or **Subject Objects Contain Reference To Groups** |
| Connection | Hostname/IP and **port 389** by default; **Anonymous Access** or **Authenticated Access** with **Admin DN** and password; **Secure Authentication** with an **LDAP Server Root CA**; **Server Timeout** 10 s by default (1-99); **Max. Admin Connections** 20 by default (1-99); **Test Bind to Server**; failover options; **Specify server for each ISE node** to give each PSN its own primary and secondary servers |
| Directory Organization | **Subject Search Base** and **Group Search Base** (DNs such as `dc=example,dc=com`); **Search for MAC Address in Format** (`xxxx.xxxx.xxxx`, `xxxxxxxxxxxx`, `xx-xx-xx-xx-xx-xx` or `xx:xx:xx:xx:xx:xx`, matching the directory); strip a domain prefix up to the last separator (`DOMAIN\user1` becomes `user1`) or a suffix from the first separator (`user1@domain` becomes `user1`) |
| Groups, Attributes | Add manually or select from the directory (**Retrieve Groups**, **Retrieve Attributes** with a sample user) |
| Advanced Settings | **Enable Password Change** for PAP (device administration) and EAP-GTC (network access) |

How ISE uses the instance:

- **Authentication**: search the user, then bind with the user's DN and password; ISE sends two search requests per authentication. Unreachable server or timeout is an external resource error; no entry is an unknown user; a wrong password is an invalid password.
- **User lookup and MAC address lookup** retrieve groups and attributes without authenticating, for example to authorize MAB endpoints listed in a directory.
- **Failover**: if the primary cannot be reached, ISE tries the secondary; **Always Access Primary Server First**, or **Failback to Primary Server After** a delay. The **primary** server must be reachable when you retrieve groups and attributes in the GUI; the secondary is used only at run time.
- **LDAPS**: import the full CA chain of the LDAP server's certificate into **Trusted Certificates** (root and intermediates, not the server certificate), check **Secure Authentication**, select the root CA, and open TCP 636.

> **Exam trap.** When Active Directory is configured as an LDAP store, nested groups and the primary group do not match and AD built-in groups are not supported. If a rule on a nested AD group never matches, the store is probably LDAP instead of a native join point.

<!-- section: key-points -->
## Key points

- LDAP supports PAP, EAP-GTC and certificate retrieval, never MS-CHAP: PEAP-MSCHAPv2 needs a native AD join point (or internal users).
- AD prerequisites: NTP, DNS with SRV and reverse records, a reachable global catalog, no NAT, AD account allowed to create the machine account; ports 88, 389, 445, 3268.
- Join point: Add, then Join each node (every PSN that authenticates); OU optional; join credentials not stored (except with Store credentials, for passive identity); Leave with credentials removes the machine account.
- Groups by SID (Select Groups From Directory, 500 at a time); attributes from a sample user or `host/` machine; both per join point.
- Up to 50 join points; scopes for authentication only; authentication domains, identity resolution and identity rewrite fix ambiguity and latency.
- MAR: Enable Machine Authentication plus MAR, rule on WasMachineAuthenticated, MAR cache distribution in node groups. Lockout protection uses badPwdCount on a specific join point.
- LDAP instance: schema, subject and group attributes, search bases, port 389 (636 with Secure Authentication), timeout 10 s, 20 admin connections, primary needed for GUI retrieval, MAC lookup formats.
