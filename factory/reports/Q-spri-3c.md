# Q-spri-3c — questions, SPRI, domain `policy` (2026-12-23)

38 questions in `content/spri/questions/policy/`, prefix `spri-3c-`: 3.2.9 (12), 3.2.10 (11), 3.3.1 (15). Types: single 28, multi 6, dragdrop 3, ordering 1. Difficulty: 10 easy, 19 medium, 9 hard. 24 questions have an exhibit, 15 lines at most each. `CERT=spri npx tsx factory/validate.ts --prefix spri-3c-`: 0 problem. Right answers of the `single` questions: a 6, b 6, c 8, d 8; the right answer is the longest option (ties included) in 6 of 28.

## Sources read

- IOS XR: routing guide 26.x, chapters routing policy (whole page in several reads) and IS-IS; RPL command references (ASR 9000, first half; Cisco 8000, `show rpl`; XR 12000 4.1, `policy-global` and the `set` commands); IS-IS commands (NCS 5000: `propagate level`, `redistribute`, `default-information originate`, `metric-style`; XR 12000 4.1: `show isis route` codes).
- IOS XE: IS-IS route tags (17.x), IS-IS commands L to V, route leaking tech note 13796, `match community`, `ip community-list` (SD-WAN qualified reference), `set level`.
- RFC 5302, 8092, 8642, 5130 (text, `curl` on rfc-editor.org).

WebFetch returns extracts, so the sentences were not compared word for word with the pages.

## Doubts

1. **`community matches-within`** (`dd-community-conditions`): documented in the ASR 9000 command reference, absent from the course. See below.
2. **OR between two statements of a standard community list, IOS XE** (`xe-list-and-or`): the pages cited describe the AND inside one statement. The OR was read only for `ip extcommunity-list` (Catalyst 3850 reference); the entry `ip community-list` of the main reference couldn't be reached. The course already teaches this rule.
3. **`set weight`** (`weight-stays-local`): the only page read that describes its local meaning is the old XR 12000 reference. The attribute table of the 26.x extract has no weight line, so no question depends on the direction of a weight.
4. **`default-information originate` without a policy**: the command reference asks for a default route in the routing table, the 26.x guide says that the route is always announced. Both questions give a static default route.
5. **`isis-exit-metrics`**: the total (cost to the router plus the metric set by the policy) is the ordinary IS-IS calculation; no Cisco page read states it in this form.
6. **`prepend-by-parameters` and `trace-delete-and-add`**: results worked out by hand from the documented rules (order of the actions, original values, order of the parameters).

## Overlap with the other batches

Compared with the `spri-3a-` and `spri-3b-` files present while I was writing. Two drafts were replaced because `spri-3b-set-delete-in-use` and `spri-3b-tag-isis-metric-style` test the same decisions. No `spri-3d-` file existed yet: compare its redistribution questions (3.3.2) with `isis-untagged-lost` and `isis-distribute-list-hole`.

## Chapter to complete / correct

- `35-regex-communities-attributes`, section "Testing communities", table that starts with "`community matches-any SET` | At least one community of the route matches an entry of the set": add `community matches-within SET`, true when every community of the route matches an entry of the set. Source: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/routing/command/reference/b-routing-cr-asr9000/routing-policy-language-commands.html
- `35-regex-communities-attributes`, section "Adding, replacing and deleting communities", table of actions: add `delete community not in SET` (same source, and the attribute table of the 26.x guide).
- `36-igp-route-manipulation`, section "Redistribution into IS-IS": add that IOS XR doesn't redistribute the default route into IS-IS; `default-information originate` announces it, in level 2 unless a policy sets the level. Source: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/routing/configuration/guide/b-routing-cg-asr9000-26xx/implementing-is-is.html

## Access and rules

- **One slip on www.cisco.com**: the first WebFetch of `iri-cr-s1.html` was sent in the same message as a local `ls`. All the other www.cisco.com fetches were alone in their message, and no `curl` was used there.
- One guessed address (`irg-cr-book/bgp-i1.html`) returned 404. No refusal (401, 403, 429).
- No instruction addressed to an AI noticed in the pages. No git command, no sub-agent, no page saved in the repository; the course was not edited.
