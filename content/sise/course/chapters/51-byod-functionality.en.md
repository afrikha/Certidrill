Bring your own device (BYOD) in Cisco ISE lets employees put personal laptops, phones and tablets on the corporate network without an administrator touching each device. ISE registers the device, configures its native 802.1X supplicant and, when required, issues it a certificate, so that it connects again with EAP-TLS and gets employee access. Topic 5.1 asks you to describe this solution: which use cases it covers and what it requires, which components take part, and the order of the onboarding flow. The configuration itself is the subject of the next two chapters.

<!-- section: use-cases-requirements | objectives: 5.1.1 -->
## Use cases and requirements

Personal devices must be authenticated and authorized like corporate ones: ISE checks **who** (the employee's corporate credentials) and **what** (a registered device, ideally with its own certificate). ISE offers several ways to bring a personal device in, and the exam expects you to match each kind of device to the right one:

| Device or need | ISE answer |
| --- | --- |
| Windows, macOS, iOS or Android device with a browser, employee wants Wi-Fi or wired access | BYOD portal and native supplicant provisioning (the onboarding flow) |
| Device without a browser or without native supplicant support (printer, internet radio, game console) | **My Devices** portal: the employee enters the MAC address, ISE adds the endpoint to the `RegisteredDevices` endpoint identity group |
| Device that cannot run the onboarding flow but needs a certificate (point-of-sale terminal) | **Certificate Provisioning** portal: single request or bulk request with a CSV file |
| Mobile devices managed by the company's MDM or UEM server | MDM portal and MDM integration: unregistered devices are redirected to enroll, ISE reads compliance from the MDM |
| Guest logging in on a credentialed Guest portal | Guests register devices up to the maximum of their guest type; employees on a credentialed Guest portal can be sent to BYOD when **Allow employees to use personal devices on the network** is checked |

Native supplicant provisioning is supported on Android (excluding Amazon Kindle and Barnes & Noble Nook), macOS, Apple iOS (iPod, iPhone, iPad) and Windows (the 3.5 guide lists 7, 8 excluding RT, Vista and 10). Requirements and limits that the guide states:

- **Policy services** must run on the PSNs that host the portals, and each portal needs a certificate (its certificate group tag).
- The **Network Setup Assistant (NSA)** cannot be installed on a Windows device unless the user has administrative privileges. Where users are not administrators, Cisco suggests pushing the certificate with a Group Policy object instead of the BYOD flow.
- TCP port **8905** (and UDP 8905) must be open from the clients to ISE for the supplicant provisioning wizard and agents; portals use an HTTPS port between 8000 and 8999, **8443** by default for all default portals except the Blocked List portal (**8444**).
- BYOD is not supported when the device connects through the **Network Access Manager** (NAM) module of Cisco Secure Client.
- Android devices need Android 11 or the **Broadcast SSID** option enabled on the WLAN; the BYOD portal supports IPv6 only for iOS devices.
- The NAD must support URL redirection and RADIUS Change of Authorization (CoA), because the onboarding session is redirected and then re-authorized.
- Each employee can register **5 devices by default** (range 1 to 999), a global setting for all BYOD and My Devices portals (Administration > Device Portal Management > Settings > Employee Registered Devices).

> **Exam trap.** The My Devices portal is the answer for headless devices such as printers, not the BYOD portal: native supplicant provisioning needs a browser and a supported operating system. The My Devices portal is also reached directly by the employee, while the BYOD, Blocked List, Client Provisioning and MDM portals are reached only by redirection.

<!-- section: solution-components | objectives: 5.1.2 -->
## Solution components

| Component | Role in BYOD |
| --- | --- |
| Corporate identity store (Active Directory, LDAP or internal users) | Validates the employee's credentials during onboarding, and the user name taken from the certificate afterwards |
| Network access device (Catalyst switch, Cisco wireless LAN controller) | Runs 802.1X or MAB, applies the redirect URL and the redirect ACL that ISE returns, accepts the CoA that ends onboarding |
| PAN | Holds the configuration of users, devices and portals; root CA of the internal ISE CA |
| PSN | Runs the device portals and the session traffic; its Endpoint Sub CA issues the device certificates |
| MnT | Collects and reports My Devices, Sponsor and Guest portal activity |
| BYOD portal | Confirms the device (MAC address prefilled, name and description) and launches native supplicant provisioning |
| Native supplicant profile and client provisioning policy | Say which SSID, security, protocol (PEAP or EAP-TLS) and certificate template to configure, per operating system |
| Supplicant provisioning wizard | Network Setup Assistant on Windows, macOS and Android (from Google Play); an over-the-air profile on iOS |
| Certificate authority | The internal ISE CA, or an external CA reached through an external CA (SCEP) setting |
| My Devices and Blocked List portals | Device management by the employee; the message shown to a lost or stolen device |
| Endpoint identity groups and attributes | `RegisteredDevices`, `Blocked List`; endpoint attributes `BYODRegistration` and `DeviceRegistrationStatus` |

ISE tracks the BYOD state of each endpoint with two attributes, and policy rules test them:

| Attribute | Values |
| --- | --- |
| `BYODRegistration` | **Unknown** (never through the BYOD flow), **Yes** (onboarded and registered), **No** (onboarded, then deleted or marked lost) |
| `DeviceRegistrationStatus` | **Not Registered** (default), **Pending** (registered but not yet seen on the network), **Registered** (onboarded and seen; the guide notes a 20-minute delay before pending changes to registered), **Lost**, **Stolen** |

The predefined condition `BYOD_is_Registered` tests `EndPoints BYODRegistration equals Yes`; `MAC_in_SAN` tests that the certificate Subject Alternative Name equals `Radius Calling-Station-ID`, which ties the certificate to the device that received it.

<!-- section: single-dual-ssid | objectives: 5.1.1, 5.1.3 -->
## Single SSID and dual SSID

| | Single SSID | Dual SSID |
| --- | --- | --- |
| WLANs | One secure 802.1X WLAN for enrollment, provisioning and access | An open (or MAB) provisioning WLAN, and a secure 802.1X WLAN for access |
| First authentication | 802.1X with PEAP (MSCHAPv2) and the employee's credentials | MAB, then the employee logs in on a portal (central web authentication) |
| After provisioning | The device re-authenticates on the same SSID with EAP-TLS | The device moves to the secure SSID; iOS users are prompted to connect manually |
| Typical ISE rules | `Wireless_802.1X` + `EAP-MSCHAPv2` → native supplicant provisioning; `Wireless_802.1X` + EAP-TLS + registered → access | `Wireless_MAB` → CWA redirect; `Wireless_802.1X` + EAP-TLS → access |

With a single SSID, iOS devices reconnect automatically after onboarding. Cisco's iOS note for both flows: the user should clear Safari history and website data before connecting. On the native supplicant profile, check **Enable if target network is hidden** only when the Wi-Fi network really is hidden, otherwise some iOS devices are not provisioned correctly, especially with a single SSID.

> **Exam tip.** "One SSID only" or "no open WLAN" points to single SSID, where onboarding starts with PEAP on the secure WLAN. "Onboarding starts with a portal login on an open WLAN" points to dual SSID, where onboarding starts with MAB and central web authentication.

<!-- section: byod-flow | objectives: 5.1.3 -->
## The BYOD onboarding flow

The 3.5 guide describes the employee flow in four stages:

1. **Authentication.** The employee connects; ISE authenticates the credentials against Active Directory or another corporate identity store and returns the authorization result for unregistered devices: a redirect to the BYOD portal with a redirect ACL.
2. **BYOD portal.** The browser is redirected; the portal shows the device's MAC address (prefilled) and asks for a device name and description. The endpoint identity group that registered devices join is chosen in the portal settings.
3. **Native supplicant configuration**, by operating system:
   - **Windows and macOS**: the employee clicks **Register**, downloads and runs the supplicant provisioning wizard (Network Setup Assistant), which configures the supplicant and installs the certificate for EAP-TLS. From macOS 10.15 the user must allow the download.
   - **iOS**: ISE sends an over-the-air profile with the issued certificate and a Wi-Fi profile that enforces EAP-TLS; an extra profile can protect the over-the-air exchange.
   - **Android**: ISE sends the employee to Google Play to install the Network Setup Assistant, which then generates the supplicant configuration and the certificate.
4. **CoA and reconnection.** ISE sends a Change of Authorization; macOS, Windows and Android devices reconnect to the 802.1X network, iOS devices reconnect by themselves with a single SSID. The new authentication uses EAP-TLS with the issued certificate, `BYODRegistration` is now **Yes**, and the authorization rule for registered devices grants access.

The certificate the device receives embeds the **device MAC address and the employee user name** (the internal CA template can also put a GUID in the SAN, used for devices that randomize their MAC address). The certificate request is a SCEP enrollment through the PSN, or EST when an Android or Windows endpoint asks for an ECC certificate.

The Network Setup Assistant also checks an **access key**: the BYOD installation page shows a key, unique per session, that the user enters in the NSA, which prevents another browser session from hijacking the onboarding. An NSA facing an ISE release without this feature offers a **No Token Authentication** option.

> **Exam trap.** Android 10 generates a random MAC address whenever a new connection profile is created, so the address in the certificate SAN no longer matches `Calling-Station-ID`. The guide's fix is to remove the `BYOD_is_Registered` and `MAC_in_SAN` conditions from the rule for Android clients; an exam answer that blames the CA or the certificate template is wrong.

If onboarding fails, the device tries to reach the internet again, and the **Retry URL for Onboarding** (Administration > Device Portal Management > Settings > Retry URL, default value `192.0.2.123`) brings it back to ISE to restart the flow.

<!-- section: flow-decisions | objectives: 5.1.1, 5.1.2, 5.1.3 -->
## Reading a BYOD scenario

| Symptom or requirement | Cause or answer |
| --- | --- |
| Device stays on the BYOD portal after a successful registration | No CoA reached the NAD (dynamic authorization not configured on the switch or controller, or wrong CoA client address) |
| Windows employee cannot install the wizard | No local administrative rights; push the certificate by Group Policy instead |
| Android device cannot download the NSA | The redirect and access ACLs do not let the device reach Google Play |
| Employee reached the device limit | Maximum devices reached page of the BYOD portal; raise **Restrict employees to** (default 5) or delete an old device |
| Wired and wireless interfaces both needed | The wizard configures only the interfaces that are active at provisioning time |
| Device should be denied after the employee reports it stolen | `DeviceRegistrationStatus` Stolen, certificate revoked, device in `Blocked List` (lifecycle chapter) |

<!-- section: key-points -->
## Key points

- BYOD = register the device, provision the native supplicant, issue a certificate, CoA, reconnect with EAP-TLS.
- Portals: BYOD (redirect, supplicant provisioning), My Devices (direct access, headless devices by MAC address), Certificate Provisioning (manual certificates), Blocked List (port 8444), Client Provisioning, MDM. Default portal port 8443.
- Native supplicants: Windows, macOS, iOS, Android; NSA needs Windows admin rights; NAM not supported; Android 11 or broadcast SSID; TCP and UDP 8905 open.
- Default limit 5 devices per employee (1 to 999), global setting.
- Single SSID: PEAP first, EAP-TLS on the same SSID. Dual SSID: MAB and portal on an open SSID, then the secure SSID (iOS users connect manually).
- Attributes: `BYODRegistration` Unknown / Yes / No; `DeviceRegistrationStatus` Not Registered / Pending / Registered / Lost / Stolen. Conditions `BYOD_is_Registered` and `MAC_in_SAN`.
- Certificate contains the MAC address and the user name; Android 10 random MACs break `MAC_in_SAN`.
- Access key between the BYOD portal and the NSA; Retry URL default `192.0.2.123`.
