# Q-clcor-3d — questions, CLCOR, domain callcontrol (3.3.6, 3.3.7, 3.4.1, 3.5.1), 2026-12-23

62 questions in `content/clcor/questions/callcontrol/`, prefix `clcor-3d-`, English only.

| Objective | Questions | single | multi | dragdrop | ordering |
|---|---|---|---|---|---|
| 3.3.6 | 14 | 10 | 2 | 1 | 1 |
| 3.3.7 | 14 | 10 | 3 | 1 | 0 |
| 3.4.1 | 24 | 18 | 4 | 1 | 1 |
| 3.5.1 | 10 | 8 | 1 | 1 | 0 |

- Difficulty: 16 easy, 30 medium, 16 hard. 23 questions have an exhibit.
- The task's type mix adds up to 61; there is one more `single` (46).
- The correct answer is the longest option in 4 of 46 `single` questions, ties included. Positions: a 10, b 10, c 14, d 12.
- Checks: `CERT=clcor npx tsx factory/validate.ts --prefix clcor-3d-` gives 0 problem; `content:validate` gives 0 problem and 0 warning.
- Most pattern exhibits of 3.3.7 were replayed with a short script (closest match, longer possible match, urgent or not). It checks the arithmetic, not a real cluster. `up-national-overlap` and `up-speed-dial` were checked by reading.

## Pages read

- www.cisco.com (WebFetch extracts): feature guide 15 (FAC and CMC), note 81541, features guide 4.1(3) (FAC and CMC), CDR fields 15, note 200477 (urgent priority), design guide 5.x (dial plan, first 200,000 characters), validated design 12.x (call control, first 200,000 characters), system configuration guide 15 (call routing), note 222342 (Dialed Number Analyzer), RTMT guide 15 (system performance monitoring; traces and logs, first 100,000 characters; counters, in part), troubleshooting guide 12.5 (dial plans), note 22325, administration guide 14 (usage records), system error messages 15 (characters 500,000 to 700,000).
- developer.cisco.com: AXL (overview, developer guide, download of the WSDL), UDS (developer guide, user resources), RisPort70, PerfMon, WebDialer, JTAPI, TAPI.

## Doubts

1. **Facts found only in old guides.** Reorder tone for an invalid code or a level that is too low (`fac-reorder-after-code`, guide 4.1(3)): the guide for 15 only says that the call isn't routed. Closest match with an urgent pattern (design guide 5.x, already accepted in C-clcor-4). The stems say "a Unified CM cluster", without a release, where such a fact decides.
2. **Urgent priority on translation patterns.** The validated design 12.x says that these patterns "are provisioned as urgent patterns". No page read says what the default is. `up-three-objects` asks only where the option exists.
3. **En bloc dialing and urgent priority.** No page read says what happens to a longer number sent in one block when an urgent pattern matches its beginning. All the questions concerned say that digits arrive one by one.
4. **Urgent priority on a variable-length pattern** (`\+!`): not asked.
5. **`authorizationCodeValue` in the call records.** The guide for 15 has this field; older guides say that the code itself isn't written. `fac-shared-code-records` uses only the name and the level of the code.
6. **FAC and speed dials.** The guide for 15 contradicts itself (see C-clcor-5): not asked.
7. **Several calling search spaces in a trace** (`mon-trace-list-of-the-line`): applies the documented rule (line before phone) to a `pss` field; no Cisco page shows this exact extract.
8. **TAPI on Windows** (`api-three-soap`): the DevNet page suggests it through its list of supported Windows versions, without a sentence that says it. It is only a wrong option.
9. The traces, SIP messages, call records and results of the analyzer are rebuilt as short extracts. They aren't copies of a screen.

## Overlap with other batches

Compared with `clcor-3a-`, `clcor-3b-`, `clcor-3c-` and the 3.5 questions of `clcor-3e-`. Questions on pickup groups and on the deletion of a partition were dropped (tested by 3c), and the questions on WebDialer and JTAPI were changed (3e tests the HTML form and the need for events). The `clcor-3f-` files cover other objectives (3.6.3, 3.7); only their objectives were checked.

