Many support calls end with "plug it into the other port". To get there, a technician must recognize a port from a user's description or a photo, know what signal it carries (digital or analog video, audio, data, power) and choose the right cable or adapter. The exam asks you to identify ports and cables, match them to devices and pick the converter that works.

<!-- section: video-ports | objectives: 2.3.1 -->
## Video ports

| Port | Signal | Audio | Where you find it |
| --- | --- | --- | --- |
| **HDMI** | Digital video, audio and data | Yes | TVs, projectors, monitors, laptops, docking stations; smaller Mini HDMI and Micro HDMI versions on some small devices |
| **DisplayPort** | Digital video and audio | Yes | Business monitors, graphics cards, docks; **Mini DisplayPort** is a smaller connector for the same interface |
| **DVI** | Video; **DVI-D** digital only (single or dual link), **DVI-A** analog only, **DVI-I** both | No | Older monitors and graphics cards |
| **VGA** | **Analog** video only | No | Legacy monitors and projectors: 15-pin connector in three rows, usually with two screws |
| **USB-C** | Digital video when the port supports **DisplayPort Alt Mode** or Thunderbolt | Depends on the port | Laptops, tablets, phones, modern monitors |

What the exam expects you to decide:

- One cable for picture and sound to a TV or projector: **HDMI** (or DisplayPort to a monitor).
- The only analog video connector of the list: **VGA**. Analog quality degrades on long cables and high resolutions; prefer a digital connection when both ends offer one.
- A desktop with a separate graphics card: connect the monitor to the **graphics card's ports**, usually horizontal at the bottom of the back panel, not to the motherboard's video ports.
- No picture after connecting a monitor: check that the monitor's **input source** matches the port used (HDMI 1, DisplayPort…).

> **Exam trap.** A USB-C port does not always carry video. On a laptop, a USB-C port drives a monitor only if it supports DisplayPort Alt Mode or Thunderbolt; the manufacturer usually marks those ports with a display or Thunderbolt symbol.

<!-- section: usb-thunderbolt | objectives: 2.3.1 -->
## USB connectors and Thunderbolt

| Connector | Shape | Typical use |
| --- | --- | --- |
| **USB-A** | Flat rectangle, fits only one way | Computers, chargers, hubs (the host side); keyboards, mice, flash drives plug into it |
| **USB-B** | Square with bevelled top corners | Printers, scanners, some external drives and docks (the device side) |
| **Micro USB** | Small, trapezoid-shaped | Older Android phones, small devices, accessories |
| **USB-C** | Small oval, **reversible** | Current laptops, phones, tablets, docks, monitors: data, power and, on some ports, video |

USB-C is a **connector shape**; what a USB-C port does depends on the port and the cable:

- **Data**: USB 3.2 defines 5, 10 and 20 Gbit/s; USB4 reaches up to 80 Gbit/s over certified cables. USB 2.0 is much slower. Full-size USB 3.x Type-A ports often have a blue insert.
- **Power**: USB Power Delivery charges laptops over USB-C, up to 100 W with the earlier specification and up to 240 W since its revision 3.1, with a cable rated for that power.
- **Video**: only on ports with DisplayPort Alt Mode or Thunderbolt.

**Thunderbolt 3 and Thunderbolt 4** use the **USB-C connector** and carry data, displays and power through one port, for docks, fast external storage and monitors. A Thunderbolt port is marked with the **Thunderbolt (lightning bolt) symbol**. Compatibility works downward: a Thunderbolt 4 port accepts Thunderbolt 3 and USB-C devices, a Thunderbolt 3 port accepts USB-C devices, and USB4 is compatible with Thunderbolt 3. The reverse is not guaranteed: a Thunderbolt device connected to a USB-C port without the symbol may not work.

> **Exam trap.** "It fits, so it works" is wrong with USB-C. Two identical-looking ports can differ in speed, charging and video, and so can two USB-C cables. Check the symbol next to the port and the cable's rating.

<!-- section: serial-network-ports | objectives: 2.3.1 -->
## Serial and network ports

**Serial ports.** The classic computer serial port (RS-232) uses a **9-pin D-shaped connector** in two rows (DB-9). Few computers still have one, but technicians still use serial connections to reach the **console** of network equipment: a Cisco switch console port is an RJ-45 port used with an RJ-45-to-DB-9 cable, or a USB console port (mini-B or micro-B depending on the model). On a laptop without a serial port, a **USB-to-serial adapter** with its driver provides one. The terminal settings of a Cisco console are 9600 bit/s, 8 data bits, no parity, 1 stop bit, no flow control.

**RJ-45** is the 8-pin modular connector of Ethernet twisted-pair cables. Do not confuse it with the narrower phone connector (RJ-11) used by phone lines, fax machines and DSL modems. An Ethernet port usually has link and activity lights: no light means no physical link (cable unplugged, damaged, or switch port off).

| Cable | Construction | Use |
| --- | --- | --- |
| **UTP**, unshielded twisted pair | Four twisted pairs, no shield; twisting cancels most interference | Almost all office and home Ethernet |
| **STP**, shielded twisted pair | Foil or braid around the pairs or the whole cable, which must be grounded | Places with strong electromagnetic interference (motors, industrial machines, power lines nearby) |

Twisted-pair Ethernet is limited to **100 m** per cable run, from the switch to the device. The cable category sets the speed: **Category 5 or higher** for 1 Gbit/s (1000BASE-T, all four pairs; Category 5e and 6 qualify), **Category 6A** for 10 Gbit/s over 100 m. Category 6 carries 10 Gbit/s only up to 55 m.

