# C-sdsi-8 — course chapters 43 and 44 (SDSI), 2026-12-22

- `43-telemetry-alerting-soar.en.md` (4.2.3) and `44-devsecops-pipelines.en.md` (4.3.1); both under 2,200 words (`wc -w`).
- `npx tsx factory/check-cert.ts sdsi 43-telemetry-alerting-soar 44-devsecops-pipelines`: 0 problem for these chapters.

## Sources read

- `www.cisco.com` (WebFetch, one call alone in its message): IOS XE 17.18 model-driven telemetry. The tool returned an extract and did not read the last 26,527 characters of the page: periodic and on-change, dial-in and dial-out are in the part read.
- One web search limited to `www.cisco.com` ran in the same message as local commands (a search, not a page fetch).
- By `curl`, searched for the points used, not read in full: NIST SP 800-137, 800-61 Rev. 3, 800-204D, 800-92; RFC 3416, 5425, 5426, 5470, 7011, 8641; GitLab (CI/CD YAML reference, secret detection, push protection, merge request approval policies, deployment safety, continuous vulnerability scanning); SLSA 1.2 (build levels, verifying artifacts); Kubernetes (admission controllers, webhooks); Terraform `plan`; OpenGitOps; Cisco XDR (task activities); Splunk (risk-based alerting, prompt block); OWASP CI/CD cheat sheet.
- No instruction addressed to an AI was seen in the parts read.

## Doubts (no question should depend on these)

- **Monitoring against security telemetry against alerting:** Cisco doesn't define the difference in 4.2. The table of chapter 43 (telemetry records, monitoring compares with an expected state, alerting informs, SOAR acts) is our reading. NIST SP 800-61 Rev. 3 also lists SOAR among tools that monitor and correlate log events. Ask which element is **missing** in a described situation, not which word defines what.
- **XDR or SOAR:** XDR products include automation. The stem must state what decides (many vendors without integration, approvals, record of steps).
- **Flow records and sampling:** state in the stem that the records are sampled.
- **Flow timers:** 60 s and 1,800 s in chapter 43 are example values, not product defaults. RFC 5470 says that long flows should be exported regularly, with a configurable period.
- **Kubernetes admission:** the documentation says that admission controllers act on requests to create, delete or modify objects. That a running container isn't examined again when a flaw is published is a deduction from it: give the fact in the stem.
- **Fail open or closed:** defaults differ by product (Kubernetes webhook: reject; GitLab approval policy: `closed`). Give the behavior in the stem.
- **Push protection** (GitLab) can be skipped by a user and doesn't check some files (binary, over 1 MiB, very large pushes, initial push). Never write that it finds every secret.
- **GitOps and manual changes:** OpenGitOps speaks of continuous reconciliation; SP 800-204D allows automatic resynchronization or a notification with manual correction. State which one the design uses.
- **Canary with automatic stop:** a generic pattern; the Kubernetes page read describes the canary, not an automatic stop.
- **Order in the worked example of chapter 44** (revoke, push protection, provenance at admission) follows from the two incidents of the scenario, not from a standard.

All figures of the exhibits (delays, sign-ins, alerts, sites) are invented and recomputed.
