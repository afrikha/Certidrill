Forty new devices are on the desks, and three of them stay on "Registering". Replacing them is rarely the answer: when a device can't register to Webex, the cause is most often the network. This chapter gives the order of the checks: the network, the clock, the activation, and the status in Control Hub. Chapter 23 lists the complete port and proxy requirements, chapter 31 follows the signaling of a call, and chapter 16 covers phones that run on a Survivability Gateway.

<!-- section: two-connections | objectives: 3.5.1 -->
## Registered to what? Two connections

"The phone isn't registered" can describe two different faults, because a calling device has two connections to the cloud:

| Connection | What it carries | Path |
| --- | --- | --- |
| **Webex services** (the platform) | Activation, settings, status in Control Hub, cloud features | HTTPS and secure WebSocket, TCP 443 |
| **SIP registration** (Webex Calling) | The line: making and receiving calls | SIP over TLS, destination TCP **8934** |

One can work without the other. A desk phone can be visible in Control Hub while its line is dead, or make calls without its cloud features.

A Board, Desk or Room device that isn't used with Webex Calling has only the first connection.

In both cases, the device opens the connection. The cloud never starts one toward the device. The firewall needs outbound rules only.

> **Exam trap.** "Open the inbound ports on the firewall and forward them to the phones" is always wrong here. Check the *outbound* flows.

<!-- section: network-needs | objectives: 3.5.1 -->
## What the device needs, in order

A device goes through the same steps every time. The first step that fails explains the symptom.

| Step | Needs | If it fails |
| --- | --- | --- |
| 1. Join the LAN | Link, right VLAN, 802.1X if the switch asks for it | No address at all |
| 2. Get an address | DHCP: address, gateway, DNS server | No name can be resolved |
| 3. Resolve names | DNS, UDP and TCP 53 | The Webex service isn't found |
| 4. Set the clock | NTP, UDP 123 | Certificates look invalid |
| 5. Reach the platform | HTTPS, TCP 443, direct or through the proxy | Activation fails, device stays offline |
| 6. Register the line | SIP TLS, TCP 8934 | Webex services connected, SIP not registered |

Two remarks on this table:

- **802.1X.** On the desk phones that run PhoneOS, 802.1X is off by default. On a network that requires it, enable it on the phone first.
- **Filtering.** Filter the traffic to the platform by domain name. Its IP addresses change, so a list of addresses that worked last month can fail today.

Media ports aren't in the table: they affect the quality of a call, not the registration.

> **Exam tip.** Compare with a device that works. Same VLAN and same model, but only one fails: look at the device and its activation. Every device of one site fails: look at the network of that site.

<!-- section: clock | objectives: 3.5.1 -->
## The clock: the cause that nobody looks at

Every connection to Webex uses TLS. The device checks the certificate of the server, and a certificate is valid between two dates. If the clock of the device is years in the past, a perfectly good certificate looks invalid.

Cisco describes the symptoms: the device can't connect to the Webex service, it reports a certificate or security error, or it stays on "Registering". A warning says that the NTP server can't be reached. The most visible sign is the **date**: a day of November 2015.

A desk phone in a new office shows this:

```text
Device            Phone in meeting room Oslo
Network           Connected, 192.0.2.87
DNS server        192.0.2.53     answers
NTP server        192.0.2.1      not reachable  (source: DHCP)
System time       14 November 2015, 09:12
Webex             Registering...
```

The address and DNS are fine, the clock isn't. The NTP server was given by **DHCP option 42**, and it doesn't answer. There are two usual causes:

| Cause | Correction |
| --- | --- |
| UDP 123 is blocked between the device and the time server | Allow NTP on the firewall |
| Option 42 announces an address that hosts no NTP service, for example the address of the DHCP appliance itself | Announce a valid NTP server in option 42 |

After the correction, **restart the device**, so that it asks DHCP again and sets its clock.

Boards, Desk and Room devices registered to the cloud are less exposed: they receive the system time from `activation.webex.com`, over HTTPS. For them, check TCP 443 first.

> **Exam trap.** A certificate error with a date in 2015 isn't a certificate problem. A new certificate or a new activation code changes nothing while the clock is wrong.

<!-- section: proxy | objectives: 3.5.1 -->
## Behind a proxy

A proxy handles HTTP and HTTPS. This splits the two connections of a calling device:

- The activation, the settings and the firmware can go through the proxy.
- SIP signaling to Webex Calling and its media **don't** go through it. The devices must be allowed to go directly through the firewall.

A phone that activates correctly and then never registers its line fits this picture: it has a proxy, and nobody opened TCP 8934.

Then look at the type of proxy. Phones and video devices accept a manual address, automatic discovery (WPAD) or a PAC file, and no authentication, Basic or Digest. A proxy that accepts only NTLM, which is common for computers, refuses these devices. The Webex App works on a computer of the same network, so it isn't a valid comparison.

In the logs of the device, the answer **407** means that the proxy asks for a user name and a password. The screen may only say that a firewall could be blocking the connection. A RoomOS device can also present a client certificate to an HTTPS proxy; activate this certificate for the purpose `HttpProxy`. If the PAC file is on an HTTPS server, the device checks the certificate of this server too.

A proxy that **inspects TLS** presents its own certificate in place of the one from Webex. The device refuses it, unless the authority that signed it is in the trust store of the device. Exempt the Webex domains from inspection, or have the certificate of the authority installed on the devices (for video devices, Cisco names a request to its support, the TAC).

| | Wrong clock | TLS inspection |
| --- | --- | --- |
| Error shown | Certificate or security error | Certificate or security error |
| Date on the device | Wrong | **Right** |
| Issuer of the certificate received | The normal authority | The company's own authority |
| Correction | NTP | Exemption, or trust of the company authority |

