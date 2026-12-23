Topic 1.1 asks you to select the security approach that protects against a threat, and its first item is the endpoint: on the network, off the network, and remote. This chapter gives the design method and the principles that every other chapter applies, then it uses them on laptops, phones and contractors' computers: which control meets the requirement, what it leaves open, and what happens when it fails.

<!-- section: requirements-method | objectives: 1.1.1 -->
## From requirements to a design

A security design is a set of choices that you can justify against written needs. Five steps are enough for an exam question and for a project:

1. **List what you protect and who uses it**: data, applications, users, devices, flows.
2. **Sort the statements.** A business requirement says what the organization must be able to do ("drivers confirm deliveries from any network"). A technical requirement can be tested ("a laptop without disk encryption can't open the order system"). A constraint limits your choice ("contractors install nothing").
3. **Name the threats** that the requirements refer to, and the point where each one can be stopped.
4. **Compare two or three real options** against every requirement.
5. **Examine the winner**: what stays unprotected, how it fails, who operates it.

| Sentence in the text | Kind | Consequence |
| --- | --- | --- |
| "A stolen laptop must not reveal customer files" | Requirement | Storage encryption; the rest is optional |
| "Detect" | Requirement | An alert is enough |
| "Prevent" or "block" | Requirement | The control must be in the path, or on the device |
| "No software on suppliers' computers" | Constraint | Eliminates every agent and every VPN client |

<!-- section: design-principles | objectives: 1.1.1 -->
## Design principles that decide between options

These principles of NIST SP 800-160 Volume 1 separate two options most often:

| Principle | Meaning | Test to apply to an option |
| --- | --- | --- |
| **Defense in depth** | Several coordinated and **different** barriers, technical and organizational | If this control fails, does another one of a different kind remain? |
| **Least privilege** | Only the rights needed for the function | Does the user get an application, or a whole network? |
| **Domain separation** | Parts with different protection needs are kept apart | Do contractors, printers and servers share a segment? |
| **Mediated access** | Every access goes through a control | Is there a path around it, such as direct internet access from home? |
| **Protective defaults** | The initial state protects | Is an unknown device refused or accepted? |
| **Protective failure** | A failure causes neither an unacceptable loss nor another failure | If the control stops, do we lose protection or service? |
| **Redundancy and diversity** | Copies avoid a single point of failure; different copies avoid a common fault | Would the same fault stop both copies? |

**Zero trust** (NIST SP 800-207) combines several. Being on the company network grants no trust; access is given per session, to one resource, with the least privilege, after evaluation of the user **and** the state of the device. "Inside" and "outside" stop being security levels.

**Fail open or fail closed?** When a control can't decide, because its server is unreachable for example, it either lets the access through (fail open) or refuses it (fail closed). If the stem says that care of patients must not stop, open with an alert may be the answer. If unverified devices must never reach the data, only closed fits.

> **Exam trap.** Two firewalls of the same kind in a row are redundancy or repetition, not defense in depth. The barriers must differ, so that one flaw doesn't defeat both.

<!-- section: endpoint-locations | objectives: 1.1.1 -->
## Three situations for the same laptop

The topic names on-network, off-network and remote devices without defining them. This course reads them as follows:

| Situation | Example | Controls that see the device | What is lost |
| --- | --- | --- | --- |
| **On-network** | In an office, on the company LAN or Wi-Fi | Network access control, internal segmentation, office firewall, and the agents | Little, but malware can spread to neighbors |
| **Off-network** | At a hotel, browsing the internet without any company connection | Only what is **on the device** or delivered **from the cloud** | Office firewall, IPS, network access control |
| **Remote** | At home, using internal applications through a remote access service | The device, the cloud, and the remote access gateway | Control of the local network; perhaps internet traffic, if it doesn't go through the tunnel |

NIST SP 800-46 gives three assumptions for devices used outside: the network between the device and the organization can't be trusted, the device will at some time be lost or stolen, and some devices will become infected. The answers are encrypted, mutually authenticated communication, storage encryption, and a check of the device before it uses the internal network.

A control tied to a place protects only in that place. If the requirement says "wherever the user works", the control must travel with the device or stand in front of the application. Chapter 14 changes the network architecture for this.

> **Exam trap.** A laptop that comes back to the office may have been infected outside. Check it at the network entry. If patches are missing, a repair segment that reaches only the update server lets the user install them.

<!-- section: endpoint-approaches | objectives: 1.1.1 -->
## Approaches: what each one meets and leaves open

| Approach | Requirement it meets | What it doesn't protect | How it fails |
| --- | --- | --- | --- |
| **Endpoint protection (EPP)** | Block known malware before it runs | New malware, misuse of legitimate tools | Old signatures, agent disabled |
| **Behavior prevention and EDR** | Detect unknown attacks by behavior, investigate, isolate the device | A device without the agent | Alerts nobody reads; false positives |
| **Application allowlisting** | Only approved programs run | Misuse of an approved program | Unmaintained lists block work |
| **Storage encryption** | A device lost while turned off reveals nothing | Data on a device that is running; malware | Lost recovery keys |
| **Host firewall** | Limit connections to the device on any network | Attacks through allowed connections | One policy for all places: too strict or too loose |
| **Device management (MDM)** | Enforce settings, lock or wipe a lost device | Doesn't look for attacks | The device never connects again |
| **Posture check** | Refuse access to an unhealthy device | Doesn't clean the device | The check is old: health changes after it |
| **Network access control** | Refuse unknown devices on the LAN or Wi-Fi | Off-network devices | Policy server unreachable |

Choose with these pairs in mind:

