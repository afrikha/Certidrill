Halden Marine repairs ships in four ports. In one week, its security manager received three pieces of news. A foreman's phone was left in a taxi. The password of an administrator appeared in a list of stolen passwords. And a visitor opened the calendar of a director on a room device. Three doors, and each one closes in a different way. Chapter 22 explains the roles and chapter 11 the single sign-on (SSO) agreement. This chapter uses them, and the device settings, as *protection*.

<!-- section: administrators | objectives: 6.1.1 -->
## Fewer rights, but never a single key

An administrator account is worth more to an attacker than any other. The first protection is to have few of them, each with a small role.

| Principle | In Control Hub |
| --- | --- |
| Least privilege | Give the smallest role that does the work. A **custom role** contains only the permissions that you choose |
| Few full administrators | Keep the number to a minimum, but **more than one** |
| Separation of duties | A full administrator doesn't read messages or manage legal holds. The **compliance officer** does |
| No self-service for sensitive rights | A full administrator can't give the compliance officer role to *themselves*: another full administrator must do it |
| Clean departures | Give roles to a **group**: a person who leaves the group loses the role |

Halden Marine had nine full administrators, because "it was simpler". After the review, two remain. The helpdesk received the support administrator role, the technicians of the ports the device administrator role, and the security team the **security activity administrator** role.

> **Exam trap.** "The full administrator can do everything, so the investigator should be a full administrator." No. The investigator of content is a compliance officer, and the reader of the administrator audit log is a security activity administrator.

<!-- section: external-administrators | objectives: 6.1.1 -->
## Administrators from outside

- An **external administrator** signs in with an account of another organization, with full or read-only rights. That administrator can't add other external administrators.
- A partner administrator who opens your organization from the partner's portal receives a **temporary** access. The name is in your list of external administrators while the access is active, then disappears.
- When the contract ends, revoke the privilege.

An external full administrator is also a safety exit. This person signs in through *their own* organization, so a failure of your identity provider doesn't stop them.

The other side: your multifactor rule doesn't apply to external administrators. They follow the policy of their own organization.

<!-- section: sign-in | objectives: 6.1.1 -->
## Sign-in: SSO, multifactor and sessions

A stolen password should not be enough. Where you add the second factor depends on who authenticates the user.

| Situation | Who applies multifactor authentication (MFA) |
| --- | --- |
| SSO with an identity provider | The **identity provider**, with its own rules. Webex receives the result |
| No SSO: password in Webex | **Webex**, with a code from an authenticator application |

For the second case, Control Hub has a switch, **Allow Multi-Factor Authentication**, then three levels:

1. **Allow users to configure their own MFA settings**: voluntary.
2. **Require mandatory MFA for selected apps**: for example the administration portal first.
3. **Enforce mandatory MFA for your organization**: everybody.

People who are already signed in aren't disconnected. They register their authenticator at the next sign-in. If someone changes phones, an administrator uses **Reset MFA** on the user's page, and the person registers again.

SSO has one more effect on security: when the account is disabled at the identity provider, a new sign-in isn't possible. But an application that is *already* signed in holds tokens. The section on phones deals with them. A token policy sets, for each type of client, how long the refresh token lives. If its automatic extension is on, a person who uses the application every day keeps a valid session and isn't asked to sign in again.

**Idle sessions.** Two different settings exist, and it is easy to swap them:

| Setting | Signs out |
| --- | --- |
| **Webex Control Hub Idle Timeout** | People in Control Hub. Each tab counts alone: activity in one tab doesn't keep another open |
| **Webex web client idle timeout** | Users of the Webex App in a **browser**. It can have one value inside the company network and another outside |

For the second one, the browser must know where it is. It tries to reach an internal web address that you publish only inside. This server must also accept cross-origin (CORS) requests from `web.webex.com`. If the test fails, or if no address is configured, the *outside* value applies.

