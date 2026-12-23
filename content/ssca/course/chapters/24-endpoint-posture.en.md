A correct password and a second factor say who the user is. They say nothing about the laptop, which may have no firewall, no disk encryption and an operating system that has not been updated for a year. An **endpoint posture policy** makes the state of the device part of the access decision. This chapter configures it in **Cisco Duo**, at application login, and in **Cisco Secure Access**, for zero trust access and VPN. Questions give a requirement and a type of device, then ask which profile or setting fits, or what happens to a device that fails.

<!-- section: decision-points | objectives: 2.4.1 -->
## Where posture is checked

The consequence of a failed check depends on where it runs.

| Decision point | Checked when | What collects the state | Result for a device that fails |
| --- | --- | --- | --- |
| Duo policy on an application | At login, through the Duo prompt | Duo Desktop on computers, Duo Mobile on phones | The login is blocked |
| Secure Access, zero trust posture profile | During access to resources, with a status that is refreshed | Secure Client (client-based) or the browser (browser-based) | The access rule **does not match**; evaluation continues with the next rule |
| Secure Access, VPN posture profile | When the device connects to the VPN | Secure Client | The device **cannot connect** to the network |
| Cisco ISE posture | After network or VPN authentication, with a change of authorization | ISE Posture module | Restricted authorization (chapter 47) |

"Is this one of our laptops?" is a **device trust** question (chapter 25); "is this laptop in an acceptable state?" is posture. A personal laptop can be healthy, and a company laptop can have its firewall off. Many requirements need both checks.

> **Exam trap.** Read when the check must happen. A VPN posture profile is evaluated once, at connection, before the access rules see any traffic. If the stem asks for a check that follows the device during the work day, zero trust access is the better fit.

<!-- section: duo-desktop-policy | objectives: 2.4.1 -->
## Duo Desktop and health checks

**Duo Desktop**, an application for Windows, macOS and Linux, reports the state of the computer to Duo during authentication. The policy choices:

| Policy setting | Effect |
| --- | --- |
| **Don't require Duo Desktop** | The setting has no effect on access. Data is still collected if the application is present and running |
| **Require Duo Desktop**, no health check selected | The application must be installed and reporting. The state is collected, but a poor state does not block |
| **Require Duo Desktop**, health checks selected | The device must also pass every selected check |

The requirement is set per operating system. The health checks:

| Check | Applies to |
| --- | --- |
| **Firewall enabled** | Windows, macOS, Linux |
| **BitLocker** | Windows |
| **FileVault** | macOS |
| **Disk encryption** | Linux: LUKS only, with all of `/` and all of `/home` encrypted |
| **System password set** | Windows, macOS, Linux |
| **Security agent installed and running** | Windows, macOS, Linux; you choose the accepted agents, and **any one** of them is enough |

The three encryption checks can exclude virtual machines.

When a check fails on Windows or macOS, Duo Desktop shows how to correct the problem. On Linux, the prompt only lists the failed items.

**Devices that cannot run Duo Desktop.** The policy is **fail-open** by design. A computer that could run the application but does not have it is blocked, with a download link. A device that *cannot* run it, such as a phone or an unsupported operating system version, is not prompted and **bypasses** the Duo Desktop policy. If such devices must not get in, do not allow their operating system in the policy.

**Thick clients.** An application that shows the Duo prompt in an embedded browser cannot start Duo Desktop. The health check works there only when Duo Desktop is already running.

> **Exam trap.** "Duo Desktop is required and BitLocker is selected, yet users still sign in from tablets." Nothing is broken: tablets cannot run Duo Desktop, so that setting does not stop them. Use the operating system and mobile device settings.

<!-- section: duo-device-settings | objectives: 2.4.1 -->
## Operating systems, browsers and mobile devices in Duo

Other settings of the same Duo policy need no agent on the computer:

