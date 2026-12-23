# Q-clhct-4b: 39 questions, CLHCT domain `admin` (4.1.3, 4.2.1, 4.3.1)

Date: 2026-12-23. Files: `content/clhct/questions/admin/clhct-4b-*.yaml`, English only, all `draft`.

| Objective | Questions | Subjects |
|---|---|---|
| 4.1.3 | 11 | Redistribution inside one subscription, new site in order, rename (old meetings, calendar service, accounts not activated), one identity for all sites, failed update from Site Administration (SSO, user not linked), administrator access and host license, common settings, presenter before the host |
| 4.2.1 | 12 | Stopped summary, content saved after a meeting, declined consent, shared and virtual lines, redirected call and caller intent, AI Receptionist (overlapping intents, website source, recording after a transfer, report), requests to the assistant in Control Hub, external search source, options for users |
| 4.3.1 | 16 | Choice of the tool, last use of a feature, shared line groups, two eligibility reports, automatic numbers, call handlers, CSV of the firmware tool, license-only task, phones to replace, mandatory warning, contact rule, pickup groups and script, voice messages, task status, correction and import of the feature files |

- Types: single 28, multi 7, dragdrop 3, ordering 1. Difficulty: 10 easy, 19 medium, 10 hard. Exhibits: 20 (more than a third, because the migration reports and settings are tables).
- Answers of the single questions: a 7, b 7, c 7, d 7. The right answer is the only longest option in 3 of 28.
- Check: `CERT=clhct npx tsx factory/validate.ts --prefix clhct-4b-` → `39 files, 0 problem(s)`.
- Figures: 80 - 30 = 50 free licenses, 300 - 290 = 10, 250 - 120 = 130 (redistribution); 2 March + 90 days = 31 May (rename); 58 + 526 = 584 successful transfers of 60 + 540 = 600 (AI Receptionist report).
- Exhibits are simplified tables written for the questions. Column names and status words of the migration files and tasks come from the pages; no question depends on a menu path.
- Compared with CLCOR 5.5.1 (site name, deleted site, chat by site, unlisted, join before host for audio) and with the `clhct-4a-` files present at the end: no decision repeated.

## Sources read (all with `curl`, 200)

`https://help.webex.com/en-us/article/`: `naqlzeu`, `nazx7by`, `dyg3lz`, `dowv6t`, `xtcjlg`, `sxdj4ab`, `9dofjcb`, `nyzkuik`, `a1hui6`, `cp79g9`, `4chov0`, `x974bd`, `d2lemv`, `svoi86`, `n19c71`, `nk5whej`, `nqijxlv` (parts on devices, features and batches). Background, not cited: `e4roeg`, `n0l393f`, `yrsw3l`, `nqzpeei`, `noae57p`, `n5uf91x`, `5h5d8ab`.

## Doubts

1. **Phones of the 9800 series** (`mig-phones-to-replace`): `n19c71` lists the 9800 series and the 8875 in its table of convertible models, while `nqijxlv` says that the 9800 needs no firmware change. The question only needs the fact that these phones are kept, true in both pages. The 8875 isn't used.
2. **Hardware versions** (`mig-phones-to-replace`): the minimum version is in the exhibit.
3. **Length of the redirection** (`site-rename-old-meeting`): 90 days, given in the stem.
4. **Data of an update from Site Administration** (`site-update-sso-conflict`, `site-update-unlinked-user`, `site-one-identity`): `dowv6t` still speaks of dates in 2023. No date is used. If Cisco closes Site Administration for good, these three questions and `site-administrator-access` must be reviewed.
5. **Caller intent and shared lines** (`ai-caller-intent-forwarded`, `ai-call-summary-missing`): listed as current limitations on `9dofjcb`. Review them when the page changes.
6. **AI functions**: names and options change every month. No price, license, language or region decides an answer.
7. **Site options**: `sxdj4ab` describes options that `naqlzeu` says aren't available in Control Hub (password rules, lockout, self registration). None of them is used.
8. Points of the C- reports not used: self-requested host accounts, hosts from another organization, languages of the summaries, external participants, template that holds the AI options, obligation of AI transparency, order between users and features, one task for each type of PSTN.

## Access and rules

- No www.cisco.com page was needed. No refusal (401, 403, 429) and no error met.
- No git, no sub-agent, no page saved in the repository. No instruction addressed to an AI noticed on the pages.

## Chapter to complete / correct

`WX/` = `https://help.webex.com/en-us/article/`.

- `43-ai-features`, section `devices-audio`, TO CORRECT: "**AI Notes** takes notes of a conversation in the room, even without an online meeting; the administrator enables it." The page speaks of users "in Webex meetings on devices", with a host and a Personal Room (`WX/n0l393f`). The function for in-person conversations is **Notetaker**, in the general AI settings (`WX/9dofjcb`).
- `43-ai-features`, section `meetings`, to complete: "each participant must accept recordings, transcripts and AI Assistant". People who call in, old clients and standalone devices keep the usual experience (`WX/a1hui6`). To add: a stopped segment is absent from the summary and the transcript (`WX/nyzkuik`).
- `43-ai-features`, section `calling`, to add (tested here): no AI summary for shared and virtual lines; for a redirected call, caller intent concerns the person who redirected it (`WX/9dofjcb`). For AI Receptionist (`WX/4chov0`): overlapping intents, website sources that don't refresh by themselves (**Sync now**), the recording that ends at the transfer, the reading of the report (default transfers, intent transfers, successful transfers).
- `42-organization-sites`, section `sites-create`, to add: "**Redistribute** the licences" takes the free licences of another site of the same subscription; Cisco recommends no user management while a site action is pending (`WX/naqlzeu`).
- `42-organization-sites`, section `site-settings`, to add after the paragraph on renaming: the default site of Hybrid Calendar and the Personal Room setting must be updated for new meetings; licences of accounts not activated must be assigned again (`WX/nazx7by`). **The first attendee to join is the presenter** needs the option to join before the host (`WX/sxdj4ab`).
- `42-organization-sites`, section `site-management-mode`, to add after "An old site can be converted to Control Hub": the site uses SSO and the organization doesn't = blocked; every active user must be linked to a user of the organization, and with directory synchronization the update can't create them (`WX/dowv6t`).
- `44-migration-tools`, section `migration-insights`, to add: `FeatureUsageBasedDeviceEligibilityReport.csv`, where **Unknown** means that the call records show a feature that Webex doesn't support; the column `lineSharedGroup` (`WX/svoi86`).
- `44-migration-tools`, section `migrate-users`, to add: **Auto assign numbers** takes any available number, it doesn't keep the old one; the warnings on the length of extensions are informative (`WX/x974bd`).
- `44-migration-tools`, section `convert-phones`, to add: a 7800 phone also needs a minimum hardware version; after **Generate device license only**, the phones must be added to Webex Calling before the migration is completed (`WX/n19c71`).
- `44-migration-tools`, section `contacts`, to add: with the **Custom** rule, the conditions describe the contacts and the other records are users (`WX/nk5whej`).
