# QZ-ccst-it-41-windows — report

File: `content/ccst-it/quizzes/41-windows.yaml`, 10 questions en+fr (6 single, 2 multi, 1 dragdrop, 1 ordering). `npx tsx factory/check-quiz.ts ccst-it 41-windows`: 0 problem(s), 0 warning(s).

| Pos. | Objective | Type | Decision tested |
|---|---|---|---|
| 1 | 4.1.9 | single | Filter keys for accidental repeated keystrokes |
| 2 | 4.1.1 | single | External monitor brightness: the monitor's buttons |
| 3 | 4.1.6 | single | Files On-Demand: Always keep on this device before an offline trip |
| 4 | 4.1.5 | single | Save work before ending a task (End task does not save) |
| 5 | 4.1.4 | single | Edge: clear cookies and cache each time the browser closes |
| 6 | 4.1.8 | dragdrop | powercfg /requests, /lastwake, /availablesleepstates, /batteryreport (/energy is the distractor) |
| 7 | 4.1.3 | single | No Update Options in File > Account = updates managed by the organization: escalate |
| 8 | 4.1.2 | ordering | Microsoft's help desk recovery process: verify, note name and key ID, locate, give |
| 9 | 4.1.7 | multi | Problem gone in safe mode + timeline: driver and startup app |
| 10 | 4.1.6 | multi | Personal account without Microsoft 365: recycle bin (30 days) + version history; no Restore your OneDrive |

No mock-exam decision is repeated (the mock has no powercfg question, no Files On-Demand question and no managed Office update question).

## Pages fetched (2026-12-08)
powercfg command-line options (Learn); Windows keyboard shortcuts for accessibility; Keyboard shortcuts in Windows; Make your mouse, keyboard, and other input devices easier to use; Change display brightness and color in Windows; Save disk space with OneDrive Files On-Demand for Windows; Microsoft Edge, browsing data, and privacy; View and delete browser history in Microsoft Edge (not cited, see below); Tips to improve PC performance in Windows; Windows startup settings; Find your BitLocker recovery key; BitLocker recovery process (Learn); How to update Microsoft 365 or Office for Windows; Restore your OneDrive; Restore files deleted from your OneDrive; Restore a previous version of a file stored in OneDrive; Windows recovery environment.

## Doubts and unverified points
- Q4: "End task closes the app without saving" comes from the chapter. The cited support page only says to close apps from the Processes tab, and does not name End task or say that unsaved work is lost.
- Q6: I did not check whether the `/energy` report also shows battery capacity or supported sleep states. The targets say "over time" and "why others are unavailable" so that only the dedicated commands fit.
- Q8 follows the Learn help desk template, which puts a root-cause step ("Before giving the user the recovery password, information should be gathered...") between locating and giving the password. That step is left out of the actions so the order is the same as in the chapter. The template also has a final step, rotating the recovery password, which the chapter does not teach. That step is left out too.
- The cited support.microsoft.com `/en-us/windows/<guid>` URLs (the same ones the mock exam uses) now redirect to `/en-us/accessibility/windows/...` or `/en-us/windows/experience/...`. They still resolve.

## Chapter `41-windows` points to fix (FIX-ccst-it-course)
- Browser cache section: "If sync is on, clearing in Edge applies to every device signed in with the same profile" is too broad. The Edge page says "Items that are synced will be cleared across all synced devices", and cached images and files are not a synced item. Also, that page is under `support.microsoft.com/en-us/edge/`, which `lib/vendors.ts` does not accept, so no question uses it.
- BitLocker section: the chapter says to give the key first and then find out why recovery happened. Microsoft's help desk template does the root-cause step before giving the password. The template's self-service portal is `https://myaccount.microsoft.com` (Devices > View BitLocker Keys). The chapter's `aka.ms/aadrecoverykey` was not checked.
- Updates section: it could add that File > Account showing only About, with no Update Options, means the organization manages Office updates. That is on the Office update page.