> **Exam trap.** The browser client signs out after a short time even in the office. The value for the internal network is correct, but the test address isn't reachable, or it refuses `web.webex.com`. The browser believes that it is outside. Repair the test.

<!-- section: tenant-control | objectives: 6.1.1 -->
## Which accounts, which applications, which outsiders

An employee can still open a personal Webex account on a company computer and send files with it. Three controls answer three questions.

| Question | Control | Where it acts |
| --- | --- | --- |
| Which **accounts** can sign in from our network? | The web proxy adds a header with the allowed domains to the sign-in requests | Only on the company network. The proxy must inspect TLS |
| Which **applications** may people use? | Client access per type: mobile, desktop, web. Permissions for integrations and bots | The organization |
| With **whom** can people exchange messages? | External messaging policy: allowed or blocked domains | The organization, everywhere |

The header looks like this:

```text
CiscoSpark-Allowed-Domains: example.com,example.net
```

An account from another domain receives an error at sign-in. Visitors are blocked too, if their traffic goes through the same proxy. And at home, without the proxy, the rule doesn't exist: that is the work of device management (section on phones).

Blocking a domain in the external messaging policy prevents *new* conversations with its users. It doesn't remove the members who are already in a space, and it isn't a control for bots. Chapter 35 studies this policy when it is the *cause* of a problem.

<!-- section: traces | objectives: 6.1.1 -->
## Read the traces

Control Hub keeps two logs, and they answer different questions.

| Log | Question | Content |
| --- | --- | --- |
| **Admin activities** | Who changed what? | The action, the administrator, the IP address, the object changed |
| **Authentication activities** | Who signed in, and how? | Status, time, email, service, IP address, method |

Here are three lines from the week of the stolen password:

```text
Authentication activities
06:12  failure  k.berg@example.com  Control Hub  203.0.113.40
06:13  success  k.berg@example.com  Control Hub  203.0.113.40
Admin activities
06:19  k.berg@example.com  203.0.113.40  role added: full administrator, user t.lund@example.com
```

The office of Halden Marine uses 198.51.100.0/24, so 203.0.113.40 isn't the office. The first log shows a sign-in, the second an action: six minutes after entering, the attacker created a *second* door. A new password for Berg isn't enough. Remove the role from the other account too.

Both logs can go to a security monitoring tool through APIs. For the sign-in events, an administrator must first turn on **Allow user authentication data**.

> **Exam tip.** *Changed* a setting: Admin activities. *Entered*: Authentication activities. *Wrote or shared* something: that is content, for the compliance officer (chapter 62).

<!-- section: mobile | objectives: 6.1.2 -->
## Phones: manage the device or only the application

The first question is who owns the device.

| | Mobile device management (MDM) | Mobile application management (MAM) |
| --- | --- | --- |
| Typical device | Owned by the company | Personal phone |
| What is controlled | The device and its applications | Only the Webex App |

Cisco describes several ways to apply the rules, from the most integrated to the simplest:

1. **Microsoft Intune**: application protection policies, and conditional access, which can require a compliant device.
2. **AppConfig**: the management tool sends keys to the application.
3. **Wrapped application**: a special package of the Webex App that the management tool controls.
4. **Control Hub alone**, without a management tool: require a lock screen on mobile devices, prevent file sharing, hide message previews on locked screens, revoke access.

Some AppConfig keys to recognize:

| Key | Effect |
| --- | --- |
| `copyAndPasteDisabled` | No copying from the Webex App to other applications |
| `pinLockEnabled` (Android), `pinLockDuration` (iOS) | A PIN protects the application |
| `orgIdentifier` | The people of the organization must use the *managed* Webex App |

**The lost phone.** Three actions, with three different effects:

| Action | Effect |
| --- | --- |
| **Reset Access** on the user's page | Revokes the token. The application signs out when its access token expires, so not at once. The content cached on the user's mobile devices is deleted |
| Remote wipe by the management tool | Acts on the device or on the managed application |
| Delete the user | Immediate and permanent. For a departure, not for a phone in a taxi |

