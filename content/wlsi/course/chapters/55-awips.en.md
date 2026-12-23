At ten o'clock every morning, the phones of one hospital floor lose the network for two minutes. The controller shows good signal and clients that leave and return. Somebody may be sending forged deauthentication frames. **aWIPS**, the advanced Wireless Intrusion Prevention System, recognizes this kind of attack. Topic 5.5 asks you to implement it with **Catalyst Center** and a Catalyst 9800: turn on each link of the chain, tune the signatures, read an alarm, and keep the packets as evidence. Chapter 72 covers the other half of the same application, rogue access points and their containment.

<!-- section: what-awips-does | objectives: 5.5.1 -->
## What aWIPS does, and what it doesn't

The access point compares the frames that it hears with **signatures**, descriptions of known attacks. When one matches, it raises an **alarm**. Three parts share the work:

| Part | Role |
| --- | --- |
| **Access point** | Hears the frames, compares them with the signatures, captures packets if asked |
| **Catalyst 9800** | Receives the signature profile, gives it to the access points, collects the alarms, can send syslog messages |
| **Catalyst Center** | Holds the profiles and thresholds, shows the threats of all sites, stores the captures |

In spite of the word *prevention*, the Catalyst 9800 guide says that **only alarms are supported**. aWIPS doesn't block the attacker and doesn't disconnect it. A person reads the alarm and acts.

Rogue management and aWIPS are in one application and one dashboard, but they answer different questions:

| | Rogue management | aWIPS |
| --- | --- | --- |
| Question | **Who** is there without permission? | **What** attack is under way? |
| Detects | Access points and clients that aren't yours | Patterns of frames: floods, forged or malformed frames |
| Based on | SSID, address, signal, connection to the wired network | Signatures with thresholds |
| Possible action | Classification, and containment (chapter 72) | Alarm and packet capture |

> **Exam trap.** "Enable aWIPS so that the attacker is contained automatically" is wrong. Containment belongs to rogue management, is a deliberate action, and has legal implications.

<!-- section: signatures | objectives: 5.5.1 -->
## The signatures, grouped by effect

You don't need to recite the thirty signatures of Catalyst Center. Recognize the **effect** in a symptom:

| Effect | Signatures | What the attacker does |
| --- | --- | --- |
| **Disconnect clients** | Deauthentication flood, disassociation flood; **broadcast** versions; EAPOL logoff flood; authentication failure flood | Sends forged frames that end the session of one client, or of all of them (broadcast) |
| **Exhaust the access point** | Authentication, association and reassociation request floods; broadcast probe; EAPOL-Start flood | Invents many clients to fill the tables |
| **Occupy the air** | RTS flood, CTS flood; RTS and CTS **virtual carrier sense** attacks | Sends many reservation frames, or frames that announce a very long duration |
| **Hide the real network** | Beacon flood, probe response flood, beacon on the wrong channel, **AP impersonation** | Shows false networks, or takes the BSSID and SSID of a managed access point |
| **Make a client lose data** | PS-Poll flood, block acknowledgment flood | Asks for the stored data of a sleeping client in its place, or makes the access point ignore valid frames |
| **Provoke a software fault** | Fuzzed beacons, probe requests and responses; malformed association and authentication | Sends invalid fields |
| **Other suspicious activity** | AirDrop session, invalid MAC OUI | Links devices directly to each other, or uses a forged address without a valid manufacturer prefix |

Two distinctions are useful:

- **Flood or broadcast.** A deauthentication *flood* aims at a given client. A deauthentication *broadcast* disconnects all the clients of the access point with one destination address.
- **By pair.** The signature *deauthentication flood by pair* follows both ends, the source and the target. It tells you which client is under attack. Catalyst Center calls it *Targeted deauthentication*.

RTS and CTS are normal frames. A busy network with old clients sends many of them. That is why a signature has a **threshold**: one frame proves nothing, a rate does.

> **Exam trap.** An *EAPOL logoff* flood and a *deauthentication* flood both disconnect users, but an *EAPOL-Start* flood aims at the resources of the access point. Read the last word of the name before you choose the victim.

