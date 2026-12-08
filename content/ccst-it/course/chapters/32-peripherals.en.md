Peripherals generate many first-line tickets: a printer that does not print, a headset nobody can hear, a webcam that shows a black image, a mouse that stopped moving, a meeting-room device that will not share a laptop screen. The exam tests the order of the checks (connection, power, selection of the right device, settings, driver) and the routine printer tasks: paper, jams, print queue and toner.

<!-- section: printer-connectivity | objectives: 3.2.1 -->
## Connecting to a printer and using a multifunction device

| Connection | How the computer reaches it | First checks |
| --- | --- | --- |
| Local (USB) | Cable to one computer | Cable seated at both ends, printer on, printer listed in the system settings |
| Network (Ethernet or Wi-Fi) | IP address or host name on the network | Printer on and connected to the network, its IP address (printed from the printer's control panel) reachable from the computer, same network or VPN |
| Shared through a print server | A printer shared by a server, added by its UNC path `\\server\printer` | Print server reachable, user allowed to print to it |
| Bluetooth or Wi-Fi Direct | Direct wireless link | Pairing done, devices within range |

- **Windows 11**: Settings > **Bluetooth & devices** > **Printers & scanners** > **Add device**. Select the printer to open its queue, print a test page or change preferences.
- **macOS**: Apple menu > **System Settings** > **Printers & Scanners** > **Add Printer, Scanner, or Fax**. For a network printer that is not listed, click the **IP** button and enter the IP address or host name, with a protocol: AirPrint, Internet Printing Protocol (IPP), Line Printer Daemon (LPD) or HP Jetdirect - Socket. For a printer that a Windows computer shares, click the **Windows** button, select the printer, then choose its software in the **Use** pop-up menu. macOS uses **AirPrint** with compatible printers, so no driver is usually needed; otherwise install the manufacturer's software.
- **Multifunction device on Windows**: the device may appear only once, as a printer. To check that Windows can also scan with it, select it in Printers & scanners, select **Manage**, and look for an entry that starts with **Scanner:**.
- A printer shown as **offline**: check its power, its network connection and that its IP address has not changed; in the queue window, make sure the printer is not set to be used offline.

A **multifunction device** (MFD) prints, copies, scans and often faxes. Helping a user means walking them through its control panel: choosing the function, entering their code or badge if the device uses secure print release, choosing the destination of a scan (email, network folder, USB drive), and selecting one-sided or two-sided, color or black and white.

> **Exam trap.** When only one user cannot print to a network printer that works for everyone else, the problem is on that user's computer (wrong printer, driver, queue); when nobody can print, start with the printer itself (power, network, error on its display).

<!-- section: paper-toner | objectives: 3.2.1 -->
## Loading paper, clearing a paper jam and swapping toner

**Loading paper**

- The paper size and type must match what the printer expects for the tray (its display or settings show it); a mismatch causes jams.
- Fan the stack to reduce static.
- Slide the paper guides snug against the edges of the stack.

**Clearing a paper jam**

1. Read the printer's display: it usually shows where the jam is.
2. Turn the printer off with its power button, then disconnect the power cable and any USB or network cable, so that nothing moves while you work.
3. Open only the trays, doors and covers that the display or the manual names, release any latch, and pull the jammed paper out slowly.
4. Remove every scrap: even a tiny torn piece can keep the jam sensor triggered. Dirty rollers are wiped with a lint-free cloth slightly dampened with water (no alcohol unless the manufacturer recommends it).
5. Reconnect the cables, turn the printer on, let it finish starting, then print a test page.

**Swapping toner**

1. Use the cartridge model the printer requires.
2. Follow the instructions that come with the cartridge to remove the empty one and prepare and insert the new one.
3. Close the door and print a test page.
4. Return the empty cartridge through a recycling or take-back program (manufacturers and retailers offer them) instead of the household trash.

> **Exam tip.** Repeated jams in the same place after paper was reloaded point at the paper itself (size or type that does not match the tray setting) or a worn part: escalate to hardware service after the simple causes are ruled out.

<!-- section: print-queue | objectives: 3.2.1 -->
## Clearing the print queue

A job stuck at the top of the queue blocks every job behind it. On Windows 11:

1. Settings > **Bluetooth & devices** > **Printers & scanners**, select the printer, **Open print queue**, then cancel the jobs.
2. If jobs do not leave, restart the **Print Spooler** service: open the Services console (`services.msc`), right-click **Print Spooler**, **Restart**.
3. If the queue is still blocked: **Stop** the Print Spooler service, delete the files in the spool folder, then **Start** the service again.
4. Turn the printer off, wait at least 60 seconds, turn it on, restart the computer and print again.

```text
C:\Windows\System32\spool\PRINTERS
```

> **Exam trap.** The spool folder files are deleted only with the Print Spooler service **stopped**, and only when canceling the jobs did not work. Reinstalling the printer is not the first step for a stuck job.

<!-- section: fax-scanners | objectives: 3.2.1 -->
## Fax and scanners

- **Fax** on an MFD sends over a telephone line: check that the line is connected to the device's line port, that the number includes any outside-line prefix, and that the receiving fax answers. Many organizations replace the line with a fax server or an online fax service.
- **Scanners** (standalone or in an MFD): the computer needs the driver or the scan app; Windows includes **Windows Fax and Scan**, and on macOS a scanner is added in **Printers & Scanners**.
- **Scan to email or to a network folder** fails when the device's address book entry is wrong, the destination folder's permissions do not allow the device's account to write, or the email settings of the device are wrong: compare with a user for whom it works.

<!-- section: audio-video | objectives: 3.2.1 -->
## Headphones, microphones and webcams

Check in this order:

1. **Connection and power**: the plug is in the right jack or USB port; a wireless headset is charged, turned on and paired (Windows: Settings > **Bluetooth & devices** > **Add device**; macOS: System Settings > **Bluetooth**).
2. **Mute and physical switches**: the inline mute button of the headset, the mute key, a laptop's camera shutter or camera switch.
3. **The selected device**: the system sound settings (Windows: Settings > System > **Sound**, Output and Input; macOS: System Settings > **Sound**) and, separately, the device selected **inside the application** (Webex, Teams…). The headset may work while the meeting app still uses the laptop's speakers or microphone.
4. **Privacy permissions**: Windows: Settings > **Privacy & security** > **Camera** (turn on **Camera access** and **Let apps access your camera**) or **Microphone**; macOS: System Settings > **Privacy & Security** > **Camera** or **Microphone**, with the app allowed. Some security software can also block the camera.
5. **Driver**: in Device Manager, **Action** > **Scan for hardware changes**; **Roll Back Driver** if the problem started after an update; otherwise **Uninstall device** and scan again.

> **Exam trap.** A webcam that works in the camera app but not in a meeting app is an application selection or app permission problem, not a hardware or driver problem.

<!-- section: input-storage | objectives: 3.2.1 -->
## Keyboards, pointing devices, touch panels and external drives

| Device | Typical checks |
| --- | --- |
| Wired keyboard or mouse | Another USB port (directly on the computer, not through a hub); try it on another computer; Device Manager |
| Wireless keyboard or mouse | Batteries; on/off switch; USB receiver plugged in, or Bluetooth pairing redone; distance and interference; for an optical mouse, the surface |
| Touchpad | A function key or a setting may have turned it off |
| Tactile/interactive flat panel | Video arrives by HDMI or DisplayPort, but touch usually needs its own USB connection to the computer; check that cable and the panel's input source |
| External drive | Power (some drives have their own adapter) and cable; listed in Disk Management (Windows) or Disk Utility (macOS); a drive letter assigned; a file system the computer can read (exFAT works on both Windows and macOS) |

Remove an external drive safely: **Eject** it on Windows or macOS before unplugging, to avoid losing data still being written.

> **Exam tip.** A new external drive that appears in Disk Management but not in File Explorer usually needs a drive letter, or initializing and formatting if it is new. Formatting erases the data: confirm with the user first.

<!-- section: desk-pro | objectives: 3.2.1 -->
## Teleconferencing devices: Cisco Desk Pro

The exam topics name the **Webex Desk Pro**, now sold as **Cisco Desk Pro**, followed by the **Cisco Desk Pro G2**: an all-in-one collaboration device with a touchscreen, camera, microphones and speakers for a personal desk or a small huddle space.

- **Share a laptop screen**: connect the laptop to the device's **USB-C** port (on the Desk Pro G2 it also charges the laptop, up to 80 W) or to its **HDMI In** port. With USB-C, the laptop screen appears on the device automatically.
- **Use the device as the laptop's camera, microphone and speaker**: connect the laptop by USB-C, then in the meeting app select the device as **camera, microphone and loudspeaker**. If people hear the laptop's microphone instead, the microphone selection in the app is wrong.
- Webex's step of tapping **Disconnect** on the device after a laptop call (otherwise it stays in Do Not Disturb) applies only to devices without USB-C support. The Desk Pro and Desk Pro G2 have full USB-C support: the laptop's meeting app ends the call, and no Disconnect step is needed.
- On the Desk Pro G2, the rear USB-C and two USB-A **laptop port replicators** connect the laptop's peripherals (keyboard, mouse, flash drive); they reach the laptop through its USB-C connection, since HDMI In carries only picture and sound. The other rear USB-A port is for video peripherals (headset, document camera).
- Start calls and open the control panel on the touchscreen. Escalate configuration, registration and network problems to the team that manages the devices.

> **Exam trap.** On a Desk Pro used as a USB camera, the camera works but the remote side hears nothing: check the microphone selected in the laptop's meeting app before suspecting the device.

<!-- section: key-points -->
## Key points

- Printers: check connection type, power and network first; one user failing = that computer, everyone failing = the printer. Add printers in Printers & scanners (Windows; Manage shows a "Scanner:" entry for a multifunction device) or Printers & Scanners (macOS, by IP with AirPrint, IPP, LPD or Jetdirect, or with the Windows button for a printer shared by a PC).
- Paper: right size and type, not overfilled, guides set. Jams: follow the display, power off and unplug, pull slowly, remove every scrap. Toner: right model, the cartridge's instructions, recycle the old one.
- Stuck queue: cancel jobs, restart Print Spooler, then stop it, empty `C:\Windows\System32\spool\PRINTERS`, start it.
- Audio and video: connection, mute, selected device in the system and in the app, privacy permissions, driver.
- Input devices: batteries, receiver or pairing, another port. Touch panels need the USB touch cable. External drives: power, Disk Management, drive letter, exFAT for both systems, eject before unplugging.
- Desk Pro: USB-C or HDMI In for sharing; USB-C and app device selection to use it as camera, microphone and speaker; no Disconnect step with USB-C.