> **Exam trap.** The foreman loses a phone and will have a new one tomorrow. Don't delete the user: use **Reset Access**, and the remote wipe if the phone is managed.

<!-- section: room-devices | objectives: 6.1.2 -->
## Room and desk devices: a screen in a public place

A board in a meeting room is a computer that visitors can touch. It has four doors.

**The screen.** On a personal device, a **PIN** protects the screen. When it is locked, calendars, call records and whiteboards can't be opened, and notifications hide their subject. Emergency calls remain possible. A device configuration makes the lock optional, which is the default, or **enforced**. The director's device had no PIN.

Like every device configuration, this one exists at three levels: a value set on the device wins over the location, and the location over the organization. On a *shared* device, the user can't create a PIN alone. The administrator first allows the lock for a workspace, then generates a one-time PIN.

**The local web interface.** It can be reached from the network, with the address of the device.

- A new or reset device now asks for an administrator **passphrase** at the first local sign-in. Older devices could keep an empty one. Control Hub raises an alert for these accounts.
- Better than a shared local password: **Sign in with Webex**. Full and device administrators enter with their own accounts, with SSO if it is active, and a location administrator enters the devices of the location.
- For a technician, add the person to the **access list** of the device, with a local role: *Admin*, *Audit*, *Integrator*, *RoomControl* or *User*.

An installer of audiovisual equipment needs *Integrator*, not *Admin*. *RoomControl* is for the creation of touch controls. *Audit* changes the security audit settings, which *Admin* can't do. Note that this Webex sign-in is for the web interface only. A script that connects with SSH still needs a **local user** on the device.

**Remote access.** An administrator can see and control the screen from Control Hub. People in the room see a banner, and can refuse or stop the session.

**The end of life.** Before a device leaves the company, delete it from Control Hub and do a **factory reset**. The reset clears its data and its registration. The next owner needs a new activation code.

<!-- section: device-network | objectives: 6.1.2 -->
## Certificates: the device on the network

Many companies accept only known machines on their network, with **802.1X**. A room device can present a certificate for this. The same store of certificates serves the web interface (HTTPS), SIP and audit logging, and you choose which certificate each service uses.

Three traps appear in deployments:

- **The first connection.** The device receives its certificate by automatic enrollment (SCEP) *over the network*. If the port already demands the certificate, the device can never get it. Prepare a network without 802.1X for the installation, and for a device after a factory reset. When the certificate has arrived, activate it for 802.1X and restart the device.
- **Wi-Fi without a check.** By default, the device can accept the authentication server without checking its certificate. Install the certificate authority (CA) that signed the *server's* certificate, which may differ from the one of the device. Then set `AllowMissingCA` to **False**.
- **The inspecting proxy.** A proxy that opens TLS presents its own certificate. The Webex App and the devices refuse it, unless you installed the proxy's CA on them. Install the CA, or don't inspect this traffic.

Desk phones follow the same logic with fewer options. Leave the web access for users turned off: Cisco warns that it can cause security issues.

<!-- section: key-points -->
## Key points

- Few full administrators, but more than one. Roles through groups, and custom roles for precise needs.
- With SSO, the identity provider applies MFA. Without it, Webex can require a code from an authenticator application.
- External administrators follow the MFA policy of their own organization.
- The Control Hub idle timeout isn't the one of the browser client. No reachable test address means "outside".
- The proxy header limits accounts on the network. The managed application limits them on the device.
- **Admin activities** shows changes, **Authentication activities** shows sign-ins.
- Personal phone: MAM. Company phone: MDM. Lost phone: **Reset Access**, not deletion.
- Room devices: PIN, passphrase, Webex sign-in with a small local role, factory reset at the end.
- A certificate that arrives over the network can't be required to enter that network.
