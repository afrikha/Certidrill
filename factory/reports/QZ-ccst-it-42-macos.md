# QZ-ccst-it-42-macos: report

File: `content/ccst-it/quizzes/42-macos.yaml`, 10 questions in English and French. `npx tsx factory/check-quiz.ts ccst-it 42-macos` gives 0 problem(s) and 0 warning(s), before and after the reread.

## Layout

| Pos. | Objective | Type | Diff. | Decision tested |
|---|---|---|---|---|
| 1 | 4.2.6 | single | 1 | frozen app, Command-Q has no effect: Option-Command-Esc opens Force Quit |
| 2 | 4.2.9 | single | 1 | one-handed user cannot hold modifier keys: Sticky Keys (not Slow Keys or Full Keyboard Access) |
| 3 | 4.2.5 | single | 2 | Mac sends to a visitor's iPhone set to Contacts Only: change the receiving device (Everyone for 10 Minutes), not the Mac |
| 4 | 4.2.1 | single | 2 | projector shows only the wallpaper (extended desktop): Use as, mirroring; moving the menu bar is the trap |
| 5 | 4.2.8 | single | 2 | display-off delay on power adapter is in Lock Screen, not Battery or Displays |
| 6 | 4.2.2 | single, exhibit | 3 | remote support tool shows the screen but cannot control it: Accessibility list (screen recording already works) |
| 7 | 4.2.4 | multi (2 of 5) | 3 | what Clear History removes: recent searches yes; downloaded files stay on a shared Mac |
| 8 | 4.2.1 | dragdrop (4 targets, 5 items) | 3 | Automatically adjust brightness vs True Tone vs Night Shift, Rotation, Resolution |
| 9 | 4.2.3 | ordering (4 of 6) | 3 | First Aid order: Show All Devices, volumes, container, then device |
| 10 | 4.2.7 | multi (2 of 5), exhibit | 3 | Time Machine retention: hourly (24 h) vs daily (one month), so a 14:00 version from three weeks ago may be gone |

Positions 6 to 10 use multi, dragdrop and ordering. The chapter has 9 objectives, so 4.2.1 is tested twice (questions 4 and 8).

## Overlap with the mock exam (27 questions on 4.2.x read first)

- **Question 3** is near `ccstit-4a-airdrop-contacts-only`. Both turn on Contacts Only. Here the receiver is an iPhone and the Mac's own setting is the distractor; the answer is the iPhone's Everyone for 10 Minutes.
- **Question 4** has the same setup as `ccstit-4a-mdisp-menu-bar` (extended desktop), but the decision is mirroring. The bank's answer (drag the menu bar) is the distractor here.
- **Question 10** reuses the Time Machine schedule from `ccstit-4b-m-icloud-vs-time-machine`, as a calculation on two dates rather than a comparison with iCloud.

## Facts not taught by the chapter (verified on Apple pages)

- **Question 7:** the decisive fact is that downloaded files are not removed by Clear History. The chapter only says that history, recent searches and "related data" are removed. A sentence in chapter 42's browser-cache section would cover it.
- **Question 3, explanation only:** after 10 minutes, Everyone for 10 Minutes goes back to Contacts Only, or to Receiving Off when the iPhone is not signed in.
- **Question 2:** the distractors Slow Keys and Full Keyboard Access are not in the chapter.

## Possible chapter fixes (not edited)

- **4.2.3:** the chapter says to run First Aid "starting with the last volume". The current Apple page (Repair a storage device) has no "last volume": it says each volume, then each container, then the storage device.
- **4.2.1:** neither Apple page I fetched names the mirroring entry of the Use as menu. The quiz says "set Use as to mirror the built-in display" and does not quote a label.
- **4.2.4:** the Clear History page does not say whether cookies or the cache are removed. The chapter's "related data" is fine, but nothing stronger should be written.

## French labels not checked on fr-fr pages

- From the chapter: Moniteurs, Utiliser comme, Organiser, Détecter les moniteurs, Écran verrouillé, Mode d'énergie (Économie d'énergie, Automatique, Performance), S.O.S., Supprimés récemment, Tout le monde pendant 10 minutes, Centre de contrôle, Forcer à quitter, Touches rémanentes.
- Mine: « Touches lentes (Slow Keys) » and « Accès complet au clavier (Full Keyboard Access) ». For these, and for the Lock Screen setting, the English label is kept in parentheses.

## Sources (fetched 2026-12-08)

All are support.apple.com:
- Displays settings on Mac
- Extend or mirror your Mac desktop across multiple displays
- Allow accessibility apps to access your Mac
- Clear your browsing history in Safari on Mac
- File system formats available in Disk Utility on Mac (not cited)
- Repair a storage device in Disk Utility on Mac
- Use AirDrop to send items to nearby Apple devices
- How to use AirDrop on your iPhone or iPad
- Restore items backed up with Time Machine on Mac
- Back up your Mac with Time Machine
- How to force an app to quit on Mac
- Change Lock Screen settings on Mac
- Quickly turn accessibility features on or off on Mac (not cited)
- Change Keyboard settings for accessibility on Mac

I also ran one web search, to find the Sticky Keys page.
