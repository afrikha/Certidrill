# Q-ccst-it-4b: report

52 standalone questions in `content/ccst-it/questions/software/`, prefix `ccstit-4b-`, in English and French, all `status: draft`. The `software/` folder did not exist; I created it.

- Objectives: 4.2.7 has 3, 4.2.8 has 3, 4.2.9 has 3, 4.3.1 has 16, 4.3.2 has 16 and 4.4.1 has 11.
- Types: single 37, multi 9 (all "Choose two."), dragdrop 4, ordering 2. All are scored all or nothing, with no NOTE sentence.
- Difficulty: 17 easy, 27 medium, 8 hard (33 / 52 / 15 %).
- 17 questions have `text` exhibits: tickets, technician's notes, mail account settings, provider settings, iOS Automatic Updates settings, an Android About phone screen and an S3 console message.
- Correct answers of single questions by position: a 9, b 8, c 10, d 10.
- Checks:
  - `CERT=ccst-it npx tsx factory/validate.ts --prefix ccstit-4b-` reports 52 files and 0 problem(s).
  - `npm run -s content:validate -- --cert ccst-it --prefix ccstit-4b-` reports 0 problem(s) and 0 warning(s).
- Before writing, I checked `content/ccst-it/questions/`: it held no domain 4 questions, only batches 1a, 1b, 2b, 3a and 3b. The wording follows chapters 42 and 43 (EN and FR) so that the course and the questions agree.

## Sources fetched (2026-12-08)

- **support.apple.com:**
  - Back up your Mac with Time Machine (104984)
  - Restore your Mac from a backup (102551)
  - If you're missing files in iCloud Drive (111763)
  - Add your Desktop and Documents files to iCloud Drive (109344)
  - Change Battery settings on a Mac laptop
  - Quickly turn accessibility features on or off on Mac
  - Change Zoom settings for accessibility on Mac
  - Turn VoiceOver on or off on Mac
  - If your iPhone or iPod touch won't charge (108805)
  - Force restart iPhone
  - Reset iPhone settings to their defaults
  - Forget a Wi-Fi network or prevent your device from automatically joining it (102480)
  - Control access to hardware features on iPhone
  - Update your iPhone or iPad (118575)
  - Add an email account to your iPhone or iPad (102619)
- **support.google.com/android:**
  - Check & update your Android version (7680439)
  - Download apps to your Android device (9457058)
  - Fix an Android device that won't charge or turn on (7662405)
- **learn.microsoft.com:**
  - Wipe devices with Microsoft Intune
  - Device Action: Retire
  - What is Microsoft Entra?
- **documentation.meraki.com:** Systems Manager Quick-Start.
- **docs.aws.amazon.com:** What is IAM?; What is Amazon S3?
- **www.rfc-editor.org:** RFC 8314.
- **docs.cloud.google.com:** the AWS/Azure/Google Cloud service comparison. I used it only to verify names, not as a reference (see doubt 1).

## Doubts and deviations

1. **Google Cloud and Azure service names cannot be cited.** `docs.cloud.google.com` is not an accepted host in `lib/vendors.ts`, and the cisco entry does not allow `learn.microsoft.com/en-us/azure/`.
   - I checked these names on Google's comparison page: Compute Engine, Cloud Storage, Azure Virtual Machines and Azure Blob Storage, with EC2 and S3 as the AWS equivalents. WebFetch could not read that page's title.
   - Three questions name them and cite only the AWS S3 page: `dd-cloud-services`, `m-cloud-object-storage` and the explanations of `cloud-ec2-provider`.
   - Suggestion for the orchestrator: add `docs.cloud.google.com` and a narrow Azure path, for example `/en-us/azure/architecture/aws-professional/`, then add a second reference to these questions.
2. **Facts written from general knowledge, not found on a fetched page:**
   - Night Shift warms the display colors (`dd-mac-accessibility` distractor). The descriptions of Full Keyboard Access and Live Captions are also from memory; the panel page only names Live Captions as a hearing feature.
   - Option-Command-Esc opens Force Quit (the course fetched this) and Command-Space opens Spotlight (`mac-accessibility-shortcuts` distractors).
   - Tapping Build number unlocks developer options, and Android Settings has a search field (`android-about-phone-next`, `android-menus-vary`).
   - S3 Glacier Deep Archive is the cheapest of the three archive classes. The S3 page lists the archive classes only as "the lowest costs" (`s3-archive-class`).
   - The S3 console shows "Access Denied" (`aws-access-denied`).
   - Android grants "Install unknown apps" per app (`android-unknown-apps-permission`). This comes from the Android Developers Blog, which is not an accepted host, and matches chapter 43.
   - Azure AD was renamed Microsoft Entra ID. This comes from the profile's names list; the Entra page I fetched does not say "formerly".
3. **French UI labels not checked on French Apple or Google pages.** Where I was unsure, I kept the English label in parentheses:
   - Apple: « Supprimés récemment », « S.O.S. » (Disk Utility First Aid, already flagged in C-ccst-it-3), « Assistant migration », « Comptes Mail », « Ajouter un compte », « Confidentialité et sécurité > Micro », « Réinitialiser tous les réglages », « Effacer contenu et réglages », « Mise à jour logicielle ».
   - Android: « Paramètres > À propos du téléphone > Version d'Android », « Paramètres > Système > Mises à jour logicielles », « Numéro de build », « Réglages rapides », « Installer des applications inconnues ».
   - The Mac Battery labels follow chapter 42 FR, which was checked against Apple's French page.
   - AWS terms follow the AWS glossary: « compartiment », « Région », « politique ».
4. **Possible overlap with other batches:**
   - `android-apk-website`, `android-unknown-apps-permission` and `m-iphone-app-sources` touch app sources, which batch 4c may test under 4.5.x. I kept them on the OS mechanism: Google Play and Play Protect, the per-app permission, and the App Store versus the MDM catalog.
   - `aws-root-user` and `aws-access-denied` touch AWS IAM, which domain 3 (3.1) also names.
   - `mdm-retire-byod` (4.3.1) and `android-work-profile-retire` (4.3.2) both use Intune Retire. They test different decisions: which action to choose for a BYOD iPhone, and what Retire removes from an Android work profile.
5. **Close pairs inside the batch, with different decisions:**
   - `mac-charge-stops-80`: Optimized Battery Charging on a Mac.
   - `iphone-hot-stops-80`: the temperature limit on an iPhone. Optimized charging is the distractor there.
6. **Reference choices:**
   - `android-restart-first` cites Google's "won't charge or turn on" page for the restart steps. No Google page found says "restart first" in general terms.
   - `cloud-ec2-provider` cites the S3 page, which describes Amazon EC2 under "Related services".
7. **Fictional content in exhibits.**
   - The ticket numbers, names and dates are invented.
   - The Android About phone exhibit uses the field names from Google's page (Android version, Android security update, Google Play system update). Its dates are fictional.