## Access

- **One slip**: the WebFetch of note 22325 went out in the same message as a WebSearch. Every other www.cisco.com WebFetch was alone. No `curl` on that site; `curl` was used only on developer.cisco.com.
- The Dialed Number Analyzer guide 11.5 (PDF) opens on a landing page: not used, not cited. How the tool treats codes, hunt pilots and unregistered devices remains unverified, and no question asks it.
- Some developer.cisco.com pages gave no answer within 30 seconds (AXL FAQ, UDS status codes, AXL with curl): not used. No refusal, and no instruction to an AI seen.
- No git, no sub-agent, no page saved in the repository.

## Chapter to complete / correct

No error found. Optional additions:

- `36-dial-plan-monitoring-tools`, section `dna`, after "In a cluster, Cisco recommends one node only, the one that processes the fewest calls.": the tool works with a synchronized copy of the database. If synchronization was disabled, enable it, then restart the service. Asked in `mon-dna-old-dial-plan`. Source: https://www.cisco.com/c/en/us/support/docs/troubleshooting/222342-troubleshoot-call-routing-issue-via-cucm.html
- `36-dial-plan-monitoring-tools`, section `digit-by-digit`, after "**Query Wizard** keeps only the files that contain a text, such as a phone number.": add **Monitor User Event** in Real Time Trace, which raises an alert when a text appears. Asked in `mon-watch-for-a-text`. Source: https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cucm/service/15/rtmt/cucm_b_cisco-unified-rtmt-administration-15/cucm_b_cisco-unified-rtmt-administration-1251su2_chapter_01000.html
- `36-dial-plan-monitoring-tools`, section `state-of-devices`, table row "Device search": with **Any Status**, a device can appear several times; the latest time stamp gives the present state. Asked in `mon-gateway-two-rows`. Source: https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cucm/service/15/rtmt/cucm_b_cisco-unified-rtmt-administration-15/cucm_b_cisco-unified-rtmt-administration-1251su2_chapter_011.html
- `36-dial-plan-monitoring-tools`, section `state-of-devices`, "Unified CM found no available route in a route list": the doubt noted in C-clcor-6 is settled by the system error messages for release 15 (all members busy, out of service or not registered). Source: https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cucm/err_msgs/15_x/ccmalarms15.html
- `36-dial-plan-monitoring-tools`, section `which-tool`, table row "**Route Plan Report**": it also lists the unassigned directory numbers and can delete them. Asked in `mon-unassigned-number`. Source: https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cucm/admin/14SU2/adminGd/cucm_b_administration-guide-14su2/cucm_b_test-adminguide_chapter_01001.html
- `35-authorization-codes-toll-fraud`, section `fac-configuration`, after "Both are found in the call records": the record gives the name and the level of the code, so the name must identify a person. An invalid code or a level that is too low gives the reorder tone. For a blind transfer made by an application, no tone is played and the application must send the code. Sources: https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cucm/callReportingBillingAdmin/15/cucm_b_reporting-billing-administration-guide-15/cucm_b_reporting-and-billing-administration-guide_chapter_01010.html , https://www.cisco.com/en/US/docs/voice_ip_comm/cucm/admin/4_1_3/ccmfeat/fsfaccmc.html and https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cucm/admin/cucm_b_feature-configuration-guide-for-15/cucm_mp_c3725ee0_00_client-matter-codes-and-forced.html
- `31-digit-analysis`, section `urgent-priority`, list "Good uses": add the national +E.164 route pattern of fixed length, which overlaps `\+!`. Source: https://www.cisco.com/c/en/us/td/docs/solutions/CVD/Collaboration/enterprise/12x/120/collbcvd/control.html
- `31-digit-analysis`, section `urgent-priority`, "If `\+!` were urgent, it could be routed as soon as it is the best match, thus after the first digits of an external number.": no page read confirms this sentence. Confirm it or remove it.
