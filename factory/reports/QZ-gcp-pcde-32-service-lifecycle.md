# QZ-gcp-pcde-32-service-lifecycle — end-of-chapter quiz

## Output
`content/gcp-pcde/quizzes/32-service-lifecycle.yaml`: 10 questions `gcppcde-qz-32-01` to `-10`, English only, `status: draft`.
- Objectives: Q1 3.2.2, Q2 3.2.1, Q3 3.2.3, Q4 3.2.1, Q5 3.2.4, Q6 3.2.2, Q7 3.2.1, Q8 3.2.3, Q9 3.2.4, Q10 3.2.2.
- Types: 8 single, 2 multi (Q8, Q10; "Choose two.", 5 options, no scoring NOTE).
- Difficulty: 1, 1, 2, 2, 2, then 3 ×5.
- Check: `npx tsx factory/check-quiz.ts gcp-pcde 32-service-lifecycle` → 0 problem(s), 0 warning(s).

## Overlap with the mock exam
Avoided the bank's decisions (release channels, maintenance windows/exclusions, PRR, retirement callers/SA/project shutdown, toil cap, quota adjuster, quota alerts, shared/specific/peak reservations, CUD baseline, Flex-start batch, calendar mode fixed window, MIG signals/schedules/scale-in/init period/predictive, HPA/VPA, Cloud Run concurrency 1 and DB connections, postmortem practices, DORA CFR). Closest remaining: Q6 has the same answer as 3b-cap-calendar-mode-gpu (calendar mode) but is decided by the 7-day Flex-start limit and a flexible start; Q10 shares the reservation decision of 3b-cap-reservation-peak-event, combined with the quota prerequisite of reservations.

## Facts verified (WebFetch, 2026-12-01)
- Cloud Quotas overview: system limits can't be increased or decreased; quotas adjustable; quotas don't guarantee capacity.
- SRE book (toil): manual, repetitive, automatable, tactical, no enduring value, scales linearly; meetings/HR paperwork are overhead.
- Cloud Run autoscaling: no memory-based scaling; CPU and concurrency targets.
- Project liens: block project deletion until an Organization Administrator or Project Owner removes the lien; restriction `resourcemanager.projects.delete`; role `roles/resourcemanager.lienModifier`.
- Machine type (rightsizing) recommendations: based on 8 days of Cloud Monitoring metrics.
- Calendar mode: 1–90 days; GPU start ≥ 87 hours after request (TPU ≥ 6 h); A4, A3 Ultra/Mega/High/Edge, H4D, TPU7x/v6e/v5p.
- Flex-start VMs: max 7 days, no capacity guarantee (docs point to calendar mode for longer runs), can't use reservations.
- VM Manager Patch: patch deployments schedule recurring patch jobs; pre/post scripts; MIG VMs excluded by default; OS Config agent required.
- Autoscaler: unmanaged groups and MIGs with stateful configuration can't be autoscaled; default initialization period 60 s.
- Reservations: require unused quota (consumed at creation); billed while they exist; reservations hold capacity, CUDs are discounts; automatic vs specific consumption.
- DORA metrics; Cloud Deploy `targets rollback` creates a new rollout of the last successful release.

## Doubts / not verified
- Q4: the lien gcloud command on the fetched page is `gcloud alpha resource-manager liens create`; the question names only the lien and its restriction, not the alpha command.
- Q5: that a console change is reverted by the next Terraform apply, and that `ignore_changes` creates drift, is general Terraform behaviour, not on the referenced page.
- Q7: rollout options of patch jobs (zone by zone, disruption budget) were not on the fetched page; the question doesn't rely on them.

## Chapter issues (content/gcp-pcde/course/chapters/32-service-lifecycle.en.md)
- Feedback loops table lists four DORA metrics; DORA now publishes five (adds deployment rework rate) and classifies failed deployment recovery time under throughput, change fail rate and rework rate under instability.
- Cloud Run table: the docs describe adaptive concurrency tuning (effective concurrency lowered when CPU stays above 90 %); not in the chapter.
- Calendar mode: the 87-hour minimum lead time for GPU reservations (6 h for TPUs) and the 1-day minimum are worth adding; Flex-start: "can't use reservations".
- Retirement: liens are mentioned; the docs' CLI for liens is still `gcloud alpha`.
- MIG autoscaling table: the default initialization period (60 s) could be stated.
