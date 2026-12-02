Securing user access combines several Admin console controls that the exam often places side by side: password rules, account recovery, 2-Step Verification (2SV) and its allowed methods, context-aware access, the admin roles that limit what each administrator can change, and Google session control, which decides how often users must sign in again. Most of them are set per organizational unit or configuration group, so the classic questions are about scope, inheritance and which setting actually meets the stated requirement.

<!-- section: password-policy | objectives: 4.1.1, 4.1.2 -->
## Password policies and account recovery

**Where:** Admin console > **Security** > **Authentication** > **Password management** (Security Settings privilege). The policy is set **per OU**: child OUs inherit, **Override** sets a different value, **Inherit** restores the parent's.

| Setting | Values and behavior |
| --- | --- |
| **Enforce strong password** | Rates passwords for randomness and rejects common, easily guessed, username-matching and breached passwords |
| **Length** | Minimum and maximum between **8 and 100** characters |
| **Enforce password policy at next sign-in** | Users whose password doesn't meet the policy must change it at next sign-in; if unchecked they keep it until they change it themselves |
| **Allow password reuse** | On or off; the number of remembered passwords can't be configured |
| **Expiration** | Off by default; set a period (for example 90 or 180 days) for compliance. Applies to browser sign-ins, not to OAuth apps or phone-only use. Users see pop-ups 30 days before expiry (they stop after the user closes the alert three times) |

When you first set an expiration period, users whose password is already older than the period must change it at their next sign-in.

**Exceptions to the strength and length rules:**

| Case | Effect |
| --- | --- |
| Passwords set as hashes (bulk upload, Directory API, Password Sync, GCDS) | Rules not applied |
| Password reset manually by an admin | Rules not applied: check **Ask user to change their password when they sign in** |
| Users who sign in through a third-party IdP with SAML | The IdP controls authentication, but Google documents a known issue: password policies are currently **enforced** for SAML IdP users. Google recommends turning off password enforcement for SSO users and not requiring a change at next sign-in |
| Users who sign in through an OIDC IdP | Policy not enforced |

**Monitoring strength:** **Reporting** > **User reports** > **Accounts** (password strength and compliance columns; Reports privilege).

**Resetting and forcing changes:** from the user's page, **Reset password** (generate or type one, and optionally require a change at next sign-in). A Help Desk Admin can reset passwords of **non-admin** users only.

**Account recovery** (**Security** > **Authentication** > **Account recovery**) has two separate switches:

| Switch | Effect |
| --- | --- |
| Allow **super admins** to recover their account | A super admin who forgot the password can recover it with the recovery phone or email on their account |
| Allow **users and non-super admins** to recover their account | Users can use their own recovery email or phone (they must add one) |

If self-recovery is off, the user contacts an admin, who resets the password. For a user locked out by 2SV, the admin opens the user's **Security** panel and gets **backup verification codes** for them. The exam guide mentions "security questions", but Google's current admin help documents no security-question setting: account recovery relies on the recovery email and phone, admin password resets and backup codes.

> **Exam trap.** Turning on **Enforce strong password** doesn't change existing weak passwords on its own. Users are only forced to comply if you also check **Enforce password policy at next sign-in** (or the password expires).

> **Exam tip.** If an organization uses a SAML IdP for all sign-ins, the password policy that matters lives in the IdP. Because of the documented known issue (Google password policies are currently enforced on SAML users), turn off password enforcement at next sign-in for those users rather than tightening Admin console rules.

<!-- section: two-step-verification | objectives: 4.1.1, 4.1.3 -->
## Enforcing 2-Step Verification and choosing methods

**Where:** **Security** > **Authentication** > **2-step verification**. Changing these settings requires a **super administrator**. Google is enforcing 2SV for administrator accounts.

Recommended rollout order:

1. Tell users the plan (optional or required, deadline, method).
2. Check **Allow users to turn on 2-Step Verification** with **Enforcement: Off**.
3. Users enroll (security key, Google prompt, Google Authenticator, text or call, backup codes).
4. Track enrollment in the **Security** user report and the security health page.
5. Turn on enforcement.

| Setting | Options |
| --- | --- |
| **Enforcement** | **Off**; **On** (immediate); **Turn on enforcement from date** (starts within 24 to 48 hours of the date, users see reminders) |
| **New user enrollment period** | From **1 day to 6 months**: new users can sign in with only a password during that period |
| **Frequency** | **Allow user to trust the device** (skip 2SV on that device); leave off unless users change devices often |
| **Methods** | **Any**; **Any except verification codes via text, phone call**; **Only security key** |
| **Security codes** | Don't allow; allow without remote access; allow with remote access (for example a remote VM). Valid 5 minutes |

