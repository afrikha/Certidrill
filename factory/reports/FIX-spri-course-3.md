# FIX-spri-course-3 — correction pass, SPRI chapters 31 to 37 and their quizzes (2026-12-23)

Checks: `check-cert.ts spri` 0 problem, `check-quiz.ts spri` 0 problem and 0 warning, `content:validate -- --cert spri` 0 problem and 0 warning. No bank question changed: no correction makes one wrong.

Short names of the sources:

- RPL guide: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/routing/configuration/guide/b-routing-cg-asr9000-26xx/implementing-routing-policy.html
- RPL 5.1: https://www.cisco.com/c/en/us/td/docs/routers/xr12000/software/xr12k_r5-1/routing/command/reference/b_routing_cr51xxr12k/b_routing_cr51xxr12k_chapter_01000.html
- RPL ASR 9000: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/routing/command/reference/b-routing-cr-asr9000/routing-policy-language-commands.html
- IS-IS guide: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/routing/configuration/guide/b-routing-cg-asr9000-26xx/implementing-is-is.html
- BGP 8000: https://www.cisco.com/c/en/us/td/docs/iosxr/cisco8000/bgp/cumulative/command/reference/b-bgp-cr-cisco8000/m-bgp-commands-8k.html

## Changed files: chapters

- `31-rpl-route-maps-compared`: `continue` with a number jumps over the entries between, a `deny` included, which becomes an `elseif` (used by quiz question 31-06). https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/ip-routing/b-ip-routing/m_irg-route-map-continue.html
- `31`, second point: "one policy in each direction" isn't stated on any page read. The sentence now says only that the policy named in `route-policy NAME in` or `out` holds the whole logic.
- `32-rpl-operations-semantics`: default dampening parameters for a route accepted without `set dampening`; places where `tag` is set (OSPF and IS-IS `redistribute`; for BGP, `table-policy` only); deletion in two commits for an attached policy or a set that it uses. RPL guide, RPL 5.1.
- `34-prefixes-tags-route-types`: example of a wildcard entry in a prefix set, tag at `table-policy` (RPL 5.1); tag in dotted decimal on IOS XE, https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_ire-en-rou-tags.html
- `35-regex-communities-attributes`: `community matches-within` (also true for a route without a community) and `delete community not in`; key point completed. RPL ASR 9000.
- `36-igp-route-manipulation`:
  - `eq 32` replaced by `ge 25`, as decided (lengths 25 to 32);
  - default route not redistributed into IS-IS by default (IS-IS guide), announced in level 2 only without a policy: https://www.cisco.com/c/en/us/td/docs/iosxr/ncs5000/routing/b-ncs5000-routing-cli-reference/b-ncs5000-routing-cli-reference_chapter_01.html
  - command for the change of distance, `distance ospf external 200`: https://www.cisco.com/c/en/us/td/docs/iosxr/ncs5500/routing/b-ncs5500-routing-cli-reference/b-ncs5500-routing-cli-reference_chapter_010.html
- `37-bgp-filtering-steering`:
  - router ID between external paths only with `bgp bestpath compare-routerid` (BGP 8000);
  - `received-only`: https://www.cisco.com/c/en/us/support/docs/ip/border-gateway-protocol-bgp/13753-25.html
  - conditional advertisement on IOS XE: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irg-bgp4.html
  - announcement lost after a low local preference (quiz question 37-10; combination of rules that the chapter already gives);
  - a few sentences shortened to limit the length.
- `33-sets-hierarchical-policies`: no change. The results of `pass`, `done` and `drop` in a child used as a condition were read again in the RPL guide.

## Changed files: quizzes

- `31`, question 05: the explanation no longer says that a route map has no `or`; it uses the documented "and" between two `match` commands. Reference replaced by https://www.cisco.com/c/en/us/support/docs/ip/border-gateway-protocol-bgp/49111-route-map-bestp.html
- `32`, question 05: rewritten. The rule of `elseif` is in the stem (the pages read only say "a sequence of tests"), and the question asks for the repair. The answer stays `b`.
- `34`, question 08: rule of the bits 0 and 1 in the stem. Question 10: the stem says that a `deny` line of a prefix list acts as the one of an access list, because note 49111 speaks of access lists only.
- `35`, questions 01 and 08: page that defines `+` and parentheses added: https://www.cisco.com/c/en/us/td/docs/ios/termserv/configuration/guide/xe_16/tsv-xe-book/tsv_reg_express.html. Question 09: the refusal of option d no longer rests on what `delete community` does to large communities.
- `36`, question 08: reference replaced by the IS-IS guide, which says that the summary is announced instead of the level 1 prefixes. Question 09: rule of redistribution in the stem.
- `37`, question 03: reference BGP 8000 added (`bgp auto-policy-soft-reset disable`). Titles of six references aligned with the other quizzes.
- `33`: no change.

## Not confirmed / left as is

- Router ID on IOS XR: the page "How BGP path selection works" gives this step without the condition of the command reference. The chapter follows the command reference.
- `set tag` at the IS-IS redistribution (C-spri-6, doubt 6): one extract of the RPL guide left the tag out, a second one, asked about this point, shows it in the "Set" column. Kept.
- `default-information originate` without a default route in the routing table: the two pages still differ. Not in the chapter.
- `elseif`: no page read says in one sentence that only the first true branch runs. Chapters 31 and 32 and quiz questions 32-07, 32-10 and 37-08 keep this meaning.
- `bestpath-compare`: tech note 217097 names the keyword for "the show bgp commands", with a VPNv4 example. No page read shows the IPv4 unicast form used in chapter 37 and quiz question 37-02.
- Wildcard entries in a prefix set: the guide calls a bit 1 a "do not match" condition; its example (first byte 10, third byte 1) shows that the bit is ignored.
- Syntax of `show bgp neighbors … received routes`, spelling of the exact option of `match community`: unchanged, not tested.
- Chapter 37 is a little above 2,200 words (`wc -w`, tables included).

## Priority for the human review

- `spri-qz-32-05` (new question on the same exhibit).
- Chapter 37, sentence on the router ID, because of the two pages that differ.
- Chapter 31, point 4 on `continue`: the translation into `elseif` is worked out from the documented rules.

## Access and rules

- **One slip on www.cisco.com**: the WebFetch of the Cisco 8000 BGP command reference was sent in the same message as a local command (`cat` and `grep`). All the others were alone in their message. No `curl`.
- No refusal. WebFetch returns extracts: sentences weren't compared with the full pages.
- No instruction addressed to an AI noticed in the pages. No git command, no sub-agent, no page saved in the repository.