| Setting | What it does | Default |
| --- | --- | --- |
| **Operating Systems** | Allows or refuses each operating system; warns about, then blocks, versions below a minimum, each with a schedule from "Immediately" to 365 days | All major systems allowed, no warning, no block |
| **Browsers** | Allows or refuses browsers; warns about or blocks outdated ones | All allowed, with a warning as soon as a listed desktop browser is out of date |
| **Tampered Devices** | Refuses authentication from phones that are rooted or jailbroken | Block |
| **Screen Lock** | Refuses authentication from phones without a screen lock | Block |
| **Full-Disk Encryption** | Refuses Android phones without disk encryption; no effect on iOS | Allow |
| **Duo Mobile app version** | Warns about or blocks old versions of Duo Mobile | Blocks only very old versions |

Two details matter in questions:

- **Operating Systems** covers both the *access device* (the one that opens the application) and the phone that approves the push. Blocking a mobile system therefore also stops Duo Mobile authentication from it, unless you select **Only check access device operating systems**.
- **Warn** and **block** have separate schedules: warn immediately and block after 30 days, for example, to give users time to update. The days count from the date when the **version of the user became outdated**, not from the day you save the policy: a version outdated for 90 days is blocked at the next login.
- Browsers can hide the real version of the system. To tell Windows 11 from Windows 10 reliably, Duo needs Duo Desktop.

**Scope.** Duo applies the settings by precedence: application group policy, application policy, user group policy, then the global policy. A higher policy wins only for the settings that it configures. To protect one sensitive application, give it a custom policy with only the stricter device settings; the global policy supplies the rest.

```text
Policy "Payroll devices" (applied to: Payroll application)
Require Duo Desktop      Windows, macOS: required
Firewall enabled         Windows, macOS
BitLocker / FileVault    selected
Operating Systems        Linux, Android, iOS: not allowed
                         Windows: warn immediately, block after 30 days
                         Only check access device operating systems: selected
```

The last line lets users approve the push on a phone, although no phone can open the application. Before you enforce such a policy, deploy Duo Desktop and require it **without** health checks: the collected state shows who would be blocked.

<!-- section: secure-access-zta-profiles | objectives: 2.4.1 -->
## Zero trust posture profiles in Secure Access

Secure Access groups requirements in an **endpoint posture profile**. Zero trust access has two kinds:

| | **Client-based** | **Browser-based** |
| --- | --- | --- |
| Devices | With Cisco Secure Client | Without Cisco Secure Client |
| Operating system, with a grace period for old versions | Yes | Yes |
| Firewall | Yes | Yes, the platform's own firewall |
| Disk encryption | Yes, one or more packages | Yes, the platform's own encryption |
| Endpoint security agent | Yes: **Any** or **All** of the selected agents | No |
| System password | Yes | No |
| Windows domain joined | Yes: Active Directory or Microsoft Entra domain | No |
| Device management (MDM) | Yes: Intune (Windows, macOS, with optional compliance state) or Jamf (macOS) | No |
| Browser and browser version | No | Yes; with the "latest" choice, an older browser is refused, after the update period you allow |

To build a profile:

- Every requirement is **optional**, but an endpoint must meet **all** the conditions of the requirements that you configure.
- The **grace period** says how long an outdated operating system version is still accepted.
- To use Intune or Jamf, configure the integration first, in Security Cloud Control.
- The domain check asks for the domain SID (Active Directory) or the tenant ID (Entra ID).

**Timers.** Client-based posture is refreshed every **5 minutes**, and a status that is **15 minutes** old or more is considered stale and rejected. These timers do not apply to zero trust access from mobile devices.

**Internet traffic.** Client-based profiles can also apply to internet access through zero trust access, but only as a **global** setting, not in a rule.

**Before the user logs in.** When a Windows device uses zero trust access before user login, posture is limited to the operating system version, and the option **Profile runs pre-login** must be enabled in the profile.

> **Exam trap.** "Contractors without any client must have an approved endpoint security agent." A browser-based profile cannot check it. Either install Secure Client and use a client-based profile, or keep browser-based access and require only what the browser can report.

