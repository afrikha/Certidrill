In the wiring closet, a support technician is often the engineer's eyes and hands: "plug the new switch into port 48 of the patch panel and tell me what the port light does". The exam checks that you can read the status lights of a Cisco device, recognize its ports, and cable a small rack from a diagram. The examples use a Cisco Catalyst 9200 access switch; LED colors can differ between models, so the hardware installation guide of the exact model is the reference.

<!-- section: status-lights | objectives: 4.1.1 -->
## Status lights

A Catalyst switch has **system LEDs** (whole device) and one **port LED** per port. The **Mode** button changes what the port LEDs show: press it until the mode you want is lit. The default mode is **STAT** (port status); the others are **SPEED**, **DUPLX** (duplex), **ACTV** (active switch of a stack), **STACK** (stack member number) and **PoE+** on PoE+ models. On a stack, pressing Mode on one member switches all members to the same mode.

**System LED**

| Color | Meaning |
| --- | --- |
| Off | System not powered on |
| Green | System operating normally |
| Blinking green | System loading its software |
| Amber | System receiving power but not working properly |

**Port LED in STAT mode** (the default)

| Color | Meaning |
| --- | --- |
| Off | No link, or the port was administratively shut down |
| Solid green | Link present, no activity |
| Blinking green | Activity: the port is sending or receiving data |
| Alternating green-amber | Model-specific: Cisco guides do not give this pattern the same meaning for every model, so read it in the hardware installation guide of the exact model |
| Amber | Port blocked by Spanning Tree Protocol (STP), not forwarding; can stay amber up to 30 seconds after a change while STP checks for loops |

**Other modes**

| Mode | Port LED reading |
| --- | --- |
| SPEED | Off = 10 Mb/s, green = 100 Mb/s, short blinks = 1 Gb/s and above (the blink pattern gives the speed) |
| DUPLX | Off = half duplex, green = full duplex |
| PoE+ | Green = power delivered; alternating green-amber = power denied (budget exceeded); blinking amber = fault or limit exceeded; amber = PoE disabled on the port; off = PoE off |

The switch also has a **console LED** (green when the USB console port is in use) and a blue **beacon** that an administrator can turn on, from the button or the CLI, to show which switch needs attention.

> **Exam trap.** Solid green is not "data flowing": it means a link with no activity. Blinking green means traffic. An amber port right after you plug in a cable is not necessarily a fault: spanning tree may still be checking for loops.

> **Exam tip.** "Solid or blinking" decides most LED questions: blinking green is normal activity, blinking amber in PoE mode is a fault, steady amber on the system LED means the device has power but failed.

<!-- section: device-ports | objectives: 4.3.1 -->
## Ports on network devices

| Port | Connector | Used for |
| --- | --- | --- |
| **Ethernet** (downlink) | RJ-45, 10/100/1000 Mb/s (Multigigabit on some models) | Computers, phones, printers, access points, patch panel |
| **Fiber / SFP** (uplink) | Empty cage for a pluggable transceiver: SFP (1 Gb/s), SFP+ (10 Gb/s), SFP28 (25 Gb/s), QSFP+ (40 Gb/s) | Links to other switches and routers, long distances |
| **Console** | RJ-45 and USB mini-Type B | Local CLI access with a console cable and a terminal emulator, even with no network configuration |
| **Management Ethernet** | RJ-45, labelled MGMT | Out-of-band management network only; never connect it to a port of the same switch |
| **USB Type A** | USB flash drive | Storage: copy software images and configuration files |
| **Serial** | Router module (for example NIM-2T, Cisco Smart Serial connectors) | Legacy WAN circuits on ISR 4000 and Catalyst 8000 routers |
| **PoE** | Ethernet port that also delivers power | Phones, access points, cameras |

**SFP transceivers.** The switch has the cage; the **transceiver** chosen for the link plugs into it. The transceiver must match the fiber type (single-mode or multimode) and the transceiver at the other end, and a fiber link uses two strands, transmit and receive. An SFP port with no transceiver has no link.

**Console.** A Catalyst 9200 has two console connectors. Output goes to both, but input is active on only one, and the **USB console takes precedence** over the RJ-45 console. The console works even when the switch has no IP address, which is why engineers ask for it during installation or when the network is down.

**PoE.** The switch supplies the power over the Ethernet cable; the phone or access point is the **powered device**.

