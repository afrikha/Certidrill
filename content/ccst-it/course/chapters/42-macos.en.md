macOS support follows the same logic as Windows with different tools: **System Settings** (formerly System Preferences) replaces Settings, **Activity Monitor** replaces Task Manager, **Disk Utility** manages drives, and **iCloud** and **Time Machine** protect the user's data. The exam names the tool or setting that fixes a common Mac symptom, and checks that you know the safe way to use it.

<!-- section: displays | objectives: 4.2.1 -->
## Display settings, multiple displays and brightness

Display settings are in **Apple menu > System Settings > Displays**.

| Need | Setting |
| --- | --- |
| Change brightness | **Brightness** slider, or the brightness keys on the keyboard |
| Brightness follows the room light | **Automatically adjust brightness** (Macs with an ambient light sensor) |
| Colors adapt to ambient light | **True Tone** |
| Warmer colors in the evening | **Night Shift** |
| An external display mirrors or extends the desktop, or becomes the main display | **Use as** (shown only when an external display is connected) |
| Position of the displays, mirroring, which display has the **menu bar** | **Arrange** |
| More detail or larger text | **Resolution** |
| Display not detected | Hold **Option**: **Detect Displays** appears in place of Night Shift |
| Display mounted sideways | **Rotation** |

The **main display** is the one with the menu bar and the Dock; in **Arrange**, drag the menu bar to another display to make it the main one. As on Windows, the brightness of an external monitor is usually set with its own buttons.

> **Exam trap.** A user whose new monitor stays black after it is plugged in: check the cable and the monitor's input, then hold **Option** in Displays settings to show **Detect Displays**. Reinstalling macOS is never the first step.

<!-- section: app-permissions | objectives: 4.2.2 -->
## Allowing applications the necessary permissions

macOS asks the user before an app can use sensitive resources. The choices are in **System Settings > Privacy & Security**, one list per resource, with a switch for each app:

| Symptom | Permission to check |
| --- | --- |
| Others cannot see the user's video in a meeting app | **Camera** |
| Others cannot hear the user | **Microphone** |
| Screen sharing shows a black screen or only the wallpaper | **Screen & System Audio Recording** |
| A backup or security tool cannot read some folders | **Full Disk Access** |
| A remote support or automation tool cannot control the Mac | **Accessibility** |

The Camera list shows only the apps that have asked for access. After the user changes a permission, the app may need to be quit and reopened. On a Mac managed by the organization (MDM), some permissions are set by IT and cannot be changed locally.

**Opening apps from outside the App Store.** Apple's Gatekeeper checks downloaded apps. In **Privacy & Security**, under **Security**, **Allow apps downloaded from** offers **App Store** or **App Store and identified developers**; a managed Mac may not show these settings. When macOS blocks an app that is not notarized or comes from an unidentified developer, the user can go to **Privacy & Security**, scroll down and click **Open Anyway**, then confirm with **Open**; the app is saved as an exception. Do this only for software the organization approves: the App Store is the safest source.

> **Exam trap.** "Webex shows a black square instead of my camera" on a Mac is a **Camera** permission problem first: check Privacy & Security before reinstalling the app or replacing the camera.

<!-- section: external-drives | objectives: 4.2.3 -->
## Mounting external drives

A connected drive normally **mounts** automatically and appears in the Finder sidebar (and on the desktop if the Finder settings show external disks). If it does not:

1. Check the cable, the port, and the drive's power (desktop drives have their own power supply).
2. Open **Disk Utility** (Applications > Utilities). Choose **View > Show All Devices** to see the physical device, not only its volumes.
3. If the volume is listed but greyed out (it was ejected), select it and click **Mount**.
4. If the volume has errors, run **First Aid** on each volume, then on each container, then on the storage device itself.

Write problems usually come from the **format**:

| Format | Mac reads | Mac writes | Notes |
| --- | --- | --- | --- |
| **APFS** | Yes | Yes | Current Mac format |
| **Mac OS Extended** | Yes | Yes | Older Mac format |
| **ExFAT** | Yes | Yes | Shared with Windows; good for large files |
| **MS-DOS (FAT)** | Yes | Yes | Shared with Windows; old and limited |
| **NTFS** | Yes | No | Windows format: read-only on a Mac |

Other causes when the Mac cannot save to a drive: the drive is full, it is a **Time Machine** backup disk (usable only for backups), or ownership blocks writing (Finder **Get Info**, **Sharing & Permissions**, **Ignore ownership on this volume**). Reformatting with Disk Utility **erases** the drive: back up its data first.

