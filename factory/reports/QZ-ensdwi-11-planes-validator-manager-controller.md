# QZ-ensdwi-11-planes-validator-manager-controller — report

`content/ensdwi/quizzes/11-planes-validator-manager-controller.yaml`: 10 questions, all `status: draft`. `check-quiz.ts`: 0 problems, 0 warnings (run again after the reread).

| Position | Objective | Type | Topic |
| --- | --- | --- | --- |
| 01 | 1.1.1 | single | Orchestration plane |
| 02 | 1.1.3 | single | OMP peers on the system IP |
| 03 | 1.1.2 | single | Manager over HTTPS for automation |
| 04 | 1.1.1 | single | Port hopping with a port offset |
| 05 | 1.1.3 | single | Number of TLOC routes (IPsec and GRE on one interface) |
| 06 | 1.1.1 | ordering | How the Validator admits a router |
| 07 | 1.1.2 | multi (3) | Where control and data policies are held and enforced |
| 08 | 1.1.1 | dragdrop | Private or public destination address (color, carrier, site ID) |
| 09 | 1.1.2 | single | Count of the Manager's control connections |
| 10 | 1.1.3 | single | OMP best path with a TLOC that is down |

Sources were fetched on 2026-12-22 (full page text, plus WebFetch on the design guide and the DevNet page): design guide, 26.x routing, onboarding and policies guides, tunnel interface command reference, DevNet API page. Every reference title was compared with the page title.

## Choices

- No `show` output is used. The exhibits of 08 and 10 are plain attribute tables, not device output. The exhibit of 05 uses only commands seen in the command reference.
- 06 covers only the Validator's side. The 26.x page says that the router and the Validator authenticate each other in parallel, so the stem states that the router has accepted the Validator's certificate.
- 09 states in the stem that each Controller has a single connection with the Manager. The design guide says so, but the chapter does not.
- 10 says that the Controllers send backup paths. By default they advertise only the best paths, so Edge1 would not receive all five.

## Chapter points for FIX-ensdwi-course

1. **Onboarding steps 2 and 3** read as sequential. The 26.x onboarding page says that the two authentications run in parallel.
2. **"A prefix advertised by a router with two transports therefore appears as two OMP paths, one per TLOC."** The 26.x page "OMP vRoute advertisement optimization using system path" (scope: IOS XE Catalyst SD-WAN 17.18.2) says that Controllers now send one vRoute advertisement per system IP to peers that support it, and fall back to one per TLOC for older peers or when a control policy differentiates by TLOC, color or service. The sentence needs a qualification. No answer in this quiz depends on it: 05 counts TLOC routes.
3. **Port hopping.** The 26.x port hopping page presents it as the default, while Q-ensdwi-1a notes that the interface guide deprecates "Port Hop" from 17.18.1a in favor of "Full Port Hop". 04 states that port hopping is enabled.

## Mock-exam question to recheck

- `ensdwi-1a-omp-send-path-limit` counts paths per TLOC with default settings (six paths, four advertised). Point 2 may change this on current releases. To be checked.

## Not verified

- The symmetric NAT rule of the chapter ("control connections must use TLS") was not found in the design guide passages read. No question uses it.
