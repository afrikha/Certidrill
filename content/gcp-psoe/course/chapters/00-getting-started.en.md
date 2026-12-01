The Professional Security Operations Engineer exam checks that you can run a security operations center on Google's security platforms: Google Security Operations (SecOps) SIEM and SOAR, Security Command Center (SCC) and Google Threat Intelligence (GTI). Questions rarely ask what a product is. They describe a SOC, its telemetry, its tools and a need, then offer several actions that would all help. The one that wins is the action that meets the stated requirement exactly: detection coverage, fewer false positives, lower ingestion cost, least privilege or the least operational overhead. This chapter explains the format, a reading method, the product names in use in November 2026 and the pairs of features the exam sets against each other.

<!-- section: exam-format -->
## How the exam works

| Item | Value |
| --- | --- |
| Duration | 2 hours |
| Questions | 50 to 60, multiple choice and multiple select |
| Case studies | None |
| Result | Pass or fail; Google publishes no score and no passing score |
| Price and delivery | 200 USD (plus tax); online proctored or at a test center |
| Languages | English and Japanese (Certidrill: English only) |
| Validity | 2 years |
| Prerequisites | None; 3+ years of security industry experience, including at least 1 year with Google Cloud security tooling, recommended |

The six sections of the exam guide don't weigh the same:

| Section | Weight | Course chapters |
| --- | --- | --- |
| 1. Platform operations | about 13 % | 11 and 12 |
| 2. Data management | about 20 % | 21 and 22 |
| 3. Threat hunting | about 18 % | 31 and 32 |
| 4. Detection engineering | about 20 % | 41 to 43 |
| 5. Incident response | about 18 % | 51 to 53 |
| 6. Observability | about 11 % | 61 and 62 |

**Multiple choice** has four options and one correct answer. **Multiple select** ends with "Choose two." or "Choose three." and offers more options than answers. Google doesn't publish partial credit, so Certidrill scores multiple select questions all or nothing. There are no labs, but you must be able to read code shown in options: YARA-L 2.0 rules, UDM searches and stats searches, parser extension snippets, IAM bindings.

> **Exam tip.** Two hours for up to 60 questions gives about 2 minutes each. Options that show a YARA-L rule or a search take longer: check the field names, the match window and the condition before reading the next option. Mark the questions you doubt and keep 15 minutes to come back to them. An unanswered question can't earn credit.

<!-- section: reading-questions -->
## Reading a question

A stem describes a SOC in two to five sentences: its log sources, what it already runs (SecOps SIEM only, SOAR, SCC tier), a gap or an incident, and a constraint. Read it in this order:

1. Read the last sentence and the qualifier first: least operational overhead, minimize false positives, reduce ingestion cost, least privilege, Google-recommended practice.
2. Identify the **stage** the need belongs to: ingestion (data in), normalization (parsers), context (entities, threat intelligence), detection (rules), hunting (searches), response (playbooks, cases), monitoring (dashboards, health).
3. Eliminate options that act at the wrong stage, even if they are useful.
4. Between the survivors, apply the qualifier: a managed or curated capability before custom code, an extension before a full custom parser, a scoped role before a global one.

| Words in the stem | What they usually select |
| --- | --- |
| "a field from the raw log is missing in UDM" | A parser extension, not a custom parser |
| "no prebuilt parser exists for this log source" | A custom parser |
| "correlate several events over time" | A multi-event YARA-L rule with a match window |
| "check if the new indicator was seen last month" | A UDM search or a retrohunt of the rule, depending on whether a rule is wanted |
| "count, group, rank users or IPs" | A stats search (match and outcome sections) |
| "analysts must see only their region's data" | Data RBAC scopes, not a smaller feature role |
| "users sign in with Okta or Microsoft Entra ID" | Workforce Identity Federation |
| "repeat the same enrichment for every alert" | A SOAR playbook with a Content Hub integration |
| "a log source stopped sending data" | Silent source detection on ingestion metrics |
| "detect threats in Google Cloud without writing rules" | SCC Premium built-in detectors (Event Threat Detection and the other threat detection services) |

