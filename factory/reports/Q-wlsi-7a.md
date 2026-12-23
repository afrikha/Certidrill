# Q-wlsi-7a — report (2026-12-23)

Certification WLSI, domain `monitoring`, role QUESTIONS, English only. 49 questions, all draft.

| Objective | Questions | Types |
|---|---|---|
| 7.1.1 | 14 | 10 single, 2 multi, 1 dragdrop, 1 ordering |
| 7.2.1 | 13 | 9 single, 2 multi, 1 dragdrop, 1 ordering |
| 7.2.2 | 11 | 8 single, 2 multi, 1 dragdrop |
| 7.3.1 | 11 | 9 single, 2 multi |

Difficulty: 12 easy, 26 medium, 11 hard. Exhibits: 24 questions. Right answers of the singles: a 10, b 8, c 7, d 11. The right answer is the longest option in 10 of 36 singles.

Check: `CERT=wlsi npx tsx factory/validate.ts --prefix wlsi-7a-` → `49 files, 0 problem(s)`.

## Sources read

`CG/` as in `C-wlsi-7.md`, `PR/` = the 3.3.x platform guide of the same report, `AS/` = the 3.3.x Assurance guide of `C-wlsi-8.md`. WebFetch returns extracts chosen by a tool: check the wording before quoting.

- **Reports**: `PR/t_run_client_report.html`, `t_run_access_report.html`, `t_run_executive_report.html`, `t_create_rogue_report.html`, `t_create_network_devices_report.html`, `t_view_generated_reports.html`, `t-generate-a-flexible-report.html`, `c_data_reports_2_1_1.html`; `https://developer.cisco.com/docs/catalyst-center/reports/` (template names, formats, filtered Bluetooth types).
- **Controller**: `CG/m_manage_rogue.html`, `CG/m_classify_rogue_aps_ewlc.html`, `CG/m_snmp_wireless_traps.html`, `CG/m-clean-air.html`, `CG/m_persistent_device_avoidance.html`, `CG/m_si_vewlc.html`; best practices guide (characters 200,000 to 300,000); note 221688.
- **Catalyst Center**: Rogue Management and aWIPS quick start guide 3.3.x, PDF, full text of the parts on classification, containment, rules, lists and events; `AS/…chapter_01001/t_view_open_issues.html`, `t_manage_issue_settings.html`, `t-manage-user-defined-issue-settings.html`.

## Points to check in the correction pass

- `oldest-copy-after-run-now`: combines two statements of the page (last seven runs are kept; the same warning appears for **Run Now**). The page doesn't show a mixed example, and doubt 11 of C-wlsi-7 asks to use only its two examples. Replace it if this is judged too close to a deduction.
- `floor-profile-or-building-profile`: the guide says that rules "are applied in order of priority". It doesn't write "the first match decides" for Catalyst Center (it does for the controller).
- `events-that-leave-catalyst-center`: the guide lists the situations that send an event. That the others send none is read from "triggered only for these high threat-level rogues".
- `removed-but-still-on-wire`: the seven days are documented for the criteria Rogue Client MAC and Gateway MAC only. The exhibit shows the first.
- `shutdown-option-not-available`: the guide says that the option is disabled when no access mode interface is up.
- `order-classify-unknown-ap`: Pending first, then friendly list, rules, Unclassified. The page also mentions three minutes in an unconfigured state: not asked.
- `sensitivity-for-one-ap-only`, `event-ignored-in-the-branch`: the thresholds are stated for the web interface, so the exhibit gives them.
- `event-ignored-in-the-branch` (5 GHz), `too-many-moves-in-the-tower` (5 GHz): prose only, no command, because the CLI examples show 2.4 GHz (doubt 2 of C-wlsi-8). `too-many-moves-in-the-tower`: the counters by cause are a summary written for the question.
- `back-on-the-channel-each-night`: the line `Device Aware` was described by the tool as `: Enable` in the sample; the value `Disable` and the layout of the extract are mine.
- `hidden-wifi-transmitters`: rests on the keyword definitions of the CleanAir chapter.
- Exhibits without a prompt are summaries, not outputs. `snmp-server enable traps wireless AP rogue` on one line follows the form of `wlcor-6b-wlc-client-traps-absent`.
- Reference titles of the platform guide pages, of the persistent device avoidance chapter and of the SI chapter follow the pattern of the other pages; `Reports overview` comes from the navigation. Check them on the pages.

## Doubts found on the pages (no question depends on them)