**Only security key** now accepts **security keys and passkeys**, which give the same phishing resistance. With this option you must set a grace period for **backup verification codes** generated by the admin; users can't generate their own.

| Requirement | Method setting |
| --- | --- |
| Phishing-resistant sign-in for finance and admins | **Only security key** (keys or passkeys) for that OU or group |
| Stop SIM-swap risk but keep the Authenticator app | **Any except verification codes via text, phone call** |
| Let new hires sign in before they enroll | **New user enrollment period** |
| Contractors on many shared devices | Don't allow trusting the device |

> **Exam trap.** Users who rely only on SMS codes are **locked out** when you switch the method to "Any except verification codes via text, phone call". Tell them to enroll another method before the enforcement date.

> **Exam trap.** Enforcing 2SV with no enrollment period locks out new users who haven't set up a second factor yet. Use **New user enrollment period** so they can sign in once and enroll.

<!-- section: context-aware-access | objectives: 4.1.4 -->
## When to use context-aware access

**Context-aware access (CAA)** lets or blocks access to apps based on context: user identity, location, device security status and IP address. **Where:** **Security** > **Access and data control** > **Context-Aware Access**.

**Editions:** Frontline Standard and Plus, Enterprise Standard and Plus, Education Standard and Plus, Enterprise Essentials Plus, Cloud Identity Premium.

| Building block | Fact |
| --- | --- |
| **Context conditions** | Formerly called **access levels**. Basic mode or Advanced mode (Common Expression Language) |
| Policies | Combine conditions and assign them to apps: Google apps, SAML apps, third-party apps or the Admin console |
| Scope | OUs or configuration groups (groups can contain users from any OU) |
| Who is covered | Only users with a license of a supported edition (others keep access even if their OU or group is targeted); policies control end-user access and don't restrict Google API access from **service accounts** (backup or eDiscovery tools hitting Drive may need their subnets allowed or their service account exempted) |
| Device attributes | Require **endpoint verification**, turned on in the Admin console and set up on devices |
| User experience | Remediation and custom messages help users unblock themselves |

| Requirement | Is CAA the answer? |
| --- | --- |
| Drive and Gmail only from the corporate IP range | Yes: IP condition on Drive and Gmail |
| Only from encrypted, company-managed devices | Yes: device condition (endpoint verification) |
| Block personal devices from a SAML HR app | Yes: policy on the SAML app |
| Users must use a second factor | No: 2SV |
| Users must sign in again every 8 hours | No: Google session control |
| Prevent sharing of files with card numbers | No: DLP |

> **Exam tip.** Test a new policy on a small OU or group first and read the Context-Aware Access log to see what it blocks. A policy on the Admin console applies to administrators too, so keep a way in before restricting admin access.

<!-- section: security-policies-scope | objectives: 4.1.5 -->
## Applying security policies to users and groups

Most security settings (passwords, 2SV, session control, CAA, Takeout, Marketplace install settings) apply to an **organizational unit**, and many can also target a **configuration group**.

| Rule | Consequence |
| --- | --- |
| Child OUs inherit from the parent | Change the top-level OU to apply a baseline to everyone |
| **Override** on a child OU | The OU keeps its own value even when the parent changes |
| **Inherit** | Removes the override |
| A configuration group setting **overrides the OU** setting | Use groups for cross-department populations (all finance approvers, all contractors) without moving users between OUs |
| A group setting is removed with **Unset** | The user falls back to the OU value |
| Several groups apply | You set the group priority |

Design pattern: keep OUs for broad, stable differences (staff vs contractors, regions), and use security or configuration groups for exceptions such as "security keys for anyone handling payments".

> **Exam trap.** An admin moved a user to a stricter OU, but the user still has the old behavior: check whether a **group** setting applies to the user, because groups win over OUs. Also allow for propagation time (often up to 24 hours).

<!-- section: admin-roles | objectives: 4.1.6 -->
## Assigning prebuilt and custom admin roles

**Where:** **Account** > **Admin roles** to view and create roles; assign from the role (**Assign users**) or from the user's page (**Admin roles and privileges**). Only a **Super Admin** can assign admin roles.

