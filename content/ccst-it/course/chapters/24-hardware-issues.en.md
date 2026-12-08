Most hardware tickets end with a simple cause: a cable, a power switch, a missing driver, a computer too weak for the application, or an update that went wrong. The exam gives a short symptom and asks for the first check, the tool that shows the problem, the meaning of an error code or a light, or the right decision about a firmware update.

<!-- section: basic-checks | objectives: 2.5.1 -->
## Basic troubleshooting: plugged in, powered, turned on

Start with the simplest physical checks, in the order the power travels, before any software step:

1. **Plugged in**: the power cord is seated at **both ends** (wall or power strip, and device); data and video cables are firmly connected at both ends.
2. **Connected to power**: the outlet works (test it with another device), the power strip or surge protector is switched on, the power supply's own switch at the back of a desktop is on, a laptop's adapter is plugged into the laptop and its charging light is on.
3. **Powered on**: the device itself is on, not in sleep. For a "no display" call, the **monitor** is on and set to the right input source (HDMI, DisplayPort…).
4. Wireless devices: batteries charged, device switched on, receiver or Bluetooth pairing in place.
5. Then restart the device, and only then move to drivers, settings and hardware replacement.

Ask the user to describe what they see (lights, sounds, messages) and, when it is safe, to check a cable while you are on the phone. Note each check in the ticket:

```text
Ticket 4521 - Monitor shows "No signal" (user: accounting, desk 3B)
- Monitor power light on (amber). PC power light on (white).
- Video cable reseated at PC and monitor: no change.
- Monitor input set to HDMI; cable is DisplayPort. Input changed to DisplayPort: picture OK.
Result: resolved. Cause: wrong monitor input selected.
```

> **Exam trap.** When a device shows no sign of life, the first action is to check the power connection, not to reinstall a driver, open the case or replace the device. "Did you check that it is plugged in?" is a real troubleshooting step, asked politely.

<!-- section: app-requirements | objectives: 2.5.2 -->
## Application compatibility requirements

Before installing an application (or when it refuses to install or runs badly), compare the computer with the application's **system requirements**.

| Requirement | What to compare | Where to check on Windows | Where to check on macOS |
| --- | --- | --- | --- |
| Processor architecture | x64, x86 (32-bit) or Arm64 version of the application | Settings > System > About, System type | About This Mac: Chip (Apple silicon) or Processor (Intel) |
| RAM | Installed memory against the minimum (and recommended) amount | Settings > System > About; Task Manager > Performance > Memory | About This Mac |
| GPU | Graphics processor model, video memory, supported DirectX or Metal version | Task Manager > Performance > GPU | About This Mac |
| Disk space | Free space on the target drive, plus room for data and updates | File Explorer > This PC; Settings > System > Storage | System Settings > General > Storage |

**Architecture rules**

- 64-bit Windows runs 32-bit (x86) applications through its WOW64 layer. A 32-bit operating system cannot run 64-bit applications.
- Windows 11 requires a compatible **64-bit** processor.
- **Windows 11 on Arm** runs Arm64 applications natively and emulates x86 and x64 applications. Since Windows 11 version 24H2 the emulator is called **Prism**. Emulation covers applications only: drivers and other kernel-mode components must be Arm64, so a device or security tool that has no Arm64 driver does not work.
- On a **Mac with Apple silicon**, **Rosetta** translates applications built for Intel processors in the background. In the Finder, select the app and choose **File > Get Info**: **Kind** shows Application (Apple silicon), Application (Intel) or Application (Universal, for both). Apple states that from macOS 28, Rosetta will only support some older games that rely on Intel frameworks: Intel-only apps should be updated.

**Windows 11 minimum hardware**, a common reference for "can this PC run it?":

| Component | Minimum |
| --- | --- |
| Processor | 1 GHz or faster, two or more cores, compatible 64-bit processor or system on a chip (SoC) |
| Memory | 4 GB |
| Storage | 64 GB or more of available disk space |
| System firmware | UEFI, Secure Boot capable |
| TPM | Trusted Platform Module version 2.0 |
| Graphics card | Compatible with DirectX 12 or later, with a WDDM 2.0 driver |
| Display | High definition (720p), 9 inches or larger, 8 bits per color channel |

> **Exam trap.** An application that installs but runs slowly is usually a RAM or GPU shortfall; one that refuses to install or start is often the wrong architecture or a missing requirement such as disk space. Read the requirement that the stem states before blaming the application.

<!-- section: device-manager-issues | objectives: 2.5.3 -->
## Using Device Manager to identify hardware issues

When a device that is not needed to start Windows has a problem, **Device Manager** puts a **yellow exclamation point** on its icon. Open the device's **Properties**: the **General** tab shows the **Device status** with an error code.

