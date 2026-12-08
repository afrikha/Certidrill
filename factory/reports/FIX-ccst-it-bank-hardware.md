# FIX-ccst-it-bank-hardware — correction pass, CCST IT Support bank, domain `hardware` (EN + FR)

Date: 2026-12-08. Scope: `content/ccst-it/questions/hardware/**` (105 files). Ids, objectives, types, difficulty and `status: draft` kept. Every English change is made in the French text too.
Checks: `npm run -s content:validate -- --cert ccst-it` → 525 files, 0 problem(s), 0 warning(s) (the 3 quiz problems it reports are in the quizzes, outside this task); `--prefix ccstit-2` → 105 files, 0/0; `factory/validate.ts --prefix ccstit-2` → 0 problem(s).

## Changed files

- `ccstit-2a-mac-ifconfig-ether.yaml`: the macOS `ifconfig` exhibit had no source (Q-ccst-it-2a doubt 1). Rewritten so nothing depends on it: the user reads the Ethernet MAC address in System Settings > Network > (service) > Details > Hardware, in the MAC address field. French labels come from the French page: Réglages Système > Réseau > Détails > Matériel, Adresse MAC. Sources: https://support.apple.com/guide/mac-help/change-hardware-settings-on-mac-mchlp2505/mac and https://support.apple.com/fr-fr/guide/mac-help/mchlp2505/mac
- `ccstit-2a-dd-mac-tools.yaml`: target t3 and the explanation no longer describe the `ifconfig` output lines (`ether`/`inet`/`inet6`, en0). They now say only what the exam topics state: `ifconfig` is the macOS command-line tool that shows network interfaces and their addresses. Source: the official topic 2.2.3 (`content/ccst-it/objectives.yaml`).
- `ccstit-2a-dd-hazard-measure.yaml`: t3 (CO2 on an energized monitor) repeated the decision of `ccstit-2a-fire-class-c`. It now asks about a paper fire in a wastebasket: a water extinguisher (class A), with CO2 (classes B and C) as the distractor. Source: https://www.osha.gov/etools/evacuation-plans-procedures/emergency-standards/portable-extinguishers/about
- `ccstit-2a-dd-video-connectors.yaml`: t1 ("only analog video" → VGA) repeated `ccstit-2a-port-vga-analog`. t1 is now the analog-only DVI type, and the new item DVI-A is the answer; VGA becomes a distractor, with its own explanation. Source: https://support.microsoft.com/en-us/topic/35c3aed4-f6c3-2767-d028-2c8ddbd2ee29
- `ccstit-2a-m-port-iphone-usb3.yaml`: the explanation called the user "the photographer", but the ticket says Communications. It now says "the user". Source: https://support.apple.com/en-us/105099
- `ccstit-2b-dd-board-parts.yaml`: this question had no PC hardware source (Q-ccst-it-2b doubt 1). The targets are now facts the Cisco server guides state:
  - a graphics card goes in a PCIe slot (double-wide GPUs need x16);
  - an M.2 slot holds a SATA or NVMe SSD;
  - the processor goes in the CPU socket;
  - memory goes in the DIMM slots.
  SATA port and firmware chip are now distractors with explanations. The Mac Pro reference is replaced. Sources: https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/c/hw/C240M5/install/C240M5/C240M5_chapter_010.html and https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/c/hw/c240m6/install/b-c240-m6-install-guide/m-gpu-installation.html
