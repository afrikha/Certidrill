# QZ-ccst-it-32-peripherals — report

File: `content/ccst-it/quizzes/32-peripherals.yaml`. 10 questions in English and French, objective 3.2.1, ids `ccstit-qz-32-01` to `-10`. `npx tsx factory/check-quiz.ts ccst-it 32-peripherals` gives 0 problems and 0 warnings. I ran it before and after the reread.

Types: 1–5 single (difficulty 1, 1, 2, 2, 2). 6 dragdrop, 7 multi (Choose two), 8 ordering, 9 single with exhibit, 10 single with exhibit (all difficulty 3). There is no NOTE sentence, since scoring is all or nothing.

## Decisions tested (different from the 35 mock-exam questions on 3.2.1)

1. Nobody in the office can print, so check the printer first. This is the opposite case to the mock exam's "one user only".
2. A Bluetooth headset that does not appear in Add device must be put in pairing mode.
3. The tray is set to Letter but loaded with A4: set the tray size on the printer.
4. A multifunction device shown only as a printer: use Manage and look for the "Scanner:" entry.
5. A Mac printing to a USB printer shared by a Windows PC: use the Windows button and the Use menu.
6. Matching: offline printer on the guest Wi-Fi, a job in error in the queue, inkjet streaks on the printer's own test page, blur in one app only.
7. The camera works in the Camera app but not in the Teams desktop app. The two causes are "Let desktop apps access your camera" being off, and the wrong camera selected in Teams.
8. Moving an APFS drive to both Mac and Windows: copy the files, then erase it as ExFAT. ExFAT is right because the drive is over 32 GB, so MS-DOS (FAT) is a distractor.
9. Jams keep happening after every simple cause was ruled out: escalate to hardware service.
10. Desk Pro G2 cabled by HDMI In only: the keyboard and mouse on the laptop port replicator need the laptop on the rear USB-C laptop port.

## Pages fetched (2026-12-08) and used as references

- support.microsoft.com: Troubleshooting offline printer problems; Fix printer stopped due to paper jam errors; Fix poor print quality; Install and use a scanner; Pair a Bluetooth device; Camera doesn't work in Windows.
- support.apple.com: Add and manage printers on Mac; Format a disk for Windows computers in Disk Utility; Erase and reformat a storage device in Disk Utility.
- help.webex.com: Get started with your Cisco Desk Pro G2.

I also fetched these, without citing them:
- Fix microphone problems.
- Call from laptop using your Cisco device as a web camera. It confirms the Decisions entry: Disconnect is a step only for devices without USB-C, and the Desk Pro has full USB-C support.
- Wired touch redirect. Desk series works with USB-C alone.
- Apple File system formats.

## Doubts and facts not stated word for word by a source

- **Q10.** The Desk Pro G2 page calls the rear USB-C and USB-A ports "Laptop port replicators to connect laptop-peripherals". It does not say outright that they need the laptop on USB-C. The answer infers this from the port labels and from the fact that HDMI carries no USB data. The Webex touch-redirect page supports this: touch needs USB-C, and for Desk Series USB-C alone is enough.
- **Q9.** "Escalate to hardware service" comes from the chapter's exam tip and the help-desk role. The Microsoft jam page lists the simple checks but says nothing about escalation.
- **Q3.** The Microsoft jam page says paper size and type must match what the printer expects. Setting the tray on the control panel is general practice; no manufacturer page on an accepted host was available.
- **Q4.** The French label « Gérer » for Manage was not checked on a fr-fr page, so the English is kept in parentheses.
- **Q8.** These French macOS labels were not checked: « Présentation > Afficher tous les appareils », « Effacer », « Terminé », « S.O.S. » for First Aid. The English names are in parentheses. This is the same open point as FIX-ccst-it-bank.
- **Q5.** The French label « Utiliser » for the Use menu was not checked.

## Chapter 32 (course) points for FIX-ccst-it-course

- The Desk Pro "tap Disconnect" bullet is already known. The Webex page limits Disconnect to devices without USB-C, and the Desk Pro and Desk Pro G2 have full USB-C support.
- Paper jam. The Microsoft page says to turn off **and unplug** the printer, including USB and network cables, before clearing a jam. The chapter only says "turn the printer off when the manufacturer's instructions say so". The page also says to clean the rollers with a lint-free cloth slightly dampened with water, and to avoid alcohol unless the manufacturer recommends it. The chapter does not mention this.
- Hot fuser, pulling paper in the direction it travels, and removing toner seals: no accepted source states these. None of the quiz questions depends on them.
- "Outside a call, the shared screen appears automatically unless the administrator set the input to manual." The G2 page only says the screen appears automatically when the laptop is connected by USB-C. The touch-redirect page mentions `PresentationSelection` / `AutoShare`. The "manual" wording was not verified for HDMI In.
- The chapter does not mention the Manage > "Scanner:" check for multifunction devices or the Windows button for printers shared by Windows on a Mac. Both are on the Microsoft and Apple pages and are used in Q4 and Q5. Adding them to the chapter would align it with the quiz.

## Mock-exam questions

I found no factual error in the 3.2.1 bank questions I read. `ccstit-3a-desk-usb-camera-facts` already handles the Disconnect point correctly.