Before unplugging, **eject** the drive (Eject button in the Finder sidebar): disconnecting during a write can corrupt files.

> **Exam trap.** A Windows-formatted (NTFS) USB drive whose files open on the Mac but cannot be changed is not damaged: NTFS is read-only on macOS. Use an exFAT drive to share files between Mac and Windows.

<!-- section: browser-cache | objectives: 4.2.4 -->
## Clearing the browser cache

In **Safari**:

- **History > Clear History**, then choose how far back. This removes the history of visited pages, recent searches and related data; files the user downloaded stay on the Mac. With iCloud for Safari, it is removed on the user's other devices too.
- **Safari > Settings > Privacy > Manage Website Data**: select one or more websites, then **Remove** or **Remove All**. This deletes cookies and data stored by those sites; the user may be **signed out** and site behavior may change.

Removing the data of the single site that misbehaves is the least disruptive fix. Chrome, Edge and Firefox on a Mac have their own settings to delete cached files, as on Windows.

> **Exam tip.** For one broken website, remove that site's data in **Manage Website Data** rather than **Remove All**: the user keeps the sign-ins of every other site.

<!-- section: airdrop | objectives: 4.2.5 -->
## AirDrop

**AirDrop** sends files, photos and links between nearby Apple devices (Mac, iPhone, iPad) without a network or a cable.

- **Requirements**: **Wi-Fi and Bluetooth turned on** on both devices, within about **30 feet (10 meters)** of each other.
- **Who can send to the Mac**: in **Control Center**, click and hold the AirDrop icon (or click the arrow next to it), then **Contacts Only** or **Everyone**. On iPhone and iPad the choices are **Contacts Only** or **Everyone for 10 Minutes**.
- **Send**: **Share** button > **AirDrop** in the app, or click **AirDrop** in the Finder sidebar and drag the file onto the recipient.
- **Receive**: click **Accept** on the notification. On a Mac, some items are saved in the **Downloads** folder; others open in the matching app.

Troubleshooting: check Wi-Fi and Bluetooth on both sides, bring the devices closer, and check the receiving setting. With **Contacts Only**, the sender must be in the receiver's contacts.

> **Exam trap.** AirDrop works only between Apple devices. To send a file to a Windows PC or an Android phone, use a shared drive, OneDrive, email or another approved method.

<!-- section: activity-monitor | objectives: 4.2.6 -->
## Terminating processes with Activity Monitor

**Activity Monitor** (Applications > Utilities, or search with Spotlight) lists the processes with their **CPU**, **Memory**, **Energy**, **Disk** and **Network** use, one tab each. An unresponsive app is marked **(Not Responding)** in red.

To end a process: select it, click the **Stop** button at the top of the window, then:

| Choice | Behavior |
| --- | --- |
| **Quit** | The process quits when it is safe; it does not quit if that could lose data or disturb another app |
| **Force Quit** | The process quits immediately: unsaved data is lost, and processes that depend on it can be affected |

Quitting a process that belongs to another user or to the system may require an administrator password. To check what depends on a process, choose **View > All Processes, Hierarchically**.

For a frozen app, the user can also press **Option-Command-Esc** (or choose **Apple menu > Force Quit**), select the app and click **Force Quit**.

> **Exam trap.** Activity Monitor is the macOS equivalent of Task Manager: "which app is using all the memory or battery?" is answered in its **Memory** and **Energy** tabs, not in System Settings.

<!-- section: icloud-time-machine | objectives: 4.2.7 -->
## Backing up and restoring personal data: iCloud and Time Machine

**iCloud Drive** keeps files in Apple's cloud and synchronizes them on the user's Apple devices:

- **Desktop & Documents Folders**: in **System Settings > [user's name] > iCloud > Drive**, this option moves the Desktop and Documents folders into iCloud Drive. Turn off any other service that already syncs these folders.
- **Optimize Mac Storage**: when space runs low, the Mac keeps some files only in iCloud and downloads them on demand.
- **Recover deleted files**: on iCloud.com, **Recently Deleted** in iCloud Drive, or **Data Recovery** (`icloud.com/recovery`) for files deleted in other apps, within **30 days**. Permanently removed files cannot be recovered.

**Time Machine** backs up the whole Mac to an **external drive** (USB or Thunderbolt, ideally at least twice the Mac's storage) or a network location; it is local, not cloud-based:

- Setup: **System Settings > General > Time Machine > Add Backup Disk**, select the disk, **Set Up Disk**; **Encrypt Backup** is optional (the backup password is then needed to restore).
- Schedule: **hourly** backups for the past 24 hours, **daily** backups for the past month, **weekly** backups for all previous months; the **oldest** backups are deleted when the disk is full.
- Restore one file or an older version: browse the Time Machine backups from the folder where the file was, select it, click **Restore**.
- Restore a whole Mac or move to a new Mac: **Migration Assistant**, choosing to transfer from a Mac, a Time Machine backup or a startup disk, then the backup and its date.

| Need | Tool |
| --- | --- |
| Same files on Mac, iPhone and iPad | iCloud Drive |
| Recover a file deleted from iCloud Drive in the last 30 days | iCloud.com, Recently Deleted |
| Recover yesterday's version of a document, or the full Mac after a disk failure | Time Machine |

> **Exam trap.** iCloud Drive synchronizes: a file deleted on the Mac disappears everywhere, and is recoverable only for 30 days. **Time Machine** keeps a history of versions on a separate disk: it is the answer for "restore the whole Mac" or "go back to last week's version".

<!-- section: power | objectives: 4.2.8 -->
## Power management

On a Mac laptop, **System Settings > Battery**:

- **Low Power Mode** reduces energy use to increase battery life; **Energy Mode** offers **Low Power**, **Automatic** or **High Power**, on battery and on the power adapter.
- **Battery Health**: **Battery Condition** (normal, or service recommended) and **Maximum Capacity** compared with when the battery was new.
- **Charging**: **Optimized Battery Charging** learns the user's routine to reduce battery aging; **Charge Limit** stops charging at a set level. A battery that stops charging before 100 % may simply be following one of these settings.
- **Options**: **Prevent automatic sleeping on power adapter when the display is off**, **Wake for network access** (always, on power adapter, or never), **Slightly dim the display on battery**.

On a Mac desktop, the same sleep and wake options are in **System Settings > Energy**. When the **display turns off** after inactivity is set in **Lock Screen** settings.

> **Exam trap.** A Mac that wakes by itself at night may have **Wake for network access** turned on (another device accessing a shared resource). Set it to **Never** if the user does not need it.

<!-- section: accessibility | objectives: 4.2.9 -->
## Accessibility features

Accessibility settings are in **System Settings > Accessibility**.

| User need | Feature | Shortcut |
| --- | --- | --- |
| Blind or low vision: screen read aloud | **VoiceOver** | Command-F5 |
| Enlarge the screen | **Zoom** | Option-Command-8 (when zoom keyboard shortcuts are on) |
| Higher contrast, less motion, larger pointer | **Display** (Increase contrast, Reduce motion, pointer size) | |
| Text read aloud on demand | **Spoken Content** | |
| Control the Mac by voice | **Voice Control** | |
| Hard to press several keys at once | **Sticky Keys** (in Keyboard) | |
| Quick on/off of any accessibility feature | **Accessibility Shortcuts** panel | Option-Command-F5 (or press Touch ID three times) |

> **Exam tip.** **Option-Command-F5** opens a panel to turn on or off the accessibility features: useful when a user cannot find how a feature (such as Zoom or VoiceOver) turned itself on.

<!-- section: key-points -->
## Key points

- Displays: Use as, Arrange (menu bar = main display), hold Option for Detect Displays; True Tone and Night Shift change colors.
- Privacy & Security: Camera, Microphone, Screen & System Audio Recording, Full Disk Access, Accessibility; Open Anyway only for approved apps.
- Drives: Disk Utility, Show All Devices, Mount, First Aid; NTFS is read-only; exFAT for Mac and Windows; eject before unplugging.
- Safari: History > Clear History; Settings > Privacy > Manage Website Data removes site data (may sign out).
- AirDrop: Wi-Fi and Bluetooth on, about 10 m; Contacts Only or Everyone; Accept; Downloads folder.
- Activity Monitor: Stop button, Quit or Force Quit; Option-Command-Esc for frozen apps.
- iCloud Drive syncs (Desktop & Documents, Optimize Mac Storage, 30-day recovery); Time Machine: hourly, daily, weekly, oldest deleted when full; Migration Assistant restores a Mac.
- Battery: Low Power Mode, Energy Mode, Battery Health, Optimized Battery Charging, Wake for network access.
- Accessibility: VoiceOver Command-F5, Zoom Option-Command-8, Accessibility Shortcuts Option-Command-F5.