| Code | Message (shortened) | Usual fix |
| --- | --- | --- |
| 1 | This device is not configured correctly | Update the driver |
| 3 | The driver might be corrupted, or the system is running low on memory or other resources | Close apps, reinstall the driver, or add RAM |
| 10 | This device cannot start | Update the driver |
| 14 | This device cannot work properly until you restart your computer | Restart |
| 22 | This device is disabled | Enable the device |
| 28 | The drivers for this device are not installed | Uninstall the device and scan for hardware changes, or install the driver |
| 31 | Windows cannot load the drivers required for this device | Update the driver |
| 39 | Windows cannot load the device driver; it may be corrupted or missing | Uninstall the device and scan for hardware changes |
| 43 | Windows has stopped this device because it has reported problems | Check the hardware documentation or contact the manufacturer; uninstall the device and scan for hardware changes |
| 45 | This hardware device is not connected to the computer | Nothing to fix: reconnect the device |

A device listed with no proper name (often under **Other devices**) has no driver: Windows does not know what it is. A device that does not appear at all is not detected: check its connection, power and slot first, then **Action** > **Scan for hardware changes**.

```powershell
Get-PnpDevice -PresentOnly -Status ERROR,DEGRADED,UNKNOWN
```

This command lists the connected devices whose status is error, degraded or unknown: the same problems that Device Manager flags.

> **Exam tip.** Code 43 means the device reported a failure: a driver reinstall may fix it, but it can also be faulty hardware. Code 28 means no driver at all. Code 22 means someone disabled the device: enabling it is the whole fix.

<!-- section: status-indicators | objectives: 2.5.4 -->
## Device status indicators

Lights, sounds and on-screen icons tell you what state a device is in. Their exact colors and patterns are **vendor-specific**: confirm with the device's documentation before concluding.

| Indicator | What it usually tells you |
| --- | --- |
| Power light | Off: no power reaching the device. Steady: on. Blinking or another color: often sleep or a fault, depending on the vendor |
| Drive activity light | Blinks when the drive reads or writes; constantly lit with a frozen system suggests heavy disk activity |
| Network port lights (RJ-45) | Link light off: no physical connection (cable, switch port or adapter). Activity light blinks when traffic passes |
| Wi-Fi, Bluetooth, airplane mode lights or keys | Wireless radios on or off; airplane mode turns the radios off, but Wi-Fi or Bluetooth can be turned back on while it is on (Windows remembers that choice for the next time) |
| Battery or charging light | Charging, charged or low; no light with the adapter plugged in points at the adapter, the outlet or the battery |
| Startup beeps or diagnostic lights on a motherboard | A hardware fault found before the operating system starts (memory, graphics, processor); look up the pattern in the manufacturer's manual |
| Printer display and lights | Paper out, paper jam, toner low, offline, error |
| Camera or microphone light, mute light | Camera in use; microphone muted |
| Operating system icons | Device Manager's yellow exclamation point; the network icon in the taskbar or menu bar showing no connection |

> **Exam trap.** Beep codes and diagnostic light patterns differ between manufacturers. The correct action is to look up the pattern in that manufacturer's documentation, not to apply a pattern learned on another brand.

<!-- section: firmware-updates | objectives: 2.5.5 -->
## Firmware updates: benefits and dangers

**Firmware** is the software stored in a device's own chip: the computer's UEFI or BIOS, and the firmware of SSDs, docking stations, printers, network devices and peripherals.

| Benefits | Dangers |
| --- | --- |
| Fixes bugs and security vulnerabilities | An interruption (power loss, unplugging) during the update can leave the device unable to start |
| Adds support for new hardware (a new processor, larger memory or storage) | A file for the wrong model can damage the device |
| Improves stability, compatibility and performance | A new version can bring new bugs, and going back to the old version is often impossible or difficult |
| Required by some new features or by the vendor before support | A computer firmware update can trigger **BitLocker recovery** at the next start |

Good practice:

1. Update firmware only to fix a known problem, close a security vulnerability or meet a stated requirement, and follow the change process of the organization.
2. Download it only from the **device manufacturer** (or through its update tool or Windows Update) and check that it matches the exact model.
3. Read the release notes and the instructions; back up the data.
4. Keep the device on **stable power**: laptop plugged into AC power with a charged battery; never turn it off during the update.
5. On a BitLocker-protected computer, **suspend BitLocker** before a planned firmware update: the drive stays encrypted, and protection resumes automatically after the restart (unless a number of restarts is specified). Have the recovery key available anyway.

> **Exam trap.** A firmware update is not a routine first troubleshooting step. Suspending BitLocker is not decrypting it: suspending keeps the drive encrypted and avoids the recovery prompt after a planned firmware change.

<!-- section: key-points -->
## Key points

- First checks: plugged in at both ends, outlet and power strip working, device and monitor on, right monitor input.
- Compare the application's requirements: architecture, RAM, GPU, disk space. Windows 11: 64-bit processor, 4 GB RAM, 64 GB storage, UEFI with Secure Boot, TPM 2.0.
- Windows on Arm emulates x86 and x64 applications (Prism) but needs Arm64 drivers. Rosetta translates Intel apps on Apple silicon.
- Device Manager: yellow exclamation point, Device status codes: 10 cannot start, 22 disabled, 28 no driver, 43 device reported a problem, 45 not connected.
- Status lights and beep codes are vendor-specific: check the manufacturer's documentation.
- Firmware: from the manufacturer only, for a reason, on stable power, BitLocker suspended, never interrupted.
