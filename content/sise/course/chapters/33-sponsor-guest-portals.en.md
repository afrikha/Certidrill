Topic 3.3 is the configuration side of Cisco ISE guest services: the three guest portal types, the Sponsor portal, the sponsor groups that decide what each sponsor may do, and the portal settings that change what a guest or sponsor sees and which endpoint group a device lands in. Exam items describe a requirement ("receptionists may only see the accounts they created", "self-registered contractors need approval") and ask which portal, page setting or sponsor group option meets it. Everything here is configured under Work Centers > Guest Access > Portals & Components in ISE 3.5, and guest access and sponsor services are part of the Essentials license.

<!-- section: portal-types | objectives: 3.3.1 -->
## Guest portal types and the Sponsor portal

ISE ships three default Guest portals and one default Sponsor portal. You can create, duplicate, edit or delete Guest portals (default ones included); the default Sponsor portal cannot be deleted.

| Portal | How the guest gets access | Credentials |
| --- | --- | --- |
| Hotspot Guest | No account: the device is registered after the guest accepts the AUP (Device Registration WebAuth) | None, or an optional access code on the AUP page |
| Sponsored-Guest | A sponsor creates the account and hands over the credentials | Username and password (plus an optional access code) |
| Self-Registered Guest | The guest fills in a registration form; a sponsor may have to approve it | Username and password from the registration, optional registration code |
| Sponsor | Not a guest portal: employees log in to create, manage and approve guest accounts | Sponsor credentials from an identity source sequence |

The Sponsored-Guest and Self-Registered portals are the **credentialed** Guest portals: employees can also log in there with their own credentials if the portal's identity source sequence reaches their store. The **access code** is a shared code given only to people on site (whiteboard, lobby ambassador); the **registration code** plays the same role on the self-registration form.

The portals run on Policy Service nodes with session services enabled (Administration > System > Deployment > Edit node > Enable Session Services).

> **Exam trap.** A hotspot has no guest accounts, so nothing about guest types, username policy or sponsor approval applies to it. What it uses is an endpoint identity group (GuestEndpoints by default): the device is remembered there after the AUP and authorized by an authorization rule that matches the group.

<!-- section: portal-settings | objectives: 3.3.1 -->
## Portal Settings shared by Guest and Sponsor portals

Each portal has a **Portal Behavior and Flow Settings** tab (Portal Settings, then one block per page) and a **Portal Page Customization** tab. The page blocks you enable appear in the Guest Flow diagram; a disabled page is skipped.

| Portal Settings field | What to know |
| --- | --- |
| HTTPS Port | 8000 to 8999; default 8443 for every default portal except the Blocked List portal (8444). For posture, the Client Provisioning portal also uses 8905 and 8909 |
| Allowed Interfaces | PSN interfaces the portal runs on; they must exist on every PSN with Policy Services and use IP addresses in different subnets |
| Certificate Group Tag | Certificate for the portal's HTTPS; default tag Default Portal Certificate Group. Two portals on the same port and interface must use the same tag |
| Authentication Method | Credentialed and Sponsor portals: an identity source sequence or a SAML IdP. Default for sponsors: Sponsor_Portal_Sequence |
| Endpoint Identity Group | Hotspot: where accepted devices are stored (GuestEndpoints by default). Credentialed portals: the guest type decides |
| Purge Endpoints in this Identity Group when they Reach __ Days | Removes the devices daily; applies globally to that group |
| Employees Using this Portal as Guests Inherit … from | Guest type whose endpoint identity group stores employee devices; no other guest type attribute is inherited |

Page settings of the credentialed Guest portals:

| Page block | Options that exam items use |
| --- | --- |
| Login Page | Require an access code; rate limiting after failed logins (throttling, no lockout); Allow guests to create their own accounts (adds the self-registration pages); allow password recovery; social login; identity-provider guest portal for login |
| Acceptable Use Policy | On first login only, on every login, or every N days; a different AUP for employees, or skip it for employees (not both); require scrolling to the end |
| Guest Change Password | Guests change the password after login; sponsors can then only reset it to a random one |
| Guest Device Registration | Register the device automatically in the portal's endpoint group, or let guests register devices by MAC address; the maximum number of devices comes from the guest type |
| BYOD Settings | Let employees onboard personal devices from this portal, optionally choose guest access only |
| Guest Device Compliance | Redirect to the Client Provisioning page for posture; guests support only the temporal agent |
| VLAN DHCP Release | Release and renew the IP address after a VLAN change, with delays to release, to CoA and to renew; Windows devices only (the guide ties it to Internet Explorer, now retired), not mobile devices, whose users renew the address manually |
| Authentication Success | Originating URL, Authentication Success page or a fixed URL |

