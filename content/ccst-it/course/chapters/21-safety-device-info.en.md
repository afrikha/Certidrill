Before opening a computer, a technician protects two things: themselves (electric shock, fire, injuries) and the components (electrostatic discharge). Before fixing anything, they often need to know what the device is: its name, processor, memory, free disk space, operating system version and network addresses. The exam asks which safety measure fits a situation and which Windows or macOS tool shows a given piece of information.

<!-- section: electrical-safety | objectives: 2.1.1 -->
## Electrical safety

| Rule | Why |
| --- | --- |
| Shut down the computer and **unplug** it before opening the case or replacing a part | Even switched off, a desktop's power supply keeps standby power on the motherboard while it is plugged in |
| Remove a laptop's battery or disconnect it as the service manual says | The battery powers the board even without the charger |
| **Never open a power supply** or a laptop power adapter; replace the whole unit | Capacitors inside can hold a dangerous charge after unplugging |
| Remove rings, bracelets, watches and necklaces before working on powered equipment | Metal conducts, heats up and can burn or weld to terminals |
| Check cords: replace a frayed, crushed or overheated cord, never tape it | Damaged insulation means shock and fire risk |
| Keep liquids away from equipment; do not touch equipment with wet hands | Water conducts |
| Do not overload power strips or chain them together | Overheating and fire risk |
| Do not touch equipment while someone may be shocked; cut the power first | You would become part of the circuit |

> **Exam trap.** "Leave the computer plugged in so that it stays grounded" is an old idea and a wrong answer for an IT support technician: unplug the computer for your safety, and use an ESD wrist strap for the components.

<!-- section: esd | objectives: 2.1.1 -->
## Electrostatic discharge (ESD)

**ESD** is the sudden flow of static electricity from your body or clothing into a component when you touch it. A discharge far too small to feel can damage memory modules, processors, expansion cards and drives. The damage can be immediate or appear later as intermittent failures.

| Measure | Use |
| --- | --- |
| **ESD wrist strap** (or ankle strap) | Worn with good skin contact, its clip attached to the computer's chassis (unpainted metal); keeps you at the same potential as the computer |
| **Antistatic mat** | Work surface for the computer and the parts you remove |
| **Antistatic (static-shielding) bags** | Store and transport components; keep new parts in their bag until you install them |
| Handling | Hold cards and modules by their edges; never touch pins, contacts or chips |
| Touching the chassis | Touching unpainted metal of the case discharges you, but only for that moment: a strap is more reliable |
| Environment | Dry air increases static; avoid working on carpet and in synthetic clothing |

A strap protects against the charge on your body only: clothing can still carry a charge, so keep sleeves and synthetic fabrics away from components.

> **Exam tip.** When a scenario mentions installing RAM, a graphics card or an internal drive, the safety answer is the ESD wrist strap clipped to the chassis, together with powering off and unplugging the computer.

<!-- section: fire-personal-safety | objectives: 2.1.1 -->
## Fire and personal safety

**Fire.** Electrical fires are fought with an extinguisher rated for energized electrical equipment: in the US classification used by OSHA it is **class C**, with an agent that does not conduct electricity, such as **carbon dioxide (CO2)** or **dry chemical**. Other countries use different letters: read the label for "electrical equipment".

- **Never use water** on an electrical fire: water conducts electricity.
- If it can be done safely, cut the power to the equipment.
- Use the extinguisher with the PASS method: **Pull** the pin, **Aim** at the base of the fire, **Squeeze** the handle, **Sweep** side to side.
- If the fire spreads or the room fills with smoke, leave, raise the alarm and call the emergency services. Know where the exits and extinguishers are before you need them.

**Personal safety.**

