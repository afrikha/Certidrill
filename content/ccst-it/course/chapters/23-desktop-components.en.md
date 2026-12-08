A support technician identifies what is inside a desktop computer, adds or replaces memory, storage and expansion cards, keeps drivers working with Device Manager, and disposes of old parts responsibly. The exam asks you to name a component from its description, pick the part that fits a given slot, choose the right Device Manager action for a driver problem, and recognize the correct way to get rid of hardware that holds data or batteries.

<!-- section: cpu-motherboard | objectives: 2.4.1 -->
## Processor and motherboard

The **motherboard** (system board) is the main circuit board: every other component plugs into it.

| Motherboard part | Role |
| --- | --- |
| CPU socket | Holds the processor; a processor fits only the socket type it was designed for |
| Memory (RAM) slots | Hold the memory modules |
| PCIe expansion slots | Hold expansion cards: graphics, wireless, network, storage controllers |
| M.2 slots | Hold small cards: SSDs, and on some boards Wi-Fi and Bluetooth cards |
| SATA ports | Connect 2.5-inch and 3.5-inch drives with a SATA data cable |
| Power connectors | Receive power from the power supply unit (PSU): a main connector and a separate CPU connector |
| Firmware chip | Stores the UEFI (or legacy BIOS) firmware that starts the computer |
| Rear I/O panel | The ports at the back of the case: USB, network, audio, and video outputs for the processor's integrated graphics |

Motherboards come in **form factors** such as ATX, microATX and Mini-ITX: the case and the power supply must match the form factor.

The **processor** (CPU) runs the instructions of the operating system and the applications. It sits in its socket under a cooler (heat sink and fan) with thermal paste between them. Its **architecture** decides which software runs on it: **x64** (64-bit Intel and AMD processors), **x86** (32-bit), **Arm64** (Windows on Arm devices, Apple silicon Macs). Do not remove a cooler just to read a processor's model: the operating system tells you.

| To find | Windows | macOS | Linux |
| --- | --- | --- | --- |
| Processor model and cores | Task Manager, **Performance** > CPU; Settings > System > About | Apple menu > **About This Mac**: **Chip** (Apple silicon) or **Processor** (Intel) | `lscpu` |
| Motherboard model | System Information (`msinfo32`), System Summary (listed as BaseBoard) | About This Mac shows the Mac model | The board itself or the computer's documentation |
| Architecture | Settings > System > About, System type | About This Mac (Chip or Processor) | `uname -m` |

```powershell
msinfo32
Get-CimInstance -ClassName Win32_Processor | Select-Object Name, NumberOfCores
Get-CimInstance -ClassName Win32_BaseBoard | Select-Object Manufacturer, Product
```

```bash
uname -m
lscpu
```

`uname -m` prints the machine hardware name, for example `x86_64` on a 64-bit Intel or AMD Linux system.

> **Exam trap.** The motherboard model is also printed on the board itself, usually between the slots. The processor model is under the cooler: read it from the operating system, never by removing the cooler.

<!-- section: ram-storage-cards | objectives: 2.4.2 -->
## RAM, internal storage and expansion cards

**Memory (RAM)** holds the programs and data in use; it is emptied when the computer turns off.

- **DIMM** modules go in desktops; the shorter **SO-DIMM** modules go in laptops and small form factor PCs.
- Buy only the memory type the motherboard or service manual names (for example DDR4 or DDR5), and check there the maximum capacity, the order in which to fill the slots, and whether modules must be identical (same capacity and speed).
- Modules are keyed: align the notch with the slot, then push the module down evenly until it is fully seated (it clicks into place). Then check the installed RAM in Settings > System > About or in Task Manager (**Performance** > Memory).

**Internal storage**

| Device | Interface and connection | Notes |
| --- | --- | --- |
| Hard disk drive (HDD) | SATA: data cable to the motherboard, SATA power cable from the PSU | Spinning platters; large and cheap, slowest |
| 2.5-inch SATA SSD | SATA, same two cables | Flash memory; much faster than an HDD; limited by the SATA interface |
| M.2 SATA SSD | M.2 slot, no cable | M.2 is the card's shape; this one still uses the SATA protocol |
| M.2 NVMe SSD | M.2 slot, PCIe lanes, no cable | Fastest of the list; the slot must support NVMe |

**M.2** names a form factor (the card and its slot), not a speed: an M.2 card is either SATA or NVMe, and a given M.2 slot may accept one or both. M.2 cards come in several lengths, shown in their size name (an **M.2 2280** card is 80 mm long): the slot must hold that length. A new disk must be initialized and partitioned in **Disk Management** (`diskmgmt.msc`) before File Explorer shows it.

**Expansion cards**

- **Graphics card**: in the PCIe x16 slot; many need extra power connectors from the PSU and enough PSU wattage. Connect the monitor to the **graphics card's** outputs, not to the motherboard's.
- **Wireless (Wi-Fi) card and Bluetooth card**: a PCIe card or an M.2 card, often both functions on one card; reconnect the antennas. A USB adapter is the no-tools alternative.

Installation order: back up if storage is involved, shut down, **unplug the power cord**, wear an ESD wrist strap, install the part, close the case, power on, install the driver, verify.

> **Exam trap.** A user installs a new graphics card and still sees low graphics performance: the monitor cable is still in the motherboard's video port, which uses the processor's integrated graphics.