> **Exam trap.** "Least operational overhead" favors curated detections, prebuilt parsers, Content Hub integrations and direct ingestion of Google Cloud data. A custom rule, a custom parser or a Cloud Run function that copies findings is rarely the answer when a managed feature does the job.

<!-- section: renamed-products -->
## Product names in November 2026

Google renamed several products, and older material uses the old names. The exam guide and Certidrill use the current ones:

| Old name | Current name |
| --- | --- |
| Chronicle (SIEM), Siemplify (SOAR) | Google Security Operations (Google SecOps) SIEM and SOAR; the documentation still lives under `/chronicle` |
| SOAR Marketplace | Content Hub |
| VirusTotal Enterprise, Mandiant Threat Intelligence | Google Threat Intelligence (GTI) |
| Log Analytics | Observability Analytics |
| Vertex AI | Gemini Enterprise Agent Platform |
| BeyondCorp Enterprise | Chrome Enterprise Premium |
| Mandiant IOC feeds (active breach, fusion, open source) | GTI_IOC feed (the old feeds are deprecated and removed on March 18, 2027) |
| Ingestion API | Chronicle API (the Ingestion API is deprecated and discontinued on July 20, 2027) |

A feature in **Preview**, or one that is deprecated, is never the correct answer in Certidrill questions. In November 2026 this applies in particular to: the Security Command Center Enterprise tier (deprecated, shuts down on May 21, 2027), Gemini Cloud Assist, SecOps Health Hub, feed activity analysis in Cloud Logging, dashboard advanced filtering, SCC risk reports and Data Security Posture Management.

<!-- section: confusing-pairs -->
## Features the exam sets against each other

| Don't confuse | With | Difference |
| --- | --- | --- |
| Event data | Entity data | Events are things that happened (a login, a DNS query); entities describe users, assets and indicators over time and feed the Entity Context Graph |
| Single-event rule | Multi-event rule | Single-event: one event matches, no `match` section. Multi-event: a `match` section groups events over a window |
| Curated detections | Custom rules | Curated: rule sets written and maintained by Google, you enable them. Custom: YARA-L that you write and maintain |
| UDM search | Retrohunt | Search answers a question now; a retrohunt runs an existing rule over past data and produces detections |
| Parser extension | Custom parser | An extension adds or changes mappings on top of the active parser and keeps prebuilt updates; a custom parser replaces it |
| Risk score | Severity | Severity is set by a rule or finding; a risk score accumulates per entity across detections (Risk Analytics) |
| Feature RBAC | Data RBAC | Feature RBAC (IAM roles) decides what a user can do; data RBAC (scopes) decides which data the user sees |
| Playbook | Manual action | A playbook runs automatically on matching alerts; a manual action is run by an analyst from the case |
| Silent source | Ingestion error | A silent source sends nothing; an ingestion error means data arrives but fails to parse or validate |
| Admin Activity audit logs | Data Access audit logs | Admin Activity: always on. Data Access: off by default for most Google Cloud services, to enable per service |

<!-- section: study-plan -->
## A study plan that works

1. Read the chapters in order: the ingestion and parsing chapters (section 2) give the vocabulary of every detection and hunting question.
2. Use the SecOps documentation pages for UDM fields, YARA-L 2.0 syntax and stats searches until you can read a rule or a search without hesitating on the sections (`events`, `match`, `outcome`, `condition`).
3. If your employer has a SecOps tenant, practice in a test environment: run UDM and stats searches, open the parser of a log type and compare it with an extension, enable a curated rule set, run a retrohunt, build a small playbook with an enrichment integration.
4. After each module, take a mock exam. For every question, including the ones you got right, say which requirement each wrong option fails.
5. Book the exam when three full mock exams in a row reach 80 % or more within 2 hours on questions you haven't seen before.