| Hazard | Good practice |
| --- | --- |
| Heavy equipment (desktops, printers, UPS units) | Lift with your legs, back straight, load close to the body; get help or a cart |
| Cables across the floor | Route them along walls or under covers: trip hazards |
| Fans, printer rollers, hot parts | Loose clothing, long hair and jewelry kept away; let hot parts (printer fuser) cool |
| Swollen or damaged lithium-ion battery | Stop using the device, do not puncture or charge it, follow the disposal procedure |
| Toner, cleaning products | Follow the safety data sheet (SDS) for the product |
| Working at height, in ceilings | Proper ladder, never alone in a risky place |

> **Exam trap.** Electric shock threatens the technician; ESD threatens the components. "Wear an ESD strap" does not protect against a power supply's capacitors, and "unplug the computer" does not protect a memory module from static.

<!-- section: device-information | objectives: 2.2.1 -->
## Which information, and where to find it

When a user calls, the technician often needs to identify the device first. Ask the user to read the information; do not ask for passwords.

| Information | Windows | macOS |
| --- | --- | --- |
| Host name (computer name) | Settings, System, About (Device name); `hostname`; `ipconfig /all` (Host Name) | System Settings, General, About (Name); General, Sharing (local hostname) |
| Processor | Settings, System, About; System Information; Task Manager, Performance, CPU | About This Mac (Chip or Processor) |
| Memory (RAM) | Settings, System, About (Installed RAM); Task Manager, Performance, Memory | About This Mac (Memory); Activity Monitor, Memory |
| Disk space | File Explorer (This PC); Settings, System, Storage | System Settings, General, Storage |
| OS version | Settings, System, About (Windows specifications: edition and version); System Information | About This Mac (macOS); System Settings, General, About |
| IPv4 and IPv6 addresses | `ipconfig`; Settings, Network & internet | `ifconfig`; System Settings, Network |
| MAC address | `ipconfig /all` (Physical Address) | `ifconfig` (ether); System Settings, Network, Details |

Recognize the formats:

- **IPv4**: four decimal numbers from 0 to 255, for example 192.168.10.57.
- **IPv6**: up to eight groups of hexadecimal digits separated by colons, for example 2001:db8:10::57. An address starting with **fe80::** is **link-local**: always present, valid only on the local link.
- **MAC address**: 48 bits written as 12 hexadecimal digits, burned into the network adapter. Windows separates the pairs with hyphens (3C-22-FB-41-7A-10), macOS and Linux with colons (3c:22:fb:41:7a:10). Each adapter (Wi-Fi, Ethernet) has its own.

<!-- section: windows-tools | objectives: 2.2.2 -->
## Windows tools

| Tool | Open it with | Shows |
| --- | --- | --- |
| **Task Manager** | Ctrl+Shift+Esc, or right-click Start | Live view: Processes (apps and background processes with their CPU, memory, disk and network use), Performance (graphs for CPU, memory, disks, network adapters, GPU), Users, Details, Services |
| **System Information** | `msinfo32` | Inventory: System Summary (OS name and version, system name, processor, installed memory, BIOS), Components (drives, network adapters, problem devices), Software Environment |
| **Event Viewer** | `eventvwr.msc` | History: Windows Logs (Application, Security, Setup, System) with each event's level (Critical, Error, Warning, Information), date, source and Event ID |
| **ipconfig** | Command Prompt or PowerShell | IP configuration of every adapter |

Choosing the tool:

- "The computer is slow right now, which program is responsible?" → **Task Manager**, Processes, sorted by CPU or memory.
- "Which processor and how much RAM, for a software requirement?" → **System Information** (or Settings, System, About).
- "The computer restarted unexpectedly last night, why?" → **Event Viewer**, System log, errors around that time.
- "What is the IP address, gateway, DNS server or MAC address?" → **ipconfig**.

`ipconfig` without parameters displays the IPv4 and IPv6 addresses, subnet mask and default gateway of every adapter; `ipconfig /all` displays the full configuration, including the host name, the physical (MAC) address, whether DHCP is enabled and the DNS servers.

