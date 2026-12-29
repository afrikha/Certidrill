# K-md-102-cs2: report

3 case studies, 15 questions (5 each), all `status: draft`.

| Case study | Industry and architecture | Objectives |
| --- | --- | --- |
| md102-cs2a-alpine-ski-house | Ski resorts, cloud only, seasonal staff | 1.3.4, 2.2.6, 3.2.3, 3.2.6, 4.2.2 |
| md102-cs2b-graphic-design-institute | Private school, Macs and iPads, external lecturers with personal devices | 1.2.1, 2.2.4, 3.1.2, 4.1.8, 4.2.1 |
| md102-cs2c-vanarsdel | Pump manufacturer, hybrid, three plants | 1.3.7, 2.3.1, 3.2.2, 4.1.2, 5.2.1 |

## Sources

All the facts were read on current Microsoft Learn pages on 2026-12-28; no page refused access. No practice assessment, sample question or third-party question site was opened.

## Doubts to check during the review

- `md102-cs2c-ignore-update-gpo`: `IgnoreWindowsUpdateGroupPolicies` is recent (Windows 11 24H2 with KB5101684, build 26100.8973, and later). The Update Policy CSP page doesn't name version 25H2; the case study says that the PCs run 25H2 with the latest updates. The page doesn't mark it as preview.
- `md102-cs2a-feature-update-month`: relies on the planned hotpatch calendar (baselines in January, April, July and October). Microsoft can change it.
- `md102-cs2b-enrolled-lecturer-pcs`: the platform restriction is the answer because the setting that hides the MDM enrollment prompt is in public preview. The preview setting isn't mentioned in the question.
- `md102-cs2b-filevault-lost-keys`: Learn doesn't say explicitly that assigning the policy again has no effect; it lists only two methods to take over an encrypted Mac.
- `md102-cs2b-backup-agent-approvals`: full disk access is documented in the device restrictions template (Privacy preferences). The settings catalog page for Apple doesn't list the equivalent, so the question names only the template.
- `md102-cs2c-dsregcmd-rule`: the options for child processes are described in two different ways on the same Learn page; the question only uses the fact that they concern child processes.

## Deviations

- 5 questions per case study, not 6. Ideas on App Control, ASR with a third-party antivirus, EDR in block mode, Quiet Time, Graph with a managed identity and the EPM certificate rule were dropped: batches 3a, 4a, 5a and cs1 already test these decisions.
- The second case study was first called Lucerne Publishing. Series cs1 uses that company, so it was changed (name and industry).
- Close pairs kept because the decision differs: `md102-cs2a-resort-peers` (DHCP option, no Active Directory) and `md102-3b-do-branch-peers` (AD site); `md102-cs2a-feature-update-month` and `md102-3b-hot-calendar`; `md102-cs2c-lineview-supersedence` (effects by group) and `md102-4a-deploy-supersedence-replace`.
- For the author of cs3: `md102-cs3a-chart-licenses` and `md102-cs2b-apple-licenses` both use the rule "one user license covers five devices"; `md102-cs3b-sea-compliance` and `md102-cs2a-stored-pcs` both use the compliance validity period, with different answers.

## French terms

- commutateur (switch of a command), liste d'autorisation (allow list), anneau de mise à jour (update ring), application de remplacement (superseding app), licence d'appareil / licence d'utilisateur (device / user licensing), intervenant externe (external lecturer).
