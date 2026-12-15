Topic 2.7 is the heart of daily ISE work: building the policy sets that receive RADIUS requests, the authentication rules that pick an identity source, and the authorization rules and profiles that decide what the session gets. Exam items show a policy set table, a Live Log line or an authorization profile and ask which rule matched, why the result differs from the intent, or which setting completes the design. This chapter uses the ISE 3.5 menus; device administration (TACACS+) policy sets follow the same structure with command sets and shell profiles instead of authorization profiles.

<!-- section: policy-set-structure | objectives: 2.7.1 -->
## Policy sets and the evaluation order

Network access policy sets are under **Work Centers > Network Access > Policy Sets** (device administration: Work Centers > Device Administration > Device Admin Policy Sets). Each row of the table is one policy set with a status, a name, conditions, and an **Allowed Protocols** service (or a RADIUS server sequence that proxies the request to another server). The **Hits** column counts matches and is the quickest way to see where requests land.

For each request ISE runs this sequence:

1. Select **one** policy set: the sets are checked in table order and the first set whose conditions match is used; if none matches, the **Default** policy set (always the last row) is used.
2. Check the request against the set's allowed protocols.
3. Evaluate the **authentication policy** to choose the identity source.
4. Evaluate the **local exceptions**, then the **global exceptions**, then the **authorization policy** rules.

Once a policy set is selected, ISE never falls through to another set. The Default policy set cannot be deleted and its conditions cannot be changed, but its allowed protocols and rules can be edited. Each policy set and each rule has a status: **Enabled** (default), **Disabled**, or **Monitor Only**. A rule in Monitor Only is evaluated, its result is not enforced, and the would-be result appears in the Live Log details, which is a safe way to test a new rule against live traffic.

| Policy set condition based on | Typical use |
| --- | --- |
| Network device group Device Type | Separate policy for switches and wireless controllers |
| Network device group Location | Per-site policy |
| Radius Called-Station-ID (carries the SSID on wireless) | One policy set per WLAN |
| Wired_MAB, Wired_802.1X and the wireless smart conditions | Split by access method |

> **Exam trap.** A request that matches a policy set lands there even if no rule inside fits it: it then falls to that set's own Default authentication and authorization rules, typically ending in DenyAccess. Moving rules into the right set, or ordering the sets so the specific one is above the generic one, fixes it; adding a rule to a set that is never selected does not.

From ISE 3.0, guest flow conditions belong in authorization rules, not in policy set conditions.

<!-- section: allowed-protocols-authentication | objectives: 2.7.1 -->
## Allowed protocols and authentication rules

