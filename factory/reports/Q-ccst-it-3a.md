# Q-ccst-it-3a — questions CCST IT, domain `connectivity`, objectives 3.1.1–3.2.1

70 files `content/ccst-it/questions/connectivity/ccstit-3a-*.yaml`, all `draft`, en + fr.
Validators: `CERT=ccst-it npx tsx factory/validate.ts --prefix ccstit-3a-` → `70 files, 0 problem(s)`; `npm run -s content:validate -- --cert ccst-it --prefix ccstit-3a-` → `0 problem(s), 0 warning(s)`.

- Per objective: 3.1.1 to 3.1.7 = 5 each; 3.2.1 = 35 (printing 10, scanning/fax 4, audio 4, camera 5, drives 2, keyboard/mouse 4, touch panel/Desk Pro 4, tool locations 1, plus 1 Desk Pro port dragdrop).
- Types: single 51, multi 12, dragdrop 5, ordering 2 (as requested).
- Difficulty: 24 easy (34 %), 35 medium (50 %), 11 hard (16 %).
- Exhibits: 20 questions (about 29 %).
- Single answers rotated (about 13/13/12/13 over a–d); every wrong option has an explanation; option lengths rebalanced so that no correct option is more than 1.3 × the longest distractor (en and fr).
- Multi/dragdrop: no scoring sentence (Cisco all-or-nothing); multi stems end with "(Choose two.)" / « (Choisissez deux réponses.) ».

## Sources fetched (2026-12)

Microsoft Learn: gpupdate; understand security groups; manage user accounts in Windows Server (ADUC); Entra authentication methods overview; number matching; reset a user's password (Entra); SSPR how it works; group membership changes not updating over some VPN connections; access denied on SMB file share; cannot access shared folder in File Explorer.
Microsoft Support: file sharing over a network; OneDrive Files On-Demand; print job stuck in queue; offline printer; paper jam; poor print quality; install and use a scanner; Windows fax driver for Internet Fax; fix sound; fix microphone; camera doesn't work; Surface mouse/keyboard troubleshooting (topic 5afe478d…); safely remove hardware.
AWS: IAM user groups; root user; Mountpoint for Amazon S3. Google Drive for desktop (stream/mirror). Box Drive (verification only). Delinea Server Suite command table (adgpupdate, adinfo, adflush). Apple: Mac can't save to external drive (101830); add and manage printers on Mac. Webex: Desk Pro G2 get started; laptop with the device as a web camera; wired touch redirect.

## Doubts and deviations

1. **Course chapter 32 discrepancy (FIX needed):** the chapter says to tap Disconnect on the Desk Pro after a laptop USB-C call. The Webex page says the Disconnect / Do Not Disturb issue applies only to devices without USB-C support; Desk Pro has full USB-C support. The question ccstit-3a-desk-usb-camera-facts uses the page (the Disconnect statement is a distractor).
2. **French UI labels not checked on fr-fr pages** (English pages only were fetched): OneDrive « Toujours conserver sur cet appareil » / « Libérer de l'espace »; « Services d'impression et de numérisation de document »; « Retirer le périphérique en toute sécurité et éjecter le média »; « Ignorer les propriétaires sur ce volume »; Windows privacy toggles (« Autoriser les applications de bureau à accéder au microphone »); « Afficher plus »; share permission « Modifier » vs NTFS « Modification ». ADUC checkboxes and Google Drive stream/mirror and Windows Fax and Scan kept in English, with a French gloss where useful.
3. **net use:** the windows-commands `net use` page is only under previous-versions (not an accepted path); it was used for verification only and questions cite the troubleshoot "Cannot access shared folder" page, which shows the syntax.
4. **Share vs NTFS "most restrictive wins":** no accepted official page found; ccstit-3a-perm-share-read-ntfs-modify relies on "verify that both share and NTFS permissions grant access" (access-denied SMB page). Review.
5. **Left out for lack of an accepted source:** fax outside-line prefix and phone-line details, toner seal removal, direction to pull a paper jam, hybrid (on-premises + cloud) group management for 3.1.1.
6. **Terminology:** AWS IAM policies called « stratégie (policy) » as in the course, not AWS's « politique ».
7. **gpo-target-computer-only:** generic "changed setting under User Configuration" rather than a wallpaper policy, because some user settings (wallpaper) may need a sign-out.
8. Windows Remote Assistance not used (not in the objective scope).
