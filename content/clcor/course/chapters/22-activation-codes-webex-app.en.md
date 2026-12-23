An insurance company sends a desk phone to the home of each new employee. Nobody at head office opens the box to read the MAC address, and the employee knows nothing about telephony. An activation code solves this. The same employee also needs the Webex App on a laptop and a mobile. This chapter explains both, first with Cisco Unified Communications Manager (Unified CM), then with Webex Calling.

<!-- section: why-codes | objectives: 2.1.4 -->
## What an activation code changes

An activation code is a **single-use, 16-digit** value that the user types on the new phone. It links the real phone to a record that already exists.

| | MAC address typed by the administrator | Autoregistration and TAPS | Activation code |
| --- | --- | --- | --- |
| Is the MAC address needed in advance? | Yes | No | No |
| Settings ready before the phone arrives | Yes | Yes, in a record with a dummy MAC address | Yes |
| What the phone proves | Nothing more than its MAC address | Nothing more | The code **and** its factory certificate |
| Extra system | None | An IVR on another server | None |

The factory certificate is the **MIC** (manufacturing installed certificate): Cisco puts it in the phone. The code alone isn't enough, and the certificate alone isn't enough.

The three cases have the same idea but not the same path:

| Case | Call control | Where the phone presents its code |
| --- | --- | --- |
| Phone inside the company | Unified CM | To Unified CM |
| Phone at home, through **mobile and remote access** (MRA: registration to Unified CM through Expressway, without a VPN) | Unified CM | To a Cisco activation service in the cloud, then to Unified CM through Expressway |
| Phone for the cloud | Webex Calling | To the Cisco cloud |

<!-- section: onsite-codes | objectives: 2.1.4 -->
## On-premises phones inside the company

**What the administrator prepares**