Allowed protocols services are under **Policy > Policy Elements > Results > Authentication > Allowed Protocols**. The predefined **Default Network Access** service enables Process Host Lookup, PAP/ASCII, EAP-MD5, EAP-TLS, PEAP, EAP-FAST and EAP-TTLS (PEAP's default inner method is EAP-MS-CHAPv2). The device administration default allows PAP/ASCII, CHAP and MS-CHAPv1.

| Setting | Why it matters |
| --- | --- |
| Process Host Lookup | Lets ISE treat MAB requests (PAP or CHAP with Service-Type Call-Check and the MAC as user name, or EAP-MD5) as host lookups; clearing it breaks MAB |
| Per-set service | A guest SSID policy set can allow only host lookup and PAP; an employee set only EAP-TLS and PEAP |
| CHAP and AD | CHAP does not work with Microsoft Active Directory |

**Authentication rules** inside a set are evaluated top-down; the **first matching rule** chooses the identity source. The result is one of:

- an identity store: Internal Users, Guest Users, Internal Endpoints, an Active Directory join point, LDAP, a RADIUS token server (RSA or SafeWord), or a certificate authentication profile (for EAP-TLS);
- an **identity source sequence**: stores tried in order (the next store is tried when the current one does not know the user); Cisco recommends three, at most four, stores; a user who exists in more than one external database fails authentication;
- DenyAccess.

The default rules show the intended pattern: **MAB** (Wired_MAB or Wireless_MAB, Internal Endpoints), **Dot1X** (Wired_802.1X or Wireless_802.1X), and **Default** (no condition, All_User_ID_Stores: internal users, all AD join points and guest users).

**Options** set what happens when authentication does not succeed:

| Outcome | Default action | Choices |
| --- | --- | --- |
| Authentication failed (bad password, disabled user) | Reject | Reject, Drop, Continue |
| User not found | Reject (MAB rule: Continue) | Reject, Drop, Continue |
| Process failed (store unreachable) | Drop | Reject, Drop, Continue |

**Continue** sends the request on to authorization with an unsuccessful authentication status. The ISE 3.5 guide says that processing can continue after a failed authentication or an unknown user for **PAP/ASCII and MAB** (host lookup), and that it cannot for **PEAP, LEAP, EAP-FAST, EAP-TLS or RADIUS MS-CHAP**: for those, the request is rejected whatever the option says. Other passages of the guide are not consistent about EAP-TLS and EAP-MD5, so design Continue around MAB and PAP only.

> **Exam tip.** The MAB rule's "If user not found: Continue" is what makes unknown MAC addresses reach authorization, where a rule matching the unknown user returns a web redirection. Change it to Reject and every unknown device gets an Access-Reject before any guest portal can be offered.

In an identity source sequence, an unreachable store either stops the sequence with ProcessError or is treated as "user not found" so the next store is tried; choose per sequence. In authorization, NetworkAccess.AuthenticationIdentityStore holds the store that answered (the last store accessed, for a sequence).

<!-- section: conditions | objectives: 2.7.1 -->
## Building conditions

Conditions are built in the **Conditions Studio**, either inline in a rule or saved in the library (**Policy > Policy Elements > Conditions**) for reuse. ISE ships **smart conditions**, for example:

| Smart condition | Underlying test |
| --- | --- |
| Wired_802.1X, Wireless_802.1X | Normalized RADIUS flow type (wired or wireless 802.1X) |
| Wired_MAB, Wireless_MAB | Normalized RADIUS flow type (wired or wireless MAB) |
| WLC_Web_Authentication | Service-Type Login and NAS-Port-Type Wireless-IEEE802.11 |
| Catalyst_Switch_Local_Web_Authentication | Service-Type Outbound and NAS-Port-Type Ethernet |
| Network_Access_Authentication_Passed | NetworkAccess AuthenticationStatus equals AuthenticationPassed |
| Guest_Flow | NetworkAccess UseCase equals Guest Flow |
| EAP-TLS, EAP-MSCHAPv2, MAC_in_SAN | Protocol or certificate checks used by BYOD rules |

Rules to remember when reading or writing conditions:

- Operators include Equals, Not Equals, In, Not In, Matches (a regular expression, not a wildcard), Starts With, Not Starts With and Contains. A condition with **Not Equals** on an attribute that is absent from the request evaluates to **true**.
- Conditions combine in AND and OR hierarchies; a block can be saved to the library and reused.
- `Tunnel-Private-Group-ID` in a condition needs the tag: `Tunnel-Private-Group-ID EQUALS (tag=0) 77`.
- **Network conditions** (Policy > Policy Elements > Conditions > Network Conditions) match a device (IP, name or network device group), a device port, or an end station (IP, MAC, CLI or DNIS) against lists.
- **Time and Date** conditions (Policy > Policy Elements > Conditions > Common > Time and Date) limit a rule to days and hours; exceptions in the condition override its standard settings.
- Identity groups (for example IdentityGroup Name Equals Endpoint Identity Groups:GuestEndpoints), Active Directory group membership and profiler results (for example EndPoints LogicalProfile equals IP Phones) are all usable attributes.

<!-- section: authorization-rules | objectives: 2.7.1 -->
## Authorization rules and exceptions

Authorization rules are checked and matched in the order of the table, so place specific rules above generic ones: the **first matching rule** returns its results, one or more authorization profiles and, optionally, a security group. Before the regular rules, ISE checks the **local exceptions** of the set; only if no local exception matches does it evaluate the **global exceptions** shared by every policy set, and only if none of those matches does it evaluate the regular rules. A local exception therefore wins over a global one. Exceptions suit temporary overrides, such as quarantining a compromised endpoint identity group in every set without editing each policy.

The default policy set ships rules that show common patterns, among them Wi-Fi_Redirect_to_Guest_Login, Wi-Fi_Guest_Access, Employee_EAP-TLS, Employee_Onboarding, posture redirection rules, Profiled Cisco IP Phones (Cisco_IP_Phones), Wireless Black List Default (Blackhole_Wireless_Access), Basic_Authenticated_Access (Network_Access_Authentication_Passed to PermitAccess) and **Default** (DenyAccess, cannot be deleted). The guide's tables are not consistent about the status and conditions of the two Wi-Fi guest rules: read them on your own deployment rather than from memory.

| Ordering rule | Reason |
| --- | --- |
| Specific above generic | Engineering PCs on EAP-TLS above any rule that only checks Network_Access_Authentication_Passed |
| Post-portal rules above redirect rules | The guest or registered-device rule must sit above the rule that redirects unknown MAB endpoints, or users loop back to the portal |
| Deny exceptions in exceptions | Blocklists apply before every regular rule |
| Default last | Catches what nothing else matched |

> **Exam trap.** A rule higher in the table that also matches wins even if a lower rule is "more correct". When a Live Log shows PermitAccess for a contractor who should be restricted, look for a broad rule above the contractor rule before changing the profile.

<!-- section: authorization-profiles | objectives: 2.7.1 -->
## Authorization profiles and DACLs

Authorization profiles live under **Policy > Policy Elements > Results > Authorization > Authorization Profiles**. A profile has an access type (ACCESS_ACCEPT or ACCESS_REJECT), common tasks, advanced attributes, and a read-only Attributes Details pane that shows exactly what will be sent. Predefined profiles include PermitAccess, DenyAccess, Cisco_WebAuth, Cisco_IP_Phones and NSP_Onboard.

| Common task | Sent to the device |
| --- | --- |
| DACL Name | Downloadable ACL by name; predefined PERMIT_ALL_IPV4_TRAFFIC, PERMIT_ALL_IPV6_TRAFFIC, DENY_ALL_IPV4_TRAFFIC, DENY_ALL_IPV6_TRAFFIC (not editable: duplicate them) |
| ACL (Filter-ID) | An ACL already on the device; typed text needs the `.in` suffix for Cisco devices. On Catalyst 9000 switches, Filter-Id supports only numbered IP ACLs, in the ranges 1 to 199 and 1300 to 2699: `150.in` filters ingress, `150.out` egress, a value without suffix is applied outbound |
| VLAN | Tunnel-Private-Group-ID with the VLAN number or name |
| Voice Domain Permission | `device-traffic-class=voice` so a phone joins the voice domain in multi-domain or multi-auth mode |
| Web Redirection | CWA, Client Provisioning (Posture), Hot Spot, MDM Redirect or Native Supplicant Provisioning, plus the redirect ACL name sent as `url-redirect-acl` |
| Reauthentication | Session timer; RADIUS-Request (1) keeps the session up during reauthentication, the default (0) disconnects it |
| MACSec Policy | `linksec-policy=` must-secure, should-secure or must-not-secure |
| NEAT | `device-traffic-class=switch` for an authenticator switch |
| Web Authentication (Local Web Auth) | `priv-lvl=15` together with a DACL |
| Airespace ACL Name | ACL defined on the wireless controller |

For web redirection, **Static IP/Host Name/FQDN** redirects to a chosen PSN; without it, the endpoint is sent to the FQDN of the PSN that handled the request, which must therefore resolve in DNS for clients.

**Downloadable ACLs** (Policy > Policy Elements > Results > Authorization > Downloadable ACLs) are written with `any` as the source, which the switch replaces with the endpoint address; the IP version is IPv4, IPv6 or Agnostic, and Check DACL Syntax validates them. If the device cannot get a DACL that the profile names, the session fails. A Filter-ID or Airespace ACL, by contrast, must already exist on the device: a switch marks the user unauthorized when the Filter-Id ACL it receives is not configured.

> **Exam tip.** A DACL travels with the session and needs no local configuration; a Filter-ID ACL number and a redirect ACL name must match an ACL that exists on the switch or controller, character for character. "Authorization succeeded on ISE but the port stays unauthorized" often means the named ACL is missing on the device.

<!-- section: verify-policy | objectives: 2.7.1 -->
## Verifying which rule matched

**Operations > RADIUS > Live Logs** (on the Primary PAN) shows one line per request with the identity, endpoint ID, endpoint profile, **authentication policy**, **authorization policy**, **authorization profiles**, security group, network device and port, and failure reason. The detail report lists every step, including the policy set chosen, the identity store, and any Monitor Only rule that would have matched. Live Sessions adds CoA actions (reauthenticate, terminate, terminate with port bounce or port shutdown) to test a new rule on an existing session.

| Live Log shows | Look at |
| --- | --- |
| Policy set Default when a specific set was expected | The policy set conditions and their order |
| Authentication rule Default and "user not found" | The authentication rule conditions or identity source sequence |
| Authorization rule Default, DenyAccess | No regular rule matched; check conditions, operators and AD group names |
| Expected rule, but wrong VLAN or ACL on the switch | The profile's Attributes Details and the device ACL names |

<!-- section: key-points -->
## Key points

- Order: one policy set (first match, else Default), allowed protocols, authentication rule, local exceptions, global exceptions, authorization rules.
- Default Network Access enables Process Host Lookup, which MAB needs; CHAP cannot authenticate against AD.
- Authentication options default to Reject, Reject, Drop; the MAB rule continues on user not found; Continue works for MAB and PAP/ASCII, not for PEAP, LEAP, EAP-FAST, EAP-TLS or RADIUS MS-CHAP.
- Identity source sequences: three, at most four, stores; ProcessError or treat as not found when a store is down.
- Not Equals on a missing attribute is true; Matches is a regular expression; Tunnel-Private-Group-ID conditions need the tag.
- Monitor Only rules are evaluated and logged, not enforced.
- Profiles: DACL (downloaded, `any` source), Filter-ID (local numbered ACL on Catalyst 9000, `.in` for ingress), VLAN, voice domain, web redirection with `url-redirect-acl`, `priv-lvl=15` for local web auth.
- Verify in Live Logs: policy set, authentication rule, authorization rule and profile per request.
