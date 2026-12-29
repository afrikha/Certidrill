# K-md-102-cs3: 3 case studies, 16 questions (MD-102)

| Case study | Architecture | Questions |
|---|---|---|
| `md102-cs3a-blue-yonder` | Airline: supervised iPads (personal and shared), personal phones not enrolled | 1.1.4 dropdown, 2.2.3 single, 4.1.2 single, 4.2.2 Yes/No, 5.1.1 dropdown |
| `md102-cs3b-trey-research` | Research: hybrid joined head office, shared Entra joined laptops, PCs offline for weeks | 1.2.1 single, 1.3.4 dropdown, 2.2.1 single, 3.1.3 single, 4.1.2 Yes/No, 5.2.4 hot area |
| `md102-cs3c-relecloud` | Streaming service, cloud only: Macs, Windows 365 Flex for shift workers on personal computers | 1.3.5 multi, 2.1.7 single, 2.4.1 ordering, 3.1.5 single, 5.2.6 single |

Validator: 0 problem. Sources: Microsoft Learn only, Markdown versions read on 2026-12-28. No site refused access; a few guessed Learn URLs returned 404. No practice assessment, sample question or third-party site opened. Nothing was run in a tenant.

## Doubts to check in review

- **Lost mode script** (`cs3a-lost-ipad-script`): the Learn page read is the Graph beta version, and the script uses beta. We did not check whether v1.0 has the action. The script was not run.
- **Domain firewall profile** (`cs3b-domain-profile`): Learn says that the Network List Manager settings are another way to detect the domain network and also apply to Microsoft Entra joined devices. The result on a real network was not tested.
- **Config Refresh** (`cs3b-setting-drift`): it covers the Policy CSP settings, not every Intune setting. The case says "a setting that an Intune policy manages" without this detail.
- **Primary user of a DEM enrollment**: two Learn pages disagree (primary user = the DEM account, or no user). The case uses laptops prepared by technicians with their own account, so no question depends on it.
- **Flex licenses** (`cs3c-flex-licenses`): 36 is the higher of two limits (90 / 3 Cloud PCs, 36 simultaneous sessions). This reasoning is ours, from the Learn rules; no Learn example has the same figures.
- **Cloud PC alerts** (`cs3c-concurrency-email`): Learn lists Windows 365 Enterprise as a requirement, so the case gives this license to one department.

## Near duplicates, kept because the decision differs

- `cs3b-sea-compliance` and `cs2a-stored-pcs`: same validity period. In cs2a, no value of the setting is long enough, and the PCs must be turned on earlier. In cs3b, the setting must be changed, and the value chosen between two limits.
- `cs3b-sampletrack-deadline` and `sr2-till-app-deadline`: cs3b asks which of two deadlines applies and when the restart is forced; sr2 asks about the time zone.
- `cs3b-app-reliability` and `5b-rel-mean-time-failure`: same calculation, but in cs3b the lowest value is excluded by the active device threshold.
- `cs3c-cloud-pc-mfa` and `cs4b-cloud-pc-access`: same three Conditional Access apps, to include for MFA in cs3c, to exclude from a compliance policy in cs4b.

## Deviations

- cs3a has no question in `protection`, cs3c none in `applications` (four other domains covered in each).
- Dropped because another batch had the same decision: number of Apple volume licenses (`cs2b-apple-licenses`), app protection for Edge on managed PCs (`4b-app-windows-edge-devices`), managed macOS line-of-business app (`cs1b-mac-app-types`).

## French terms

- Lost mode = mode Perdu (Learn)
- primary user = utilisateur principal (Learn)
- Activation Lock bypass code = code de contournement du verrouillage d'activation (Learn)
- Recovery Assistant = Assistant Récupération (Learn)
- compliance status validity period = période de validité de l'état de conformité (Learn)
- concurrency buffer = tampon d'accès concurrentiel (Learn); Dedicated mode = mode dédié (Learn)
- mean time to failure = temps moyen avant défaillance (one of the Learn versions, already used by 5b)
- restart grace period = période de grâce de redémarrage (Learn)
- Config Refresh = name kept in English, « actualisation de la configuration » in parentheses (Learn)
- Install as removable = « installer comme amovible » (our choice)
- Network List Manager = « gestionnaire de listes de réseaux » (our choice)