On a new video device, the proxy options are on the registration screen. Set them *before* you enter the activation code.

<!-- section: activation | objectives: 3.5.1 -->
## The activation: code or MAC address

| | Activation code | MAC address |
| --- | --- | --- |
| Prepared in Control Hub | A 16-digit code for one user or workspace | The address of this device, assigned to a user or workspace |
| Typed on the device | The code | Nothing |
| After a factory reset | A **new** code is needed | The phone finds its settings again |
| Typical mistakes | Code expired, already used, or typed on another device | A wrong character in the address, or a device that wasn't reset |

A code belongs to one device, is used once, and expires. The status **Activating** in Control Hub means that the code exists and that the device has not yet been onboarded. If a technician comes back weeks later with an old sheet of codes, generate new ones. For an analog adapter (ATA), finish the network settings *before* the activation.

Video devices normally use a code. Recent RoomOS versions can also start an automatic onboarding by MAC address: assign the device in Control Hub, reset it, then connect it. If the welcome screen doesn't offer it, check the address entered in Control Hub (that of the **wired** interface), the factory reset, the internet access and the software version.

**Moving a phone** from Ana to Karim has its own order:

1. Delete the device from the first user or workspace in Control Hub.
2. If the phone was online at that moment, it resets itself. If it was offline, make the factory reset by hand.
3. Add it to the new owner, by code or by MAC address. With a MAC address, enter `#000` on the activation code screen.

Without step 1, a reset changes nothing: a phone added by MAC address comes back to its first owner.

> **Exam trap.** The phone was unplugged when it was deleted from Control Hub. It must now serve another user. The missing action is the manual **factory reset**, not a firewall rule.

Alerts name other mismatches. "The owner of this device cannot be found" means that the user or workspace no longer exists in the organization: reset the device and activate it for a valid owner, or delete it. A device prepared for Webex Edge but activated with an ordinary Webex code, or the reverse, reports a provisioning conflict: activate it again with a code of the right type. **Registration Pending**, for a device linked through Device Connector, isn't an error: Webex tries until the code expires, after 7 days.

<!-- section: status | objectives: 3.5.1 -->
## What the status in Control Hub proves

| Status | Meaning | Where to look |
| --- | --- | --- |
| **Activating** | Code generated, device not onboarded | The code, then steps 1 to 5 |
| **Online** | SIP registered *and* connected to the platform | Registration isn't the problem |
| **Issues**: SIP not registered, Webex services connected | The platform is reached, the line isn't registered | TCP 8934, SIP ALG, address translation |
| **Issues**: SIP registered, no Webex services connected | Calls work, cloud features don't | The Webex domains on the firewall or proxy, TCP 443 |
| **Offline** | Neither, for several hours | Power, LAN, DNS, internet access |
| **Expired** | Neither, for months | Is this device still in use? |

The status **Issues** exists for phones with PhoneOS, and Cisco's table adds the RoomOS devices that register natively with SIP. The older multiplatform phones don't report it. Read the registration state of the line on the page of the device instead.

**Offline** isn't immediate: Control Hub waits before it shows this status. A phone unplugged ten minutes ago can still look healthy.

When SIP is not registered although the platform is reached, three network functions deserve a check:

- **The firewall rule** for TCP 8934 toward the Webex Calling addresses.
- **SIP ALG.** Cisco recommends turning off this function of routers and firewalls.
- **Address translation.** Phones use similar source ports, so the translation must be free to change them. A firewall that insists on keeping the source port, or a pool without free ports, makes some registrations fail while others succeed.

<!-- section: tools | objectives: 3.5.1 -->
## Tests and logs, before the factory reset

| Question | Tool |
| --- | --- |
| Is Webex itself in trouble? | The public status page, `status.webex.com` |
| Can this device reach the platform? | **Issues and diagnostics** on the device: connection details and connectivity test. On a new video device, **Cloud Connection Test** in the setup wizard |
| What does the cloud know? | The device page in Control Hub: status, issues, events |
| What does support need? | **Report Problem** from Control Hub, or the logs sent from the device, with their identifier |

A **factory reset** is the last resort. It erases all the settings and the registration, and it can't be undone. A device activated by code then needs a new code, so have one ready before you reset a device in a distant room.

> **Exam trap.** "Factory reset the device" is offered as a first step in many questions. It is right after a deletion made while the device was offline. It is wrong when the evidence points to the clock, the proxy or a port: the network hasn't changed.

<!-- section: case | objectives: 3.5.1 -->
## Case: three devices, three causes

A design agency, Aldermoor, opens a site. Most devices register. Three don't:

```text
Device               Clock   Webex services   SIP registered   Note
Phone, reception     right   connected        no               proxy set, HTTPS only
Phone, room Oslo     2015    not connected    no               NTP not reachable
Phone, Karim         right   not connected    no               deleted from Ana while offline
```

- **Reception.** The clock and the platform are fine. Only SIP is missing, and SIP doesn't use the proxy. Allow TCP 8934 directly from the voice VLAN.
- **Oslo.** Nothing can be said about the code or the proxy yet. Correct the time source, restart, then look again.
- **Karim.** The phone wasn't online when it was deleted from Ana, so it never reset itself. Reset it by hand, then activate it with a new code.

One symptom, three different corrections.

<!-- section: key-points -->
## Key points

- Two connections: the Webex platform on TCP 443, the SIP line on TCP 8934. Find which one is missing.
- A date in November 2015 or an unreachable NTP server: check UDP 123 and DHCP option 42, correct, restart.
- Right clock but certificate error: look for TLS inspection. NTLM isn't supported by phones and video devices.
- SIP and its media don't go through the proxy.
- A code is for one device and is used once. After a factory reset, a device activated by code needs a new one.
- To move a phone, delete it first; if it was offline, reset it by hand.