<!-- section: expansion-compatibility | objectives: 2.4.3 -->
## Interfaces and expansion card compatibility

| Interface | Used by | Compatibility rule |
| --- | --- | --- |
| PCIe x1, x4, x8, x16 | Network, wireless, sound, storage controller, graphics cards | The number is the slot's lane count; a slot's physical size and the lanes it provides can differ, so the motherboard manual says which cards each slot accepts. Large (double-wide) graphics cards need an x16 slot |
| M.2 | SSDs, Wi-Fi and Bluetooth cards | The protocol the slot supports (SATA, NVMe or both) and the card length must match the card |
| SATA | HDDs, 2.5-inch SSDs, optical drives | Needs a free SATA port and a SATA power connector |
| USB (rear panel or front panel headers) | External devices, USB adapters | No case opening; check the USB version for speed |

Before ordering or installing a card, check:

1. **A free slot** of the right type and width, and that it is available in this configuration: the motherboard or server manual says when a slot depends on another component or is disabled while another connector is in use (in Cisco's UCS C240 M5 server, for example, some riser slots need the second processor).
2. **Physical size**: card length and height (full-height or low-profile bracket) against the case.
3. **Power**: PSU wattage and the connectors the card needs.
4. **Driver support** for the operating system and its architecture. On Windows on Arm, x86 and x64 applications run through emulation, but drivers are never emulated: a device needs an **Arm64 driver**.
5. **Firmware support**: some cards need a motherboard firmware (UEFI) update.

> **Exam tip.** "Will this card work in this PC?" is answered by the slot, the size, the power and the driver, in that order. A card that fits but has no driver for the operating system does not work.

<!-- section: device-manager-drivers | objectives: 2.4.4 -->
## Managing drivers with Device Manager

A **driver** is the software that lets Windows use a device. **Device Manager** lists every device by type with its status and driver. Open it from Start (search "Device Manager"), by right-clicking Start, or with `devmgmt.msc`.

| Need | Action in Device Manager |
| --- | --- |
| Install a newer driver | Right-click the device > **Update driver** > **Search automatically for drivers**, or **Browse my computer for drivers** to point to a driver downloaded from the manufacturer |
| A device stopped working after a driver update | Device **Properties** > **Driver** tab > **Roll Back Driver** (administrator rights needed) |
| Reinstall a damaged driver | Right-click > **Uninstall device**, restart (or **Action** > **Scan for hardware changes**): Windows tries to reinstall the driver; some devices, such as printers, may need a manual reinstall |
| Turn a device off without removing it | Right-click > **Disable device**; **Enable device** to turn it back on |
| See the driver's provider, date and version | **Properties** > **Driver** tab |
| Read a device's problem | **Properties** > **General** > **Device status** |

Get drivers from Windows Update first, then from the device or computer manufacturer's website. Never from a "driver download" site found by searching: those files are a common source of malware.

```powershell
devmgmt.msc
Get-PnpDevice -Class 'DiskDrive'
```

> **Exam trap.** Roll Back Driver is the answer when the problem started right after a driver update. When Roll Back Driver is not available, uninstall the device and scan for hardware changes, or install the manufacturer's driver.

<!-- section: e-waste | objectives: 2.4.5 -->
## E-waste: disposing of components

Electronics contain valuable metals, plastics and glass, and hazardous substances: they never go in the household or office trash.

| Item | Best practice |
| --- | --- |
| Drives and any device that stores data | Remove the data first: sanitize (wipe) or physically destroy the storage according to company policy (NIST SP 800-88, Guidelines for Media Sanitization, is the usual reference); keep a record |
| Batteries, especially lithium-ion | Remove them and recycle them separately; never in household garbage or recycling bins; handle swollen batteries with care and do not puncture them |
| Toner and ink cartridges | Return or recycling programs of manufacturers and retailers |
| Working computers and parts | Reuse, upgrade or donate (after data removal) before recycling |
| Everything else | A certified electronics recycler or the manufacturer's take-back program |

- In the United States, the EPA recognizes two certification standards for electronics recyclers: **R2** (Responsible Recycling) and **e-Stewards**. Ask a recycler which certification it holds.
- In the European Union, the WEEE directive (waste electrical and electronic equipment) organizes collection and recycling.
- Follow local regulations and company policy, and update the asset inventory when equipment leaves.

> **Exam trap.** Deleting files or formatting a drive does not make it safe to give away. Data removal (sanitization or destruction) comes **before** recycling, donating or returning a device.

<!-- section: key-points -->
## Key points

- Motherboard: socket, RAM slots, PCIe and M.2 slots, SATA ports, power connectors, firmware. Form factors ATX, microATX, Mini-ITX.
- Read the processor and motherboard from Task Manager, System Information (`msinfo32`), About This Mac, `lscpu` and `uname -m`, not by taking the cooler off.
- DIMM for desktops, SO-DIMM for laptops; buy the memory type the manual names, notch aligned, fully seated.
- M.2 is a shape: SATA or NVMe, in several lengths (2280 = 80 mm). NVMe is the fastest. New disks are initialized in Disk Management.
- Compatibility: slot type and width (from the manual), slot availability, physical size, power, driver for the OS and architecture (Arm64 drivers on Windows on Arm), firmware.
- Device Manager: Update driver, Roll Back Driver, Uninstall device then scan, Disable, Device status.
- E-waste: data removal first, batteries separately, certified recyclers (R2, e-Stewards), never the trash.
