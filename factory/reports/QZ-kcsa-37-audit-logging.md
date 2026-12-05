# QZ-kcsa-37-audit-logging — report

File: `content/kcsa/quizzes/37-audit-logging.yaml` (10 `single`; objectives 3.7.1 ×2, 3.7.2 ×4, 3.7.3 ×4). Check: 0 problem(s), 0 warning(s).

## Pages fetched (2026-12-05)
kubernetes.io: Auditing.

## Mock-exam overlap avoided
Bank covers: kube-apiserver produces events, `ResponseStarted` for watch, ServiceAccount username in an event, exec commands need Falco, two stages for a short request; `None` for noisy watches, `omitStages: [RequestReceived]`, `Request` level, empty rules illegal, broad `RequestResponse` rule placed first; Falco k8saudit, 403 reconnaissance, `--audit-log-maxage`, `blocking-strict`, `--audit-webhook-config-file`.
Quiz tests: no policy file → no events, `RequestReceived` definition, no `--audit-log-path` → log backend disabled, `Metadata` for Secrets, body levels don't apply to non-resource URLs, static Pod `hostPath` mounts, watch with `RequestReceived` omitted, token responses leaking through `RequestResponse`, off-host webhook vs rotation/strict mode, `Request` + webhook for detecting `cluster-admin` bindings.

## Doubts / unverified
- Q37-08: assumes a rule with `group: ""` and no `resources` list matches subresources such as `serviceaccounts/token`, and that the TokenRequest response carries the token. Neither is stated on the Auditing page (consistent with the audit Policy API and the chapter's "token requests belong at Metadata").
- Q37-06 distractor: "a static Pod can't reference ConfigMaps" is from the Static Pods page, not fetched in this task.
- Q37-10: relies on `roleRef` being in the request body (not in `Metadata`'s `objectRef`); reasoning from the Metadata definition on the Auditing page.

## Chapter issues
- "Each request carries an audit ID, so the events of its different stages can be correlated": true (the event has `auditID`), but the current Auditing page doesn't mention it; source it from the audit API reference if kept.
- Backend table: `--audit-webhook-mode` is listed among the webhook flags; the fetched page lists `--audit-webhook-config-file` and `--audit-webhook-initial-backoff` and describes the modes (batch default for webhook, blocking default for log, blocking-strict). Consistent.
- Static Pod note: the page mounts the policy file with `hostPath` type `File` and the log directory with `DirectoryOrCreate`; the chapter says this in prose only (fine).
- The page also warns that auditing increases API server memory consumption depending on the configuration; the chapter could mention it in the level-choice table (cost of `RequestResponse`).
