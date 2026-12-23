# QZ-wlsd-43-n-plus-1 — quiz report (2026-12-23)

`content/wlsd/quizzes/43-n-plus-1.yaml`: 10 questions, objective 4.1.3. Types: single 6, multi 2, dragdrop 1, ordering 1. Check: `npx tsx factory/check-quiz.ts wlsd 43-n-plus-1` → 0 problem, 0 warning. The right answer is the only longest option in 0 of 6 `single` questions. All capacities recomputed.

## Sources read

www.cisco.com pages were read with WebFetch, which returns extracts: check the wording before quoting.

- N+1 white paper (17.4): WebFetch can't read the PDF; its text was extracted locally from the copy that WebFetch stored. Used for: no shared state, configuration or address; Layer 3; model and release; tags saved or mapped; time of the failover.
- N+1 page of the configuration model guide: same facts, identical WLAN security on all the N+1 controllers.
- Catalyst 9800 best practices (characters 0 to 300,000 of 324,861): about 80 % of the access point and client scale.

## Doubts

- `03`: the 80 % rule is general advice of Cisco. The stem says that the company applies it on the day of a failure too.
- `02`: the throughput as a third limit comes from the chapter and from the definition of central switching. The best practices sentence names only access points and clients.
- `07`: the order follows the white paper (state kept, new join, image download). That a slow link makes the download longer is arithmetic; no duration is given, except "under a second" and "about a minute" in the explanation.
- `08`: the page says that different WLAN security can stop the clients after a failover. The support of the scanners (WPA2 only) is in the stem, and the empty client list excludes the VLAN.
- `09`: reading of a test report. No Cisco page describes this test; each option is decided by a line of the exhibit.
- `10`: the 14 minutes for an image download, the use of the full capacity and all the limits are data of the case.

## Neighbors in the bank

- `10` with `wlsd-4b-np-headquarters-backs-up-plants` and `wlsd-4b-np-four-places-for-the-backup`: here one site chooses between four controllers on release, places, clients and link.
- `05` with `wlsd-4b-np-growth-of-two-halves`: here the capacities differ, so the protection works in one direction.
- `06` with `wlsd-4a-sso-three-controllers-in-stock`: requirements to designs here, use of a stock there.
- `04` with `wlsi-1a-saved-tag-unknown-on-backup`: a design choice here, a symptom there.

## Chapter to complete / correct

- `43-n-plus-1`: no error found.

## Access and rules

Each www.cisco.com WebFetch was alone in its message. No refusal, no `curl` on that site. No instruction addressed to an AI seen. No git command, no sub-agent. Scripts and the extracted text are in the private scratch folder only.
