# QZ-ensld-13-eigrp-design — report

File: `content/ensld/quizzes/13-eigrp-design.yaml`. 10 questions, all on 1.3.1 (the only objective of the chapter), English only.
Types: 7 single, 1 dragdrop (06), 1 ordering (07), 1 multi (09). Difficulty: 1, 1, 2, 2, 2, then 3 for 06 to 10. Correct letters of the singles: a 2, b 1, c 2, d 2.
`npx tsx factory/check-quiz.ts ensld 13-eigrp-design`: 0 problem(s), 0 warning(s).

## Overlap with the mock exam

The 23 bank questions on 1.3.1 (`ensld-1b-*`) were read first. The nearest pairs:

- 04 and `choose-second-carrier`: the bank fixes the variance and asks which offer to buy; the quiz asks for the lowest variance and the neighbors that share.
- 07 and `order-stuck-in-active`: the bank orders the events when a neighbor never answers; the quiz orders a normal query that a summary stops.
- 08 and `dual-hub-single-default`: opposite answer. The bank has two hubs and needs the learned default; the quiz has one hub and must keep the default after the loss of the core.
- 09 and `steer-with-delay`: the bank asks how to steer; the quiz tests the EIGRP share of a link whose bandwidth is overstated, and static routes behind a stub.
- 10 and `square-to-triangles`, `make-path-feasible`: the quiz decision is which of two routers needs the added circuit.

## Sources (read 2026-12-22)

- RFC 7868: text read by sections (2, 3.1 to 3.5, 4.2 to 4.4, 5.2.1, 5.3, 5.6).
- WebFetch extracts made by a small model, not the pages themselves: tech note 16406; IOS XE 17.x EIGRP (first part) and EIGRP Stub Routing; EIGRP command reference A through H (`eigrp stub`); routed access design guide (read for 07, not cited).
- The distances of 10 were recomputed with a script; 04 and 06 by hand.

- Process: one www.cisco.com WebFetch (stub routing page) was sent in the same block as a WebFetch to rfc-editor.org. No block held two www.cisco.com calls.

## Doubts

- 06, R4: that stubs are not queried comes from the routed access guide ("Suppressing queries") and chapter 13; my extract of the stub page (cited) did not quote it. That the router then loses the prefix at once, with no one to ask, is a deduction.
- 07: the sequence combines RFC 7868 (3.5, 4.3) with the tech note, whose example uses automatic summaries. The topology is mine. The bounding effect of a manual summary is confirmed by the routed access design guide.
- 08: the page extract gives the discard route's distance (5, then 250) and the single-exit advice. That the hub keeps advertising the summary after the loss of the core comes from chapter 13 and `Q-ensld-1b`, not from this extract. That it withdraws a learned default (08 b, 09 e) is a deduction, already noted in `C-ensld-1` and `FIX-ensld-bank-routing`.
- 02: the tech note says that summaries are configured per interface, on almost any bit boundary. "On any router" is the chapter's wording.
- 09: the command reference page is a classic IOS page. It says that `redistribute static` is still necessary with the `static` keyword, so the exhibit shows it.
- Titles: " - Cisco" at the end of the Cisco titles follows the titles already used in the bank.
- No question depends on the automatic summarization default (pipeline notes) or on the point below.

## Chapter to complete / correct

Chapter `13-eigrp-design`:

1. Section `feasible-successors`, to correct: "If A fails, B takes over immediately, although C has the better total. DUAL doesn't evaluate C without going active." RFC 7868 says the opposite for this table. A route stays passive only if the neighbor with the lowest total distance is a feasible successor, and section 3.2 adds that "it does not matter if there are Feasible Successors providing a worse-than-least-total-cost path". After the loss of A, C (3,900) has the lowest total and isn't feasible, so the route goes active although B is feasible. Sections 3.5 (introduction, events 2 and 4) are less strict: they keep the route passive when any feasible successor exists. The behavior of IOS XE was not verified. Simplest correction: give C a total above 4,200 (for example 4,500), and remove "although C has the better total". The related sentence "The backup is then used at once, without a query." needs the same condition. Source: https://www.rfc-editor.org/rfc/rfc7868.html
2. Section `stub-routing`, to complete: "Advertise static or redistributed routes, unless you add the keywords". Name the keywords (`static`, `redistributed`) and say that `redistribute static` is still necessary. Source: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/iproute_eigrp/command/ire-cr-book/ire-a1.html
3. Section `feasible-successors`, to complete (optional): two routers can't be feasible successors of each other for the same prefix, so tuning delay never protects both routers of a square. Question 10 uses this; it can be deduced from the condition the chapter gives. Source: https://www.rfc-editor.org/rfc/rfc7868.html

Mock-exam questions: no error found in the 23 questions. In `make-path-feasible` and `choose-second-carrier`, the feasible backup is also the lowest remaining total, so they don't depend on point 1.
