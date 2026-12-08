# QZ-ccst-it-24-hardware-issues — report

File: `content/ccst-it/quizzes/24-hardware-issues.yaml`. It has 10 questions in English and French, all `status: draft`. `npx tsx factory/check-quiz.ts ccst-it 24-hardware-issues` gives 0 problems and 0 warnings, both before and after the reread.

## Layout

| # | Objective | Difficulty | Type | Decision tested |
|---|---|---|---|---|
| 01 | 2.5.1 | 1 | single | "No signal" with both devices powered after cleaning: check the video cable at both ends |
| 02 | 2.5.2 | 1 | single | Windows 11 upgrade blocked by TPM 1.2 (exhibit) |
| 03 | 2.5.3 | 2 | single | Code 3 with memory at 96 %: close applications first |
| 04 | 2.5.4 | 2 | single | Airplane mode key light lit, colleagues connect: turn off Airplane mode |
| 05 | 2.5.5 | 2 | single | BitLocker recovery after an unsuspended BIOS update: verify identity, give the Entra ID recovery password |
| 06 | 2.5.4 | 3 | dragdrop | Catalyst 9200 port LEDs in STAT mode; PoE-mode meanings as distractors (exhibit: documentation excerpt) |
| 07 | 2.5.5 | 3 | ordering | Firmware update: download for the exact model, suspend BitLocker, run on AC power, verify the fix and that protection resumed |
| 08 | 2.5.3 | 3 | single | Code 28 on the PC's only network card: get the driver on another computer, use Browse my computer for drivers |
| 09 | 2.5.2 | 3 | multi (2 of 5) | Windows 11 on Arm: x64 and x86 apps are emulated, x64 drivers (kernel-mode VPN driver, scanner driver) are not |
| 10 | 2.5.2 | 3 | multi (2 of 5) | Five computers against an app's requirements: Arm emulation, exact 8 GB minimum, disk space, and Rosetta, which does not run Windows apps |

Every objective is tested at least once. 2.5.1 is tested once, at position 1. Positions 6 to 10 use dragdrop, ordering and multi.

I read the 20 mock-exam questions on 2.5.1–2.5.5 (`content/ccst-it/questions/hardware/ccstit-2b-*`) first. The overlaps and how each question differs:

- **Q05.** The mock question `bitlocker-suspend` asks what to do before an update. Q05 handles the recovery screen after one.
- **Q07.** The mock questions `firmware-stable-power` and `bitlocker-suspend` each test one fact. Q07 puts the whole procedure in order.
- **Q08.** The mock question `code-28-new-card` accepts Windows Update or the manufacturer. In Q08, Windows Update is the trap because the PC has no network.
- **Q06.** The mock question `m-switch-led-off` tests only the unlit LED. Q06 tests the mode trap: the same colors mean something else in PoE mode.
- **Q09 and Q10.** The mock question `arm-x64-app` tests one x64 app without a driver. Q09 tests the driver limit and Q10 combines several requirements.

## Sources fetched (and cited)

- **Microsoft Support:**
  - Error codes in Device Manager in Windows
  - Update drivers through Device Manager in Windows
  - Troubleshoot external monitor connections in Windows
  - Fix Wi-Fi connection issues in Windows
  - Essential Network Settings and Tasks in Windows
- **Microsoft Learn:** Windows 11 requirements; BitLocker recovery overview; How emulation works on Arm.
- **Apple:** Using Intel-based apps on a Mac with Apple silicon (support.apple.com/en-us/102527).
- **Cisco:** Catalyst 9200 Hardware Installation Guide, Switch LEDs.

## Doubts and unverified points

- **French UI labels.** I did not check them on fr-fr pages:
  - « Mettre à jour le pilote », « Activer le périphérique », « Version précédente du pilote », « Mode Avion ».
  - "Browse my computer for drivers" is left in English with a French gloss.
  - Q04: the French wording of the taskbar icons (« icône réseau, volume ou batterie »).
- **Q04: the airplane mode key light.** The light on the key is vendor-specific. The stem presents it as an observed fact, and the answer rests on Microsoft's "make sure Airplane mode is off" step. No page states what a given laptop's light means.
- **Q06: what the exhibit quotes.** The documentation excerpt is a shortened paraphrase of Cisco's table. The STAT-mode texts are close to Cisco's wording. The PoE-mode texts are condensed: Cisco says power is off "due to a fault or a software-set limit".
- **Q01: the monitor's input source.** The Microsoft monitor page covers the cable, docks, other ports and drivers, but not the input source. I kept the input source out of the options so that the answer rests on the fetched page.
- **Q07: the "read its instructions" step.** It comes from the chapter's good practice, not from a fetched page. The BitLocker page supports "suspend, then protection resumes automatically at reboot".

## Where the chapter is imprecise (for FIX-ccst-it-course, not edited)

- **Airplane mode.** Section "Device status indicators" says "a laptop in airplane mode has no Wi-Fi". Microsoft's "Essential Network Settings and Tasks" page says something different: airplane mode remembers whether Wi-Fi or Bluetooth was turned on during the last airplane-mode session. So Wi-Fi can be on while airplane mode is on. Suggested wording: "turns off all wireless radios (Wi-Fi can be turned back on while it is on)".
- **Code 28.** The chapter's fix is "Uninstall the device and scan for hardware changes, or install the driver". Microsoft's page gives "uninstall, then Scan for hardware changes; you may need the driver from the vendor's website". The chapter is consistent with that.
- **Code 43.** The chapter says "Reinstall the driver". Microsoft lists "check the hardware documentation or contact the manufacturer" first, and "uninstall the device and scan for hardware changes" second. This is minor.
