# Q-sncf-3a — questions report (2026-12-22)

58 questions in `content/sncf/questions/troubleshooting/`, prefix `sncf-3a-`, English only, all `status: draft`.

| Objective | Count | single | multi | dragdrop | ordering |
| --- | --- | --- | --- | --- | --- |
| 3.1.1 GUI and CLI troubleshooting | 34 | 24 | 6 | 3 | 1 |
| 3.2.1 Dashboards and reporting | 24 | 18 | 4 | 1 | 1 |

Difficulty 14 / 30 / 14 (24 / 52 / 24 %). 19 questions have an exhibit. Single-answer positions: a 9, b 11, c 12, d 10; in no `single` or `multi` question is a correct option the longest.

Check: `CERT=sncf npx tsx factory/validate.ts --prefix sncf-3a-` → 58 files, 0 problem(s).

## Sources

Read with WebFetch, normally one page at a time with a 15 s pause; no refusal. WebFetch gives a summary with short quotations, not the raw page, and the ends of a few long pages were not read.

- Administration Guide 10.x: troubleshooting, health, dashboards, reports, Context Explorer, scheduling, connection events. Device Configuration Guide 10.x: deployment.
- Threat Defense command reference: CLI use, clf–cz, d–r, sa–show a, show c, show d–h, show j–o, show p–r, show s–sz.
- Tech notes 212321, 214572, 214577, 215540, 217802, 222184, 116388.

## Course to correct or complete

- **Chapter 31, `show snort statistics` (to correct).** The chapter says that rising "blocked packets" mean a block by Snort. The command reference defines Blocked Packets as packets dropped in the data plane that never reach Snort; flows dropped on Snort's verdict are the "Blacklisted Flows". Tech note 212321 reads the counters less strictly. No question depends on this counter.
- **Chapter 31 (to complete), facts tested but not taught there:**
  - control and event channels, A and B (`sncf-3a-event-channel-role`): the chapter names the two channels only;
  - "Failed to authenticate peer" and path MTU, `configure network mtu` (`registration-pending-auth`, `registration-path-mtu`);
  - "Drain of unprocessed events" and double logging (`drain-unprocessed-events`);
  - `dig` through Management only, `show dns` for FQDN objects (`fqdn-object-no-address`);
  - Snort Busy counter (`snort-busy-counter`);
  - generate a troubleshooting file before any change, test at low traffic (`before-troubleshooting`);
  - a new deployment is needed before the next rollback, and what is not reverted (`rollback-consequences`; the first point is in chapter 28);
  - static NAT and a client that uses the real address (`asymmetric-nat-real-address`).
- **Chapter 34 (to complete):** Current Sessions reserved for administrators; red Custom Analysis widget and the system-wide switch; pause; refresh interval longer than the tab interval; widgets stay in their tab; headers and footers in PDF only; sliding windows only for statistics tables; time window of asset sections; an analyst edits only their own templates; visibility of generated reports; templates of an ancestor domain; list after a change of remote storage; the scheduler email carries only the status.

## Doubts for the reviewer

1. **Exhibits.** Layouts of `show access-list`, `show conn`, `show managers`, `sftunnel-status(-brief)`, `show rule hits`, `show snort statistics`, `show access-control-config` and `show route` come from the pages above, with fictional names, addresses, dates and counters; some are shortened. The N2 flag was placed in a line whose layout was seen with other flags. "Gateway of last resort is not set" is the usual text of the command, not seen on a page read here. The other blocks are tables in our own layout.
2. **`sncf-3a-asymmetric-nat-real-address`** relies on an ASA tech note (116388). Same data plane, but the message identifier can carry another prefix on Threat Defense, so only its text is quoted.
3. **`sncf-3a-analyst-foreign-template`**: the guide says that analysts edit only their own templates and that templates can be copied; that an analyst can copy another analyst's template is a deduction.
4. **`sncf-3a-reports-after-storage-change`**: the guide says only that the earlier reports are not in the list; the advice to move or download them first is ours.
5. **`sncf-3a-change-that-restarts-snort`**: "static route, NAT rule and port object do not restart Snort" comes from their absence in Cisco's list of causes.
6. **`sncf-3a-symptom-to-action`**: the reset with an application condition combines two behaviors of 212321 (packets needed for identification, then RST).

## Avoided

Menu paths, EVE, meaning of Blocked Packets, FIN flags of `show conn` (the page contradicts itself), order of the `system support trace` prompts, incomplete handshakes, whether Fastpath and Trust skip discovery. Captures, Packet Tracer, the engine debug and System Support Trace are left to `sncf-3b-`; event analysis and the management tools to `sncf-3c-`.