<!-- section: enable-chain | objectives: 5.5.1 -->
## Turning on the whole chain

aWIPS stays silent if one link is missing. The first four steps follow the setup workflow of Cisco:

1. **Install the package.** The **Rogue and aWIPS** application is a separate package of Catalyst Center.
2. **Enable the application** in **Assurance > Rogue and aWIPS**. There, **aWIPS > Enable** starts the data collection. Rogue has its own, separate switch.
3. **Discover the controllers** by their management address, not by the service port, and check that they are *reachable* and *managed*.
4. **Build the hierarchy**, and place the access points on the floor maps.
5. **Enable aWIPS in the AP profile** of the site, in the wireless network settings, then **provision** the controllers.
6. **Assign an aWIPS profile** to each controller, and check that it was downloaded.

Step 5 hides a difference of default. On a Catalyst 9800 alone, aWIPS is **disabled**. In the AP profile settings of Catalyst Center, it is **enabled** at the global level. In both cases, a changed setting has no effect until the controller is provisioned.

Sites inherit from the global level, and a setting saved for a site, building or floor replaces the inherited one. AP join profiles that were created **outside** Catalyst Center don't inherit anything. For them, configure the controller:

```text
WLC-1(config)# ap profile HOSPITAL-JOIN
WLC-1(config-ap-profile)# awips
WLC-1(config-ap-profile)# exit
WLC-1(config)# awips-syslog throttle period 60
```

The command `awips forensic`, in the same mode, adds the packet capture. The last line limits repeated syslog messages: in each period (60 seconds by default, from 30 to 600), the same signature from the same access point isn't repeated.

> **Exam trap.** Two settings are both called "enable aWIPS". One, on the dashboard, makes Catalyst Center **collect** the data. The other, in the AP profile, makes the access points **detect**. With only the first one, the dashboard is ready and empty.

<!-- section: profiles | objectives: 5.5.1 -->
## aWIPS profiles and thresholds

A **profile** is a list of signatures with their settings. For each signature you choose:

| Setting | Can you change it? |
| --- | --- |
| Signature selected or not | Yes. An attack without a selected signature **isn't detected** |
| **Configure Threshold** | Yes, inside the range shown. `NA` means that the signature has no threshold |
| **Default Threshold** | No |
| **Time Interval** | No |
| **Forensic Capture** | Yes, for each signature |

Rules for profiles:

- A controller has **one** aWIPS profile at a time. A profile can serve several controllers.
- The **default profile** is made for a high-security environment. Cisco says that it isn't suited to general use, so expect many alarms from it.
- The default profile can't be modified or deleted. Create your own.
- When you save an edited profile, the change is **pushed to all the controllers** that use it.
- Before you delete a profile, move its controllers to the default one.

How to tune: a threshold is the number of events that triggers an alarm in the time interval. A **higher** threshold gives **fewer** alarms.

A case: a university receives 300 *Authentication flood* alarms each day at the start of lectures, when a thousand laptops connect together. No attacker is there. Two bad answers are to disable aWIPS or to clear the signature, because a real flood would no longer be seen. The good answer is a profile for this controller, with a higher threshold for that signature only.

> **Exam trap.** "We need strict thresholds in the laboratory building and relaxed ones in the library" can't be done with two profiles if both buildings are on the **same controller**. The profile is assigned to the controller, not to the floor.

<!-- section: forensic-capture | objectives: 5.5.1 -->
## Forensic capture: keeping the evidence

An alarm says that an attack was recognized. The **forensic capture** keeps the packets, in a `pcap` file that you open in a protocol analyzer. It needs more than the alarm does:

- aWIPS enabled; if aWIPS is disabled, the capture is disabled too;
- the capture enabled in the **AP profile** and for the **signature** in the aWIPS profile. Catalyst Center sets it only in the **default** AP join profile. For custom join profiles, its pages disagree: one asks you to enable the capture yourself, another says that it isn't supported;
- a direct path between the **access points** and Catalyst Center, with the required ports open;
- **NTP** on the access points, so that the times are right.