The **Portal Test URL** shown after saving opens the portal without a RADIUS session, so flows that need one (client provisioning, BYOD, redirects) cannot be tested end to end with it.

> **Exam tip.** "Devices must not see the portal again on the next connection" means **Automatically register guest devices** plus an authorization rule on that endpoint identity group, so web authentication is no longer needed for registered devices.

<!-- section: self-registration | objectives: 3.3.1 -->
## Self-registration and sponsor approval

The Self-Registration Page Settings decide what a self-registering guest receives:

- **Assign self-registered guests to guest type** and **Account valid for** (days, hours or minutes) set the access duration.
- **Require a registration code**, **Fields to include** (location, SMS provider, person being visited, custom fields), and an AUP with **Require acceptance**.
- **Only allow guests with an email address from** (allowed domains) and **Do not allow guests with an email address from** (blocked domains). An empty allowed list accepts any domain except the blocked ones.
- **Send credential notification automatically using** Email or SMS: choosing one makes the email address or SMS provider field mandatory.
- **After registration submission, direct guest to** the Self-Registration Success page, the Login page with instructions, or a URL.

**Require self-registered guests to be approved** adds the approval options. **Email approval request to** either fixed **sponsor email addresses** (each recipient is checked against a sponsor group when clicking the link) or the **person being visited** (the field becomes required on the form). Approve and deny links carry a token; **Links are valid for** sets their lifetime, and **Require sponsor to provide credentials for authentication** forces a login to the Sponsor portal before approval. **Sponsor is matched to a Sponsor Portal to verify approval privileges** lists the sponsor portals whose identity source sequences identify the approver; the first one in the list sets the look of the page. Single-click approval works only with sponsors authenticated by Active Directory or LDAP, and the sponsor needs a valid Email attribute in that store.

When approval is required, the Success page cannot show the username and password: credentials are delivered only after approval. **Allow guests to login automatically from self-registration after sponsor's approval** logs the guest in once the sponsor approves.

> **Exam trap.** Approval needs two settings in two places: the portal requires approval, and the approver's sponsor group must have **Approve and view requests from self-registering guests**. With only the portal setting, the sponsor receives the email but cannot approve.

<!-- section: sponsor-groups | objectives: 3.3.1 -->
## Sponsor groups: membership and permissions

Sponsor groups (Work Centers > Guest Access > Portals & Components > Sponsor Groups) hold the permissions; they are independent of the Sponsor portals, and the same matching runs whatever portal the sponsor uses. A sponsor is a member when both are true:

1. The sponsor belongs to at least one **Member Group**: a user identity group or a group from an external store such as Active Directory.
2. The sponsor satisfies **all** the optional **Other Conditions** (attributes from Active Directory, LDAP, SAML, ODBC or internal users; not RADIUS Token or RSA SecurID).

A sponsor in several groups gets the combination: a permission enabled in any group, the guest types and locations of every group, and the largest numeric value (such as the batch size). A sponsor in no enabled group cannot log in to any Sponsor portal. A group is enabled only with at least one guest type and one location; **Disable Sponsor Group** blocks its members temporarily. The default groups cannot be deleted.

| Setting area | Options |
| --- | --- |
| Sponsor Can Create | Import (multiple known guests, desktop browsers only) with **Limit to batch of**; Random (placeholder accounts) with a username prefix; start date limit in days; a sponsor can create up to 10,000 accounts |
| Sponsor Can Manage | Only accounts sponsor has created; accounts created by members of this sponsor group; all guest accounts |
| Sponsor Can | Update contact information; view and print passwords; send SMS; reset passwords; extend accounts; delete accounts; suspend accounts (with an optional reason); approve self-registration requests (any pending, or only those assigned to the sponsor); use the Guest REST API; create accounts on behalf of other sponsors (trusted service accounts only) |

