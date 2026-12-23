# Q-spri-3a — 40 questions, domain `policy` (2026-12-23)

## Result
- 40 files `content/spri/questions/policy/spri-3a-*.yaml`: 3.1.1 (17), 3.2.1 (11), 3.2.2 (12).
- 29 single, 7 multi, 3 dragdrop, 1 ordering. Difficulty 10 / 20 / 10. 27 questions have exhibits.
- `CERT=spri npx tsx factory/validate.ts --prefix spri-3a-`: `0 problem(s)`.
- Correct options of the 29 singles: a 6, b 9, c 7, d 7. The correct option is never the only longest one; it shares the longest length in about seven.
- When I finished, `content/spri/questions/` held no other batch, so I could compare my drafts only with the ENARSI route map questions. The later batches of the domain should compare with this one, mainly 3.2.4, 3.2.7 and 3.2.10.

## Pages read
- `XRR/implementing-routing-policy.html` (ASR 9000, 26.x), in several parts: dispositions, original values, precedence, attach points, editing.
- Cisco 8000 command reference, `m-rpl-commands-1.html`: `done`, `drop`, `pass`, `med`, `destination in`, `rib-has-route in`, `show rpl`.
- NCS 540 routing guide 7.11, `implementing-routing-policy.html`: attributes by attach point, OSPF refuses a policy that tests a BGP community. Not used as a reference.
- `XEI/m_irg-route-map-continue.html`; tech notes `49111-route-map-bestp.html` and `223145-best-practices-for-route-map.html`; `RPL-Webinar-Slides-CLN.pdf` (Cisco webinar; text taken from the copy that WebFetch saved).
- WebFetch returns extracts made by a small model, so the wording of the pages was not seen in full, the PDF apart.

## Doubts
1. "One policy in each direction for a neighbor" on IOS XR (`prefix-list-and-route-map`) comes from chapter 31 and the shape of Cisco's examples. I saw no sentence that states it.
2. "Route maps have no parameters and no nested tests" (`rpl-only-structures`) is supported by the documented structure of route maps and by the RPL chapter. I saw no Cisco sentence that says it in these words.
3. `policy-with-remark-only`: the default drop is documented. That a policy with a remark only can be attached follows from the guide's "null policy" example, and the stem says that the commit succeeds.
4. Results of the traces were worked out by hand from the documented rules, not on a router.
5. The `continue` page has a sentence on routes that aren't denied by default after `continue`, which is hard to reconcile with the implicit deny. The one question on `continue` ends with an explicit empty `permit` entry, so it doesn't depend on it.
6. The NCS 540 attribute table doesn't list a MED test at a BGP neighbor in the extract read, while the guide's own examples use `if med eq` in ordinary policies. I treated the extract as incomplete.

No question depends on the doubts of C-spri-6: no tag set, no meaning of a `route-type` value, no `ge` below the mask, no `ospf cost` against `ospf-metric` (only `set med` against the names of other protocols), and "refused when it is attached" without saying whether at the line or at the commit.

## Chapter to complete / correct
- `32-rpl-operations-semantics.en.md`, table of attach points, line "BGP dampening … The route isn't dampened: it is not refused". Possible addition: "A route that passes without a `set dampening` is dampened with the default parameters." Source: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/routing/configuration/guide/b-routing-cg-asr9000-26xx/implementing-routing-policy.html
- No error found in chapters 31 and 32.

## Access and rules
- **One slip**: the fetch of `49111-route-map-bestp.html` was sent in the same message as a local file read. The other www.cisco.com fetches were alone.
- No refusal, no `curl`, no instruction addressed to an AI noticed. No git, no sub-agent, no page saved in the repository.
