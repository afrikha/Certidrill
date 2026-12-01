# QZ-gcp-psoe-53-case-management — report

File: `content/gcp-psoe/quizzes/53-case-management.yaml` (10 questions, 8 single + 2 multi, objectives 5.3.1 x5 and 5.3.2 x5). Check: 0 problem(s), 0 warning(s).

## Pages fetched (2026-12-01)
- Set the SLA: alert vs case SLA, precedence (playbook → stage → priority), priority SLA resets on priority change, new priority rule applies to existing cases only on priority change, hourglass C/A, green/gray, pause/resume logged on Case Wall, pause on close / resume on reopen.
- Integrate Siemplify with Google SecOps (action reference part): Assign Case (Assigned User takes precedence over Assignee), Change Case Stage values, Change Priority (overwrites, even lower), Change Alert Priority (raising an alert above the case raises the case), Mark As Important (no input), Case Tag (Delimiter splits), Close Case / Close Alert reasons and parameters, Raise Incident (Critical, optional Soc Role), Set Case SLA / Set Alert SLA (playbook SLA overrides, max 30 days), Pause/Resume Case and Alert SLA.
- Configure the close case dialog (read for context; not cited).

## Doubts / unverified
- Q10: the docs say that raising an alert above the case raises the case and that a direct case priority change overwrites it; that lowering one alert (Change Alert Priority to Low) leaves the case at the other alert's High priority is inferred from "case priority defaults to the highest alert priority", not stated explicitly.
- Q9 distractor c: the chapter says the Incident stage can no longer be changed; the fetched Raise Incident description only says it marks the case Critical and raises it as an incident. The explanation avoids claiming irreversibility as a documented fact.
- Q8: the playbook actions' Message parameter is optional; the pause reason being visible on the Case Wall comes from the Set the SLA page (all pause/resume events are recorded on the Case Wall).
- The Set the SLA page currently shows two conflicting versions about a stage-based SLA when a case returns to an earlier stage (resume where it left off vs reset). Chapter 53 does not take a side; no question relies on it.

## Chapter vs. current docs
- Chapter 53 matches the fetched pages (stages, priorities, SLA precedence and behaviors, Set Case SLA 30-day cap, closure reasons, Disposition recommendation).
- Doc oddities seen on the Siemplify page (not chapter errors): Case Tag output section names "Add Vote To Entity"; Set Case SLA output table is headed "Search ASM Issues".
