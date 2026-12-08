# FIX-ccst-it-bank-helpdesk — correction pass, `content/ccst-it/questions/helpdesk/` (en + fr)

Scope: 79 files (batches Q-ccst-it-1a, 40 files on 1.1.1 and 1.2.1; Q-ccst-it-1b, 39 files on 1.2.2 and 1.3.1–1.3.8). I read every file in full, in both languages. Ids, objectives, types, difficulty and `status: draft` are unchanged. No file was created or deleted. Every content fix is made in both languages.
Check: `npm run -s content:validate -- --cert ccst-it --prefix ccstit-1` → 79 files, 0 problem(s), 0 warning(s).

Sources read on 2026-12-08:
- Cisco pages through WebFetch: www.cisco.com refuses scripted requests with 403.
- The Cisco severity PDF: text extracted locally with `pdftotext`.
- Webex, Microsoft Learn and OWASP pages: fetched directly.

## Changed files
- **Reference titles, Cisco Troubleshooting Overview.** In 38 files, "Troubleshooting Overview" is now the full page title "Troubleshooting Overview [Support] - Cisco Systems". Source: https://www.cisco.com/en/US/docs/internetworking/troubleshooting/guide/tr1901.html. The files are every `ccstit-1b-*` file except `cause-error-code`, which cites only the Microsoft page. The files are:
  - cause-apipa-scope, cause-simple-first;
  - define-best-statement, define-first-action, define-questions, define-split;
  - doc-category-trends, doc-dd-ticket-uses, doc-error-code-search, doc-failed-steps, doc-handoff, doc-kb-outdated, doc-kb-recurring, doc-link-previous, doc-no-password, doc-root-cause, doc-screenshot-pii, doc-useful-details, doc-workaround;
  - docchg-missing, docchg-trace, docchg-what;
  - gather-dd-open-closed, gather-scope, gather-sources, gather-what-changed;
  - impl-dd-steps, impl-one-change, impl-outside-role;
  - observe-conditions, observe-full-function, observe-print-multi;
  - plan-backup, plan-order-steps, plan-shared-change;
  - repeat-escalate, repeat-multi, repeat-undo.
- **Reference titles, Microsoft Learn.** "Common Windows Update errors" is now "Common Windows Update errors - Windows Client | Microsoft Learn". Source: https://learn.microsoft.com/en-us/troubleshoot/windows-client/installing-updates-features-roles/common-windows-update-errors. Files:
  - `ccstit-1b-cause-error-code`
  - `ccstit-1b-doc-error-code-search`
- **Reference title, ipconfig.** "ipconfig" is now "ipconfig | Microsoft Learn" in `ccstit-1b-cause-apipa-scope`. Source: https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ipconfig
- `ccstit-1b-doc-failed-steps` (en + fr), **rewritten as a near-duplicate.** It tested the same decision as `ccstit-1a-note-failed-steps`: record the failed steps and their results so that nobody repeats them. Batch 1a's report (doubt 6) had asked for this check. It now tests another 1.2.2 decision. A note says "Crash fixed by turning off the add-in", and an app upgrade is planned. The answer is to add the add-in's name and version and the app version, so that the fix can be found by searching and its applicability judged later. The id, objective (1.2.2), type (single) and difficulty (1) are kept. Sources:
  - https://www.cisco.com/c/en/us/support/web/tac/technical-services-resource-guide.html ("Software versions and types of equipment" among the details to provide);
  - Troubleshooting Overview (the problem/answer database).
- `ccstit-1a-note-password-reset` (en + fr), **stem fixed.** The correct note says "Identity verified by callback", but the stem never said how identity was verified. The stem now says so: "by calling her back at the number listed in the staff directory". The answer is unchanged. Source: https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html (already cited).
- `ccstit-1a-note-missing-results` (en + fr), **unverified label removed.** The French service name « Spouleur d'impression » (batch doubt 4) could not be confirmed on a fr-fr page, so exhibit step 2 now reads "Restarted the PC." / « Redémarré le PC. ». The answer does not depend on it.
- `ccstit-1a-ticket-quick-fix` (fr only), **unverified key label removed.** The French key label « Verr. Maj » (batch doubt 4) could not be confirmed. It is replaced by « le verrouillage des majuscules (Caps Lock) » in the stem and in the option c explanation. The English text is unchanged.
- `ccstit-1b-gather-sources`, **reference added.** The explanation says that the Application log records application errors with their time, a point batch 1b took from general knowledge. It is now backed by a second reference, "Eventlog Key - Win32 apps | Microsoft Learn" (Application log: "Contains events logged by applications. For example, a database application might record a file error."). Source: https://learn.microsoft.com/en-us/windows/win32/eventlog/eventlog-key. I confirmed the French name « observateur d'événements » on https://learn.microsoft.com/fr-fr/windows/win32/wes/windows-event-log
- `ccstit-1a-priority-matrix-manager` (fr), **made equal to the English.** The French matrix said « un site, un service ou une application critique », but the English says "a site, a department or a critical service". It now reads « un site, un département ou un service critique ». The option b explanation and the stem (« directrice de département ») were aligned to match.
- `ccstit-1b-gather-dd-open-closed` (en + fr): the explanation said "her own words" / « l'utilisatrice », but the stem's user has no gender. It now says "their own words" / « l'utilisateur ».

