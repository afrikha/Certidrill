Topic 6.1 asks you to describe what an identity-based access system does beyond "user name and password": guest services, profiling, posture assessment and bring your own device (BYOD), all delivered by Cisco ISE. Topic 6.2 adds device compliance and application control: how a network decides that a device is healthy enough, and which applications it may run. Topic 6.7 moves the same ideas to applications with Cisco Duo: MFA, Device Trust, health checks, Adaptive Access policies, SSO, Trust Monitor and Cisco Identity Intelligence (CII). Exam items describe a requirement ("contractors' laptops must be checked for disk encryption before they reach the ERP servers") and ask which feature, portal, policy or product meets it.

<!-- section: ise-identity-guest | objectives: 6.1.1 -->
## Identity-based access and guest services in Cisco ISE

Cisco ISE is the policy server of Cisco network access control. The switch, wireless controller or VPN headend is the network access device (NAD): it sends RADIUS requests to ISE and enforces what ISE returns (VLAN, downloadable ACL, security group tag, URL redirection). ISE decides from who the user is, what the device is, how it connects and whether it is compliant. The Policy Administration node (PAN) holds the configuration, Policy Service nodes (PSNs) handle sessions and run the end-user portals, and the Monitoring node (MnT) collects logs and reports.

**Guest services.** ISE has three default guest portals:

| Portal | Credentials | Typical use |
| --- | --- | --- |
| Hotspot Guest | None; the guest usually accepts an acceptable use policy (AUP), optionally enters an access code; no guest account is created | Coffee-shop style internet access |
| Sponsored-Guest | A sponsor (an employee) creates the account in the Sponsor portal and gives the guest the credentials | Visitors whose access an employee vouches for |
| Self-Registered Guest | Guests create their own account, optionally with sponsor approval before access | Events, large visitor volumes |

Each guest account belongs to a **guest type** that sets access duration and which sponsor groups may create it; the defaults are Contractor (up to a year), Daily and Weekly.

Guest portals are reached by **central web authentication (CWA)**: the guest's device has no 802.1X supplicant, the switch runs MAB, ISE does not know the MAC address and returns a URL redirection with a redirect ACL; web traffic is sent to the ISE portal; after login, ISE sends a Change of Authorization (CoA), the switch authenticates the session again, and ISE applies the guest's permissions. With local web authentication, the switch itself hosts the login page.

> **Exam trap.** On the switch, the redirect ACL decides which traffic is redirected, not which traffic is allowed: a `permit` entry means "redirect", a `deny` entry means "do not redirect". Traffic to ISE itself is denied in that ACL so it is not redirected in a loop. Access control is the job of the downloadable ACL that ISE returns.

<!-- section: profiling | objectives: 6.1.1 -->
## Profiling: knowing what the endpoint is

The ISE profiler classifies endpoints (printer, IP phone, camera, Windows workstation) from attributes that **probes** collect: RADIUS, DHCP and DHCP SPAN, HTTP and HTTP SPAN, NetFlow, DNS, SNMP Query and SNMP Trap, Network Scan (NMAP), Active Directory and pxGrid. ISE documents that the RADIUS probe runs by default, even without the profiling service, and that the HTTP probe is enabled by default; the HTTP probe reads the browser's `User-Agent` header. The DHCP probe reprofiles endpoints only on `INIT-REBOOT` and `SELECTING` requests.

On Catalyst switches, the **device sensor** collects DHCP, CDP and LLDP attributes locally and sends them to ISE in RADIUS accounting, so the RADIUS probe receives them without DHCP or SPAN feeds. The checklist: enable the RADIUS probe in ISE, run `cdp enable` and `lldp run` on the switch, and enable session accounting.

Each **profiling policy** contains rules with a certainty value; the sum of the matching rules must exceed the policy's **minimum certainty factor**, 10 by default. A matched policy can create an endpoint identity group of the same name, which authorization rules then use ("IP phones get the voice domain").

When a profile changes after the endpoint is already authorized, ISE can issue a CoA. The global setting (Administration > System > Settings > Profiling) offers:

| CoA type | Effect |
| --- | --- |
| No CoA (default) | No CoA for profile changes; overrides the CoA set in each profiling policy; enough when the goal is only visibility |
| Port Bounce | Bounces the port so a clientless endpoint is reauthorized and refreshes its IP address; meant for ports with one session |
| Reauth | Reauthenticates the session; for when no VLAN or address change is expected |

With several sessions on one port, ISE sends Reauth even when Port Bounce is configured, so the other sessions are not disconnected.

> **Exam trap.** Profiling identifies a device type; it does not prove identity. A MAC address and a DHCP fingerprint can be spoofed, so profiling-based access (printers, cameras) should be narrow: a downloadable ACL that allows only what that device type needs.

<!-- section: posture-byod | objectives: 6.1.1 -->
## Posture assessment and BYOD

