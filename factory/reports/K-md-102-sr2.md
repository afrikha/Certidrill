# K-md-102-sr2: 5 Yes/No series, MD-102 (2026-12-28)

5 series, 15 questions, all `draft`. Validator: 20 files, 0 problem. Difficulty: 3 easy, 11 medium, 1 hard.

| Series | Domain | Objective | Answers | Decision |
|---|---|---|---|---|
| `terms-acceptance` | infrastructure | 1.2.1 | N Y N | Intune terms and conditions or Microsoft Entra terms of use (per device, 90 days) |
| `exclude-room-pcs` | devices | 2.2.6 | Y N Y | Assignment filter on a user group, or scope tag |
| `protect-drawings` | protection | 3.1.4 | N N Y | Controlled folder access: mode, and path of the allowed application |
| `till-app-deadline` | applications | 4.1.2 | Y N N | Win32 app: availability, deadline, time zone |
| `policy-change-alert` | operations | 5.2.6 | N Y N | AuditLogs or OperationalLogs for an alert on policy changes |

Sources: Microsoft Learn only, read on 2026-12-28 (Markdown version). No site refused access; a few guessed URLs returned 404. No practice assessment, sample question or third-party site opened.

## Not verified, or deduced
- Nothing was run in a tenant.
- `exclude-room-pcs-2`: "a scope tag plays no part in the delivery of a policy" is deduced. Learn only says that scope tags determine which objects administrators see.
- `policy-change-alert-2`: Learn gives no literal value of `IntuneAuditLogs` for a change of compliance policy, so no query is quoted. The three-hour limit leaves a wide margin over the usual 30 minutes.
- `policy-change-alert-3`: a modified policy can make devices noncompliant and so cause an email; the explanation says why this doesn't meet the goal.
- `terms-acceptance-2`: Learn prompts again after expiry only when the session has expired, so the requirement says "at the next sign-in". The policy targets Exchange Online because per-device terms don't support the Microsoft Intune Enrollment app.
- `till-app-deadline`: "the installation starts at the deadline" is Learn's wording; the real delay of the Intune Management Extension isn't documented on the page.

## Duplicates
- A first applications series (work accounts only in Outlook) tested the same decision as `md102-4b-acp-ios-work-account-only`: replaced by `till-app-deadline`.
- A question on the exclusion of a device group from a user assignment was replaced because of `md102-4a-deploy-exclude-kiosks`.
- `dups.py` at 0.45: the remaining pairs are inside one series, or test other decisions (`1c-comp-noncompliance-actions`, `sr1-audit-retention-2`).
- cs1, cs2, sr1 and the part of cs3 present at the end were read again: no common decision. cs4 had written nothing yet, and cs3 wasn't complete: compare them in review.

## For the course (not edited)
- Chapter 31 doesn't mention controlled folder access, although it is in the Attack Surface Reduction Rules profile.

## French terms
- terms of use = conditions d'utilisation; terms and conditions = conditions générales
- controlled folder access = accès contrôlé aux dossiers; protected folder = dossier protégé; allowed application = application autorisée
- installation deadline = date limite d'installation; app availability = disponibilité de l'application
- grant control = contrôle d'octroi
- Setting names stay in English, as in the rest of the bank.
