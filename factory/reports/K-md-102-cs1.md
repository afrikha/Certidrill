# Report K-md-102-cs1

3 case studies, 16 questions (6 + 5 + 5), all `draft`. Validation: 19 files, 0 problem(s).

| Case study | Industry, architecture | Objectives |
| --- | --- | --- |
| `md102-cs1a-wide-world-importers` | Import and logistics; hybrid joined PCs, dedicated Zebra scanners | 2.3.3, 3.2.2, 4.1.1, 4.1.2, 4.2.3, 5.1.1 |
| `md102-cs1b-lucerne-publishing` | Publishing; cloud only, Mac and iPhone, no Azure subscription | 3.1.6, 4.1.1, 4.2.1, 4.2.2, 5.2.1 |
| `md102-cs1c-humongous-insurance` | Insurance; Entra joined PCs, unmanaged servers, brokers with personal PCs | 2.3.1, 3.1.6, 4.1.5, 4.2.2, 5.1.5 |

Types: single 6, dropdown 4, multi 2, yesno_statements 2, dragdrop 1, ordering 1. Difficulty: 4 easy, 8 medium, 4 hard.

## Facts

Checked on Learn en-us pages on 2026-12-28; no site refused access. No practice assessment or question site was opened.

- **Require approved client app** (cs1b-approved-app-migration): the migration page says that the policies are read-only since June 30, 2026. The "grant controls" page still gives March 2026 as the retirement date. The migration page is followed.
- **Remote Help on Zebra** (cs1a-scanner-remote-help): the deployment page says to auto-grant the CAMERA permission with an app configuration policy; the page on managed Android apps says that this isn't supported on dedicated devices from Android 12. The question doesn't mention the camera.
- **EPM, child processes "Deny all"**: the page describes this option in two different ways. It isn't used.
- **Windows App with MAM on Windows** is in preview. cs1c-browser-access is limited to Browser (Microsoft Edge), which is generally available.

From general knowledge, only in explanations of wrong options: the web clip, Event Hubs needing an Azure subscription, Get-Service in the 32-bit host, `-UseDeviceCode`, no EDR policy for iOS, no Intune enrollment for Windows Server.

## Deviations and close pairs

- 5 questions in two of the case studies (the task allows 5 or 6).
- Planned questions on Delivery Optimization, freeze periods, Apple updates, silent BitLocker, Cloud PKI (BYOCA), ASR, Remediations and enrollment alerts were dropped because other batches had already covered them.
- `dups.py` and a manual reading show the pairs below. This batch has the earlier task id, so its questions were kept; the other batch should replace its own, or the review should choose:
  - same decision and same answer: `cs1b-mobile-threat-level` / `md102-3a-mde-unenrolled-phones`; `cs1c-browser-access` / `md102-4b-ca-windows-managed-blocked`
  - close, from another angle: `cs1b-app-protection-filters` / `md102-4b-app-lob-treated-unmanaged`; `cs1b-approved-app-migration` / `md102-4b-ca-approved-app-retired`; `cs1b-mac-app-types` / `md102-4a-deploy-type-per-file`; `cs1a-graph-export` / `md102-5a-graph-certificate-setup`; `cs1c-server-antivirus-order` / `md102-3a-onb-security-settings-management`

## French terms

configuration gérée (managed configuration), stratégie de mise à jour accélérée (expedite policy), entrepôt de données Intune (Intune Data Warehouse), gestion des paramètres de sécurité (security settings management), étendue d'application (Enforcement scope), accès d'application seule (app-only), groupe affecté (assigned group), script de découverte (discovery script), lancement conditionnel (conditional launch).
