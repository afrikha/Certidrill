# Q-clhct-1d — 47 questions, CLHCT domain `config` (2026-12-23)

Files: `content/clhct/questions/config/clhct-1d-*.yaml`. English only, all draft.

| Objective | Questions | Easy / medium / hard |
|---|---|---|
| 1.5.1 Site survivability | 21 | 5 / 10 / 6 |
| 1.6.1 Hot desking | 11 | 3 / 5 / 3 |
| 1.6.2 Auto attendant, hunt group, queue | 15 | 3 / 9 / 3 |

- Types: single 34, multi 8, dragdrop 3, ordering 2. Difficulty: easy 11, medium 24, hard 12.
- Exhibits: 23, all of 15 lines or fewer.
- Position of the right answer (single): a 7, b 9, c 10, d 8. The right answer is the longest option in 8 of 34.
- Checks: `CERT=clhct npx tsx factory/validate.ts --prefix clhct-1d-` → `47 files, 0 problem(s)`; `content:validate` with the same prefix → 0 problem, 0 warning.
- The file names of `clhct-1a-`, `clhct-1b-` and `clhct-1c-` present at the end were compared (other objectives, no common decision seen). Their stems were not all read.

## Sources read

`help.webex.com` with `curl`, all answered 200 (`WX/` = `https://help.webex.com/en-us/article/`): `d68vi1`, `w0qmeu`, `dgjdi9`, `n0qkgho`, `xftgfc`, `yp8gwt` (sections of the commands used), `eb1du4`, `n6fhptq`, `32gfts` (hoteling), `nsioxoi`, `o6rfjeb`, `nzkg083`, `n6wyx8t`. No page of `www.cisco.com` was needed.

## Doubts

1. **Time zone of a service.** `nsioxoi` lets the administrator edit it; `ajh6iy` (read by Q-clcor-5b) says the opposite. `aa-one-schedule-three-time-zones` states that each location and its auto attendant use the local time zone, and tests only that a schedule follows the feature.
2. **`sgw-hunt-group-circular`**: the page gives the four Control Hub patterns and the four IOS types in the same order, in one table row. The pairs are read from this order. The release (17.18.2) is in the stem.
3. **`sgw-new-user-before-test`**: the C-clhct-2 report lists "a user created since the last synchronization can't register" as a consequence, not a sentence of the page. The question shows the user missing from the list of the gateway and asks only how to synchronize now.
4. **`sgw-mobile-app-5g`**: the page says that a device with 4G or 5G "could" stay registered to Webex and be unable to call the site. The stem adds the evidence (no banner, calls to customers work).
5. **`cq-policy-priority`**: `nzkg083` gives the order Holiday, Night, Forced Forwarding, Stranded, and also says that forced forwarding is "independent of" the night and holiday routes. The question follows the explicit order.
6. **`sgw-endpoints-without-service`**: the page lists the Webex App on Windows and Mac only; the mobile app is excluded by its absence from the list.
7. **`aa-different-holiday-menu`**: a second auto attendant for holidays is a design built from documented settings (one after-hours menu for nights and holidays, selective forwarding by holiday schedule), not an example of the page.
8. Exhibits that show settings are summaries written for the questions, not screens of Control Hub. Port 8933 and the media range are in the page as default values.
9. **Operator action without a key press**: `nsioxoi` says that **Transfer call to operator** also applies after 10 seconds without a key, and elsewhere describes a separate action after the repeats. No question on this.

## Access and rules

No refusal, no instruction addressed to an AI noticed in the pages, no git, no sub-agent, no page saved in the repository.

## Chapter to complete / correct

Chapter `16-site-survivability`:
- Section `certificate`, "A certificate of the company's private authority isn't supported, even if the company's computers trust it.": add that a wildcard certificate isn't supported either. Source: https://help.webex.com/en-us/article/d68vi1
- Section `user-experience`, table "Park, pickup, barge, call pull": add that these softkeys don't look disabled on the phone. In the same table, "Shared lines" works for calls only: remote hold and resume and line state aren't available. Same source.
- Section `user-experience`, "the administrator writes them **by hand** on the gateway.": add the correspondence Top Down = `sequential`, Simultaneous = `parallel`, Circular = `peer`, Longest Idle = `longest-idle`; Weighted isn't supported. Same source.
- Section `control-hub`: `show voice register webex-sgw users brief` lists the users that the gateway knows. Source: https://help.webex.com/en-us/article/yp8gwt
- Section `colocation`, "In Control Hub, the managed gateway has the **Survivability Gateway** service, not the Local Gateway service.": add that an existing Local Gateway service is unassigned first. The sentence "The dial-peer groups of chapter 14 can't make this choice" holds for calls from the PSTN: calls from Webex Calling keep their dial-peer group. Source: https://help.webex.com/en-us/article/w0qmeu

Chapter `17-hot-desking-auto-attendant`:
- Section `hot-desking-workspace`, list of the conditions of the voice portal: add that a default voicemail passcode of the organization blocks this sign-in, that three wrong PINs lock the mailbox (reset the PIN), and that **Configure lines** in the user's **Hot Desking** settings adds lines. Source: https://help.webex.com/en-us/article/eb1du4
- Same list, "The short extension alone may belong to somebody else.": add that the extension works from another location if **Allow extension dialing between locations** is on and the extension is unique. Same source.
- Section `auto-attendant`, "A schedule doesn't act alone.": add that it uses the time zone of the feature, and that an organization schedule serves several locations. Source: https://help.webex.com/en-us/article/n6wyx8t
- Section `hunt-group-queue`: add the priority of the queue policies (holiday, night, forced forwarding, stranded), the option **Trigger policy when all agents are unreachable**, the estimated wait message as a prerequisite of the call back, and the order of the announcements. "**Forced forwarding**, independent of the schedules" should say that the holiday and night services come before it. Source: https://help.webex.com/en-us/article/nzkg083
