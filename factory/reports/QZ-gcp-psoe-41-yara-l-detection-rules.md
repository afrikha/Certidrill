# QZ-gcp-psoe-41-yara-l-detection-rules — end-of-chapter quiz (2026-12-01)

## Result
- `content/gcp-psoe/quizzes/41-yara-l-detection-rules.yaml`: 10 questions, English only. Objectives: 4.1.2, 4.1.13, 4.1.8 (x2), 4.1.12 (x2), 4.1.1, 4.1.9, 4.1.3, 4.1.4. Types: 8 single, 2 multi (positions 9–10, "Choose two.", no scoring NOTE because multi is all_or_nothing). Difficulty 1,1,2,2,2,3,3,3,3,3.
- `npx tsx factory/check-quiz.ts gcp-psoe 41-yara-l-detection-rules`: 0 problem(s), 0 warning(s).
- Mock-exam questions of the 8 objectives (4a-*, 4b-*, 4c-*, plus the related 1a/2c/3a stems) were read; the quiz tests other decisions (required sections, Gemini feedback, IP first-seen entity, composite mixing detections with UDM events, IOC severity in `$risk_score`, `nocase` in a context-based score, absence with an `after` sliding window, composite enrichment with prevalence, numeric row-based comparison in a data table, composite quota and latency).

## Pages fetched (docs.cloud.google.com, 2026-12-01)
- Get started with YARA-L (`/chronicle/docs/detection/yara-l-2-0-syntax`): sections table, "a rule needs meta, events and condition".
- Generate rules with Gemini: Gemini pane, Open in rule editor, single-event rules, generated meta, Save New Rule then Live Rule, thumbs up/down + Send feedback, history never used for training, delete chat.
- Context-enriched data in rules: first/last seen for domain, IP (`graph.entity.artifact.first_seen_time`) and file hash, user/asset first seen only, prevalence not visible in views or search, `rolling_max` example, Safe Browsing filter fields incl. `threat.severity`.
- Composite detections overview: inputs detections or alerts, optionally enriched with events, prevalence, TI, entity risk; long windows (14 days) run less often with higher latency; single-event rules for minimal latency; curated rules don't count against the custom rule quota, composite and custom multi-event rules do; set a curated detection to detect-only and build a composite on it.
- Create context-aware analytics: validity interval, dedup ignores outcomes, entity can't pivot a sliding window, `nocase` used in an outcome example on `user.title`.
- Search data tables: column types, row vs column syntax, row-based `>`/`>=`/`<`/`<=` need at least one join condition, data table join needs `match`, TTL 1 h–365 d.
- Apply YARA-L 2.0 windowing logic: hop/tumbling/sliding behavior, sliding windows for an event that fails to occur after a start event, `after`/`before` pivot syntax.

## Chapter issues (content/gcp-psoe/course/chapters/41-yara-l-detection-rules.en.md)
- **Tumbling windows are pre-GA.** The windowing logic page says tumbling windows (`by`) are a pre-GA feature not available to all customers in all regions, with a 1 minute to 72 hour range. The chapter presents tumbling as a standard window type within a 1 min–48 h range. The mock question `gcppsoe-4a-time-tumbling-daily` makes `$user by 24h` the correct answer, which conflicts with the "never a Preview feature as correct answer" rule. Needs a human decision.
- **Composite match window**: the chapter says 48 hours; the composite page uses `over 14d` examples (already reported in Q-gcp-psoe-4b). Still to correct in the chapter.
- The "Get started" sections table lists `match` as "Required for rules" while saying a rule without it matches a single event; the quiz follows the explicit sentence "a rule needs meta, events and condition", as the chapter does.
- Gemini page: "only single-event rules can be created", yet its example generated rule has `match` over 1 hour. The chapter repeats the single-event statement; fine, but the example contradicts it.
- "Rules support at most two joins with entity context (search supports one)" (chapter): not found on the fetched context-aware page; unverified.

## Unverified or inferred
- `nocase` inside an `if()` of the outcome (Q6): taken from the outcome example on the context-aware page (`... = "Remote" nocase or`); case-sensitive default comparison inferred from the existence of `nocase`.
- `!$mfa` absence in `condition` with a sliding window (Q7): syntax from the chapter; the windowing page confirms the use case, not the exact condition line.
- `graph.metadata.threat.severity` on IOC entities (Q5): the path is shown for Safe Browsing entities; assumed identical for feed IOC entities (chapter uses it).
- `network.sent_bytes` as the upload size field (Q9): standard UDM field, not re-fetched.
- Reference title for `/detection/use-enriched-data-in-rules`: WebFetch gave "Context-enriched data in rules"; mock questions use "Use context-enriched data in rules". A reviewer should align titles.
