The features in this chapter are the paid extras of Intune, sold as the **Intune Suite** or separately. The exam guide says *Intune Suite*; the documentation now also says *advanced capabilities*. Expect two kinds of questions: which feature solves the need, and which component must exist before it works.

<!-- section: licensing | objectives: 2.3.1, 2.3.2, 2.3.3, 2.3.4, 2.3.5, 2.3.6 -->
## What each feature does and requires

| Need | Feature | Licence beyond Intune Plan 1 |
| --- | --- | --- |
| Standard users run approved programs as administrator | Endpoint Privilege Management (EPM) | Intune Suite or standalone |
| Deploy ready-made Win32 apps and keep them updated | Enterprise App Management (Enterprise App Catalog) | Intune Suite or standalone |
| Issue certificates without servers | Microsoft Cloud PKI | Intune Suite or standalone |
| Help a user remotely | Remote Help | Plan 2, Intune Suite or standalone |
| VPN for apps on unenrolled phones | Microsoft Tunnel for Mobile Application Management (MAM) | Plan 2 or Intune Suite |
| Find failing devices, query them | Advanced Analytics | Plan 2, Intune Suite or standalone |

Plan 2 and the Intune Suite **add to** Plan 1; they don't replace it. Some Microsoft 365 bundles include part of these features, so check your subscription before buying. You can start a trial in **Tenant administration > Intune add-ons**.

> **Exam trap.** Microsoft Tunnel for **enrolled** iOS and Android devices is part of Plan 1. Only the MAM extension, for unenrolled devices, needs the extra licence.

<!-- section: epm | objectives: 2.3.1 -->
## Endpoint Privilege Management

EPM lets people work as standard users. A file that matches a rule runs elevated, in most cases under an isolated virtual account; the user never joins the local Administrators group. Everything is in **Endpoint security > Endpoint Privilege Management**.

| Policy | Role |
| --- | --- |
| Elevation **settings** policy | Turns EPM on, installs its client, sets the default response and the reporting |
| Elevation **rules** policy | Says which files elevate, and how |
| Elevation **system settings** policy | Lets standard users change selected Windows settings, such as network settings |

Rules do nothing until a settings policy enables EPM on the device. The settings apply to the whole device, even when the policy is assigned to users.

The **default elevation response** covers files without a rule. *Deny all requests* is the safe value and the one used if you configure nothing. *Require support approval* sends each request to an administrator. *Require user confirmation* lets the user elevate **any** file: avoid it.

| Elevation type in a rule | Behaviour |
| --- | --- |
| Automatic | Silent elevation; needs a file hash; use it sparingly |
| User confirmed | The user right-clicks *Run with elevated access*, with an optional justification or Windows authentication |
| Support approved | An administrator approves in the *Elevation requests* tab; the approval lasts 24 hours |
| Elevate as current user | Uses the user's own profile, for apps that fail under the virtual account |
| Deny | Never elevates |

Rules accept `.exe`, `.msi` and `.ps1` files. Identify a file by its **hash** (strongest) or by its signing certificate plus product details, never by its name alone. An update changes the hash, so a rule based only on it must be updated too. On a device with EPM, read the attributes:

```powershell
Import-Module 'C:\Program Files\Microsoft EPM Agent\EpmTools\EpmCmdlets.dll'
Get-FileAttributes -FilePath C:\Windows\System32\msinfo32.exe -CertOutputPath C:\CertsForMsInfo\
```

**Rollout order**: deploy a settings policy that denies by default and reports all elevations, review the reports, create rules, then remove users from the local Administrators group. Reports distinguish **managed** elevations (made through EPM) from **unmanaged** ones. Their data is processed once a day and kept for 30 days.

> **Exam trap.** The unmanaged elevations report is empty? Check the settings policy: sending elevation data must be on and the reporting scope must include *all endpoint elevations*, not only managed ones.

Administrators aren't notified of a support request, and the user isn't told about a denial. Plan who watches the queue.

<!-- section: enterprise-app-catalog | objectives: 2.3.2 -->
## The Enterprise App Catalog

The catalog is a Microsoft-hosted collection of prepared Win32 apps. Choose **Apps > Windows > Add > Enterprise App Catalog app**, then the app and its version. Install commands, detection rules and requirements are already filled in, and the Intune Management Extension installs the app.

