# Q-ccst-it-1a: report

40 questions in `content/ccst-it/questions/helpdesk/`, prefix `ccstit-1a-`, in English and French, all `status: draft`.

- Objectives: 1.1.1 has 27 questions, 1.2.1 has 13.
- Types: single 29, multi 7 (six "Choose two.", one "Choose three."), dragdrop 3, ordering 1. All are scored all or nothing, with no NOTE sentence.
- Difficulty: 14 easy, 20 medium, 6 hard.
- 12 questions have text exhibits: a queue, a priority matrix, an SLA timeline, KPI reports, tickets, notes and an application message.
- Checks: `CERT=ccst-it npx tsx factory/validate.ts --prefix ccstit-1a-` reports 0 problem(s). `npm run content:validate -- --cert ccst-it --prefix ccstit-1a-` reports 0 problem(s) and 0 warning(s).
- Before writing, I checked `content/ccst-it/questions/`: it held no other questions.

## Sources fetched (2026-12-08)

- **Service Level Management: Best Practices White Paper - Cisco** (`www.cisco.com/c/en/us/support/docs/availability/high-availability/15117-sla.html`). It covers:
  - the content of an SLA (response, resolution and escalation);
  - support tiers, including tier 1's "work on problem up to 15 minutes, document ticket and escalate";
  - severity definitions, where loss of redundancy is severity 3;
  - targets for response and resolution time per priority;
  - an escalation matrix by elapsed time;
  - metrics, customer satisfaction surveys, and ticket timestamps (reported, accepted, escalated, closed) entered in real time.
- **Cisco Severity and Escalation Guidelines** (a PDF on www.cisco.com). WebFetch could not read it (compressed streams). I extracted the text locally with `pdftotext` from the fetched copy. It defines severity 1–4 by business impact: down, degraded, partially degraded, and none (an information request).
- **Support - Technical Services Resource Guide - Cisco**. It covers what to give when opening a case ("Meaningful case title stating the problem accurately", the problem's history, relevant output and logs), the severity levels and escalation.
- **View your contact center KPI cards** and **Supervise and manage Contact Center queues** (help.webex.com). They give the definitions of service level, average handle time, contacts abandoned, longest contact in queue and contacts in queue.
- **Logging - OWASP Cheat Sheet Series**. It lists "Authentication passwords" among the data that must not be recorded. I used it as the reference for "no passwords in tickets".

## Doubts and deviations

1. **General help-desk practice not stated verbatim on an accepted host:**
   - the first contact resolution (FCR) rate as "solved during the first contact without escalation or call-back";
   - the reopened-ticket rate as a quality KPI;
   - the impact × urgency priority matrix;
   - working "by priority, then by age" and the ticket lifecycle order (create, prioritize, work, resolve after confirmation, close).

   This is standard ITSM practice and matches chapter 11, but no Cisco page defines it. Webex names FCR only as a metric. The Cisco white paper gives tier 1 a goal of resolving 40 % of incoming calls. These questions cite the Cisco white paper or the Webex KPI page as their closest source.
2. **Severity vs priority.** The Cisco severity pages describe customer-to-TAC cases, not an internal help desk. I used them as the reference for impact-based levels (`dd-severity-levels`, `priority-factors`, `priority-matrix-manager`). The matrix in `priority-matrix-manager` is given in the exhibit, so the answer does not depend on any outside convention.
3. **Webex definitions vary between pages.** Abandoned, service level and handle time are defined slightly differently on different Webex pages. I followed the KPI cards page. `service-level-meaning` says the contacts "left the queue within the threshold", which matches that page (connected, opted out, dequeued or terminated within the SLA window).
4. **Windows labels written from memory, not fetched:**
   - "Print Spooler" / « Spouleur d'impression » (`note-missing-results`);
   - the « Verr. Maj » key (`ticket-quick-fix`).

   I replaced the quoted "Printer offline" status with a plain description so that I invented no UI string.
5. **Fictional message.** "Error TS-1042: Unable to reach the timesheet server" (`note-exact-error`) is the message of a fictional in-house application, not output from a real product.
6. **Scope boundary with batch 1b.** The 1.2.1 questions test describing the problem, the steps and the results: clear, concise, factual, comprehensive, no credentials, notes written in real time. Some are close to 1.2.2 (documentation useful for future interactions) and 1.3.8 (document the changes): `note-failed-steps`, `note-write-when`, `note-exact-error`. Check them against batch 1b for duplicate decisions.
7. **References not used.** The exam topics PDF (`learningcontent.cisco.com`) is not used as a reference: WebFetch could not read its text, and its exact title is uncertain ("Cisco Certified Support Technician: IT Support" according to the outline metadata).
