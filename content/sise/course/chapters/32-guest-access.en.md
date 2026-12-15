Topic 3.2 asks you to configure guest access services in Cisco ISE 3.5: choosing between the Hotspot, Sponsored-Guest and Self-Registered Guest flows, defining guest types and account lifetimes, and writing the authorization rules that move a guest from the redirect to the final access. Exam items describe a business need ("visitors accept terms, no accounts", "contractors for six months", "self-registration approved by the host") and ask for the portal, guest type or rule that meets it. The web redirection itself is chapter 31; sponsor portals, sponsor groups and portal page customization are chapter 33.

<!-- section: guest-architecture | objectives: 3.2.1 -->
## Guest services and the three guest flows

Guest portals run on **Policy Service nodes**: the PSN must have the Policy Service toggle and **Enable Session Services** turned on (Administration > System > Deployment). Configuration is written to the PAN, and the MnT node collects the guest, sponsor and device activity used in reports. Guest access and sponsor services are part of the Essentials license, the base tier. Guest objects live under **Work Centers > Guest Access**.

| Flow | Credentials | Who creates the account | Endpoint identity group | Typical need |
| --- | --- | --- | --- | --- |
| **Hotspot** | None; AUP acceptance, optional access code | No account at all | Set in the portal (default GuestEndpoints) | Coffee-shop style internet access |
| **Sponsored-Guest** | User name and password, optional access code | A sponsor, in the Sponsor portal | Set by the guest type | Visitors and contractors vetted by an employee |
| **Self-Registered** | User name and password, optional registration code | The guest, with optional sponsor approval | Set by the guest type | Many visitors, little staff effort |

Sponsored-Guest and Self-Registered are the **credentialed** portals. ISE ships one default portal of each type; a portal can be duplicated to create, for example, one portal for monthly contractors and another for daily visitors.

| Credential | Applies to | Where it is entered |
| --- | --- | --- |
| User name | Credentialed portals; generated from the Guest Username Policy | Login page |
| Password | Credentialed portals; Guest Password Policy | Login page |
| Access code | Hotspot (on the AUP page) and sponsored guests (on the login page, with user name and password) | Shared code shown on site, so only people physically present can use it |
| Registration code | Self-registering guests | Self-Registration form |

Employees can also log in to a credentialed guest portal with their own credentials, if the portal's identity source sequence includes their store (Active Directory, LDAP, internal users). The portal setting "Employees using this portal as guests inherit login options from" picks the guest type whose endpoint identity group stores their devices. Devices onboarded through BYOD are not treated as guest devices.

> **Exam trap.** "Guests must not need accounts" means Hotspot, not a Self-Registered portal with automatic approval. Conversely, a Hotspot portal cannot identify individual guests: if the requirement says each guest must be traceable to a name or email address, a credentialed portal is needed.

<!-- section: hotspot | objectives: 3.2.1 -->
## Hotspot guest access

The Hotspot portal uses **Device Registration WebAuth (DRW)**: the device, not a user, is registered.

1. MAB for an unknown MAC address matches a redirect rule that returns a Hotspot redirect profile. The URL has the form `https://ip:port/guestportal/gateway?sessionID=...&portal=...&action=cwa&type=drw`.
2. The guest sees the AUP page (and enters the access code if one is required) and accepts it.
3. ISE adds the endpoint to the portal's **endpoint identity group** and sets its AUP accepted attribute.
4. ISE sends a **CoA**; the NAD sends a new MAB request.
5. The new MAB finds the endpoint in the group, and an authorization rule on that group (for example, Identity group GuestEndpoints) returns guest access.

| Hotspot detail | Value or behavior |
| --- | --- |
| Endpoint identity group | Required for the Hotspot portal (default GuestEndpoints) |
| CoA type | The DRW flow uses Termination CoA for wired and wireless (Change of Auth when VLAN DHCP Release is on); the portal supports Reauthenticate and Terminate |
| Guest_Flow condition in the final rule | Usable only when the portal uses the Reauthenticate CoA type |
| VLAN DHCP Release | Windows devices only (the guide ties the release and renew to Internet Explorer, now retired); it does not work on mobile devices, so use ACLs on the controller instead of a VLAN change |
| When is the AUP shown again? | Only after the endpoint leaves the endpoint identity group (deleted or purged) |