## Checked, no change needed
- **Cisco Service Level Management white paper** (title confirmed). It supports:
  - tier 1 working "up to 15 minutes" (`time-limit-escalate`);
  - tier 1's goal of "Resolution of 40% of incoming calls" (`kpi-tier1-resolution`);
  - severity 3 as "loss of redundancy" (`dd-severity-levels`);
  - response and resolution metrics per priority;
  - the reported, accepted, escalated and closed timestamps (`m-response-timestamps`);
  - updating problems in real time (`note-write-when`);
  - the SLA elements (`m-sla-contents`, `sla-definition`).
- **Cisco Severity and Escalation Guidelines** (PDF title confirmed): severity 1 down, 2 degraded, 3 partially degraded, 4 information request with no impact. This matches `dd-severity-levels` and `priority-factors`.
- **TSRG** (title "Support - Technical Services Resource Guide - Cisco" confirmed): a meaningful case title, the problem history and the relevant outputs.
- **Webex "View your contact center KPI cards"**:
  - Average Service Level is the percentage of contacts "connected, chosen to opt out of the queue, dequeued, or terminated within the queue" within the SLA timeframe (`service-level-meaning`);
  - Average Handle Time includes connected time and wrap-up time;
  - Contacts Abandoned are those "terminated in the queue before getting connected to an agent";
  - Longest Contact Currently in Queue is also on the page.

  These match `dd-queue-kpis`, `kpi-morning-peak` and `kpi-tier1-resolution`. The Webex titles are the pages' own `<title>`.
- **Microsoft "Common Windows Update errors"**:
  - 0x80070422 = ERROR_SERVICE_DISABLED (service stopped or not running);
  - 0x8024401B = proxy authentication required;
  - 0x80072EFD/EFE = time-outs (firewall or proxy);
  - 0x8007000D = invalid data or corruption.

  This confirms `cause-error-code` and `doc-error-code-search`.
- **Microsoft "ipconfig"**: the Remarks name DHCP, APIPA and the alternate configuration (`cause-apipa-scope`).
- **Arithmetic and exhibits**, all recomputed:
  - `sla-business-hours`: response 40 min > 30 min, so missed; resolution Mon 15:00–17:00 (2 h) + Tue 08:00–13:30 (5.5 h) = 7.5 business hours ≤ 8, so met; 22.5 calendar hours;
  - `sla-at-risk-notify`: 75 % of 4 h = 3 h, so the notification was due at 12:00, and the deadline is 13:00;
  - `kpi-weekly-backlog`: 55 + 430 − 370 = 115;
  - `queue-next-ticket`: P2 tie broken by age, so 4105;
  - `priority-matrix-manager`: low impact × low urgency = P4;
  - `repeat-escalate`: 14:25 → 15:00 = 35 min.
- **Retired products**: none in this domain (no Azure AD, pcAnywhere or Windows 10 as a correct answer).
- **Other near-duplicates**, kept because they test a different decision or a different objective:
  - `note-exact-error` (1.2.1, describe the problem exactly) and `doc-error-code-search` (1.2.2, make the ticket searchable);
  - `note-password-reset` (1.2.1, a complete note on a reset) and `doc-no-password` (1.2.2, a credential offered by the user);
  - `m-queue-practices` (principles) and `queue-next-ticket` (applying the tie-break to an exhibit);
  - `note-missing-results` (results missing in a hand-over) and `note-failed-steps` (failed steps left out).

## Not confirmed / left as is
- **Help-desk practice with no page on an accepted host** (batch doubts 1a-1 and 1b-1). These rest on course chapter 11 and the closest Cisco or Webex page:
  - FCR as "no escalation or call-back";
  - the reopened-ticket rate;
  - the impact × urgency matrix (given in the exhibit of `priority-matrix-manager`);
  - "priority then age";
  - knowledge-base, category, workaround and "waiting" statuses.

  No answer depends on an outside convention that contradicts these pages.
- **`ipconfig /all` APIPA excerpt** (`cause-apipa-scope`). The field labels ("Autoconfiguration IPv4 Address", "(Preferred)") are the usual Windows output but are not on a fetched page. The answer depends only on the 169.254.x.x address, the 255.255.0.0 mask and the empty gateway, which the ipconfig page's APIPA remark supports.
- **French UI names not fetched on a fr-fr page**: « Explorateur de fichiers » (`observe-full-function`) and « complément » (the Office term for add-in, in the rewritten `doc-failed-steps`). Neither decides an answer.
- **The Troubleshooting Overview title** was read through WebFetch, because direct requests to www.cisco.com get 403. The same holds for the other two Cisco page titles.
- The fictional error "TS-1042" (`note-exact-error`) is an in-house application message, as the stem says.