| Prebuilt role | Can do |
| --- | --- |
| **Super Admin** | Everything, including managing other admins and restoring deleted users |
| **Groups Admin** | Manage groups, members, access settings and security labels |
| **Groups Editor** | Groups Admin except adding or removing security labels |
| **Groups Reader** | View groups |
| **User Management Admin** | Manage **non-admin** users (create, rename, suspend, reset passwords) |
| **Help Desk Admin** | Reset passwords of non-admin users, view profiles and OU structure |
| **Services Admin** | Manage service settings such as Calendar, Drive and Docs, Chrome devices, alert center (not Vault) |
| **Mobile Admin** | Mobile devices and endpoints: policies, apps, wipe (only for customers who signed up after February 2018) |
| **Storage Admin** | Storage limits and storage reports, plus full access to Reports and Drive settings |
| **Directory Sync Admin** | Set up and run Directory Sync |
| **Role Reader Admin**, **Role Assignment Reader Admin** | View roles, and also who holds them |
| **Multi-party approval Admin** | Approve or deny sensitive admin actions |

**Scoping:** User Management Admin and Help Desk Admin can be limited to specific **OUs**. Groups Editor and Groups Reader can be granted over all groups, security groups only or non-security groups only.

**Custom roles:** **Create new role**, select Admin console and Admin API privileges (for example only *Users > Read* and *Reset password*), then assign it, optionally to an OU. Use a custom role when no prebuilt role matches least privilege. Roles can also be assigned to a **security group**, so membership grants the role.

**Super admin practices:** at least one super admin is required; Google recommends **two**. Use the super admin account only for super admin tasks, with a security key, and delegate daily work through narrower roles.

> **Exam trap.** A User Management Admin **can't** reset an administrator's password or change admin accounts: only a Super Admin can. And Help Desk Admin is limited to password resets, not suspensions.

<!-- section: session-control | objectives: 4.1.7 -->
## Configuring user sign-out with Google session control

**Where:** **Security** > **Access and data control** > **Google Session control** (Security Settings privilege). Apply per OU or configuration group (groups override OUs).

| Fact | Detail |
| --- | --- |
| Setting | **Web session duration**: how long before users must sign in again on the web |
| Default | **14 days** |
| Never expire | Possible: users never have to sign in again |
| When it expires | "Verify it's you" page: users sign in again |
| Taking effect | After users sign out and in again; to force it sooner, **reset the user's sign-in cookies** (one user at a time) |
| Admin console sessions | One hour; not configurable |
| Native mobile apps (Gmail, Calendar on Android, iOS) | Not affected; sessions last until a reauthentication event such as a password reset. Chrome on Android or iOS follows the setting only when the user isn't signed in to Chrome |
| OAuth apps and ChromeOS | Not enforced (ChromeOS uses its own maximum user session length) |
| Third-party IdP | Make the IdP session expire **before** the Google session, otherwise Google renews silently |
| Google Cloud console and gcloud | Separate Google Cloud session control |

**Editions:** Frontline Standard and Plus, Business Plus, Enterprise Standard and Plus, Enterprise Essentials Plus, Education Fundamentals, Standard and Plus, Cloud Identity Premium.

> **Exam trap.** Session length is not an inactivity timeout and does not sign users out of the Gmail mobile app. For a "lost phone" scenario, sign the user out of all sessions from the user's page and reset the password, or wipe the account through device management.

<!-- section: key-points -->
## Key points

- Password policy per OU: strong password, length 8 to 100, reuse, expiration (off by default). Existing weak passwords change only with **Enforce at next sign-in** or expiry. Not applied to hashed uploads, admin resets or SSO users.
- Account recovery: separate switches for super admins and for users; locked-out 2SV users get **backup codes** from an admin.
- 2SV: allow, let users enroll, then enforce (now or from a date); enrollment period 1 day to 6 months; methods Any, Any except SMS/call, Only security key (keys and passkeys).
- CAA: context conditions (formerly access levels) on IP, device, location; monitor then active; Enterprise Standard/Plus, Education Standard/Plus, Frontline, Cloud Identity Premium; device rules need endpoint verification.
- Groups override OUs; Override/Inherit on OUs; Unset on groups.
- Roles: Super Admin assigns roles; User Management and Help Desk Admins manage non-admins only and can be OU-scoped; custom roles for least privilege; keep two super admins.
- Session control: default 14 days, web only, not mobile apps or the Admin console (1 hour); IdP session must be shorter.