```text
C:\> ipconfig /all

Windows IP Configuration

   Host Name . . . . . . . . . . . . : PC-ACCT-07

Wireless LAN adapter Wi-Fi:

   Physical Address. . . . . . . . . : 3C-22-FB-41-7A-10
   DHCP Enabled. . . . . . . . . . . : Yes
   IPv6 Address. . . . . . . . . . . : 2001:db8:10::57(Preferred)
   Link-local IPv6 Address . . . . . : fe80::1c2b:5f9e:7d10:4a3b%12(Preferred)
   IPv4 Address. . . . . . . . . . . : 192.168.10.57(Preferred)
   Subnet Mask . . . . . . . . . . . : 255.255.255.0
   Default Gateway . . . . . . . . . : 192.168.10.1
   DNS Servers . . . . . . . . . . . : 192.168.10.10
```

> **Exam trap.** Task Manager shows what is happening now; it keeps no history of past errors. For "what happened yesterday", the answer is Event Viewer. And `ipconfig` without `/all` does not show the MAC address or the DNS servers.

<!-- section: macos-tools | objectives: 2.2.3 -->
## macOS tools

| Tool | Open it with | Shows |
| --- | --- | --- |
| **About This Mac** | Apple menu, About This Mac | Chip (Apple silicon) or processor (Intel), memory, serial number, macOS version; More Info opens System Settings, General, About |
| **System Settings** | Apple menu, System Settings | General, About (name, chip, memory, serial number, macOS, storage, System Report); General, Storage; Network (IP address and hardware details) |
| **Activity Monitor** | Applications, Utilities (or Spotlight) | Live view by category: CPU, Memory, Energy, Disk, Network; lets you quit a process |
| **Console** | Applications, Utilities (or Spotlight) | Log messages and reports, searchable, to troubleshoot problems |
| **ifconfig** | Terminal | Network interfaces: `en0`, `en1`… with MAC, IPv4 and IPv6 addresses and status |

For a full hardware and software inventory, System Settings, General, About, then **System Report** opens the System Information app (installed and connected hardware, network, software).

```bash
ifconfig en0 | grep -E "ether|inet|status"
```

```text
        ether 3c:22:fb:41:7a:10
        inet6 fe80::1c8a:3b2f:9e41:7d20%en0 prefixlen 64 secured scopeid 0xb
        inet 192.168.1.42 netmask 0xffffff00 broadcast 192.168.1.255
        inet6 2001:db8:1::42 prefixlen 64 autoconf secured
        status: active
```

Read it as: `ether` is the MAC address, `inet` the IPv4 address (the netmask is in hexadecimal: 0xffffff00 = 255.255.255.0), `inet6` the IPv6 addresses (fe80:: is link-local, 2001:db8:1::42 a global address), `status: active` a working link.

> **Exam tip.** Match each Windows tool with its Mac equivalent: Task Manager and Activity Monitor (live processes), Event Viewer and Console (logs), System Information and About This Mac or System Report (inventory), `ipconfig` and `ifconfig` (addresses). On a Mac, the command is `ifconfig`, not `ipconfig`.

<!-- section: key-points -->
## Key points

- Shut down and unplug before opening a computer; never open a power supply; remove jewelry; replace damaged cords.
- ESD: wrist strap clipped to the chassis, antistatic mat and bags, hold parts by the edges. The strap protects the components, unplugging protects you.
- Electrical fire: class C (US) extinguisher such as CO2 or dry chemical, never water; PASS; leave if the fire spreads.
- Lift with the legs, manage cables, follow the safety data sheet, treat swollen batteries as hazardous.
- Windows: Task Manager (now), Event Viewer (history), System Information (inventory), `ipconfig /all` (host name, MAC, addresses, DNS).
- macOS: Activity Monitor (now), Console (logs), About This Mac and System Settings (inventory), `ifconfig` (ether, inet, inet6).