<!-- section: posture-in-rules | objectives: 2.4.1 -->
## Using the profile in an access rule

In a private access rule, you select a posture profile for each type of zero trust connection that the resource allows. **Rule defaults** set the profiles of new rules; choose them early, because a later change can affect existing rules.

The posture requirement is a **matching criterion**, like the source and the destination:

```text
Order  Action  Sources         Destinations  Client-based posture profile
1      Allow   Finance         ERP           Firewall-and-managed
2      Allow   All employees   Intranet      Current-OS
--     Block   Default private access rule
```

A Finance user whose firewall is off opens the ERP:

1. Rule 1: the source and the destination match, the posture does not. **The rule does not match.**
2. Rule 2: the ERP is not a destination of this rule.
3. The default private access rule blocks the traffic.

The **default rule** refuses the user, not rule 1. Now add a third rule that allows all employees to reach every private resource with no posture requirement: the same laptop reaches the ERP through it.

Limits of posture in rules:

- It applies only when the source is a **user** or a **user group**.
- It is **not evaluated for branch connections**, whose traffic comes through a network tunnel.
- It does not apply to destinations typed directly into the rule: define a **private resource**. In a rule with both kinds, posture covers only the configured resources.
- A rule that applies to **iOS** devices must not use the **User Authentication Interval** (periodic reauthentication), which iOS does not support.

> **Exam trap.** A failed posture check is not a Block action. If the stem asks why a noncompliant device still has access, look for a lower rule that allows the same user and resource without the posture profile.

<!-- section: vpn-posture | objectives: 2.4.1 -->
## Posture profiles for VPN connections

A **VPN posture profile** is a separate object, used in a VPN profile. It adds requirements that the zero trust profiles do not have:

| Requirement | Detail |
| --- | --- |
| Operating system | Windows, macOS, Linux |
| Endpoint security agent, firewall, disk encryption | The disk encryption check detects the encryption software. It does not prove that a given drive is encrypted |
| Windows registry entry | Enter the path of the key's directory, without the key name |
| File | Existence, date or version of a file |
| Process | Running or not running; enter the full name with its extension |
| Certificate | Up to two certificates per endpoint |

All configured conditions must be met.

| Requirement in the stem | Profile |
| --- | --- |
| A given process must be running, or a file must have a minimum version | VPN |
| Device enrolled in Intune and compliant | Zero trust, client-based |
| Minimum browser version, no client installed | Zero trust, browser-based |
| Check only at connection, access to a whole network | VPN |

<!-- section: troubleshooting | objectives: 2.4.1 -->
## Reading posture symptoms

| Symptom | Likely cause |
| --- | --- |
| The VPN connection is refused, although the credentials are correct | VPN posture profile not met |
| Zero trust access stops minutes after the firewall is turned off | Posture was refreshed; the rule no longer matches |
| Phones bypass the health checks | Duo Desktop does not run on them |
| A Duo health check never runs in a desktop client | Embedded browser, and Duo Desktop was not already running |
| All branch users pass, whatever their device | Posture is not evaluated for branch connections |

<!-- section: key-points -->
## Key points

- Posture is the state of the device; device trust is whether the device is known.
- Duo: **Require Duo Desktop** plus health checks (firewall, BitLocker, FileVault, disk encryption, system password, security agent). Without a health check selected, the state is collected and nobody is blocked for it.
- Devices that cannot run Duo Desktop bypass that policy: control them with **Operating Systems** and the mobile settings.
- Secure Access has client-based, browser-based and VPN posture profiles. Requirements are optional, but all those configured must be met.
- Client-based: agents, system password, domain, MDM. Browser-based: operating system, browser, platform firewall and encryption. VPN: registry, file, process, certificate.
- Zero trust posture is a rule-matching criterion, refreshed every 5 minutes and stale at 15. A failure skips the rule, and the default private rule blocks.
- VPN posture is checked at connection: a failing device cannot connect.
- Posture applies only to user and group sources, never to branch connections.