- `ccstit-2b-pcie-x4-in-x16.yaml`: no accepted page states that "a card fits a slot of its own width or wider" (the Mac Pro 2019 page does not). The supported card widths are now in a motherboard-manual exhibit (en + fr), so the answer depends only on the exhibit. Reference kept: https://support.apple.com/en-us/101640 (it shows that a slot's size and its lanes differ).
- `ccstit-2b-m-gpu-fit-power.yaml`: the claim "checked in this order" had no source and is gone. The Mac Pro 2023 reference is replaced by the Cisco GPU installation page: GPUs, power cables, full-height double-wide, power planning, drivers. https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/c/hw/c240m6/install/b-c240-m6-install-guide/m-gpu-installation.html
- `ccstit-2b-laptop-sodimm.yaml`: the explanation and the option explanations no longer rely on "each DDR generation has its notch in a different place", which had no source. They now rest on the type the service manual gives in the stem. Reference kept: https://support.apple.com/en-us/108317
- `ccstit-2b-order-ram-install.yaml`: the step "until both latches click" now reads "use the slot's alignment feature and push it down evenly until it is fully seated" (Cisco wording). The check step moved from Task Manager to Settings > System > About (installed RAM). The iMac reference is replaced by the Windows page. Sources: https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/c/hw/C240M5/install/C240M5/C240M5_chapter_010.html and https://support.microsoft.com/en-us/windows/find-information-about-your-windows-device-a66d52c8-3323-44fd-8f34-a9497bb935e1
- `ccstit-2b-m-firmware-risks.yaml`: correct option d ("a firmware file for another model can damage the device") came from the course, not from a fetched page. It is replaced by a sourced risk: on a BitLocker-protected PC, a UEFI update can trigger a recovery-key prompt. The explanation and a second reference are added. Source: https://learn.microsoft.com/en-us/windows/security/operating-system-security/data-protection/bitlocker/recovery-overview
- `ccstit-2b-imac-beep-after-ram.yaml`: the ticket said the new modules went "in the two empty slots", so the original memory would still be detected. That contradicts the "no memory detected" beep. The ticket now says the two 4 GB modules were replaced and that no other module is installed. Source: https://support.apple.com/en-us/102210
- `ccstit-2b-certified-recycler.yaml`: "checked by an independent audit" and "hazardous materials" are not on the cited EPA page (the certified-recyclers page is outside the accepted `/recycle/` path). The explanation now uses what the page says: valuable materials, resource conservation, pollution avoided. Source: https://www.epa.gov/recycle/electronics-donation-and-recycling
- `ccstit-2b-m-switch-led-off.yaml`: reference title completed ("… - Switch LEDs [Cisco Catalyst 9200 Series Switches]"). The STAT "off" meaning was checked again. Source: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9200/hardware/install/b-c9200-hig/leds.html
- `ccstit-2b-m2-nvme-only-slot.yaml`: reference title completed ("… - Maintaining the Server [Cisco UCS C-Series Rack Servers]"). The answer comes from the exhibit; the Cisco page confirms that M.2 drives can be SATA or NVMe. Source: the C240 M5 URL above.

## Not confirmed / left as is

1. **French Windows labels.** The fr-fr page "Rechercher des informations sur votre appareil Windows" says « Système > À propos » and « Spécifications Windows ». The bank says « Système > Informations système (About) » and « Spécifications de Windows ». That page is visibly machine-translated (« votre case activée »), so I did not take it as proof of the Windows 11 UI. The labels are unchanged: the English label stays in parentheses wherever it decides the answer. Same for the other unverified French UI labels listed in the Q-ccst-it-2a and Q-ccst-it-2b reports:
   - macOS: Informations, Partage, Pression de la mémoire, Rapports de plantage;
   - Device Manager: « Ajouter un matériel d'ancienne génération », « Périphériques par connexion »;
   - « ranimer » (Apple firmware revive);
   - the French Device Manager status messages.
2. **Exhibit layouts from knowledge, not from a fetched page** (the answers rest on values, not on the layout):
   - Windows `ipconfig` / `ipconfig /all` (in `2a-info-mac-ipconfig` and `2a-m-info-ipv6`);
   - `lscpu` field names;
   - the Driver tab labels;
   - "System type" strings;
   - the `systeminfo` Processor(s) line (`2b-cmd-processor-ram`);
   - BaseBoard fields in System Summary (`2b-msinfo-board`).
3. **Weak references kept** (the answer follows from the stem's constraints):
   - `2b-usb-wifi-adapter` (Mac Pro 2023 page);
   - `2b-dock-no-power` (If your Mac doesn't turn on);
   - `2b-bios-release-notes` and `2b-firmware-stable-power` (Apple firmware revive);
   - toner cartridges through a manufacturer program in `2b-dd-disposal` (EPA says only that manufacturers and retailers offer options).
   No accepted host has a PC-hardware page (Intel, PCI-SIG, JEDEC, PC makers). Adding one to `lib/vendors.ts` would let these be sourced.
4. **Overlaps left.** Some drag-and-drop targets overlap singles of the same batch, because matching tools to tasks hits each tool:
   - `2a-dd-win-tools`: Task Manager and Event Viewer;
   - `2a-dd-mac-tools`: Activity Monitor and Console;
   - `2a-dd-hazard-measure` t4 (jewelry) and `2a-remove-jewelry`.
   I found no other sourced safety measure to swap in (lifting technique has no accepted source).
5. **USB-B and Micro USB are still untested** in 2.3.1. No accepted page was fetched for them.
6. **Course, outside this scope:** chapter 21 says "On a Mac, the command is `ifconfig`, not `ipconfig`" (Q-ccst-it-2a doubt 2). No accepted page could confirm macOS `ipconfig`, and no question here depends on it. The QZ-ccst-it-23 PC-hardware facts belong to the quiz/course FIX tasks.