The last line matters operationally: a returning device skips the portal as long as its MAC address is in the group. The portal setting **Purge Endpoints in this Identity Group when they Reach N Days**, or an endpoint purge policy (Administration > Identity Management > Settings > Endpoint Purge), decides how long that lasts.

> **Exam tip.** The Hotspot portal has no user identity, so the final rule matches the **endpoint identity group**, never a user identity group or the Guest Users store. A design where the final rule checks "IdentityGroup equals Guest" for Hotspot users never matches.

<!-- section: credentialed | objectives: 3.2.1 -->
## Sponsored and self-registered guests

**Sponsored guests.** A sponsor (an employee in a sponsor group) creates accounts in the Sponsor portal, choosing a guest type and the access dates, and sends the credentials by email, SMS or print. The guest logs in on the Sponsored-Guest portal. Which guest types a sponsor can use, and whose accounts the sponsor can manage, depend on the sponsor groups (default groups ALL_ACCOUNTS, GROUP_ACCOUNTS and OWN_ACCOUNTS; chapter 33).

**Self-registered guests.** The Self-Registration page settings define:

| Setting | Effect |
| --- | --- |
| Assign self-registered guests to guest type | Sets access time, logon options and endpoint group for every account from this portal |
| Account valid for | Account duration, unless a sponsor extends it |
| Require a registration code | Code given on site, needed to submit the form |
| Fields to include | Which fields show and which are mandatory (Person being visited, SMS provider, custom fields) |
| Only allow / Do not allow guests with an email address from | Allowed and blocked email domains |
| Require self-registered guests to be approved | Approval by the person being visited or by listed sponsor email addresses, with approve and deny links valid for a set time |
| Allow guests to login automatically from self-registration after sponsor's approval | Skips the manual login after approval |

After submission the guest is sent to a Self-Registration Success page (which can allow direct login), to the login page, or to a URL, and receives the credentials by email or SMS if configured. When approval goes to listed sponsors, the sponsor authenticates on a Sponsor portal and must belong to a sponsor group allowed to approve accounts; single-click approval links require the sponsor portal to authenticate against Active Directory or LDAP.

**Guest device registration.** In credentialed portals, **Automatically register guest devices** creates an endpoint for the device and places it in the endpoint identity group used for the portal's guests (for credentialed portals, the group set by the guest type), so a rule on that group can admit the device later without web authentication. When the guest type's maximum number of devices is reached, the oldest registered device is removed.

**Device compliance.** A credentialed portal can send guests to the Client Provisioning page for posture after the AUP and password change; this works only with CWA and only with the temporal agent. Rules then combine NetworkAccess:UseCase equals GuestFlow with the posture status (Compliant, NonCompliant).

<!-- section: guest-types | objectives: 3.2.1 -->
## Guest types and the account lifecycle

Every guest account has a **guest type** (Work Centers > Guest Access > Portals & Components > Guest Types). The guest type defines the user identity group of the guest, so authorization rules can differentiate contractors from daily visitors. Defaults:

| Guest type | Intended duration |
| --- | --- |
| Contractor | Long access, up to a year |
| Daily | 1 to 5 days |
| Weekly | A couple of weeks |

