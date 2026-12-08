Most Windows tickets are small: a second screen that stays black, a BitLocker recovery screen, a frozen application, a deleted file, a laptop that drains its battery. The exam checks that you know where the setting or tool is in Windows 11, which one fits the symptom, and what to do safely (verify identity before giving a recovery key, save work before ending a process, back up before deeper repairs).

<!-- section: display | objectives: 4.1.1 -->
## Display settings, multiple displays and brightness

Display settings are in **Settings > System > Display**.

| Need | Where |
| --- | --- |
| Second monitor not shown | **Multiple displays > Detect**; then check the cable, the monitor's input source and its power |
| Know which screen is "1" and which is "2" | **Identify**: a number appears on each screen |
| Mouse leaves the wrong edge of the screen | Drag the display rectangles to match their physical position, then **Apply** |
| Choose the screen that shows the taskbar clock and new windows | Select the display, then **Make this my main display** |
| Text too small or too large | **Scale**; **Display resolution** (the recommended value is the screen's native resolution) |
| Screen sideways | **Display orientation** (the monitor must also be physically rotated) |
| Projector or meeting-room screen | **Windows+P**: **PC screen only**, **Duplicate**, **Extend**, **Second screen only** |

**Brightness** of a laptop's built-in screen: the **Brightness** slider in Quick Settings (select the network icon on the taskbar), in **Settings > System > Display**, or the keyboard's brightness keys. Some PCs also offer **Change brightness automatically when lighting changes** and content-based brightness (**Off**, **Always**, **On battery only**). An **external monitor**'s brightness is changed with the buttons on the monitor. **Night light** shows warmer colors at night; it is not a fault if the screen looks yellow in the evening.

> **Exam trap.** A projector that shows only the desktop background with no windows is in **Extend** mode: the presenter needs **Duplicate** (same image on both) from Windows+P, not a new driver.

<!-- section: bitlocker | objectives: 4.1.2 -->
## BitLocker recovery keys

**BitLocker** encrypts the drive. At startup it normally unlocks the drive automatically. When it detects a possible security risk or a hardware change (for example a firmware setting changed, a disk moved to another PC), it shows the **BitLocker recovery** screen and asks for the **recovery key**: a **48-digit** number. The screen also shows a **recovery key ID**: compare its first 8 characters with the ID stored with the key, to use the right key when several exist.

Where the key can be:

| Device | Where to look |
| --- | --- |
| Personal device, Microsoft account | `https://aka.ms/myrecoverykey` from another device, signed in with the same Microsoft account |
| Work or school device (Microsoft Entra ID) | `https://aka.ms/aadrecoverykey`: **Devices**, select the device, **View BitLocker Keys**; or the help desk reads it from the management console |
| Any device | A printout or a text file on a USB drive saved when BitLocker was turned on |

Procedure for the help desk, in Microsoft's order: **verify the caller's identity** following the organization's procedure, record the device name and the key ID, locate the key, find out why recovery happened (firmware update, hardware change) **before** giving the key, then give it and document the call in the ticket. Because the key has been disclosed, Microsoft's process then replaces (rotates) the recovery password. Microsoft Support cannot retrieve or recreate a lost key: without it, the data on the drive is lost and the device must be reset.

> **Exam trap.** A recovery key is as sensitive as a password. Reading it to an unverified caller is a social engineering success, not good service. And the key ID is not the key: the user types the 48 digits.

<!-- section: updates | objectives: 4.1.3 -->
## Windows and application updates

**Windows Update** is in **Settings > Windows Update**:

| Action | Where or how |
| --- | --- |
| Install available updates | **Check for updates**, then download and install; **restart** if asked |
| Avoid restarts while the user works | **Advanced options > Active hours** |
| Delay updates for a short time | **Pause updates** |
| Install a driver offered by Windows Update | **Advanced options > Optional updates** |
| A problem started after an update | **Update history > Uninstall updates**; if Windows no longer starts, **Uninstall Updates** in the Windows Recovery Environment |

On company devices, IT usually controls updates centrally: the user may see "Some settings are managed by your organization". The technician follows that policy rather than pausing or skipping updates locally.

**Applications** update in several ways: Microsoft Store apps update from the Store; Microsoft Edge from **Settings > About Microsoft Edge**; Microsoft 365 apps from **File > Account > Update Options > Update Now** (when **Update Options** is missing, the organization manages Office updates: escalate instead of looking for a workaround); many other apps from their own **Check for updates** menu. The Windows Package Manager lists and installs available upgrades from the command line:

```powershell
winget upgrade
winget upgrade --all
winget upgrade --id Microsoft.PowerToys
```

`winget upgrade` alone lists the apps that have an upgrade; `--all` upgrades all of them; `--id` targets one package.

> **Exam tip.** Updates fix security vulnerabilities and bugs: keeping Windows and applications current is the first answer for "the vendor says this bug is fixed in the latest version". A pending restart is a common reason why an installed update "did not work".

<!-- section: browser-cache | objectives: 4.1.4 -->
## Clearing the browser cache

The browser **cache** stores copies of pages, images and scripts to load sites faster. A stale or corrupted cache explains pages that display badly, old content after a site was updated, or a web application that keeps failing for one user only. **Cookies** are different: they keep the user signed in and remember site preferences.

In Microsoft Edge: **Settings and more** (the three dots) **> Settings > Privacy, search, and services > Clear browsing data > Choose what to clear**, pick a **Time range**, check **Cached images and files** (and **Cookies and other site data** only if needed), then **Clear now**. In Edge, Ctrl+Shift+Delete opens the same options directly. Other browsers have an equivalent setting for cached files.

| Clear | Effect for the user |
| --- | --- |
| Cached images and files only | Sites reload their files; the user stays signed in |
| Cookies and other site data | The user is signed out of websites and loses site preferences |
| Browsing history | The list of visited pages disappears; does not fix display problems by itself |

If sync is on, the items that Edge synchronizes are cleared on all synced devices, not only this one. Cached images and files are not a synced item: clearing them affects this device only.

> **Exam trap.** Clear the **cache** first for display problems. Clearing **cookies** also signs the user out of every site: warn the user before you do it.

<!-- section: task-manager | objectives: 4.1.5 -->
## Terminating processes with Task Manager

Open **Task Manager** with **Ctrl+Shift+Esc** (or Ctrl+Alt+Delete, then Task Manager). Useful pages:

| Page | Use |
| --- | --- |
| **Processes** | Apps and background processes with their CPU, memory, disk and network use; a frozen app shows **Not responding**. Select it, then **End task** |
| **Performance** | Overall CPU, memory, disk, network and GPU use |
| **Startup apps** | Programs started at sign-in, with their startup impact; disable one to speed up sign-in |
| **Details** | Each process with its **PID**; **End process tree** ends a process and the processes it started |
| **Services** | Windows services and their status |

Ending a task closes the app **without saving**: ask the user to save what they can first. Do not end Windows system processes you do not know; ending the wrong one can make Windows unstable or restart it.

From the command line, `tasklist` lists processes with their PID, and `taskkill` ends them by image name or PID:

```powershell
tasklist
taskkill /im notepad.exe
taskkill /pid 4312 /f
taskkill /pid 4312 /t
```

`/f` forces the process to end; `/t` also ends the child processes it started.

> **Exam trap.** Task Manager ends a frozen **process**; **Event Viewer** shows the logged errors and **Device Manager** manages hardware drivers. "An app is frozen" calls for Task Manager, not the other two.

<!-- section: onedrive | objectives: 4.1.6 -->
## Backing up and restoring personal data with OneDrive

**OneDrive** stores files in the Microsoft cloud and synchronizes them on the user's devices.

- **Back up PC folders**: in OneDrive settings, **Sync and backup > Manage backup**, then turn on the folders (Desktop, Documents, Pictures…) and **Save changes**. The folders are then protected in OneDrive and available on the user's other devices. On work devices, IT can turn this on or block it.
- **Files On-Demand**: a file can be **online-only** (cloud icon, takes no local space, needs internet to open), **locally available** (downloaded when opened), or **always kept on this device**.
- Limits that cause sync errors: files over **250 GB**, a full path (folders and file name) of **260 characters** or more, some special characters in names.

Restoring:

| Situation | Tool |
| --- | --- |
| A file deleted by mistake | OneDrive **Recycle bin** on the web (or the Windows Recycle Bin for files deleted on the PC): personal accounts keep items **30 days**, work or school accounts **93 days** unless the administrator changed it |
| An older version of a document | **Version history** on the file |
| Many files damaged or deleted (ransomware, mass deletion) | **Restore your OneDrive** to a date within the last **30 days** (needs a Microsoft 365 subscription for personal accounts) |

> **Exam trap.** Synchronization is not a backup on its own: a file deleted or encrypted on the PC is deleted or encrypted in OneDrive too. Recovery then comes from the recycle bin, version history or **Restore your OneDrive**, within their time limits.

<!-- section: boot-safe-mode | objectives: 4.1.7 -->
## Boot sequence and safe mode

When the PC is turned on:

1. The **firmware** (UEFI, or BIOS on older PCs) tests the hardware (**POST**) and finds a boot device following its **boot order**.
2. The **Windows Boot Manager** starts the Windows loader; **BitLocker** unlocks the drive (or asks for the recovery key).
3. Windows loads its kernel and **drivers**, then starts its **services**.
4. The user signs in; **startup apps** start.

A failure at each step points to a different cause: no POST or beeps = hardware; "no boot device" = disk or boot order; crash while loading = driver or update; slow after sign-in = startup apps.

**Safe mode** starts Windows with a minimal set of drivers and services. If the problem disappears in safe mode, a driver, a startup app or a setting is the likely cause. To reach it, open the **Windows Recovery Environment (Windows RE)**:

- from Windows: **Settings > System > Recovery > Advanced startup > Restart now**, or hold **Shift** while selecting **Restart**;
- automatically, when Windows fails to start correctly several times in a row.

Then **Troubleshoot > Advanced options > Startup Settings > Restart**, and press:

| Key | Mode |
| --- | --- |
| 4 or F4 | Safe mode |
| 5 or F5 | Safe mode with networking |
| 6 or F6 | Safe mode with Command Prompt |

Windows RE also offers **Startup Repair**, **System Restore**, **Uninstall Updates**, **Command Prompt**, **UEFI Firmware Settings** and **Reset this PC**. A normal restart leaves safe mode; if the PC keeps starting in safe mode, clear **Safe boot** on the **Boot** tab of `msconfig`.

> **Exam trap.** Choose **Safe mode with networking** when the fix needs internet access (download a driver, reach the help desk's remote tool); plain safe mode has no network.

<!-- section: power | objectives: 4.1.8 -->
## Power management

Power settings are in **Settings > System > Power & battery**:

- **Power mode**: **Best power efficiency**, **Balanced** or **Best performance**, separately on battery and plugged in.
- **Screen, sleep, & hibernate timeouts**: when the screen turns off and when the PC sleeps.
- **Energy saver**: turns on when the battery is low; it dims the screen and limits background activity.
- What closing the **lid** or pressing the **power button** does: Control Panel, **Power Options**.

| State | What happens | Resume |
| --- | --- | --- |
| **Sleep** | Work stays in memory, which keeps a little power | A few seconds |
| **Hibernate** | Memory is written to disk, the PC turns off | Slower than sleep, no battery used |
| **Shut down** | Apps closed, PC off | Full startup |

Diagnosing battery and sleep problems with `powercfg`:

```powershell
powercfg /batteryreport
powercfg /energy
powercfg /requests
powercfg /lastwake
powercfg /availablesleepstates
```

`/batteryreport` creates an HTML report of battery use and capacity over time; `/energy` analyzes common energy-efficiency and battery-life problems (run it on an idle PC); `/requests` lists the apps and drivers that prevent the display from turning off or the PC from sleeping; `/lastwake` shows what woke the PC; `/availablesleepstates` lists the sleep states the PC supports.

> **Exam tip.** "The laptop won't go to sleep" calls for `powercfg /requests`; "the battery lasts less than last year" calls for `powercfg /batteryreport` (design capacity versus full charge capacity).

<!-- section: accessibility | objectives: 4.1.9 -->
## Accessibility features

Accessibility settings are in **Settings > Accessibility** (**Windows+U**).

| User need | Feature | Shortcut |
| --- | --- | --- |
| Blind or low vision: screen read aloud | **Narrator** | Windows+Ctrl+Enter |
| Enlarge part of the screen | **Magnifier** | Windows+Plus sign; Windows+Esc to close |
| Text hard to read | **Text size**, **Contrast themes** | Left Alt+Left Shift+Print Screen (high contrast) |
| Color blindness | **Color filters** | Windows+Ctrl+C |
| Hard to press several keys at once | **Sticky keys** | Press Shift five times |
| Repeated or accidental keystrokes | **Filter keys** | Hold Right Shift for eight seconds |
| Hear a sound when Caps Lock or Num Lock is pressed | **Toggle keys** | Hold Num Lock for five seconds |
| Dictate text instead of typing | **Voice typing** | Windows+H |

Accessibility shortcuts can turn on by accident: a user whose keyboard "types strangely" or whose screen suddenly turned high contrast may have triggered Sticky keys, Filter keys or a contrast theme.

> **Exam trap.** A user who presses Shift five times while gaming and gets a prompt has triggered the **Sticky keys** shortcut; the fix is to turn the shortcut off in Accessibility settings, not to replace the keyboard.

<!-- section: key-points -->
## Key points

- Display: Settings > System > Display (Detect, Identify, arrange, main display, scale); Windows+P for Duplicate or Extend; external monitor brightness on the monitor.
- BitLocker recovery key: 48 digits, matched by key ID; Microsoft account or Entra ID; verify identity, record the key ID, find the cause, then give it.
- Windows Update: check, active hours, pause, optional updates, uninstall updates; `winget upgrade --all` for apps.
- Clear the cache for display problems; clearing cookies signs the user out.
- Task Manager (Ctrl+Shift+Esc): End task, Startup apps, Details; `taskkill /im` or `/pid`, `/f`, `/t`.
- OneDrive: folder backup, Files On-Demand, recycle bin 30 or 93 days, Restore your OneDrive within 30 days.
- Safe mode from Windows RE: 4 safe mode, 5 with networking, 6 with Command Prompt.
- Power & battery, power mode, Energy saver; `powercfg /batteryreport`, `/energy`, `/requests`.
- Settings > Accessibility: Narrator, Magnifier, contrast themes, color filters, Sticky, Filter and Toggle keys.