**Posture** checks that a device meets security requirements before it gets full access (the chapter on endpoint posture details agents, requirements and timers). Its status is Unknown, Compliant or Noncompliant, and authorization rules use the predefined conditions `Compliance_Unknown_Devices`, `Compliant_Devices` and `Non_Compliant_Devices`. The flow: while posture is Unknown, ISE returns a redirect to the Client Provisioning portal with a restrictive ACL; the agent (Cisco Secure Client with its ISE posture module, the Temporal Agent, or Agentless posture) checks the requirements and reports; ISE sends a CoA, and the next authorization matches Compliant (full access) or Noncompliant (remediation access). The **posture lease** lets ISE reuse the last compliant result instead of reassessing at each connection.

**BYOD** onboards personal devices so that they join the secure network with their own certificate:

1. The employee connects and authenticates with corporate credentials (Active Directory or another corporate identity store).
2. ISE redirects the device to the BYOD portal, where the user confirms the device.
3. Native supplicant provisioning configures the device: the Network Setup Assistant (NSA) on Windows, macOS and Android, an over-the-air profile on iOS. The device receives a certificate embedding its MAC address and the user name, and an 802.1X profile using EAP-TLS.
4. ISE issues a CoA and the device reconnects with EAP-TLS.

With a **single SSID**, the same WLAN serves onboarding and access; with a **dual SSID**, one SSID onboards and another gives secure access (iOS users then switch networks manually). Employees manage their devices in the **My Devices** portal: devices added there join the `RegisteredDevices` endpoint identity group, a lost or stolen device moves to the Blocked List group, and an employee may register 5 devices by default. Devices that cannot run the onboarding flow (printers, point-of-sale terminals) are added by MAC address in My Devices or receive a certificate from the Certificate Provisioning portal.

> **Exam tip.** Match the portal to the need: Sponsor portal (create guest accounts), BYOD portal (native supplicant provisioning), My Devices portal (employee manages or reports lost devices), Client Provisioning portal (download the posture agent), MDM portal (enroll in an external MDM), Certificate Provisioning portal (certificates for devices outside the BYOD flow).

<!-- section: compliance-application-control | objectives: 6.2.1 -->
## Device compliance and application control

Device compliance answers "is this endpoint in an acceptable state?" and turns the answer into an access decision. Three sources feed it:

| Source | What it checks | How access changes |
| --- | --- | --- |
| ISE posture | Agent checks on Windows, macOS and Linux: anti-malware, patches, disk encryption, firewall, files, processes, applications | Authorization rules on `Compliant_Devices` / `Non_Compliant_Devices`, CoA after assessment |
| MDM or UEM integration | ISE queries the MDM server (Microsoft Intune, Jamf, Workspace ONE and others) through its API | Authorization rules on the MDM dictionary |
| Duo device health | Duo Desktop checks firewall, disk encryption, system password, security agent at application login | Duo policy blocks or allows the login (see the Duo section) |

**MDM attributes in ISE** (the MDM chapter covers the flow): `MDM:DeviceRegisterStatus` (Registered or UnRegistered) and `MDM:DeviceCompliantStatus` (Compliant or NonCompliant), plus disk encryption, PIN lock and jailbroken status. When the MDM server returns no value, ISE assumes the restrictive default (NonCompliant, UnRegistered). ISE polls the MDM server every 240 minutes by default and issues a CoA when compliance changes.

**Application control on the endpoint.** An ISE posture **application condition** checks a process (Running or Not Running) or an application (Installed or Running), by name or by category (anti-malware, backup, browser, data storage…; categories come from the OPSWAT library). The logic is a prohibition check: an endpoint where a forbidden application is installed and running is noncompliant, and the remediation runs. The agent also reports installed and running applications to Context Visibility, an inventory of endpoint software.

**Application control in the network.** Network-level controls decide what applications may do on the wire: application visibility and control (AVC) rules on Cisco Secure Firewall, application and content policies in Cisco Secure Access.

| Requirement | Answer |
| --- | --- |
| Only corporate laptops with disk encryption on the HR VLAN | ISE posture (disk encryption condition) and an authorization rule on `Compliant_Devices` |
| Phones must be enrolled and compliant in the MDM before Wi-Fi access | ISE MDM integration, rules on `MDM:DeviceRegisterStatus` and `MDM:DeviceCompliantStatus` |
| Block access when a file-sharing client is running on the endpoint | Posture application condition (Running) with remediation |
| Block BitTorrent traffic from any device | Application rule on the firewall or secure web gateway (AVC) |
| Block SaaS login from laptops without a firewall enabled, also off-network | Duo Desktop health check in a Duo policy |

> **Exam trap.** Posture is not profiling. Profiling says what the device is (a Windows laptop); posture says whether it is healthy (anti-malware up to date, disk encrypted). A stem that asks to check patches or encryption needs posture or MDM compliance, never a profiling policy.

<!-- section: duo-zero-trust | objectives: 6.7.1 -->
## Cisco Duo in a zero-trust architecture

Zero trust verifies every access request by user, device and context, whatever the network. ISE does it at network admission; **Cisco Duo** does it at application login (SaaS, VPN, Windows logon, SSH), on and off the corporate network.