| Guest type setting | Detail |
| --- | --- |
| Account duration starts | From first login (account waits in Awaiting first login until then) or From sponsor-specified date |
| Maximum account duration | 1 to 999 days, hours or minutes; enforced in the Sponsor portal |
| Allow access only on these days and times | Limits access days and hours (and the sponsor's calendar) |
| Maximum simultaneous logins | With the action when exceeded: disconnect the oldest or the newest connection, optionally redirecting to an error page |
| Maximum devices guests can register | Oldest device removed when exceeded |
| Endpoint identity group for guest device registration | Default GuestEndpoints |
| Allow guest to bypass the Guest portal | Guest credentials work directly in 802.1X supplicants or VPN clients, without the portal or its AUP |
| Account expiration notification | Email or SMS a set time before expiry |
| Sponsor groups | Which sponsor groups may create accounts of this type |

The ISE 3.5 guide is not consistent about which guest type changes reach accounts that already exist: it says that changes apply to existing accounts of the type, but also that changes to the Maximum Access Time settings (such as when the account duration starts) do not apply to existing accounts, and that the maximum devices setting affects only new accounts. Logged-in guests see changes only after logging in again. Plan guest type changes before accounts are created, and check existing accounts after a change. A guest type in use cannot be deleted; remove it from sponsor groups and self-registration portals first.

**Lifecycle.**

- During a guest flow, the Access-Accept carries **Session-Timeout** set to the seconds left on the guest account; a Session-Timeout configured in the authorization profile takes precedence.
- Expired accounts cannot log in. The account purge policy checks expiry and sends notifications every 20 minutes, so durations under 20 minutes may expire without a notice.
- Expired accounts are purged every 15 days by default (Work Centers > Guest Access > Settings > Guest Account Purge Policy), or on a custom schedule, or with Purge Now. Sponsors can extend an expired account until it is purged; endpoints and logs are kept.
- **Guest Remember Me**, enabled by default on new installations, shows the guest's user name rather than the MAC address in reports.

> **Exam trap.** Maximum simultaneous logins is enforced only when the guest authorization profile has Access Type ACCESS_ACCEPT. To show the error page, the guest type uses "Disconnect the newest connection" with the redirect option, and an authorization rule matching NetworkAccess.SessionLimitExceeded redirects to the portal.

<!-- section: guest-authorization | objectives: 3.2.1 -->
## Authorizing guest portals

Each portal needs an authorization profile that redirects to it (Web Redirection, Centralized Web Auth or Hot Spot, the redirect ACL, the portal name) and rules that use it. Since ISE 3.0, guest flow conditions belong in **authorization rules**, not in policy set conditions.

| Order | Rule | Condition | Result |
| --- | --- | --- | --- |
| 1 | Contractor access | Guest_Flow and user identity group of the Contractor guest type | Contractor VLAN or DACL |
| 2 | Visitor access | Guest_Flow, or endpoint identity group GuestEndpoints | Internet-only DACL, Guest SGT |
| 3 | Redirect | Wired_MAB or Wireless_MAB | Redirect profile to the guest portal |
| 4 | Default | none | DenyAccess |

The authentication side needs the MAB rule with "If user not found: Continue". Guest credentials themselves are checked by the portal against the portal's identity source sequence, not by the MAB rule. When matching MAC addresses in a condition on an attribute such as Calling-Station-ID, use a MAC operator (for example Mac_equals) so all MAC formats match.

<!-- section: guest-troubleshooting | objectives: 3.2.1 -->
## Guest decisions and troubleshooting

| Situation | Answer |
| --- | --- |
| Visitors must accept terms, no accounts, internet only | Hotspot portal, GuestEndpoints, final rule on the endpoint group |
| Visitors register themselves but the host must approve | Self-Registered portal, approval sent to the person being visited |
| Contractors need months of access and their own VLAN | Sponsored accounts with the Contractor guest type; rule on its user identity group |
| Guests must use the secure SSID without the portal | Guest type option Allow guest to bypass the Guest portal |
| Returning Hotspot device never sees the AUP again | Endpoint still in the group; shorten the group purge setting |
| Guest logs in, then sees the portal again | Final rule below the redirect rule, or CoA not accepted by the NAD |
| Guest account vanished | Expired and purged by the guest account purge policy |

<!-- section: key-points -->
## Key points

- Portals run on PSNs with Policy Service and Session Services enabled; three default guest portals: Hotspot, Sponsored-Guest, Self-Registered.
- Hotspot: no credentials, AUP and optional access code, DRW, endpoint identity group required, Termination CoA in the DRW flow; the AUP returns only when the endpoint leaves the group.
- Credentialed portals: user name and password; access code (sponsored login) or registration code (self-registration); employees allowed through the identity source sequence.
- Self-registration: guest type, duration, allowed and blocked email domains, approval by the person visited or listed sponsors.
- Guest types (Contractor up to a year, Daily 1 to 5 days, Weekly) set the user identity group, duration, simultaneous logins, device limit, endpoint group and portal bypass.
- Session-Timeout equals the remaining account time; expiry checked every 20 minutes; expired accounts purged every 15 days by default.
- Guest rules live in authorization policy: final-access rules (Guest_Flow, guest type group, GuestEndpoints) above the MAB redirect rule.
