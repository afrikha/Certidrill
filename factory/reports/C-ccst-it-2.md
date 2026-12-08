# C-ccst-it-2 — course chapters 23, 24, 31, 32 (CCST IT Support), EN + FR

Date: 2026-12-08. Files written: `content/ccst-it/course/chapters/{23-desktop-components,24-hardware-issues,31-resource-access,32-peripherals}.{en,fr}.md`, this report.

## Result

- 4 chapters × 2 languages; objectives covered: 2.4.1–2.4.5, 2.5.1–2.5.5, 3.1.1–3.1.7, 3.2.1 (3.2.1 on all 7 sections of chapter 32).
- `npx tsx factory/check-cert.ts ccst-it 23-desktop-components 24-hardware-issues 31-resource-access 32-peripherals`: 0 problems for these chapters.
- `npm run -s content:validate -- --cert ccst-it --course --chapters ...`: 0 problem(s).
- English length (wc, markup included): about 1,900 / 1,900 / 2,300 / 1,900 words, in line with the sibling CCST chapters (above the 600–1,200 "fundamentals" guide because of 5–7 objectives per chapter).
- No links in the chapters (none required); `course.yaml` references left untouched (not my file).

## Facts verified (WebFetch, 2026-12-08)

- gpupdate syntax, every option and the /wait default 600 s (learn.microsoft.com windows-commands/gpupdate).
- adgpupdate: Delinea Server Suite command table ("retrieve group policies from the AD domain controller and apply ... to the local computer and current user immediately") and Delinea PCS troubleshooting page (`adgpupdate`, `adgpupdate --target Computer|User`). The Server Suite page found first returned 404; the --target syntax comes from the Privilege Control for Servers page.
- Device Manager error codes 1–45 and the "Device status" location (support.microsoft.com "Error codes in Device Manager in Windows"); Update driver / Roll Back Driver (admin rights) / Uninstall device (support.microsoft.com "Update drivers through Device Manager"); yellow exclamation point (learn "Using Device Manager"); Scan for hardware changes, roll back unavailable -> uninstall (support.microsoft.com camera page); Get-PnpDevice -Status values and -PresentOnly (learn).
- Windows 11 minimum hardware (learn "Windows 11 requirements", updated 2026-07-21); Windows on Arm emulation, Prism since 24H2, drivers must be Arm64 (learn "How emulation works on Arm").
- Rosetta, Get Info Kind values, and Apple's statement that from macOS 28 Rosetta only supports some older Intel-framework games (support.apple.com 102527); About This Mac Chip vs Processor (support.apple.com 116943).
- AD security vs distribution groups and scopes (learn "Active Directory security groups"); ADUC Reset Password dialog labels, Member Of tab (learn "Manage user accounts with ADUC"); group change needs sign-out/sign-in, whoami /groups, gpresult /r (learn troubleshoot "Group membership changes do not update over some VPN connections"); whoami parameters (learn).
- Entra: authentication methods table and phishing-resistant list; number matching enabled for all Authenticator push; reset password needs at least Password Administrator, temp password, writeback for synced users; group types and Exchange-managed distribution lists (learn.microsoft.com/entra pages).
- net use syntax and /persistent (learn previous-versions net use page); Map network drive steps in Windows 11 (support.microsoft.com "File sharing over a network in Windows").
- Share vs file-level permissions "most restrictive applies", Deny over Allow (learn Azure Files ACL page, same Windows model).
- AWS IAM root user, user groups not nested (docs.aws.amazon.com IAM); Mountpoint for Amazon S3: Linux only, cannot modify existing files, `mount-s3` / `umount` (docs.aws.amazon.com S3).
- Google Drive for desktop streaming vs mirroring (support.google.com/drive).
- Print queue procedure, Print Spooler, spool folder path, 60-second printer power cycle (support.microsoft.com "Fix print job stuck in queue errors"); macOS Add Printer by IP and protocols, AirPrint (support.apple.com guide).
- Camera privacy settings and switches (support.microsoft.com "Camera doesn't work in Windows").
- Desk Pro G2 ports, USB-C 80 W, HDMI In (help.webex.com "Get started with your Cisco Desk Pro G2"); use as web camera, Disconnect / Do Not Disturb (help.webex.com "Call from laptop using your Cisco device as a web camera"); HDMI auto-share unless PresentationSelection Manual (search summary of help.webex.com).
- EPA: delete data, remove batteries, Li-ion not in household bins (epa.gov/recycle); R2 and e-Stewards (epa.gov/smm-electronics page, a path not in vendors.ts — not linked).
- NIST SP 800-88 Rev. 2 final, September 2025 (csrc.nist.gov); I did not verify that Rev. 2 keeps the Clear/Purge/Destroy categories, so the chapter names only the publication.
- BitLocker: firmware upgrades trigger recovery, suspend before planned firmware updates, auto-resume after reboot (learn "BitLocker recovery overview").

## Doubts and points not fetched (general hardware knowledge, kept because certain)

- Hardware basics not fetched from a vendor page (no Intel/JEDEC/PCI-SIG host in vendors.ts): DIMM vs SO-DIMM, DDR4/DDR5 keyed differently, M.2 2280 naming, M.2 SATA vs NVMe, PCIe card in wider slot and generations backward compatible, ATX/microATX/Mini-ITX. No pin counts or speeds were given to limit risk.
- Firmware "dangers" (power loss can leave the device unbootable, wrong-model file) are general practice, not quoted from an official page.
- Windows UI paths not fetched: Settings > System > About "System type", Task Manager Performance (CPU, Memory, GPU), msinfo32 "BaseBoard" label, Disk Management `diskmgmt.msc`, Sharing > Advanced Sharing > Permissions, Advanced > Effective Access (only Microsoft Q&A answers), "Use printer offline", Windows Fax and Scan, Sound settings paths, macOS Finder Go > Connect to Server (smb://), System Settings Privacy & Security / Sound / Bluetooth / General > Storage.
- `uname -m` values (x86_64, arm64, aarch64), `lscpu`, `Get-CimInstance Win32_Processor/Win32_BaseBoard` property names: from knowledge, not fetched.
- French UI labels checked on fr-fr pages: Gestionnaire de périphériques, Mettre à jour le pilote, Version précédente du pilote (Roll Back Driver), Désinstaller l'appareil, Ouvrir la file d'attente d'impression, Spouleur d'impression. Not checked (English kept in parentheses where it matters): « Paramètres > Système > Informations système » for Settings > System > About (collides with the French name of msinfo32, « Informations système »: a reviewer should confirm the Windows 11 French label), « Bluetooth et appareils », « Imprimantes et scanners », « Connecter un lecteur réseau », « Se reconnecter lors de la connexion », ADUC checkbox labels in French, « Administrateur de mots de passe », « Accès effectif », Réglages Système labels, « Télécopie et numérisation Windows ».
- Webex Desk Pro: the profile says the first Desk Pro is end-of-sale (architect's search summary); the chapter only says "now sold as Cisco Desk Pro, followed by Desk Pro G2" and does not state the end-of-sale date.
- Toner: a sentence about not vacuuming toner with an ordinary vacuum was removed (not verified).
- Glossary: the brief asks for straight apostrophes in French while `content/glossary.yaml` typography notes describe Microsoft's curly apostrophe; I followed the brief (straight), like the sibling ccst-it chapters.
