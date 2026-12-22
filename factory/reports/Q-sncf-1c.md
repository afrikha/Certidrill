# Q-sncf-1c — questions, SNCF (300-710 v1.2), domain `deployment`, English only

Date: 2026-12-22. 54 standalone questions in `content/sncf/questions/deployment/sncf-1c-*.yaml`, all `status: draft`.

| Objective | Count | Types |
| --- | --- | --- |
| 1.3.2 (failover) | 26 | 18 single, 5 multi, 2 dragdrop, 1 ordering |
| 1.3.3 (ECMP) | 14 | 10 single, 2 multi, 1 dragdrop, 1 ordering |
| 1.3.4 (static route tracking) | 14 | 11 single, 2 multi, 1 dragdrop |

Total 39 single, 9 multi, 4 dragdrop, 2 ordering. Difficulty 14 easy / 26 medium / 14 hard. 18 questions have an exhibit. Correct single answers: a 9, b 10, c 10, d 10.

Checks: `CERT=sncf npx tsx factory/validate.ts --prefix sncf-1c-` and `content:validate -- --cert sncf --prefix sncf-1c-`: 54 files, 0 problem(s), 0 warnings.

## Sources (WebFetch, 2026-12-22)

- 10.x device guide: `ha-scale-high-availability`, `routing-ecmp`, `routing-static`. Cloud-delivered manager: "Configure an SLA monitor".
- Command reference: `s_4` (show failover), `s_8` (show sla monitor, show track).
- Tech notes: 221065, 217763, 212699 (failover), 217802, 221692, 223114, 220636 (routing, ECMP, dual ISP).
- One guessed address for 221065 returned 404; the right one was found by search. No 403.
- **Deviation:** pages were requested one per call, but several calls were sent in the same step with a `sleep` between them; it is not certain that the pauses separated the requests.
- WebFetch returns answers of a small model with short quotes, not the page itself: the facts were not checked on the raw pages.

## Doubts

1. **Exhibits.** Lines and columns come from the quoted samples of the Cisco pages. Spacing is partly mine, and names and addresses were changed. In `sncf-1c-ha-inside-not-monitored` and `sncf-1c-ha-waiting-standby-ip`, I assembled the `show failover` extract from single quoted lines; the 0.0.0.0 value comes from the text of the command reference, not from a sample.
2. **`sncf-1c-ha-hello-link-up`**: "Lina process crashed" comes from one use case of note 221065. The message itself only says that the link is up and the peer silent; the stem excludes power and link faults.
3. **`sncf-1c-track-backup-no-nat`**: the need for one NAT rule per provider interface comes from note 223114 (Device Manager); the symptom is my reasoning.
4. **`sncf-1c-ecmp-single-flow-test`**: "one flow stays on one path" follows from the documented hash; no sentence says it for a single transfer.
5. **`sncf-1c-ha-unregister-pair`**: the pages say that traffic processing continues when the pair is unregistered, but also that policies must be deployed again after registration "before traffic processing resumes". The question states continuity only for the time after the units leave FMC1.
6. **ECMP with tracking**: note 221692 documents both together. No question uses the combination, as the pipeline notes ask; the note could lift that restriction.
7. **Overlap**: `sncf-1c-ha-supported-platforms` has one option about Azure, close to `sncf-1d-azure-redundancy`. Batch 1b was not written yet when I compared the stems.

## Chapter to complete

Tested, but not taught in the course:

- Chapter 14: a subinterface cannot be the failover link (except chassis subinterfaces in multi-instance mode).
- Chapter 14: without a standby IP address, `show failover` shows 0.0.0.0 and the interface stays in Waiting.
- Chapter 14: `HELLO not heard from peer (failover link up, no response from peer)` points to a Lina crash; `(failover link down)` points to a power or hardware failure.
- Chapter 14: `configure high-availability disable` removes the configuration, unlike `suspend`.
- Chapter 14: after an unregistration, only the primary unit is added to the new Management Center; it discovers the secondary.
