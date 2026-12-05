# QZ-saa-c03-42-storage-tiering-lifecycle

File: `content/saa-c03/quizzes/42-storage-tiering-lifecycle.yaml` (10 questions). `check-quiz` reports 0 problem(s) and 0 warning(s).

## Coverage
- 4.1.19 (q1), 4.1.10 (q2), 4.1.9 (q3), 4.1.16 (q4, q8), 4.1.20 (q5), 4.1.1 (q6), 4.1.7 (q7), 4.1.5 (q9), 4.1.17 (q10).
- Positions 6–10 have two `multi` questions (q6 choose two, q9 choose three).
- Decisions kept apart from the mock exam: Intelligent-Tiering compared with a Lifecycle rule for a known pattern (q5), a two-bucket design with Requester Pays plus CloudFront (q6), aggregating tiny objects before archiving (q7), ExpiredObjectDeleteMarker as a trap (q8), cross-account and cross-Region copy with Vault Lock (q9), and archiving low-change EBS snapshots as a cost trap (q10).

## Facts checked on fetched pages
- Minimum durations (30/30/90/90/180 days), the 128 KB minimum billable size, and the 40 KB archive overhead (8 KB billed at the S3 Standard rate). Intelligent-Tiering: 30 and 90 days, no retrieval fee, and objects under 128 KB stay in Frequent Access (storage classes page).
- A single rule can't leave a class before its minimum duration (the page's example: Glacier IR at day 4 means Deep Archive at day 94 or later). Objects under 128 KB are not transitioned by default since September 2024. Each archive transition is a billed request, and aggregation is recommended (Lifecycle transition page).
- `Days` and `ExpiredObjectDeleteMarker` can't be used in the same rule. With `Days`, S3 removes expired delete markers automatically (Lifecycle examples page).
- Requester Pays: the owner pays storage and the retrieval of restored objects, and the account that owns an assumed role pays. Anonymous requests are not allowed.
- Cross-account copy requires the same organization and must be turned on by the management account. The default vault can't be a cross-account target. Copies to cold tiers are not supported. Vault Lock compliance mode has a minimum grace time of 3 days.
- EBS Snapshots Archive converts a snapshot to a full snapshot and costs up to 75 % less for snapshots kept 90 days or more.

## Unverified or doubtful
- q10: the archive tier price of "about a quarter" is given in the stem; it comes from "up to 75 % lower" on the archive page. The snapshot archive guidelines page didn't load (empty body), so the low-change-rate trap is reasoned from the full-snapshot conversion and not quoted. The claim that fast snapshot restore is billed per snapshot and per Availability Zone (q10, option d) was not fetched.
- q9: the cross-account page does not explicitly say that one copy action can be both cross-account and cross-Region; it does say the destination is the vault ARN, which includes the Region. The correct option relies on this.
- q4 relies only on the 90-day rule of Glacier Instant Retrieval. The page has no 30-day rule for transitions to Standard-IA, so none of the options depend on it.

## Chapter remarks
- Chapter section "S3 Lifecycle rules": "Since July 2026, a rule can transition objects to Standard-IA or One Zone-IA from day 0". The fetched Lifecycle transition page (Dec. 2026) does not mention a day-0 change or the old 30-day prerequisite either way. Please confirm against the S3 release notes before publishing.
- Chapter, Requester Pays table: "Restore of an archived object: requester pays the request; the owner pays the retrieval" is confirmed.
- The chapter says nothing about `Days` and `ExpiredObjectDeleteMarker` not being allowed in the same rule, or about S3 cleaning delete markers automatically when `Days` is used. Its trap ("expiration in a versioned bucket only adds a delete marker") is correct. Consider adding the point.
- No mock-exam question was found to be wrong.
