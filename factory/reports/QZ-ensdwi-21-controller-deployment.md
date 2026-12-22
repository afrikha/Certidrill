# QZ-ensdwi-21-controller-deployment — report

- File: `content/ensdwi/quizzes/21-controller-deployment.yaml`, 10 questions, all `status: draft`. `check-quiz`: 0 problems, 0 warnings.
- Objectives: 2.1.1 (1, 6), 2.2.1 (4), 2.2.2 (3, 7), 2.2.3 (2, 5, 8, 9, 10).
- Formats 6-10: multi, ordering, single (exhibit), multi, dragdrop (exhibit).
- Pages fetched with WebFetch on 2026-12-22. WebFetch returns a summary with short quotes, not the raw page. Three reference titles (disaster recovery, cluster management, 26.2.x resources) are copied from the mock-exam bank, which FIX-ensdwi-bank-controllers checked; WebFetch gave only their short form.

## Chapter points to check (FIX-ensdwi-course)

- Section install-manager, steps 2 to 4: the chapter puts the login (`admin` / `admin`) after the persona and the storage formatting. The ESXi page and the bring-up page put the console login before the storage selection and the format, then a reboot. Neither page places the persona prompt relative to the login. Question 7 does not test the login or the storage step.
- Same section: the chapter has no step for the SD-WAN Manager certificate itself, nor for the cluster creation. The guide (Deploy a Cisco SD-WAN instance) gives: create the VM, configure each instance, configure the certificate settings and generate the certificate, create the cluster. Question 7 follows this order.
- Section redundancy, "automated by an arbitrator": still not found on the disaster recovery page, already reported by FIX-ensdwi-bank-controllers. Question 9 only uses the administrator-triggered switchover.
- Section redundancy, `max-control-connections`: the chapter does not say that the lower of `max-omp-sessions` and `max-control-connections` applies (MIN(MOS, MCC) on the affinity page). Question 8 depends on it; one sentence in the chapter would help.

## Notes

- Question 7: the guide does not say when Data nodes get their certificates. The cluster management page does not mention certificates before the join. The order rests on the four steps of the deployment page and on the rule that Data nodes are added after the three Compute+Data nodes.
- Question 9: the disaster recovery page is from the 17.x guide; I did not look for a 26.x equivalent.
- Question 10: the exhibit is our own summary of the 26.2.x tables (SAIE disabled), not a copy of a Cisco table. The even split of the Validators is a condition of the stem; the page states the half-and-half split for the Controllers.
- Questions 7 and 10 both use the "three Compute+Data, then three Data" rule, also tested by `ensdwi-2a-scale-manager-data-nodes`; here it is one step of a longer decision.
- No question depends on the points logged as contradictory (migration duration, snapshot retention, who upgrades Cloud-Pro components, letter case of the organization name).