| How the app is updated | When to use it |
| --- | --- |
| Automatic update | *Required* assignments, when the latest version can go everywhere |
| Guided update with supersedence | You want to test, use rings, or the assignment is *Available* |
| The app updates itself | Browsers and similar; detection accepts a minimum version |

For the guided path, open the report *Enterprise App Catalog apps with updates*, create the new version from it, and assign it.

> **Exam trap.** The catalog supplies the package, not the licence. A paid third-party app still needs its vendor licence. The catalog also covers Windows only.

Catalog apps can be blocking apps in the Enrollment Status Page and can be selected in a device preparation policy.

<!-- section: remote-help | objectives: 2.3.3 -->
## Remote Help

Remote Help connects a **helper** and a **sharer** of the same tenant, both signed in with Microsoft Entra ID and both licensed (only the helper on Android Enterprise dedicated devices). Order of configuration:

1. Turn it on in **Tenant administration > Remote Help**. It is disabled by default.
2. Decide whether unenrolled devices are allowed. They are blocked by default.
3. Give helpers a role: the built-in *Help Desk Operator*, or a custom role with only the permissions they need.
4. Deploy the Remote Help app to Windows and macOS devices.
5. Optionally add a Conditional Access policy for Remote Help.

| Permission or platform | What it gives |
| --- | --- |
| View screen | Watch only |
| Take full control | Keyboard and mouse |
| Elevation | Answer User Account Control prompts on Windows |
| Unattended control | Connect without a user: a separate permission for Windows and for Android |
| Windows, macOS 13 or later | View or full control |
| Android Enterprise dedicated, Samsung and Zebra | View, full control, unattended |
| Web app | View only |

The helper sees a warning when the sharer's device is noncompliant. Session reports and audit logs show who helped whom, but sessions aren't recorded. Remote Help doesn't support Linux or Windows Server.

> **Exam tip.** For "the first-line team may watch but not touch", keep the feature enabled and give a custom role with *View screen* only. The limit is in the **role**, not in a tenant setting.

<!-- section: cloud-pki | objectives: 2.3.4 -->
## Microsoft Cloud PKI

Cloud PKI replaces the on-premises certification authority, the NDES server and the certificate connector. It issues certificates through **SCEP** to **Intune-enrolled** Windows, Android, iOS/iPadOS and macOS devices.

| Design | Choose it when |
| --- | --- |
| Cloud root CA and cloud issuing CA | No PKI exists, or you want a new one |
| Bring your own CA (BYOCA) | Relying parties already trust your private root; it signs the issuing CA |

Implementation order:

1. Create the **root CA**, then the **issuing CA**. The issuing CA can't outlive the root and can only use extended key usages that the root has.
2. Download the CA certificates.
3. For each platform, create a **trusted certificate** profile for the root, and one for the issuing CA.
4. Create the **SCEP certificate** profile with the SCEP URI of the issuing CA and assign it to the same groups.
5. Install the CA certificates on the relying parties, such as the RADIUS server or VPN gateway.
6. Create the Wi-Fi or VPN profile that uses the certificate.

> **Exam trap.** CA properties, key usages included, can't be edited after creation. A tenant is limited to **three CAs**, and root, issuing and BYOCA all count. CAs created during a trial keep software-protected keys: they never become hardware-protected.

Cloud PKI doesn't issue the RADIUS server's own TLS certificate, and it doesn't serve unenrolled devices.

**Monitoring certificate health.** Open the issuing CA to see counts of **active, expired and revoked** certificates and to revoke one; figures can take 24 hours to update. The revocation list is published every 3.5 days and at each revocation, and is valid for 7 days. If a user leaves, revoke the certificate **and** remove the SCEP assignment, or the device receives a new certificate at its next check-in.

<!-- section: tunnel-mam | objectives: 2.3.5 -->
## Microsoft Tunnel for MAM

Microsoft Tunnel is a VPN gateway that you run as a **container on a Linux server** (Podman on Red Hat Enterprise Linux, Docker on Ubuntu). Tunnel for MAM extends it to phones that aren't enrolled.

First the gateway, always in this order:

1. Create a **server configuration**: client address range, DNS servers, split tunnelling rules, port.
2. Create a **site**: the public name or address of a group of servers, linked to that configuration.
3. On the Linux server, run the readiness script, then the installation script, with a TLS certificate whose name matches the public address.

