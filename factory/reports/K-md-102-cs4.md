# K-md-102-cs4: 2 case studies, 11 questions (MD-102)

| Case study | Architecture | Questions |
|---|---|---|
| `md102-cs4a-city-power` | Electricity network: hybrid joined laptops, shared control room PCs, shared Android tablets | 1.2.4 dropdown, 1.3.6 multi, 2.2.1 dropdown, 2.4.1 single, 3.1.2 single, 5.2.1 single |
| `md102-cs4b-fabrikam-residences` | Architecture firm, cloud only: Macs, Windows 365 Enterprise for external drafters | 1.3.4 multi, 1.3.5 single, 2.1.7 dropdown, 4.1.2 single, 5.2.1 Yes/No |

Validator: 0 problem. Sources: Microsoft Learn only, pages read on 2026-12-28 in their Markdown version. No site refused access; a few guessed Learn URLs returned 404. No practice assessment, sample question or third-party site opened. Nothing was run in a tenant.

## Doubts to check in review

- **Windows 365 restore points** (`cs4b-restore-points`): two Learn pages of late 2026 say that User settings (legacy) can no longer be created and that Cloud PC configurations replace them. `restore-configure` still describes the old path. The question follows the recent pages. The course chapter 21 may need the same update. The user-initiated restore moved to Windows App settings, which is in preview: not tested.
- **Conditional Access for Cloud PCs** (`cs4b-cloud-pc-access`): Learn says to exclude the three apps together. The effect of an All resources policy with exclusions was not tested in a tenant.
- **Security key sign-in** (`cs4a-operator-sign-in`): Learn gives the custom OMA-URI profile for PCs that are already provisioned. The settings catalog may contain the same setting; it isn't offered as an option.
- **USB drives** (`cs4a-usb-copies`): the setting name comes from the BitLocker documentation. Learn no longer publishes the list of settings of the current Intune BitLocker profile. Reusable settings groups for Device Control are in preview: not used.
- **Device cleanup rules** (`cs4a-storm-reserve`): the study guide doesn't name them. Attached to 5.2.1 (data visibility) because the rules hide devices from the admin center and the reports.

## Deviations

- cs4b has no question in the domain `protection` (four other domains covered).
- SitePlan was first an app type question; replaced by the update of a DMG app, because `md102-cs1b-mac-app-types` already tests the managed line-of-business app.

## French terms

- device cleanup rule = règle de nettoyage des appareils (Learn: « règles de nettoyage »)
- shared device mode = mode d'appareil partagé (Learn)
- custom attribute (macOS) = attribut personnalisé (Learn)
- restore point = point de restauration (Learn); short-term / long-term / manual = à court terme / à long terme / manuel
- security key = clé de sécurité (Learn)
- scratch disk = disque de travail (our choice)
- Admin center labels stay in English (Cloud PC configurations, Remove apps and configurations, assignment types).

## Near duplicates, kept because the decision differs

- `cs4b-cloud-pc-access` and `cs3c-cloud-pc-mfa`: same three Conditional Access apps. cs3c asks which apps to include for multifactor authentication; cs4b asks how to let unmanaged computers reach a Cloud PC while Microsoft 365 stays reserved for compliant devices.
- `cs4a-storm-reserve` and `cs2a-stored-pcs`, `cs3b-sea-compliance`: devices that are offline for a long time, but cs4a is about cleanup rules, not about compliance.
- cs4b was first a film company; changed to an architecture firm because `cs3c-relecloud` has the same activity.
