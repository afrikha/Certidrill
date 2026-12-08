# Q-ccst-it-4c: report

54 standalone questions in `content/ccst-it/questions/software/`, prefix `ccstit-4c-`, in English and French, all `status: draft`.

- Objectives: 4.4.2 has 11, 4.4.3 has 11, 4.5.1 has 16, 4.5.2 has 16.
- Types: single 39, multi 9 ("Choose two."), dragdrop 4, ordering 2. All are all or nothing, with no NOTE sentence.
- Difficulty: 18 easy (33 %), 28 medium (52 %), 8 hard (15 %).
- Exhibits: 18 questions (`text` blocks). They show tickets, ticket notes, host resources, a service description, grouped incident reports, an email, an Outlook status bar, an Outbox, a Run command, a macOS message, OneDrive status and icons, and Windows microphone settings.
- Correct single answers: a 9, b 10, c 11, d 9. I checked option lengths and rebalanced the 15 questions where the correct option was clearly longer than the distractors.
- Checks: `CERT=ccst-it npx tsx factory/validate.ts --prefix ccstit-4c-` reports 0 problem(s). `npm run content:validate -- --cert ccst-it --prefix ccstit-4c-` reports 0 problem(s) and 0 warning(s).
- Before writing, I checked `content/ccst-it/questions/`. It held no question on 4.4–4.5, only helpdesk, hardware and connectivity questions (`1a`, `1b`, `2b`, `3a`, `3b`). Batches 4a and 4b cover other objectives.

## Sources fetched (2026-12-08)

**Virtualization (4.4.2)**
- NIST SP 800-125, *Guide to Security for Full Virtualization Technologies*. The PDF was extracted locally with `pdftotext`. It covers:
  - bare metal vs hosted virtualization;
  - definitions of guest, host, hypervisor and image;
  - disk image files;
  - bridged, NAT and host-only networking;
  - snapshots (state at capture time, later changes not included).
- Cisco IOS XRv 9000 appendix: type 1 is native or bare metal; type 2 is hosted (examples given: VMware Fusion, VMware Player, VirtualBox).
- Cisco Expressway "Hypervisors Used" (PDF, extracted locally): ESXi is a type-1 hypervisor that runs directly on bare-metal hardware.
- Microsoft Support, "Enable Virtualization on Windows": Intel VT-x and AMD-V, and how to reach UEFI from Settings > System > Recovery.

**Cloud models (4.4.3)**
- NIST SP 800-145 (PDF, extracted locally): the exact SaaS, PaaS and IaaS definitions (who manages or controls what), and the four deployment models.

**Untrusted and unknown sources (4.5.1)**
- Microsoft Learn: Microsoft Defender SmartScreen. Reputation checks; no protection for files on internal network shares (UNC/SMB).
- Microsoft Learn: User Account Control.
- Microsoft Learn: Windows Sandbox, and Install Windows Sandbox. Covers the supported editions, that the sandbox is disposable, that networking is on by default, and the prerequisites.
- Microsoft Support: Smart App Control FAQ. Unsigned apps are blocked; there is no per-app bypass; the developer should sign the app.
- Apple Support, "Safely open apps on your Mac": Gatekeeper, "Allow apps downloaded from", "Open Anyway", and the message "Apple cannot check … for malicious software" with "Move to Trash" and "Done".
- Google Play Help: Play Protect.
- Microsoft Learn: Intune Company Portal for Windows. Covers optional vs required apps, requesting an app through Help & support, and "install only one version of Office".

**Email, collaboration and productivity apps (4.5.2)**
- Microsoft Support, Outlook:
  - "I can't send or receive messages in Outlook": Work Offline, attachments over 20 MB blocking the Outbox, full storage, changed password, Inbox Repair Tool.
  - "Outlook for Windows not responding…": the classic Outlook order, the "don't choose Remove" warning, and the steps for new Outlook (Task Manager, Microsoft Store).
- Microsoft Support, Office: "Repair an Office application" (Installed apps > Modify, Quick Repair vs Online Repair, the whole suite is repaired).
- Microsoft Support, Windows: "Windows camera, microphone, and privacy". Desktop apps cannot be individually toggled.
- Microsoft Support, OneDrive: "What do the OneDrive icons mean?" and "Fix OneDrive sync problems".
- Webex Help: "Webex App | Change your audio settings".

## Doubts and points for the orchestrator

1. **Reference paths that may need adding to `lib/vendors.ts`.** `content:validate` reported no warning, but `docsPaths` for these hosts does not list:
   - `support.microsoft.com/en-us/outlook/`: Outlook support pages now live there, and `/en-us/office/` returns 404 for them. It is used by 8 questions.
   - `support.google.com/googleplay/`: the Play Protect article is only on Google Play Help. It is used by `app-android-play-protect`.

   Please add both paths, or tell me to change the references.
2. **French UI labels not checked on French pages** (I fetched no fr-fr page):
   - Windows: Paramètres > Système > Récupération > Démarrage avancé, Applications installées, Modifier.
   - Office: Réparation rapide and Réparation en ligne; Démarrer en un clic (Click-to-Run).
   - Outlook: Travailler hors connexion, Envoi/réception, Compléments COM, Atteindre, outil de réparation de la boîte de réception.
   - OneDrive: Reprendre la synchronisation, Toujours conserver sur cet appareil, "Compte OneDrive plein, verrouillé ou gelé".
   - Webex: Paramètres > Audio.
   - macOS: Réglages Système > Confidentialité et sécurité, Ouvrir quand même, Mise à jour de logiciels, Utilisateurs et groupes.
   - Windows Sandbox and Smart App Control are kept in English.

   Some exhibits stay in English for both languages: the Outlook status bar ("Working Offline"), the macOS message and the Windows microphone settings. The French text of the microphone question puts the English labels first, with a French paraphrase in parentheses.
3. **VMware renaming.** The Cisco Expressway page notes that ESXi is "renamed back to ESX in version 9.0". `hyp-type1-servers` still says "VMware ESXi", which is the name Cisco and most current documentation use. Change it if the profile adopts ESX.
4. **Hyper-V as a type 1 hypervisor** (a trap the course teaches) is not tested. I found no page on an accepted path that states it: the Hyper-V pages are under `/en-us/windows-server/virtualization/` and `/en-us/virtualization/`.
5. **Things I inferred rather than read on a page:**
   - Routing incidents to a team (SaaS administrators, application team, infrastructure team, network team) follows from the NIST definitions, not from a Cisco page.
   - In `cm-saas-branch-only`, the network team is the answer because the app fails only from one office.
   - Storage full (`ol-mailbox-full`, `onedrive-account-full`): Microsoft states it for Microsoft cloud storage. I wrote it generically as "mailbox storage full".
   - `m-windows-mic-desktop`: the claim that "Let apps access your microphone" does not govern desktop apps follows from the page's split between apps and desktop apps. The app list in the exhibit (Camera, Sound Recorder) is illustrative.
6. **Not checked against the vendor's UI:** the Webex symptom pattern "faint voice with keyboard noise means the built-in microphone is in use" is a reasoned diagnosis. The audio settings page only confirms where the microphone is chosen.
