# Q-clhct-5a: 41 questions, CLHCT domain `migration` (5.1.1, 5.1.2)

Date: 2026-12-23. Files: `content/clhct/questions/migration/clhct-5a-*.yaml`, English only, all `draft`.

| Objective | Questions | Subjects |
|---|---|---|
| 5.1.1 | 16 | Proxy with a password, new proxy and telemetry service, verification code, first action by status, service for each need, deletion of a cluster group, certificate profile, renewal of a self-signed certificate, missing quality data, Owner User ID, peak utilization of trunks, endpoint adoption, mismatched users, change of the groups of Directory Service, trace level for the call analysis, benefits for a migration |
| 5.1.2 | 25 | Users created at the start, one PSTN option per location, features that link batches, identity before calling, region, route removed before the port, old directory numbers and hunt pilots, route list, PSTN by calling search space, what can be removed, flash cut, two-step path, rules of moved and unmoved users, block of numbers, contacts from Unified CM, licenses by group, pilot, review of an assistant's plan, load of the Local Gateway, project phases, final PSTN move |

- Types: single 30, multi 7, dragdrop 3, ordering 1. Difficulty: 10 easy, 21 medium, 10 hard. Exhibits: 18.
- Answers of the single questions: a 8, b 6, c 7, d 9. The right answer is the only longest option in 9 of 30.
- Check: `CERT=clhct npx tsx factory/validate.ts --prefix clhct-5a-` → `41 files, 0 problem(s)`.
- Calculations: 150/200 = 75 %, 41/48 = 85.4 %, 23/30 = 76.7 %, 96/120 = 80 %; 140 + 85 = 225, and 140 + 85 + 245 + 240 + 490 = 1,200; batches of 18 + 14 + 11 = 43 users; 1,400 + 900 = 2,300 of 2,850 users.
- Exhibits are simplified tables written for the questions, not screens or logs of the products.
- Compared with the stems of CLCOR and of the other CLHCT batches present at the end (`4b` and `5b` included). Two questions of this batch were replaced because the same decision existed: calling number of a route list (`clhct-5b-route-list-user-can-call-inside-only`) and numbers added as inactive (`clcor-5b-num-prepare-before-port`).

## Sources read (all with `curl`, 200)

`https://help.webex.com/en-us/article/`: `jv0u1db`, `nzt6c0b`, `55mug2`, `fg3qim`, `x8s8vs`, `ty4jte`, `oh49ck`, `np48a3j`, `n8xe443`, `ntm7wvk`, `14611x`, `eg4iz8`, `nk5whej`, `4yz2zd`, `nw9po3o`, `nqojzwt`, `q0pgpb`, `mtvlkdb`, `nqijxlv`, `x3f0tm`, `n3ijtao`, `wkj3f0`, `pou6mk`, `h68cdcb`, `ajh6iy`, `svoi86`, `x974bd`, `n19c71`, `noolw6w`, `n0xb944`, `fs78p5`. Not all of them are cited.

## Doubts

1. **Change of the groups in Directory Service** (`ccuc-directory-remove-a-group`): the page `14611x` says that the removal of a group isn't propagated by the periodic synchronization and that the cluster must be provisioned again. Lower on the same page, it says that nothing can be modified "except for the group settings". The question follows the first passage, which describes this exact case.
2. **Mismatched users** (`ccuc-dry-run-mismatched`): the stem says that the users come from an LDAP directory. The page doesn't describe the case of local end users.
3. **Endpoint adoption** (`ccuc-phones-to-leave-behind`): the names of the categories are simplified, and the stem says that they are separate. The page doesn't say it in these words.
4. **License at organization level** (`mig-license-given-too-early`): the page `q0pgpb` presents both levels as valid. The question depends on the exhibit, not on a general recommendation.
5. **Final PSTN move** (`mig-order-final-pstn-move`): the stem states that all the numbers are ported together, as in `mtvlkdb`. Another project can port by location.
6. **Old directory numbers**: `q0pgpb` accepts "disable" or "delete". No question opposes the two.
7. **Old hunt pilot and old route** (`mig-queue-number-stays-behind`, `mig-cleanup-before-the-port`, `mig-test-after-the-batch`): the pages give the tasks. The symptoms come from the normal choice of the most precise pattern on Unified CM.
8. **DNS and NTP** (`mig-references-to-old-system`): the page only names what is removed. The reasons to keep these two servers are general knowledge.
9. **Near neighbours**, different decisions: `mig-features-that-link-batches` and `clhct-4b-mig-shared-line-batch`; `ccuc-audio-quality-empty` and `clcor-5f-ccuc-unconnected-calls` (same four parameters, other answer).

## Access and rules

- No www.cisco.com page was needed. No 401, 403 or 429, no robot check.
- No git, no sub-agent, no page saved in the repository. No instruction addressed to an AI was seen.

## Chapter to complete / correct

`WX/` = `https://help.webex.com/en-us/article/`. No error found. To add:

- `51-cloud-connected-uc`, after "Read the dry run result before you enable the synchronization: a long list of **new** and **mismatched** users suggests a wrong mapping.": a later change of the groups in the agreement isn't applied by the periodic synchronization; disable Directory Service for the cluster and provision it again (`WX/14611x`).
- `51-cloud-connected-uc`, analytics: peak utilization of a trunk = peak calls ÷ maximum concurrent calls; in endpoint adoption, "unregistered" and "registered without a call" are two categories (`WX/ntm7wvk`).
- `51-cloud-connected-uc`, after "To remove a cluster, delete it in Control Hub: the agent and the module are uninstalled.": a cluster group is deleted only after its clusters are moved to another group or deleted (`WX/nzt6c0b`).
- `52-control-hub-hybrid-migration`, after "A licence template by group gives Webex Calling to every member of a directory group.": don't also assign Webex Calling at organization level, because the services of the two assignments are added together (`WX/q0pgpb`).