```bash
wget --output-document=mstunnel-setup https://aka.ms/microsofttunneldownload
sudo ./mstunnel-setup
```

Open TCP **and** UDP 443 inbound, and don't inspect or break the TLS traffic. UDP carries the main channel (DTLS); if it is blocked, connections fall back to TCP (TLS).

Then the unenrolled devices:

| Point | Android | iOS/iPadOS |
| --- | --- | --- |
| Tunnel client | Microsoft Defender app | Built into the app with an SDK |
| Company Portal | Installed, no sign-in needed | Not needed |
| Policies | App configuration for Defender, app configuration for Edge, app protection policy | App configuration and app protection policies |
| Own apps | Supported | Tunnel for MAM SDK, MSAL and an app registration |
| Scope | Per app or whole device | Per app only |

> **Exam trap.** No VPN device profile here: an unenrolled device can't receive one. The settings travel in **app configuration policies**, and a device uses either the MDM tunnel or the MAM tunnel, never both.

**Monitoring.** In **Tenant administration > Microsoft Tunnel Gateway > Health status**, each server shows last check-in (unhealthy after 5 minutes), number of connections, CPU, memory, disk, latency, TLS certificate (warning at 30 days or fewer) and version. On the server, `mst-cli diagnose` collects a diagnostic.

<!-- section: advanced-analytics | objectives: 2.3.6 -->
## Intune Advanced Analytics

Advanced Analytics extends the Endpoint analytics reports (**Reports > Endpoint analytics**) for Windows devices.

| Question | Feature |
| --- | --- |
| Is something abnormal happening across the fleet? | **Anomalies**: application crashes and hangs, stop error restarts, with a severity |
| What do the affected devices have in common? | **Device correlation groups**, for medium and high severity anomalies |
| Which batteries should be replaced? | **Battery health**: capacity and runtime |
| Which PCs lack processor or memory? | **Resource performance**: CPU and RAM spikes, for PCs and Cloud PCs |
| What happened on this PC? | **Device timeline** |
| How does one region score? | **Device scopes**, based on scope tags |
| What is the state right now? | Device query (chapter on remote actions) |

After you activate the licence, data can take 48 hours to appear.

The *risk-based* part of the objective comes from anomalies. Correlation groups list the devices already affected **and the devices at risk**, which share the same model, driver or application version. You act on the second list before users complain: update the driver or the application for that group, after a test on a few devices. Endpoint analytics also attaches insights and recommended actions to its scores. No feature carries the exact name "risk-based policy recommendations", so read the scenario for this idea.

Thresholds for anomalies are set by statistical models and can't be changed.

> **Exam trap.** Advanced Analytics finds and explains; it doesn't repair. The repair is a policy, an app update or a remediation script that you deploy.

Example at Fabrikam: a high severity anomaly reports crashes of an accounting app. The correlation group points to one graphics driver version, with 40 affected and 210 at-risk PCs. The team tests the newer driver on ten PCs, then deploys it to all 250.

<!-- section: key-points -->
## Key points

- Plan 1 is always required; EPM, Enterprise App Catalog and Cloud PKI need the Intune Suite or a standalone licence.
- EPM: settings policy first, rules second; default response Deny; support approval lasts 24 hours.
- Catalog automatic updates work with Required assignments only; use supersedence for rings.
- Remote Help is off by default, stays inside one tenant, and is limited by role permissions.
- Cloud PKI: SCEP to enrolled devices only, three CAs per tenant, no edits after creation; deploy trust to relying parties too.
- Tunnel: server configuration, site, Linux installation, then app policies for unenrolled devices.
- Anomalies show affected and at-risk devices; data appears within 48 hours.

Read more: [advanced capabilities](https://learn.microsoft.com/en-us/intune/fundamentals/advanced-capabilities), [EPM](https://learn.microsoft.com/en-us/intune/epm/overview), [Cloud PKI](https://learn.microsoft.com/en-us/intune/cloud-pki/), [Tunnel for MAM](https://learn.microsoft.com/en-us/intune/device-security/microsoft-tunnel/mam), [Advanced Analytics](https://learn.microsoft.com/en-us/intune/advanced-analytics/).