1. Run the **Cisco Device Activation Service** on Unified CM.
2. In **Device Defaults**, change the **On-Premise Onboarding Method** of the phone model from Auto Registration to **Activation Code**. The setting is per model.
3. Create the phone record, alone or with the Bulk Administration Tool, and check **Requires Activation Code for Onboarding**. The MAC address can be a dummy one.
4. Give the code to the user: in the Self-Care Portal (the user's own web page), in an exported CSV file, or as a barcode for a phone with a camera.

**What the phone does**

```text
Phone                                   Unified CM
  |-- DHCP: address, option 150            |
  |-- TFTP: default file ----------------->|  no file for this MAC address
  |<------ "activation code mode" ---------|  set by Device Defaults
  |   the user types the code              |
  |-- code + MIC ------------------------->|  Device Activation Service
  |                                        |  writes the real MAC address
  |-- TFTP: its own configuration file --->|
  |-- SIP REGISTER ----------------------->|
```

The record that was called `BAT...` now has the name `SEP` and the real MAC address.

During this exchange, the phone also uses the **Trust Verification Service** (TVS) of Unified CM, which confirms certificates for the phones. A firewall between them must permit TCP 2445.

**Read the symptom:**

| Symptom | Cause to check |
| --- | --- |
| The phone doesn't ask for a code, and gets a number by itself | The model is still set to Auto Registration in **Device Defaults** |
| The phone doesn't ask for a code, and has no TFTP address | DHCP option 150 (chapter 18): the code doesn't replace this step |
| The code is refused after a long holiday | The code has a limited life; the administrator must generate a new one |
| The code is refused on another model | A code for a record with a dummy MAC address is linked to the **model** of the record. With the real address, it works only on that phone |
| Every code fails, for all models | The Device Activation Service, or the Cisco manufacturing root certificates in the **CallManager-trust** store |

> **Exam trap.** The record exists and the code is valid, but the phone never asks for it. Users then ask for new codes, which change nothing. The onboarding method in **Device Defaults** decides what an unknown phone does. The check box on the phone record isn't enough.

<!-- section: remote-codes | objectives: 2.1.4 -->
## Remote phones through MRA

At home, there is no option 150 and the phone doesn't know the name of the company. The cloud gives it this information.

1. The administrator connects Unified CM to the Cisco cloud (**Cisco Cloud Onboarding**), enables activation codes with the cloud, and enters the **MRA Activation Domain**, for example `example.com`.
2. In the phone record, **two** boxes are checked: **Requires Activation Code for Onboarding** and **Allow Activation Code via MRA**.
3. At home, the user types the code. The cloud answers with the MRA domain.
4. The phone looks up `_collab-edge._tls.example.com` in the public DNS and reaches Expressway-E.
5. It authenticates through Expressway to Unified CM, with its code and its MIC. Unified CM writes the MAC address, and the phone registers.

Expressway-C must also **allow activation code onboarding**, with authorization by OAuth token (a temporary access pass, chapter 17). The publisher needs an outgoing HTTPS connection to the cloud.

- The **Self-Care Portal** isn't available through MRA. Without a VPN, the user must receive the code in another way, for example by email after an export.
- The activation domain is the same for the whole cluster. With several Expressway clusters, an **MRA Service Domain** in the device pool decides through which one the phones register afterwards.

Find the step that failed. If no code can be generated for remote use, look at the first two steps: Cloud Onboarding and the second check box. If the cloud accepted the code but the phone doesn't register, look at the domain, the SRV record and Expressway.

> **Exam trap.** The setting **On-Premise Onboarding Method** isn't used for MRA phones. Changing it doesn't repair a phone at home.

<!-- section: cloud-codes | objectives: 2.1.4 -->
## Webex Calling phones

The administrator adds a phone to a user or a workspace in Control Hub and chooses the activation code instead of the MAC address. Control Hub shows a 16-digit code to copy, print or send by email. A CSV import with an empty MAC address creates codes in bulk (chapter 21).

At home, the phone needs an address, a DNS server, the right time and an outgoing path to the internet. It contacts the Cisco activation service, asks for the code, downloads its configuration and registers to Webex Calling. No Expressway, VPN or option 150 is needed.

- Room, desk and board devices with RoomOS also use an activation code.
- Some phone models support only the MAC address: check the list before you order.
- An expired code isn't a reason to delete the user: generate a new code.
- Some phones ask which service to use. For Webex Calling **and** for a Unified CM phone through MRA, choose the **cloud** service, because the code is presented to the cloud in both cases.

A phone that already belongs to another user must first be deleted from that user and reset to factory settings (chapter 21).

<!-- section: app-two-worlds | objectives: 2.1.5 -->
## The Webex App: one application, two call controls

The Webex App always signs in to the **Webex cloud** for messages and meetings. For telephone calls, it uses one of two systems:

| | Calling in Webex App with Unified CM | Webex Calling |
| --- | --- | --- |
| Where the app registers for calls | Unified CM, directly or through MRA | Webex Calling cloud |
| Device to create | One in Unified CM for each type of platform | None in Unified CM; the applications are allowed per user in Control Hub |
| How it finds its service | DNS SRV records, or a profile in Control Hub | The Webex account |
| From outside the company | Expressway pair (MRA) | Directly over the internet |
| Two sign-ins possible | Yes: Webex, then phone services | No separate phone service |

One user can't use both for phone calls.

**Install on desktop.** A user can install the app alone. For many computers, the administrator distributes the MSI package on Windows, or the PKG or DMG package on macOS, with a management tool:

```bash
msiexec /i Webex.msi /qn ACCEPT_EULA=TRUE ALLUSERS=1
```

`/qn` hides the installer windows, and `ALLUSERS=1` installs for all the users of the computer. The app then updates itself; Control Hub has controls for the desktop updates.

**Install on mobile.** The app comes from the store of the platform. Versions and protection are managed with a mobile device management tool, not with the desktop update controls.

<!-- section: app-unified-cm | objectives: 2.1.5 -->
## Preparing the Webex App on Unified CM

In **softphone mode**, the app is a SIP phone of its own. Unified CM needs one device per platform type:

| Platform | Device type in Unified CM | Device name |
| --- | --- | --- |
| Windows or macOS | Cisco Unified Client Services Framework | Starts by convention with `CSF`, for example `CSFALEE` |
| iPhone | Cisco Dual Mode for iPhone | `TCT` + name |
| Android phone | Cisco Dual Mode for Android | `BOT` + name |
| Tablet | The tablet type of the same family | `TAB` + name |

With **auto-provisioning** in Control Hub, Unified CM creates the device at the user's first sign-in on a platform. It needs Cloud-Connected UC (chapter 59).

For devices created by hand, the administrator:

1. adds the user's directory number to each device. The devices share the line, so all of them ring;
2. associates the user and the devices, in **both** directions: owner of the device, and controlled devices of the user;
3. gives the user the groups **Standard CCM End Users** and **Standard CTI Enabled**, a **Home Cluster** and a mail address;
4. assigns a **service profile**, the list of services of the app: CTI, voicemail, directory;
5. publishes the discovery records: `_cisco-uds` inside, `_collab-edge` outside (chapter 18).

In **desk phone control** mode, the app doesn't carry the voice. It drives the desk phone through **CTI** (computer telephony integration), and needs no softphone device.

If the mail domain of the user isn't the domain of the voice services, DNS discovery searches in the wrong place. A **UC Manager Profile** in Control Hub gives the right **Voice Services Domain**.

On iPhone and Android, the system stops applications in the background. A **push notification** wakes the app when a call arrives, so it must be configured on Unified CM.

**Read the symptom:**

| Symptom | Probable cause |
| --- | --- |
| Messages work, phone services are "not connected" | The cloud is fine: check discovery, Unified CM account, device |
| Works in the office, not at home | `_collab-edge`, Expressway, or an MRA policy that refuses the user |
| Works on the laptop, not on the iPhone | No `TCT` device for this user |
| The iPhone rings only when the app is open | Push notifications |
| Desk phone control fails, softphone works | CTI: service, group of the user, controlled devices |
| A colleague is called, but unanswered calls never reach the voicemail | The call went through the Webex cloud, not Unified CM: the colleague has no directory number |

> **Exam trap.** "The Webex App works, I can send messages" proves nothing about calls. With Unified CM, messages and calls use two different systems and sometimes two passwords.

The opposite is also true. During an outage of the Webex cloud, users who are already signed in can still call through Unified CM. A new sign-in or a call through the cloud isn't possible.

**Webex Calling.** Here the app is the normal calling application. If a user can't call, check in Control Hub that the user has a calling license and that the desktop or mobile application is enabled for that user.

<!-- section: key-points -->
## Key points

- Activation code: 16 digits, single use, limited life; the phone also proves its identity with its MIC.
- On site: Device Activation Service, onboarding method per model in Device Defaults, check box on the phone, option 150.
- Through MRA: Cloud Onboarding, a second check box, activation domain, `_collab-edge`, Expressway.
- Webex Calling: code from Control Hub, no Expressway, no option 150.
- The Webex App signs in to Webex first. With Unified CM, it also needs one device per platform type, a line, a user association and discovery.
- Softphone = SIP device; desk phone control = CTI. Mobile needs push notifications.