> **Exam tip.** Interference near heavy machinery calls for STP (or fiber); a run longer than 100 m calls for a switch in between or fiber, not a better copper category.

<!-- section: power-cables | objectives: 2.3.1 -->
## Power cables

| Device | Power cable | Check |
| --- | --- | --- |
| **Desktop** | Detachable AC power cord into the power supply's inlet (IEC C13 connector, the same kind used by monitors and much network equipment); some power supplies have their own switch at the back | Cord firmly seated at both ends, outlet or power strip on, power supply switch on |
| **Laptop** | AC adapter (power brick): AC cord into the adapter, DC cable into the laptop through a barrel connector, **USB-C** (USB Power Delivery) or **MagSafe** on Mac laptops | Adapter wattage at least what the laptop needs; the right connector (MagSafe 3 is not compatible with MagSafe and MagSafe 2) |
| **Mobile** | USB charger and cable: **USB-C** on current phones and tablets, **Micro USB** on older Android devices, **Lightning** on older iPhones and iPads | Cable and charger working with another device; dirt in the port |

An adapter with less power than the laptop needs may charge slowly, or not at all while the laptop is busy. Replace a damaged cord or adapter; never repair it.

> **Exam trap.** A laptop that runs on battery but does not charge is not necessarily a dead battery: check the outlet, both ends of the adapter's cables, the connector and the adapter's wattage first.

<!-- section: converters | objectives: 2.3.1 -->
## Converters and adapters

An adapter changes the connector; a converter also changes the signal. The direction matters:

| Need | Solution |
| --- | --- |
| USB-C laptop to an HDMI, DisplayPort, DVI or VGA display | USB-C to HDMI, DisplayPort, DVI or VGA adapter or cable; the USB-C port must support DisplayPort Alt Mode or Thunderbolt |
| Digital output (HDMI, DisplayPort) to a VGA projector | **Active** converter: it contains a chip that turns the digital signal into analog |
| VGA output to a digital input (HDMI, DVI-D) | **Active** converter: analog to digital |
| DVI-I output to a VGA monitor | Simple passive adapter: DVI-I combines digital and analog signals in the same connector, so the adapter only changes the connector |
| DVI-D output to a VGA monitor | Passive adapter does not work: DVI-D has no analog signal |
| Laptop with only USB-C, wired network needed | USB-C to Ethernet adapter |
| USB-A flash drive on a USB-C-only laptop | USB-C to USB-A adapter |
| Laptop without serial port, console access to a switch | USB-to-serial adapter (with its driver) and console cable |
| Thunderbolt 2 device on a Thunderbolt 3 port | Thunderbolt 3 to Thunderbolt 2 adapter |

A **docking station** or multiport adapter combines several of these: one USB-C or Thunderbolt cable to the laptop, and video, Ethernet, USB-A and power on the dock.

> **Exam trap.** An adapter never adds a capability the port lacks: a USB-C to HDMI adapter on a USB-C port without video support shows no picture, and a passive adapter cannot turn analog into digital.

<!-- section: locating-ports | objectives: 2.3.1 -->
## Helping a user locate and identify a port

On the phone, the user cannot always name a port. Guide them with what they can see:

1. **Where**: side of the laptop, back of the desktop (the motherboard's group of ports at the top, expansion cards below), back or underside of the monitor, the dock.
2. **Shape and size**: flat rectangle (USB-A), small oval (USB-C), square (USB-B), wide trapezoid with 15 pins in three rows (VGA), wide with many pins and two screws (DVI), the wider phone-like plug with a clip (RJ-45).
3. **Symbol or label** printed next to the port: Thunderbolt bolt, HDMI, display icon, the network icon.
4. **Colour**: blue VGA connectors, blue inserts in many USB 3.x ports.
5. When in doubt, ask for a **photo** of the port and of the cable end.

Then check **both ends** of the cable, and that the device at the other end is on and set to the right input.

> **Exam tip.** In a scenario, the user-centred answer describes the port in plain words ("the small oval port on the left side, next to the lightning symbol") rather than naming a standard the user does not know.

<!-- section: key-points -->
## Key points

- HDMI and DisplayPort: digital video and audio. DVI: video, DVI-D digital, DVI-A analog, DVI-I both. VGA: analog video only, 15 pins.
- USB-A host side, USB-B device side (printers), Micro USB older phones, USB-C reversible; USB-C capabilities (speed, power up to 240 W, video) depend on the port and cable.
- Thunderbolt 3/4 use the USB-C connector, are marked with the bolt symbol, and accept USB-C devices; the reverse is not guaranteed.
- Serial (DB-9, RS-232) survives for network equipment consoles, often through USB-to-serial adapters; Cisco console: 9600, 8 data bits, no parity, 1 stop bit.
- RJ-45 for Ethernet (RJ-11 is for phones); UTP for most uses, STP where interference is strong; 100 m maximum; Cat 5 or higher for 1 Gbit/s, Cat 6A for 10 Gbit/s at 100 m (Cat 6: 55 m).
- Desktop: IEC power cord; laptop: power brick with barrel, USB-C or MagSafe connector and enough wattage; mobile: USB-C, Micro USB or Lightning.
- Digital to analog (or analog to digital) needs an active converter; adapters never add a capability the port lacks.
