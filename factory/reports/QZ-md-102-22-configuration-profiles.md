# QZ-md-102-22-configuration-profiles — notes

`content/md-102/quizzes/22-configuration-profiles.yaml`: 10 questions, `draft`. Checker: 0 problem, 0 warning.
Objectives: 2.2.1 (q2, q6), 2.2.2 (q8), 2.2.3 (q3, q9), 2.2.4 (q1), 2.2.5 (q4), 2.2.6 (q5, q7, q10). Positions 6–10: dragdrop, ordering, yesno_statements, single, yesno_statements.
Sources: Learn pages read on 2026-12-28. Nothing was run in a tenant.

## Chapter: sentences to correct or complete

- OEMConfig table, row "Several profiles on one device | Zebra only; elsewhere, one profile per device" (FR: « Zebra uniquement ; ailleurs, un profil par appareil »): out of date. Learn limits the support of several profiles to the **Legacy Zebra OEMConfig** app. With *Zebra OEMConfig Powered by MX*, one profile with all the settings is recommended (several only when they use different top-level groups). The mock question `sp-zebra-conflict` already follows the current page. No quiz question depends on this row.
- "Without a notification, a device checks in about every eight hours": Learn gives about every hour for macOS after the enrollment phase. To complete, minor.

No mock-exam question of 2.2.x was found wrong on the points checked.

## Deduced or not stated word for word on Learn

- q3: Learn gives `{{serialnumber}}` as the valid token and says that tokens are case-sensitive and not validated; its example of a wrong case is `{{DeviceID}}`. The result for `{{SerialNumber}}` is deduced.
- q4: Learn says that Windows Holographic supports only the device scope for VPN profiles; the symptom is deduced.
- q6: Learn sends AppLocker rules to the Endpoint security node and links the attack surface reduction page, whose *Application control* profile is based on AppLocker. That page doesn't describe the import of existing rules.
- q9: the Wi-Fi page asks to assign the Wi-Fi, certificate and trusted root profiles to the same groups (C-md-102-2 listed this point as not checked). The symptom on the recent iPads is deduced.
- q10: Learn marks "device group included, user group excluded" as not supported and says that the devices aren't excluded; the question uses this result. For the reverse case (user group included, device group excluded) Learn gives no result, so it isn't tested.

## Overlap with the mock exam

- q5 is near `md102-1a-filter-or-group` (filter or group), with another decision (three methods) and no Conditional Access. q6 mentions AppLocker, near `gpa-firewall-rules`, as one target out of four.

## French

French labels follow the French chapter; not checked in a French portal.
