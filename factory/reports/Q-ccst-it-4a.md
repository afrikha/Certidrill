# Q-ccst-it-4a — CCST IT Support questions, domain `software` (4.1.1–4.2.6)

Date: 2026-12-08. Files written (and only these, plus this report): 52 files
`content/ccst-it/questions/software/ccstit-4a-*.yaml` (the `software/` folder was created if missing).

## Result

- `CERT=ccst-it npx tsx factory/validate.ts --prefix ccstit-4a-`: 52 files, 0 problem(s).
- `npm run -s content:validate -- --cert ccst-it --prefix ccstit-4a-`: 52 files, 0 problem(s), 0 warning(s).
- Per objective: 4.1.1–4.1.7 × 4; 4.1.8, 4.1.9, 4.2.1–4.2.6 × 3 (= 52, as assigned).
- Types: single 37, multi 9 (all "Choose two."), dragdrop 4 (4.1.8, 4.1.9, 4.2.2, 4.2.6), ordering 2 (4.1.4, 4.1.7).
  No scoring NOTE (all or nothing).
- Difficulty: 18 easy / 26 medium / 8 hard (35 / 50 / 15 %).
- Exhibits: 17 of 52 (tickets, call notes, `winget upgrade`, `tasklist`, a file list); tickets are localized EN/FR,
  command output is language-neutral.
- Correct-option positions varied (single: a 10, b 8, c 9, d 10; multi: six different position pairs); the longest
  options were shortened where they gave the answer away.
- Overlap check: before writing, no `software/` question existed; the only related stems in the bank are DNS/APIPA
  ones (`ccstit-3b-*`), with different decisions.

## Sources fetched (2026-12-08), used as references

support.microsoft.com: Find your BitLocker recovery key; How to use multiple monitors in Windows; Change display
brightness and color in Windows; Windows startup settings (the old "Start your PC in safe mode" URL now carries this
title); Windows recovery environment; Microsoft Edge, browsing data, and privacy; Install Windows Updates; Windows
Update: FAQ; Keyboard shortcuts in Windows; Windows keyboard shortcuts for accessibility; Configure Startup applications
in Windows; Power settings in Windows 11; Shut down, sleep, or hibernate your PC; Back up your folders with OneDrive;
Restore files deleted from your OneDrive; Restore your OneDrive. learn.microsoft.com: taskkill; `upgrade` Command
(winget); Secure the Windows boot process. support.apple.com: Displays settings on Mac; Extend or mirror your Mac desktop
across multiple displays; Control access to the camera on Mac; Control access to screen and system audio recording on
Mac; Safely open apps on your Mac (102445); Mount a volume that's been ejected using Disk Utility on Mac; If your Mac
can't save files to an external drive (101830); Clear your cache and cookies in Safari on Mac; Clear your browsing
history in Safari on Mac; Use AirDrop to send items to nearby Apple devices; Quit an app or process in Activity Monitor
on Mac; How to force an app to quit on Mac (102586); Activity Monitor User Guide for Mac.

## Doubts and deviations (for the reviewer)

1. **Host path not accepted**: `learn.microsoft.com/en-us/windows-hardware/...` (Powercfg command-line options) gives a
   ⚠ warning (cisco `docsPaths` only accepts `/en-us/windows/` etc.). I fetched the page but wrote **no `powercfg`
   question**; 4.1.8 tests power states, timeouts and the lid action instead. If `powercfg /batteryreport` and
   `/requests` (taught in chapter 41) should be tested, add `/en-us/windows-hardware/design/device-experiences/powercfg`
   to `lib/vendors.ts`.
2. **Edge clear-data labels**: the accepted Edge page (under `/en-us/windows/`) gives the path (Settings and more >
   Settings > Privacy, search, and services > Clear browsing data > Choose what to clear > Time range > Clear now) but
   not the data-type labels ("Cached images and files", "Cookies and other site data"), the sign-out effect of clearing
   cookies, the Ctrl+Shift+Delete shortcut or the sync behavior. The data types and the sign-out effect are used from
   general knowledge (Apple's Safari page confirms the sign-out effect for Safari); nothing about sync or the shortcut
   is tested. The Edge pages under `support.microsoft.com/en-us/microsoft-edge/` are not on an accepted path.
3. **Exhibit formats not shown on a fetched page**: the `winget upgrade` table (columns Name, Id, Version, Available,
   Source and the "N upgrades available." line; the Learn page only shows an image) and the `tasklist` table header
   (Image Name, PID, Session Name, Session#, Mem Usage) are written from knowledge of the real output. Low risk, but
   please check.
4. **UI labels not on a fetched page** (English): the lid action "Do nothing" (the page shows the When I close the lid
   setting and the Sleep choice); "Best Performance" power mode; Task Manager pages Performance, Services and Details
   (Startup apps is verified); Sticky keys under Settings > Accessibility > Keyboard; Edge "Reset settings" and app repair
   (distractors only).
5. **Behaviors from general knowledge**: contrast themes leave photos and videos in their colors while color filters
   change the whole screen (ccstit-4a-acc-contrast-theme, hard); an InPrivate window starts without the profile's cache
   and cookies (ccstit-4a-cache-inprivate-works); AirDrop needs no Bluetooth pairing and no shared Wi-Fi network;
   POST as the first boot stage (the Learn boot page starts at the firmware signature check).
6. **French UI labels**: taken from chapter 41/42 conventions (themselves partly unverified, see C-ccst-it-3): OneDrive
   « Synchronisation et sauvegarde > Gérer la sauvegarde », Edge « Paramètres et plus », « Confidentialité, recherche
   et services », « Ne rien faire », Activity Monitor « Arrêter » / « Forcer à quitter », Disk Utility « S.O.S. »,
   Finder « Lire les informations », macOS « Moniteurs », « Organiser », « Détecter les moniteurs ». Where unsure, the
   English label is given in parentheses or used alone (Windows RE options, Power & battery timeouts, Safari Manage
   Website Data, Activity Monitor View > All Processes, Hierarchically).
7. **Interpretation**: "Screen & System Audio Recording" is explained as capturing the screen and the Mac's own audio
   output, distinct from the Microphone list (ccstit-4a-mperm-m-camera-mic).