**MFA.** Duo offers passkeys and security keys (WebAuthn platform and roaming authenticators), Duo Push, **Verified Duo Push** (the user types a code shown on the login screen into Duo Mobile, which defeats push-fatigue attacks), Duo Mobile passcodes, SMS passcodes, phone callback, hardware tokens and bypass codes. Duo Passwordless lets SSO applications replace the password with a passkey, a security key or Duo Push.

**Device Trust and health checks.** **Trusted Endpoints** separates managed from unmanaged devices: Duo Desktop reports device identifiers that are matched against a management tool (Microsoft Intune, Jamf Pro, Workspace ONE, Meraki Systems Manager and others), on Android and iOS Duo checks for Duo Mobile activated for Duo Push, and an integration with Cisco Secure Endpoint can block devices it identifies as compromised. Policy options: Allow all endpoints (default, only reports trust status), Block endpoints that are not trusted. **Duo Desktop** (formerly Duo Device Health) runs **health checks** at login: Firewall enabled, BitLocker (Windows), FileVault (macOS), Disk encryption (Linux), System password set, and Security agent installed and running (Premier only); health checks need Duo Advantage or Premier.

**Adaptive Access policies.** Duo policies apply at four levels, highest precedence first: application group, application, user group, global. Settings include: new user policy (Require enrollment, Allow access without MFA, Block access), authentication policy (Enforce MFA by default, Skip MFA, Block access), user location by country, authorized networks, anonymous networks (Tor and I2P, proxies, anonymous VPNs), outdated operating systems and browsers (warn or block), remembered devices, and mobile devices that are tampered or have no screen lock. **Risk-Based Authentication** (Advantage and Premier) adds two adaptive controls: **Risk-Based Factor Selection** restricts a risky login (push harassment, push spray, unrealistic travel, novel ASN, user-reported fraud) to stronger factors such as Verified Duo Push or WebAuthn until the user passes one; **Risk-Based Remembered Devices** ends a remembered-device session when the login comes from an unfamiliar network.

**SSO.** Duo Single Sign-On is a cloud-hosted SAML 2.0 identity provider and OIDC provider. Primary authentication uses the Duo Directory, Active Directory (through an on-premises Duo Authentication Proxy) or an external SAML identity provider such as Microsoft Entra ID; Duo MFA and policies apply to every SSO login.

**Trust Monitor and Cisco Identity Intelligence.** Duo Trust Monitor was Duo's user threat detection feature; Duo removed it from the Admin Panel in July 2026 and its Admin API endpoint reaches end of support on January 31, 2027. **Cisco Identity Intelligence (CII)**, included in Duo Advantage and Premier, replaces it: it ingests identity and access data from many sources (Microsoft Entra ID, Active Directory, Okta, Google Workspace, AWS, GitHub…) and assigns each user a trust level shown in the Duo Admin Panel: Trusted, Favorable, Neutral, Questionable, Untrusted or Unknown. With write access granted, CII can act in Duo, for example disable a compromised user.

| Requirement | Duo feature |
| --- | --- |
| Stop MFA fatigue (users approving pushes they did not start) | Verified Duo Push; Risk-Based Factor Selection |
| Allow only company-managed laptops to reach a SaaS application | Trusted Endpoints, Block endpoints that are not trusted |
| Block logins from devices with the firewall off or no disk encryption | Duo Desktop health checks in the policy |
| One login, with MFA, for many SAML applications | Duo Single Sign-On |
| Spot risky identities across several identity providers | Cisco Identity Intelligence (formerly the role of Trust Monitor) |

> **Exam trap.** Duo policies stack by precedence: an application policy overrides the global policy for the same setting, and an application-group policy overrides both. If a stem says the global policy blocks a country but users of one application still get in, look for an application or group policy that allows it.

<!-- section: key-points -->
## Key points

- ISE decides, the NAD enforces.
- Guest portals: Hotspot (no credentials, AUP), Sponsored-Guest (sponsor creates the account), Self-Registered (guest creates it, optional sponsor approval). CWA: MAB, redirect with redirect ACL, portal login, CoA.
- Profiling probes: RADIUS, DHCP, HTTP, NetFlow, DNS, SNMP, NMAP, AD, pxGrid; device sensor sends DHCP, CDP, LLDP in RADIUS accounting; minimum certainty factor 10; profiler CoA default No CoA, Port Bounce for single-session ports, Reauth otherwise.
- Posture: Unknown, Compliant, Noncompliant; redirect to the Client Provisioning portal, assessment, CoA.
- BYOD: BYOD portal, native supplicant provisioning, EAP-TLS certificate with MAC and user name, CoA; single or dual SSID; My Devices portal, `RegisteredDevices`, 5 devices by default.
- Compliance: ISE posture, MDM attributes (`DeviceRegisterStatus`, `DeviceCompliantStatus`), Duo health checks. Application control: posture application conditions on the endpoint, AVC in the network.
- Duo: Verified Duo Push, passkeys; Trusted Endpoints and Duo Desktop health checks; policy precedence application group, application, user group, global; Risk-Based Authentication; Duo SSO is a SAML 2.0 IdP and OIDC provider; Trust Monitor removed in July 2026, replaced by Cisco Identity Intelligence and its trust levels.