- **EPP or EDR?** NIST SP 800-83 notes that antivirus software doesn't excel at stopping unknown threats. If the stem says "never seen before" or "find out how it entered", EPP alone fails. If it says "a team of two, no night duty", EDR needs automatic isolation or a managed service.
- **EDR or allowlisting?** Allowlisting suits stable machines with a fixed task, such as a kiosk. On developers' laptops, which change every day, its maintenance is heavy. Start it in monitoring mode. Application control can also target one kind of program: if a false help desk has users start a remote control tool, permit only the company's own. Such a tool is legitimate, so an antivirus may let it run ([ATT&CK T1219](https://attack.mitre.org/techniques/T1219/)).
- **Posture or EDR?** Posture answers "may this device connect now?". EDR answers "what is happening on it?".

**Isolation** is the endpoint's containment tool. With Cisco Secure Endpoint, for example, an isolated computer keeps only its communication with the Cisco cloud and with the addresses you allow. This also contains a device at home, where no company switch can cut it off. A device without an agent has to be contained by the network. Then collect the evidence before you turn off or reinstall the computer, because the memory is lost. Rebuild it from a good image if you don't know what the malware did, and check patches, encryption and agent before it gets its access back.

> **Exam trap.** Disk encryption answers "stolen", not "infected". It protects a computer that isn't started, or that is in encrypted hibernation, and that asks for a secret before startup. It doesn't protect a laptop stolen with an open session ([SP 800-111](https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-111.pdf)). Ransomware on an open session needs behavior detection and isolation.

<!-- section: device-ownership | objectives: 1.1.1 -->
## Who owns the device decides what you can install

| Device | Reasonable control | Access to give |
| --- | --- | --- |
| Company laptop, fully managed | EPP and EDR, encryption, host firewall, posture | The applications of the user's role |
| Employee's own phone | Management of the **applications** and their data, not of the whole device | A limited set |
| Contractor's or supplier's computer | Nothing installed: access through a browser | One application |
| Device that accepts neither agent nor login | Network segmentation (chapter 15) | Only its own flows |

SP 800-46 recommends such **tiers**: the most controlled devices get the most access, the least controlled the least. It also advises a separate network for personal and third-party devices inside the offices.

SP 800-207 describes the trade-off between two access models. With an **agent** on the device, the enterprise can evaluate it, but needs a good device management program. With a **portal**, nothing is installed, which suits personal devices and partners, but the enterprise learns little about the device and may not monitor it continuously. If a third party needs a program that isn't web-based, a **virtual desktop** keeps the data inside, provided that its channels are closed: drives, printers and the clipboard, whose two directions can often be set separately.

> **Exam trap.** Full device management on an employee's own phone often breaks a stated privacy requirement. Managing only the work applications lets the company erase its data without touching personal photos.

<!-- section: worked-example | objectives: 1.1.1 -->
## Worked example: a logistics company

A logistics company has 900 company laptops and 60 contractors who plan routes on their own computers.

```text
R1  Company laptops are protected, and can be isolated, even if they
    use only the internet, without a company connection, for weeks
R2  Contractors use the planning application only, and install nothing
R3  A laptop without encryption or without its security agent can't
    open the order system, from any location
R4  In a depot, an infected laptop can't open connections to other laptops
```

| Option | R1 | R2 | R3 | R4 |
| --- | --- | --- | --- | --- |
| A. Firewall with IPS and network access control in every depot | **Fails**: nothing outside the depots | Not covered | **Fails** outside | Only if the network filters between laptops |
| B. Mandatory VPN client for everybody, posture at connection | **Fails** when the VPN is off | **Fails**: a client to install | Met through the VPN | Not covered |
| C. EDR and host firewall on all computers, posture at application login | Met | **Fails**: agents on contractors' computers | Met | Met |
| D. Cloud-managed EDR and host firewall on company laptops, posture at application login; browser access to one application for contractors | Met | Met | Met | Met |

**D** is the answer. Compare C and D: the technology is the same, and one constraint separates them.

**What remains open in D.** The company knows almost nothing about the contractors' computers. The compensation is to limit them to one application, require strong authentication (chapter 12), and log their activity. A user with administrator rights could turn off the host firewall: remove those rights and include the firewall in the posture check. If the cloud service that evaluates posture is unreachable, the order system must fail closed to respect R3, and the business must accept that.

**Change one requirement.** If contractors received company laptops, C would be as good as D.

<!-- section: decision-table | objectives: 1.1.1 -->
## Requirement to approach

| Requirement | Approach | Tempting but insufficient |
| --- | --- | --- |
| A laptop that was turned off and left on a train reveals no data | Storage encryption | Remote wipe alone: the device may never connect again |
| Contain an infected laptop at an employee's home | Isolation by the agent | Quarantine VLAN |
| Check patches before access to an application, inside and outside | Posture evaluated at the application login | Network access control in the offices |
| Only one approved program runs on a kiosk | Allowlisting | Weekly antivirus scan |
| Stop the spread between laptops on the same LAN | Host firewall or microsegmentation | Internet firewall |

<!-- section: key-points -->
## Key points

- Sort requirements and constraints; test every option against every requirement; then ask what remains open and how the choice fails.
- Defense in depth needs different barriers. Least privilege and domain separation limit the damage when one falls.
- Fail open keeps the service, fail closed keeps the protection. The stem says which one matters.
- Off-network, only controls on the device or from the cloud still work.
- EPP blocks known malware; EDR detects behavior, investigates and isolates; posture decides on access; encryption covers the theft of a computer that is turned off.
- Ownership decides: agent for managed devices, management of work applications for personal phones, browser access for third parties, segmentation for devices that accept nothing.
