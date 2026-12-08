# Q-ccst-it-2b: questions for CCST IT Support, hardware domain (2.4.1–2.5.5), EN + FR

Date: 2026-12-08. Files: `content/ccst-it/questions/hardware/ccstit-2b-*.yaml` (42), plus this report.

## Result

- 42 standalone questions. Per objective: 2.4.1: 5, 2.4.2: 5, 2.4.3: 4, 2.4.4: 4, 2.4.5: 4, 2.5.1: 4, 2.5.2: 4, 2.5.3: 4, 2.5.4: 4, 2.5.5: 4.
- Types: single 31, multi 7 (all "Choose two.", 5 options), dragdrop 3, ordering 1. No NOTE sentence.
- Difficulty: 15 easy, 21 medium, 6 hard. Exhibits in 12 questions (lscpu, a motherboard manual excerpt, spec sheets, the Driver tab, Device status, tickets, requirements, BIOS release notes).
- `CERT=ccst-it npx tsx factory/validate.ts --prefix ccstit-2b-` gives 0 problems. `npm run -s content:validate -- --cert ccst-it --prefix ccstit-2b-` gives 0 problems and 0 warnings.
- No stems existed in `content/ccst-it/questions/` for these objectives when I started (only helpdesk 1a/1b were there).

## Pages fetched (2026-12-08) and used as references

- support.microsoft.com: "Error codes in Device Manager in Windows" (codes 1–45, messages and fixes) and "Update drivers through Device Manager in Windows" (Update driver: Search automatically / Browse my computer; Roll Back Driver needs admin; Uninstall device then restart; download from the manufacturer for the Windows version and architecture).
- learn.microsoft.com: "Windows 11 requirements" (updated 2026-07-21), "How emulation works on Arm" (x86 and x64 apps emulated; Prism in 24H2; WOW64; emulation is user mode only, drivers must be Arm64), "BitLocker recovery overview" (firmware upgrade triggers recovery; suspend keeps the drive encrypted; resumes at reboot unless a reboot count is set), "systeminfo", "msinfo32".
- support.apple.com: 116943 (About This Mac: Chip vs Processor), 102527 (Rosetta, Get Info Kind values, macOS 28 limit), 108317 (iMac memory: SO-DIMM, notch, same capacity and speed, memory integrated in 24-inch iMac 2021+), 101640 and 104947 (Mac Pro PCIe slots, drivers, System Extension Blocked and Privacy & Security, Slot 6 compatibility, discharge static then unplug), 102623 (Mac doesn't turn on), 102372 (MagSafe: amber, flashing amber, outlet test with a lamp), 102498 (Magic Mouse: switch green, charge with cable), 102210 (startup beep patterns), 108900 (firmware revive or restore after a power failure).
- www.epa.gov/recycle: "Electronics Donation and Recycling", "Used Lithium-Ion Batteries" (tape terminals or bag, separate collection or household hazardous waste, not in trash or recycling bins).
- csrc.nist.gov: SP 800-88 Rev. 2 (September 2025): title and abstract only.
- man7.org: lscpu(1).
- www.cisco.com: Catalyst 9200 HIG "Switch LEDs" (STAT mode: off = no link or administratively shut down; amber = STP blocked; blinking green = activity); UCS C240 M5 "Maintaining the Server" (M.2 module for either SATA or NVMe M.2 drives; ESD strap; current present at standby).

## Doubts for the reviewer

1. **Hardware basics have no reference on an accepted host.** The `lib/vendors.ts` hosts have no Intel, PCI-SIG, JEDEC or PC-maker page. Seven questions rely on general knowledge I am sure of, with the closest fetched page as reference, which covers the topic only partly: `dd-board-parts`, `m2-nvme-only-slot` (M.2 SATA vs NVMe-only slot), `pcie-x4-in-x16` (a card fits a wider slot), `m-gpu-fit-power` (low-profile case, PSU power connector), `usb-wifi-adapter`, `order-ram-install`, `laptop-sodimm`. The references are Apple Mac Pro/iMac pages and the Cisco UCS guide. A PC hardware source could be added to the vendor list.
2. **Weak references elsewhere.** `dock-no-power` cites Apple "If your Mac doesn't turn on", which covers the same physical checks, but not docks. `bios-release-notes` and `firmware-stable-power` cite Apple's firmware revive page and the BitLocker page for firmware risk. The rules "update firmware only for a reason" and "wrong-model file can damage the device" come from the course, not from a fetched page. The policy is stated in the stem of `bios-release-notes`, so the answer does not depend on it.
3. **Exhibit field names from knowledge, not fetched:** `lscpu` lines (Architecture, CPU(s), Vendor ID, Model name, Thread(s) per core, Core(s) per socket, Socket(s)); the i5-1145G7 has 4 cores and 8 threads. Also the Device Manager Driver tab labels (Driver Provider, Driver Date, Driver Version, Digital Signer), the General tab "Device type / Manufacturer", "Unknown device" under Other devices, and the Settings > About "System type" strings ("64-bit operating system, x64-based processor", "ARM-based processor"). I am confident in all of them, but none is quoted from a fetched page.
4. **French UI labels not verified** on fr-fr pages. The English label is kept in parentheses where it matters, as the course does. The unverified labels are: « Ajouter un matériel d'ancienne génération », « Périphériques par connexion », « Confidentialité et sécurité », « Utilitaire de disque », « ranimer » (Apple FR may say « réactiver » or keep « firmware »). The French texts of the Device Manager messages in `dd-status-codes` and the exhibits are my translations, not the Windows FR strings.
5. **R2 / e-Stewards** are not tested: the EPA page that names them (smm-electronics) is outside the accepted `/recycle/` path. `certified-recycler` says only "certified electronics recycler". Its "independent audit" wording comes from the course.
6. Toner cartridges going back through a manufacturer program (`dd-disposal`) come from the course and general practice. EPA's page says only that manufacturers and retailers offer donation and recycling options.
7. `m-switch-led-off` uses a Catalyst 9200 port LED (2.5.4 "device status indicators"). It involves no IOS CLI, so it stays within the CCST IT scope, but a reviewer may prefer a PC network-adapter LED, for which I found no accepted source.
