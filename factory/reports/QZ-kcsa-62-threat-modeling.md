# QZ-kcsa-62-threat-modeling — report

File: `content/kcsa/quizzes/62-threat-modeling.yaml` (10 `single`; objectives 6.2.1 ×4, 6.2.2 ×3, 6.2.3 ×3; difficulties 1,1,2,2,2,3,3,3,3,3). Check: 0 problem(s), 0 warning(s).

## Pages fetched (2026-12-05)
attack.mitre.org Containers matrix (ATT&CK v20: tactic columns incl. Stealth and Defense Impairment, Resource Hijacking under Impact, Scheduled Task/Job under Execution/Persistence/Privilege Escalation); kubernetes.io Kubelet authentication/authorization, Securing a Cluster (metadata API, kubelet access, quotas), API Priority and Fairness (stable since v1.29, enabled by default), Service Accounts (`automountServiceAccountToken: false`); CNCF Cloud Native Security Whitepaper v2 (STRIDE examples, ATT&CK).

## Mock-exam overlap avoided
Bank: STRIDE etcd backup / repudiation / spoofing control / EoP scenario / image tag; ATT&CK tactic vs technique, Escape to Host, Unsecured Credentials, Valid Accounts in several tactics, Implant Internal Image; detective control for exec, revisit model, likelihood × impact, accept residual risk, PSA against privileged/hostPath/hostPID.
Quiz: DoS → availability; Resource Hijacking → Impact; API Priority and Fairness for API DoS; CronJob → Persistence tactic; default-deny NetworkPolicy first; kubelet anonymous-auth + Webhook; Defense Impairment vs Stealth; metadata API → information disclosure + egress NetworkPolicy; privileged-namespace exception (RBAC + detection); earliest break in an ATT&CK chain (token automount).

## Doubts / unverified
- STRIDE property mapping (DoS = availability) is standard but not stated word for word on a fetched page; the whitepaper gives only examples per category.
- Q62-06: the read-only port (10255) explanation is from general knowledge; the fetched kubelet page excerpt covered anonymous auth and AlwaysAllow/Webhook only.
- Q62-07 depends on the v19+ tactic names (Stealth / Defense Impairment), confirmed on the v20 matrix. Older KCSA material still says Defense Evasion; Defense Evasion is not offered as an option to avoid two defensible answers.
- Reference title of the MITRE page kept as "Containers Matrix - Enterprise | MITRE ATT&CK" (as in other quizzes); the bank uses "Matrix - Enterprise - Containers | MITRE ATT&CK®". Exact HTML title not re-checked.

## Chapter issues
- Chapter's ATT&CK table puts Deploy Container under Execution only: correct for v20. It lists Valid Accounts under Privilege Escalation and Initial Access, also correct; Stealth also contains Valid Accounts in v20 (not mentioned, minor).
- The whitepaper fetched still names the "Defense Evasion" tactic (written before v19); consistent with the chapter's note that both names circulate.
- Nothing wrong found.
