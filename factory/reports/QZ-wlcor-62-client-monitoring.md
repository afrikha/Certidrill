# QZ-wlcor-62-client-monitoring — end-of-chapter quiz (350-101 WLCOR v1.0), 2026-12-23

## Result

- 10 questions in `content/wlcor/quizzes/62-client-monitoring.yaml`, all for 6.2.1.
- Types: 6 single, 2 multi, 1 dragdrop, 1 ordering. Platforms: Catalyst 9800 (01, 06, 10), Meraki dashboard (02, 03, 04, 07), Catalyst Center (05, 08, 09). The correct answer is the only longest option in 0 of 6 singles. Right answers of the singles: b, c, d, c, a, d.
- `npx tsx factory/check-quiz.ts wlcor 62-client-monitoring` → 0 problem(s), 0 warning(s).
- Calculations checked: 07: 40, 20, 35 and 13 clients stopped. 08: 350 / 500 = 70 %; distractors 82 %, 96 %, average 8.86. 10: 08:14:46 UTC = 09:14:46 local time, + 60 s = 09:15:46.

## Sources (read 2026-12-23)

- `www.cisco.com` with WebFetch (extracts): Assurance 3.3.x (health score), best practices for the 9800 (characters 100,000 to 300,000), note 217044 (telemetry), note 218395 (states and commands), note 215661 (profiling, not used), configuration model of the 17.18 guide (not used).
- `documentation.meraki.com` with `curl`: event log, webhooks, Meraki Health overview, common event log messages, alerts.

## Doubts and choices

- **10**: "three consecutive 802.1X authentication failures" is the sentence of the best practices guide. The logs are summaries written for the question, not literal outputs, and the title says so. The value of 60 seconds is in the stem.
- **09**: note 217044 says that NETCONF is mandatory, that the controller must be discovered and assigned to a site, and that the telemetry is pushed at the assignment. The stem says that NETCONF is disabled at first. That the client data doesn't use SNMP polling follows the chapter.
- **05 and 08**: levels and thresholds from the 3.3.x page. The SNR threshold isn't given (doubt 1 of C-wlcor-8), only the RSSI threshold.
- **06**: `Webauth Pending` and the other states come from note 218395. Good radio values are in the stem, so that coverage is excluded.
- **Left out**: "disabling a policy profile disconnects its clients". The parts of the 17.18 configuration model that were read (first 100,000 characters) don't say it in these words.

## Access

- **Three slips** on www.cisco.com: the health score page and note 218395 were each fetched in the same message as local shell commands, and the best practices guide (from character 100,000) and note 215661 were fetched in one message. The three other calls were alone. No `curl` on that site.
- No refusal, no instruction addressed to an AI. No git, no sub-agent, no page saved in the repository.

## Chapter to complete / correct

- `62-client-monitoring`, sentence "A last warning: disabling a policy profile disconnects its clients.": give a source, or move it to chapter 64, where the delete reason `CO_CLIENT_DELETE_REASON_BSSID_DOWN` ("The WLAN or its policy profile was changed") supports it: https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/213970-catalyst-9800-wireless-controllers-commo.html
- Nothing else beyond the additions listed in `Q-wlcor-6b.md`.