The three default groups match the three management scopes: **ALL_ACCOUNTS**, **GROUP_ACCOUNTS** (accounts created by the same sponsor group) and **OWN_ACCOUNTS** (accounts the sponsor created, tracked by the sponsor's email). The Admin portal's **Manage Accounts** link opens the Sponsor portal with ALL_ACCOUNTS rights. Internal administrator accounts such as the default `admin` cannot be part of a sponsor group; an administrator authorized from an external store can.

**Suspend guests' accounts** also sends a CoA Terminate, so a suspended guest is removed from the network at once, not at the next login.

> **Exam trap.** "The sponsor can log in but sees no Import option" points to the sponsor group (Import not allowed), not to the portal. "The sponsor gets *Invalid username or password*" while the credentials are right points to membership: the sponsor's identity group is in no enabled sponsor group, the group is disabled, or the internal account is disabled.

<!-- section: sponsor-portal | objectives: 3.3.1 -->
## Sponsor portal settings

The Sponsor portal has the same port, interface and certificate settings as the Guest portals, plus:

| Setting | Behavior |
| --- | --- |
| Fully Qualified Domain Name | One or more FQDNs or host names, comma-separated without spaces; they must resolve in DNS to a PSN (or a load balancer VIP) and appear in the certificate SAN to avoid warnings |
| Authentication Method | Identity source sequence (default Sponsor_Portal_Sequence) or SAML IdP |
| Idle Timeout | 1 to 30 minutes |
| Allow Kerberos SSO | Uses the sponsor's Windows login; the sponsor's PC, the PSN and the portal FQDN must be in the same AD domain; not available on Guest portals |
| SSIDs Available to Sponsors | Networks the sponsor can name in guest notifications |
| Login, AUP, Change Password, Post-Login Banner pages | Rate limiting; AUP frequency; password change only for sponsors in Internal Users |

On the Portal Page Customization tab, **Create Account for Known Guests > Settings** chooses which fields sponsors fill in (it applies to known, random and imported guests, and the import template follows it).

<!-- section: authorize-portals | objectives: 3.3.1 -->
## Authorizing and customizing portals

A portal is used only once it is **authorized**: an authorization profile redirects to it, and an authorization rule returns that profile.

1. Policy > Policy Elements > Results > Authorization > Authorization Profiles: enable Web Redirection, choose the redirection type (Centralized Web Auth for credentialed portals, Hot Spot for a hotspot), the redirect ACL name defined on the network device, and the portal by name.
2. Policy > Policy Sets: a rule that sends unknown MAB sessions to that profile, and above it a rule that permits devices already accepted (for a hotspot, the GuestEndpoints group).

Guest flow conditions such as `Network Access: UseCase EQUALS Guest Flow` belong in authorization rules (since ISE 3.0, not in policy set conditions); for a hotspot this condition works only when the portal uses the Reauthenticate CoA type. Before deleting a portal, remove or change the authorization profiles that point to it.

Customization covers themes, logos, banners, text and colors, a custom theme CSS file, translated language files, and the email, SMS and print notification templates.

> **Exam tip.** Match the symptom to the layer: the page never appears (redirect ACL, authorization rule or URL redirection on the device), the page appears with a certificate warning (certificate group tag or FQDN not in the SAN), the guest logs in but keeps the restricted access (no CoA or no rule for the post-login state).

<!-- section: key-points -->
## Key points

- Three Guest portals: Hotspot (no account, AUP and optional access code, GuestEndpoints), Sponsored-Guest (sponsor creates accounts), Self-Registered (form, optional registration code and sponsor approval). One Sponsor portal (cannot be deleted).
- Portal Settings: HTTPS port 8000 to 8999, default 8443 (Blocked List 8444); allowed interfaces on all PSNs; certificate group tag; identity source sequence; endpoint identity group and its purge days.
- Credentialed page settings: access code, rate limiting, self-registration, AUP frequency, password change, automatic device registration, BYOD, guest device compliance (temporal agent), VLAN DHCP release, success page.
- Approval: portal option plus the sponsor group's **Approve and view requests** permission; approver by fixed emails or person being visited; links with a lifetime; AD or LDAP sponsors only.
- Sponsor group membership: one member group AND all other conditions; several groups combine (any permission, all guest types and locations, largest number). Default groups ALL_ACCOUNTS, GROUP_ACCOUNTS, OWN_ACCOUNTS.
- Suspending a guest sends a CoA Terminate. Internal admin accounts cannot be sponsors.
- Sponsor portal: FQDN in DNS and the certificate SAN, Sponsor_Portal_Sequence, idle timeout 1 to 30 minutes, Kerberos SSO for sponsors only.
- A portal works only once an authorization profile (Web Redirection with redirect ACL and portal) and a rule use it.