- **Attachment of a CSV report**: the pages give the attachment limits for PDF reports and don't say that another format is refused. The flexible report page (CSV only) offers an attachment too. No question.
- **Malicious rogues and reclassification**: one sentence says that rogues in the state Alert are classified again when a rule changes, another that Malicious rogues aren't on later reports. The questions use Unclassified, Alert, or a manual classification.
- **PMF containment on the controller**: `pmf-denial` (17.12.1) changes the behavior. PMF is asked on the Catalyst Center side, with the documented status Pending.
- **Air quality alarm**: the trap section says "exceeds a specified threshold", while a low index is bad. No question on the direction.
- **SI**: "only a single interference type in Local mode" isn't explained. No question.
- **Period of rogue and network device reports**: not given. No question.

## Overlap

Stems of `wlcor-1b-*` (rogues, CleanAir) and of the `wlsi-4b-*` files on rogues and interferers were read. Decisions already there were left out: 160 MHz, monitor channel list, DFS, minimum RSSI by itself, rule order, BLE beacons on CMX. Close pairs: `channel plan memory` (`wlcor-1b-oven-every-noon` / `back-on-the-channel-each-night`, function against command and evidence), rogue contribution (`wlcor-1b-rogue-contribution` enables it, `too-many-moves-in-the-tower` disables it), `wlcor-6b-wlc-client-traps-absent` / `rogue-ap-trap-absent`. The first `wlsi-7b-` files appeared at the end of this batch: their stems were read, without a duplicate decision. Compare the later ones, on issues and air quality above all.

## Access and rules

- **Rule slips**: (1) one read-only `git status` and `git log` in the message that opened the rule files; no git afterwards. (2) Two www.cisco.com fetches in one message (network devices report and reports overview). Every other www.cisco.com fetch was alone, and there was no `curl` on that site.
- Two guessed template addresses on developer.cisco.com returned 404. No refusal (401, 403, 429).
- The WebFetch tool couldn't read the quick start guide PDF and saved it in its own result folder; its text was extracted into the private scratch folder. Nothing was saved in the repository.
- No page contained an instruction addressed to an AI. No sub-agent.

## Chapter to complete / correct

QSG = `https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center-rogue-management-application/3-3-x/quick-start-guide/rogue-management-qsg-3-3-x.pdf`

- **72-alarms-rogues**, `issues-events`: "To be informed, subscribe to **events**, with a destination such as email, webhook or syslog. Rogue events are sent only for the **High** level". For rogue events the guide names webhook, PagerDuty, Webex and syslog, not email. Add the deletion and the change of level or type if space allows. Source: QSG, *Information about the rogue and aWIPS event notifications*.
- **72-alarms-rogues**, `catalyst-center-types`: "New rules apply to **new** data: a rogue that was already classified doesn't change." Add that the controller does the opposite for rogues in the Alert state ("Changing or adding a rule triggers reclassification…"), and that a vendor rule wins over a rule profile on the same site. Sources: `CG/m_classify_rogue_aps_ewlc.html`; QSG.
- **72-alarms-rogues**, `classification-rules`, table of states: "Friendly | **Internal**: yours, such as a lab. **External**: a neighbor's". The page also lists Alert for Friendly. Add: the priority changes only on a disabled rule; the clients of a friendly rogue aren't tracked. Source: `CG/m_classify_rogue_aps_ewlc.html`.
- **72-alarms-rogues**, `controller-alarms`: add that low, high and critical have fixed values; that Internal, External, Contained and Contained Pending entries don't expire; the client threshold trap; the validation of rogue clients against AAA. Source: `CG/m_manage_rogue.html`.
- **72-alarms-rogues**, `containment`: add that a rogue on wire found by a client or gateway MAC address keeps its type for seven days. Source: QSG, *Threat 360*.
- **71-catalyst-center-reports**, `generate` and key points: "**Email, attachment** | **PDF only**, up to 20 MB, up to 10 addresses", the exam trap "only a PDF can be attached", and "Attachment: PDF only". The pages give these limits for PDF but don't exclude other formats. Rephrase as "a PDF attachment: 20 MB, 10 addresses". Sources: `PR/t_run_access_report.html`, `PR/t-generate-a-flexible-report.html`.
- **71-catalyst-center-reports**, `choose-template`: add **Top N Summary** (Client, PDF: locations by number of clients and by poor health), and name the filtered types of Worst Interferers (BT Link, BT Discovery, BLE Beacon). Source: `https://developer.cisco.com/docs/catalyst-center/reports/`.
- **71-catalyst-center-reports**, `generate` and `manage`: add the three emails (queued, in progress, completed) with their check boxes, and that saving after **Edit** deletes the copies even without a change. Sources: `PR/t_run_client_report.html`, `PR/t_view_generated_reports.html`.
- **73-rf-interferers**, `avoid`: "A source that comes back regularly: microwave oven, outdoor bridge". Add the documented persistent classes (microwave ovens, outdoor Ethernet bridges, WiMAX, Motorola Canopy), the line `Device Aware` of `show ap dot11 24ghz channel`, and the types `inv` and `nonstd`. Sources: `CG/m-clean-air.html`, `CG/m_persistent_device_avoidance.html`.
