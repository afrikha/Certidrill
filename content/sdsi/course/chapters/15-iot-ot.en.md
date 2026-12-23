A camera, a badge reader, an infusion pump or a factory controller can't be protected like a laptop. It often runs no security agent, has no user to authenticate, and is patched rarely or never. In a factory, a security action can also stop production or endanger people. The architecture must therefore protect these devices from the outside: see them, admit them with the right level of trust, enclose them, and control the few paths that remain. This chapter covers **IoT** (connected objects) and **operational technology** (OT, the systems that act on physical processes).

<!-- section: different-constraints | objectives: 1.2.2 -->
## Why the usual design fails

| Usual control | Office laptop | IoT device | OT controller |
| --- | --- | --- | --- |
| Security agent | Yes | Usually impossible | Usually impossible |
| 802.1X with a certificate | Yes | Some models only | Rare on older equipment |
| Fast patching | Yes | Depends on the manufacturer | Waits for a planned stop |
| Vulnerability scan | Yes | With care | Can disturb the process |
| Automatic isolation when suspicious | Usually acceptable | Depends on its role | Can stop production |
| First priority | Confidentiality of data | Often availability | Safety, then availability |

The NIST [guide to OT security](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-82r3.pdf) (SP 800-82) calls the replacement measures **compensating controls**: when a device can't support a control, another one gives a comparable protection. "No agent possible" doesn't mean "accept the risk". It means that the network does the work.

> **Exam trap.** If the stem says that the devices have no supplicant and accept no software, then agents, certificates on the device and host firewalls are wrong, even though they are stronger in general.

<!-- section: see-first | objectives: 1.2.2 -->
## First step: see without disturbing

You can't segment devices that you don't know. The inventory also shows who talks to whom, which becomes the list of permitted flows.

| Method | Requirement it meets | Limit |
| --- | --- | --- |
| **Passive discovery**: listen to a copy of the traffic, or in the switches | No extra traffic toward sensitive devices | Misses silent devices, can't read encrypted traffic, and can take days |
| **Active scan** | Fast, finds silent devices | Can make devices unstable; NIST advises planned OT stops |
| **Combined**: passive first, then queries suited to each device | More detail, less risk | Needs a tool that knows the industrial protocols |

If production runs day and night, start with passive discovery. A wait of several days is its price. Where the listening point stands also matters: a sensor at the edge of the plant doesn't see traffic between two machines on the same switch. Cisco Cyber Vision, for example, places this function [in the industrial switches and routers](https://www.cisco.com/c/en/us/products/collateral/security/industrial-security-so.html) instead of building a separate collection network.

<!-- section: admit-devices | objectives: 1.2.2 -->
## Admitting devices that can't authenticate strongly

| Approach | Proof given | Use it for | What it doesn't protect |
| --- | --- | --- | --- |
| **802.1X with a certificate** | Private key on the device | IoT models that support it | A valid device that is compromised |
| **One pre-shared key per device**, on the same SSID | A secret that no other device has | Wi-Fi devices that support only a shared password | A key copied from the device |
| **MAC authentication bypass (MAB)** | A MAC address | Devices without a supplicant | A copied address |
| **MAB and profiling** | Address and behavior consistent with the type | Mixed fleets | An attacker who imitates the type |
| **Manufacturer Usage Description (MUD)** | A URL that leads to the communications intended by the manufacturer | Single-purpose devices whose manufacturer supports it | General-purpose computers; unpatched faults |

Cisco's [MAB guide](https://www.cisco.com/c/en/us/td/docs/solutions/Enterprise/Security/TrustSec_1-99/MAB/MAB_Dep_Guide.html) says clearly that MAB isn't strong authentication, because a valid address can be copied. The design consequence: **the weaker the proof, the narrower the access**. A camera admitted by its MAC address reaches the video server, and nothing else. If somebody copies the address, they obtain only that. With [one key per device](https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/216130-configure-catalyst-9800-wlc-ipsk-with-ci.html), the loss of one pump doesn't force a change on the others.