| Standard | Name | Power per port at the switch |
| --- | --- | --- |
| IEEE 802.3af | PoE | 15.4 W |
| IEEE 802.3at | PoE+ | 30 W |
| IEEE 802.3bt Type 3 | Cisco UPOE | 60 W |
| IEEE 802.3bt Type 4 | Cisco UPOE+ | 90 W |

The switch also has a total **PoE budget**: when it is used up, new devices are denied power even though their port works for data.

> **Exam trap.** A console port is not an Ethernet port, even if both use RJ-45. Plugging a network patch cable into the console port gives no link, and the console needs its own cable to a computer's USB or serial port.

<!-- section: cabling-from-diagram | objectives: 4.2.1 -->
## Cabling from a network diagram

Engineers give a **diagram** (devices and links) and often a **port map** (which port connects to which). Read the interface names exactly: on a Catalyst 9000 switch, `GigabitEthernet1/0/24` (short `Gi1/0/24`) is switch 1 of the stack, the fixed ports (0), port 24; `Gi1/1/1` or `Te1/1/1` is an uplink of the network module (1). A router port such as `Gi0/0/1` follows the same slot/module/port logic.

A port map for a small branch:

| From | To | Cable |
| --- | --- | --- |
| Patch panel PP1 ports 1–20 (desks) | SW1 Gi1/0/1–Gi1/0/20 | Copper patch cords, Cat 6 |
| AP1 (ceiling, PoE+) through PP1 port 21 | SW1 Gi1/0/21 | Copper patch cord |
| SW1 Gi1/1/1 (SFP, 1000BASE-SX) | R1 Gi0/0/1 (SFP, 1000BASE-SX) | Multimode fiber, LC connectors |
| R1 Gi0/0/0 | Provider equipment | As specified by the provider |
| SW1 and R1 console | Laptop for setup | Console cable (RJ-45 or USB) |

**Patch cables.** Short copper patch cords connect a patch panel port to a switch port; the horizontal cable behind the panel goes to the wall jack. Use straight-through cords: Catalyst ports detect the cable type themselves (Auto-MDIX, on by default), so crossover cables are no longer needed between switches. Follow the site's color code if there is one, and label both ends.

**Power.** On a Catalyst 9200 with two power supply modules, the installation guide allows the two modules to be powered from two different phases. On a Catalyst 9200, a supply slot must hold a supply or a blank cover: never leave a slot empty. Check that the switch's PoE budget covers the devices it will power.

**Rack layout.** Mount the heaviest equipment (UPS, large switches) at the bottom and load the rack from the bottom up. Place the patch panel next to the switch it serves to keep cords short. Respect each device's airflow direction, leave room for cable management, and do not block the vents. Heights are counted in rack units (U).

Typical steps for a new installation (the installation guide of the model sets the details, such as connecting the console cable before power-on when the engineer wants to watch the first boot):

1. Check the diagram, the port map and the labels on site.
2. Mount the devices in the rack.
3. Connect power and the patch cords and fiber as the port map says.
4. Once the system LED is green, check the port LEDs (link, activity, PoE) and report them to the engineer.
5. Update the documentation and labels.

> **Exam tip.** When a diagram and the cabling disagree, the diagram given by the engineer is the reference: cable to it and report the difference, do not improvise a different port.

<!-- section: key-points -->
## Key points

- System LED: off = no power, green = normal, blinking green = booting, amber = power but fault.
- Port LED (STAT): off = no link or shut down, green = link, blinking green = activity, amber = blocked by STP; alternating green-amber depends on the model's guide.
- The Mode button selects STAT, SPEED, DUPLX, ACTV, STACK or PoE+; in PoE+ mode, alternating green-amber = power denied, blinking amber = fault.
- Ports: Ethernet RJ-45, SFP cages for transceivers (SFP 1G, SFP+ 10G, SFP28 25G, QSFP+ 40G), console (RJ-45 and USB, USB wins), MGMT, USB Type A storage, serial modules on routers, PoE.
- PoE 15.4 W, PoE+ 30 W, 802.3bt 60 W and 90 W per port, within a total budget.
- `Gi1/0/24`: switch 1, fixed ports, port 24. Straight-through patch cords, Auto-MDIX, labels on both ends.
- Heaviest equipment at the bottom, no empty power supply slot, airflow and vents clear.
