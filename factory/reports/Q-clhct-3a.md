# Q-clhct-3a — 59 questions, CLHCT domain `management` (2026-12-23)

Files: `content/clhct/questions/management/clhct-3a-*.yaml`. English only, all draft. World: Webex Calling and Control Hub.

| Objective | Questions | single | multi | dragdrop | ordering |
|---|---|---|---|---|---|
| 3.1.1 | 22 | 16 | 3 | 2 | 1 |
| 3.2.1 | 13 | 9 | 3 | 1 | 0 |
| 3.2.2 | 12 | 9 | 2 | 0 | 1 |
| 3.2.3 | 12 | 9 | 2 | 1 | 0 |

- Difficulty: easy 16, medium 27, hard 16. Exhibits: 32, all of 15 lines or fewer.
- Positions of the right answer (single): a 11, b 11, c 11, d 10. The right answer is the only longest option in 11 of 43, and tied in 7 more.
- Check: `CERT=clhct npx tsx factory/validate.ts --prefix clhct-3a-` → `59 files, 0 problem(s)`; `content:validate` → 0 problem, 0 warning.
- Compared with `clcor-5a-` to `clcor-5f-`, `clcor-6a-` and the CLHCT questions present (`config`, `cloudmgmt`). Two drafts too close to `clhct-2b-optimized-call-private-wan` and `clhct-2b-poor-sessions-by-provider` were replaced. `clhct-3b-` and `clhct-3c-` had no file yet at the last check.

## Sources read

`help.webex.com` with `curl` (all 200), `WX/` = `https://help.webex.com/en-us/article/`.

- Used as references: `frj1efb`, `nmug598`, `n0xb944`, `ni3wlvw`, `n4hssfr`, `npxvalo`, `fozeml`, `n5dkowx`, `njvdjf2`, `wkj3f0`, `pxtu15`, `h68cdcb`, `nzqvtyq`, `g1gtsdb`, `pou6mk`, `nvjt3ce`, `nsioxoi`.
- Read or skimmed only: `nt6eyxb`, `n0rlwxe`, `ajh6iy`, `bx6j0h`, `y27bej`, `32gfts`, `m96vr7`, `757iyo`.

## Doubts

1. **Time zone of an auto attendant, call queue or hunt group.** `njvdjf2` and `nsioxoi` say that it can be edited in the service. `ajh6iy` says that it can't be changed after creation. All agree that a change of the location doesn't update the service: `om-both-ends-early` asks only for this cause. Chapter 32 says "Edit each feature", which follows `njvdjf2`.
2. **`num-two-different-values`** rests on `nvjt3ce`, an older page, which separates the primary work number of the user record from the Webex Calling number. The exhibit shows both values and the number list, so the answer doesn't depend on the present form of the page.
3. **`loc-delete-refused`**: the pages describe the deletion of a location differently (`njvdjf2`, `ajh6iy`). The stem says that users, workspaces and services are already removed. The question uses only the rule on a local gateway used by other locations (`njvdjf2`).
4. **`loc-ord-first-call`**: the order trunk, PSTN connection, numbers, main number is put together from the prerequisites in `njvdjf2`. No page gives these four steps as one list.
5. **`om-gap-between-modes`**: `fozeml` says that outside every mode the service is in normal operation without a current mode. That the queue then treats the call as usual is the reading of chapter 32. All the modes of the exhibit have a schedule.
6. **`ts-anonymous-refused`**: `frj1efb` lists the rejection of anonymous calls under `CallRejected`. The exhibit excludes the other causes.
7. **`ts-ringing-calls-limit`**: the page gives the meaning of the reason but no figure for the limit. None is written.
8. **`om-reception-open-keys`**: support of mode keys on workspace devices may change. Check the limitation in `fozeml` before publishing.
9. The exhibits are simplified summaries written for the questions, not screens of Control Hub.
10. Not used: class of `UnassignedNumber` as refusal or failure, modes without a schedule, history periods, maximum counts, Interaction ID, non-portable numbers during a move to the Cisco PSTN (the instructions of `njvdjf2` and `wkj3f0` conflict).

## Chapter to complete / correct

Nothing wrong was found. These tested points are missing:

- **31**, section `segments`, "Useful columns": add **Answer indicator** (`Yes-PostRedirection`), **Answered Elsewhere** and the related reason `CallParkRetrieve`. Source: https://help.webex.com/en-us/article/nmug598
- **31**, section `outcome`, table of reasons: add `MaxConcurrentTerminatingAlertingRequestsExceeded` (unanswered calls to a local gateway, same calling and called number). Source: https://help.webex.com/en-us/article/frj1efb
- **31**, section `hops`: add the minute-by-minute view and its network details (BSSID, switch port), collected only if the organization allows it. Source: https://help.webex.com/en-us/article/frj1efb
- **31**, section `trends-logs`, "The phone must be registered at this moment.": add that a DECT base station is registered only while a handset is connected. Source: https://help.webex.com/en-us/article/n4hssfr
- **32**, section `mode-ignored`: add the default destination of a mode against the destination of one feature, and the **Mode Management** line keys (custom layout, not on workspace devices). Source: https://help.webex.com/en-us/article/fozeml
- **32**, section `mode-wrong`, "Amber | A mode was started early or extended": add that outside every mode period nothing can be extended. Source: https://help.webex.com/en-us/article/n5dkowx
- **32**, section `method`, "`TimeOfDay`: a redirection by time, for example a mode": add that selective forwarding gives the same value, and that the related reason (`CallForwardModeBased` or `CallForwardSelective`) separates them. Source: https://help.webex.com/en-us/article/nmug598
- **32**, section `location-dialing`: add that speed dials aren't updated after a longer extension length. Source: https://help.webex.com/en-us/article/pxtu15
- **32**, section `location-main-number`: add the toll-free main number and the callback number whose owner is deleted (https://help.webex.com/en-us/article/nzqvtyq), and the location whose gateway serves other locations (https://help.webex.com/en-us/article/njvdjf2).
- **32**, section `numbers`: add the last number of an organization and the prefix shown in the number list (https://help.webex.com/en-us/article/wkj3f0), numbers synchronized from Active Directory (https://help.webex.com/en-us/article/nvjt3ce), the automatic extension of an auto attendant (https://help.webex.com/en-us/article/nsioxoi), and the effects and limits of a user move, CSV included (https://help.webex.com/en-us/article/h68cdcb).

## Access and rules

No page of `www.cisco.com` was needed or opened. No refusal, no instruction addressed to an AI seen, no git, no sub-agent, no page saved in the repository.