[MUD](https://www.rfc-editor.org/rfc/rfc8520.html) (RFC 8520) helps to write this narrow policy. The file is a suggestion: your network decides what it applies. It doesn't replace patches.

> **Exam trap.** Profiling recognizes a type of device; it isn't authentication. An answer that gives broad access "because the device was profiled as a camera" fails a segmentation requirement.

<!-- section: zones-conduits | objectives: 1.2.2 -->
## Zones and conduits

The [ISA/IEC 62443 series](https://www.isa.org/standards/isa-62443-series-of-standards) gives the vocabulary for industrial segmentation. A **zone** groups assets with the same security needs. A **conduit** is the controlled path between zones. The part on risk assessment for system design (3-2) asks you to define the boundaries of the system, assess the risk, assign zones and conduits, and document requirements and a **target security level** for them. The part on system requirements (3-3) maps requirements to the security levels.

So the order is: assets, risk, zones, conduits, then products. A design that begins with "which firewall?" skips the reasoning.

The **Purdue model** is often used to place the zones. It ranks functions by level, from the physical process (0) to the enterprise (4 and 5):

```text
Levels 4-5   Enterprise: email, business applications
             ---- firewall ----
OT DMZ       Copy of production data, patch relay, remote access gateway
             ---- firewall ----
Level 3      Site operations: historian, engineering
Levels 0-2   Sensors, controllers, operator screens
```

Rules from SP 800-82:

- Permit connections only between **adjacent** levels. An office computer at level 4 never talks directly to a controller.
- All exchanges between the enterprise and operations go through a service in the **DMZ**.
- Make outbound rules as strict as inbound ones. A compromised controller also calls out.
- Monitor the DMZ itself: an attacker can use it as a step toward the plant.

**What zones don't protect.** Two devices in the same zone can attack each other freely. Divide a large zone (one per production cell, for example) if the risk requires it. A VLAN alone isn't a conduit: if a router forwards everything between VLANs, addresses are separated but nothing is controlled.

**Firewall or data diode?** A **unidirectional gateway** lets data leave and, by its hardware, nothing enter. It meets "no connection from outside may ever reach this zone" better than any firewall rule. It also excludes remote maintenance through that path, and protocols that need an answer require adaptation.

**IoT outside factories** follows the same logic with simpler zones: cameras, building management and medical devices each in their own segment, with default deny. SP 800-82 also advises considering separate segments for cameras, door access and telephony on an industrial site. If these devices depend on a manufacturer's cloud, permit only those destinations.

<!-- section: enforce-safely | objectives: 1.2.2 -->
## Enforcing without stopping the process

**Observe, simulate, then block.** Apply the policy first without blocking, for long enough to see rare flows such as the monthly report or a backup controller. Then enforce during a planned stop, one zone at a time.

**Detect or prevent?** SP 800-82 asks to weigh the effect of automatic responses before an intrusion prevention system is deployed. It suggests the higher levels, such as the DMZ interfaces, for these systems. Inside the plant, a detection system on a copy of the traffic can't cut a legitimate command. It can't stop an attack either: a person must react (chapter 110). For a device that can't be patched, SP 800-82 mentions an IPS or another security device in line with it. This is a compensating control, whose effect on the process must be weighed first.

**How an update enters.** Download it to a relay in the DMZ and check its origin, test it on a separate station, back up at the planned stop, install, then verify the process before the restart. SP 800-82 asks for the test and a recovery plan, because a patch can disturb the control software.

**What happens when a security component fails?**

| Failure | Risk | Design answer |
| --- | --- | --- |
| Authentication server unreachable | With MAB, all devices are denied by default | A dedicated fallback segment with the minimum flows, or local survival |
| Inline firewall down | Production cell isolated | Redundant pair; the cell must work alone |
| Enterprise link cut | Operators can't sign in if accounts are at headquarters | Separate authentication for OT, inside the plant |
| Sensor on a traffic copy down | Blindness, but production continues | Alert on the silence |

Fail open or fail closed is a decision made with the people who run the process. OT adds a third idea, **fail-safe**: the process goes to a state that injures nobody. A security device must never prevent it.

<!-- section: remote-maintenance | objectives: 1.2.2 -->
## Remote maintenance by a vendor

Vendors need access, sometimes in an emergency. An always-on VPN into the plant is the classic weak point.

| Approach | Meets | Fails |
| --- | --- | --- |
| Always-on vendor VPN | Fast access | Exposes more than one machine; stays open between interventions |
| VPN, then jump host in the DMZ | A single, monitored entry; MFA possible | Broad reach if the jump host sees all the plant |
| Zero trust access for OT | One vendor, one asset, one protocol, a time window; session watched or recorded | Depends on a broker, often in the cloud; prepare an emergency procedure |
| Modem or tool installed by the vendor | Nothing that was asked | Bypasses every zone |

Cisco's [remote access brief](https://www.cisco.com/c/en/us/products/collateral/security/industrial-security/secure-remote-access-for-ot-sb.html) (Cyber Vision Secure Remote Access) shows the third model: a gateway in the plant opens an outbound connection to a broker, and access is off by default. A gateway near the machines also reaches assets behind address translation, which a DMZ gateway may not see.

<!-- section: worked-example | objectives: 1.2.2 -->
## Worked example: a food factory

**Situation.** 60 cameras, 25 controllers with operator screens, and a historian share one flat network with the offices.

```text
R1  A compromised camera reaches neither the offices nor production
R2  Production continues if the enterprise link or the identity service fails
R3  No software on the controllers, no active scan during production
R4  The enterprise reads production data but opens no connection toward levels 0-3
R5  The machine vendor reaches one machine, during an approved period, with a recording
```

| Option | Verdict |
| --- | --- |
| VLANs with open routing between them | Fails R1 and R4: separation without control |
| 802.1X required on every port, unknown devices denied | Fails R2: devices without a supplicant, or cut off from the server, stop |
| Agents on controllers with central policy | Fails R3 |
| One firewall between offices and plant, vendor VPN | Fails R1 (cameras stay with production) and R5 (whole plant reachable) |
| **Zones with default deny, OT DMZ, passive discovery, per-asset vendor access** | **Meets all five** |

**Choice.** Passive sensors first, then a camera zone that reaches only the video server, one zone per production cell, and a site operations zone. The historian pushes a copy of its data to the DMZ, where the enterprise reads it. Cameras are admitted by MAB and profiling. The controllers' ports don't depend on a remote server, and operators sign in to a local OT directory. Vendor access is per machine, approved and recorded.

**If one requirement changes.** If the regulator demands that nothing can physically enter the plant network, a unidirectional gateway replaces the firewall toward the DMZ. R5 is then no longer possible through that path: the vendor comes on site, or the requirement is negotiated.

<!-- section: key-points -->
## Key points

- Devices that can't protect themselves are protected by the network: compensating controls.
- Passive discovery first in OT; an active scan can disturb the process.
- MAB is weak and profiling isn't authentication: weak proof, narrow access.
- Zones and conduits come from the risk assessment; products come last.
- Only adjacent levels talk; the enterprise meets operations in the DMZ.
- A VLAN without filtering isn't a conduit, and a zone doesn't protect its members from each other.
- Plan the failure of each security component with the people who run the process.
- Vendor access: one asset, one period, recorded, never always-on.
