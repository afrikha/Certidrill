# QZ-gcp-psoe-22-entity-context-threat-intel — report

File: `content/gcp-psoe/quizzes/22-entity-context-threat-intel.yaml` (10 questions, 8 single + 2 multi, objectives 2.2.1, 2.2.2, 2.2.3, 2.3.1, 2.3.2 all covered). Check: 0 problem(s), 0 warning(s).

Pages fetched (2026-12-01): entity-graph, integrate-threat-intel-feeds, aliasing-overview ("Configure aliasing"), overview-of-aliasing-and-enrichment, gtidocs livehunt-guide (plus the chapter-21 pages for parser extensions).

## Chapter issues against current docs

- ECG facts missing from the chapter that the exam can use: conflicting values are resolved by the latest start time while the previous value stays valid for its interval (q4); Safe Browsing is **timeless** and usable only in rules, so retrohunts can produce detections that live rules didn't (q6); Tor exit nodes are timed global context with feed name `Tor Exit Nodes` and IPs in `graph.entity.artifact.ip` (q7); rules support at most two joins, search and dashboards one; identical entities ingested more than once a day are deduplicated; prevalence takes ~36 h and is not recalculated for past data.
- File merge keys are `entity.file.md5/sha1/sha256`, domain `entity.domain.domain`; IP is not a merge key. Chapter lists only user and asset merge keys.
- Livehunt notifications: the page describes email and the IOC Stream view (replacing the old notifications view); cap per ruleset per 24 h confirmed. The "vt module always matches the last submission" note is not in the chapter.
- integrate-threat-intel-feeds lists `THREATCONNECT_IOC` as an example log type; the chapter writes `THREATCONNECT_IOC_V3` (both may exist; not verified).
- Not re-verified in this run (chapter statements not used as answers): a multi-event rule needs at least one UDM event, entity context can't drive a sliding window, `GTI_IOC` replacing Mandiant IOC feeds (removal 2027-03-18).

## Doubts

- q2: the GTI-as-global-context answer relies on the entity-graph page (vendor `Google Threat Intelligence`, product `GTI Feed`, `GLOBAL_CONTEXT`); the GTI license requirement for these entities is not stated on the fetched page, so the stem says the SOC has a GTI license.
- q9 option a: exact-value matching of merge keys (`CORP\jdoe` vs `jdoe`) follows the chapter and the merge-key principle; no page states normalization of domain prefixes explicitly.