The access points send the captures through their own gRPC tunnel, not through the alarm path of the controller. Check it with `show ap icap connection`: the state must be **READY**.

To collect the file, open **Assurance > Rogue and aWIPS > Threats**, select the address of the threat, and open **Forensic Capture** in the Threat 360 window. It lists the detecting access point, the alarm ID and the file. At most **50** captures are displayed at a time.

Be selective. Cisco warns that the capture for **RTS flood** and **CTS flood** can affect the performance of Catalyst Center.

> **Exam trap.** Alarms arrive, and no capture is ever offered. The controller and the subscription are good, otherwise there would be no alarm. Look at what only the capture needs: the path from the access points to Catalyst Center, the capture switch of the AP profile, or the signature's own switch.

<!-- section: read-alarm | objectives: 5.5.1 -->
## From an alarm to an answer

Back to the hospital. The controller shows whether the access points detect, and what they found:

```text
WLC-1# show awips status 7c21.0d10.20a0
AP Radio MAC     AWIPS Status   Forensic Capture Status   Alarm Message Count
7c21.0d10.20a0   ENABLED        CONFIG_NOT_ENABLED        42
```

This access point detects and has sent 42 messages. The capture isn't configured. Other states exist: `NOT_SUPPORTED` (this access point can't do it) and `CONFIG_NOT_ENABLED` in the aWIPS column (its join profile doesn't have `awips`).

`show awips alarm ap <mac> detailed` lists the alarms of one access point with their time, the number of the signature and its description. In the web interface of the controller, the aWIPS page separates the alarms of the last five minutes from the history.

The team finds *Deauthentication flood by pair* every day at 10:00, on two neighboring access points. The next steps:

1. In Catalyst Center, open the threat and look at the detecting access points and at the time.
2. Enable the capture for this signature, and wait for the next day.
3. In the file, read the source and destination addresses. The source is often **forged**: it can be the address of your own access point.
4. Go to the place shown by the strongest detecting access point, at 10:00.

The place on the map has a condition. With Cisco Spaces or CMX integrated, a rogue is drawn at calculated coordinates. Without them, Catalyst Center draws it near the access point that hears it with the strongest signal.

<!-- section: troubleshoot | objectives: 5.5.1 -->
## When aWIPS shows nothing

| Symptom | Check |
| --- | --- |
| No aWIPS menu or data in Catalyst Center | Package, then **aWIPS > Enable** and the status of the subscription |
| `CONFIG_NOT_ENABLED` on the controller | AP profile, provisioning, join profile created outside Catalyst Center |
| Profile assigned, but **Profile Config Download Status** is *Failure* | HTTP path from the controller to Catalyst Center. If Catalyst Center is known by its name (from IOS XE 17.12.6), DNS on the controller |
| **Profile Config URL Push Status** is *Failure* | Catalyst Center couldn't send the address of the profile: read the reason beside the status |
| One attack never detected | Signature not selected, or threshold too high |
| Too many alarms | Default profile still assigned |
| Alarms without capture | `show ap icap connection`, ports, NTP |

On an Aironet 4800, aWIPS has priority over Hyperlocation and FastLocate when the access point isn't in monitor mode. In **monitor mode**, both work. If location becomes worse after aWIPS is enabled on this model, that is why (chapter 52).

<!-- section: key-points -->
## Key points

- aWIPS detects and raises alarms. It doesn't contain.
- Chain: package, data collection, managed controllers, hierarchy, AP profile and provisioning, aWIPS profile.
- Off by default on the controller, on by default in the AP profile settings of Catalyst Center.
- One profile per controller. An edited profile is pushed to all its controllers.
- The default profile is for high security. Raise a threshold for fewer alarms; don't clear the signature.
- Forensic capture: enabled in the AP profile and per signature, with a path from access points to Catalyst Center (`READY`) and NTP.
- Broadcast deauthentication hits everybody; *by pair* shows both ends.
