# QZ-gcp-psoe-43-threat-intel-detection — report

File: `content/gcp-psoe/quizzes/43-threat-intel-detection.yaml` (10 questions, 3 multi in 6–10). Check: 0 problem(s), 0 warning(s).

## Facts verified (docs.cloud.google.com, fetched 2026-12-01)
- ATI curated detections: 7 rule sets (Active Breach / High / Medium × Network / Host, plus Inbound IP Address Authentication Indicators, High); enabled by default for Enterprise Plus, alerting off by default to populate IOC Matches; Google recommends alerting off for Medium.
- ATI prioritization: Active breach = indicators Mandiant observed in active or past compromises; High and Medium network indicators match outbound traffic only; Inbound IP Address Authentication requires the UDM authentication extension and inbound direction.
- Retrohunt: alerting on creates a SOAR alert per detection (Google recommends turning it off first); for multi-event rules the range must be >= match window.
- UDM search grouped field `ip` covers principal, target, src, intermediary and observer IP fields.
- Curated detections can only be edited by Google; Precise vs Broad; rule exclusions.
- Deprecations: `MANDIANT_ACTIVE_BREACH_IOC`, `MANDIANT_FUSION_IOC`, `OPEN_SOURCE_INTEL_IOC` deprecated 2026-09-14 (frozen), shutdown 2027-03-18, replaced by `GTI_IOC`.
- MITRE coverage: custom rules need a `technique` key in `meta`.

## Doubts / not verified
- Q7 option e (SOAR alert grouping does not reduce detections) and Q6 "a match can come from blocked traffic" rest on the chapter, not on a fetched page.
- Q9: that an outbound `network.direction` blocks the Inbound IP Address Authentication match is inferred from the model description ("authenticate ... in an inbound network direction", feature Network Direction); the page does not name the UDM field.
- ATI prioritization page excerpt did not name `security_result.action` or `event_count`; the chapter's claim that ATI uses them was not confirmed (not used in the quiz).
- Curated detections page does not state that detections are still generated when alerting is off (chapter says so); the quiz avoids relying on it.

## Chapter / bank issues
- Fetched title of `chronicle/docs/detection/mitre-dashboard` is now "Monitor threat coverage (MITRE)"; bank questions still cite "Understand threat coverage with the MITRE ATT&CK matrix".
- Product deprecations page: reference lists are scheduled for retirement (migrated to data tables); the chapter table still offers "data table (or reference list)" — consider data tables only.
- Emerging Threats Center overview page no longer shows a launch stage (chapter says GA); not a contradiction, but unverified.
