# C-spri-2 — course chapters 14 to 17 (BGP scaling, advertisement, multihoming, security)

Date: 2026-12-23. English only, all in `content/spri/course/chapters/`.

| File | Objectives | Words (`wc -w`) |
|---|---|---|
| `14-route-reflectors-confederations.en.md` | 1.4.1, 1.4.2, 1.5.2, 1.5.3 | 2,153 |
| `15-bgp-route-advertisement.en.md` | 1.5.1 | 2,055 |
| `16-multihoming-communities.en.md` | 1.5.4, 1.5.9 | 2,008 |
| `17-session-interdomain-security.en.md` | 1.5.5 | 2,053 |

Check: `npx tsx factory/check-cert.ts spri 14-route-reflectors-confederations 15-bgp-route-advertisement 16-multihoming-communities 17-session-interdomain-security` → 0 problem for these chapters.

The exhibits are built by me on output formats seen on Cisco pages, with documentation addresses; some lines and columns are cut. They were not captured on a router. Recomputed: 40 x 39 / 2 = 780; tie-breaks of the reflected paths; MED and IGP metric example; TTL 255 - 6 = 249 and 255 - 2 = 253; the six origin validation states; AS path of 4 against 2.

## Pages read (references for `course.yaml`, not edited here)

`X8/` = `https://www.cisco.com/c/en/us/td/docs/iosxr/cisco8000/bgp/bgp-config-cisco8000/` (IOS XR, one short page per subject). WebFetch returns extracts chosen by a tool: check a sentence before you quote it.

| Chapter | Page | How |
|---|---|---|
| 14 to 17 | `XRR/implementing-bgp.html` (R-cisco-33 §3.4) | WebFetch, all four parts |
| 14 | `X8/r-wrapper-bgp-routing-optimisation-and-convergence-techniques/c-bgp-route-reflectors.html` | WebFetch |
| 14 | `X8/r-wrapper-core-bgp-configurations/r-bgp-confederations.html` and `c-bgp-confederation-peerings.html` | WebFetch |
| 14 | `XEI/m_irg-int-features-0.html` (IOS XE) | WebFetch |
| 14 | https://www.cisco.com/c/en/us/support/docs/ip/border-gateway-protocol-bgp/13753-25.html (best path, `(64955 65003) 65089`, `confed-external`) | WebFetch |
| 14 | https://www.cisco.com/c/en/us/support/docs/ip/border-gateway-protocol-bgp/217097-bgp-path-selection-in-ios-xr.html (output format) | WebFetch, first 100,000 characters |
| 15 | `X8/r-wrapper-route-filtering-and-policy-enforcement/routing-policy-enforcement.html` | WebFetch |
| 15 | `X8/r-wrapper-bgp-next-hop-processing/c-bgp-next-hop-notifications.html` | WebFetch |
| 15 | https://www.cisco.com/c/en/us/support/docs/ip/border-gateway-protocol-bgp/218027-troubleshoot-border-gateway-protocol-bas.html (`(inaccessible)`, IOS XE) | WebFetch |
| 16 | `X8/r-wrapper-route-filtering-and-policy-enforcement/bgp-community-and-extended-community-advertisements.html` | WebFetch |
| 16 | https://www.cisco.com/c/en/us/support/docs/ip/border-gateway-protocol-bgp/28784-bgp-community.html and `13762-40.html` in the same folder | WebFetch |
| 17 | `X8/r-wrapper-bgp-session-security-mechanisms/` : `c-bgp-ebgp-security-gtsm.html`, `c-bgp-keychains.html`, `c-bgp-prefix-origin-validation-mechanisms.html`, and the inbound iBGP and outbound eBGP validation pages | WebFetch |
| 17 | https://www.cisco.com/c/en/us/support/docs/ip/border-gateway-protocol-bgp/217020-bgp-rpki-with-xr7-cisco8000-whitepaper.html | WebFetch |
| 17 | `XEI/m_irg-origin-as-0.html`, `XE17/m_irg-neighbor-0.html`, `XE17/m_bgp-support-for-tcp-ao.html` (IOS XE) | WebFetch |
| 14, 16, 17 | RFC 4456, 5065, 9107 (14); 4271, 8212 (15); 1997, 8326, 8642, 7999 (16); 5082, 6811, 8481, 9234, 9319, 10102 (17) | `curl`, relevant sections |

IOS XR command references: the current ASR 9000 page and the Cisco 8000 page are cut by the tool in the letter B or C. The commands that come later (`next-hop-self`, `route-reflector-client`, `send-community-ebgp`, `ttl-security`, `show bgp`, `show bgp nexthops`, `show bgp advertised`, `soft-reconfiguration inbound`) were read in the ASR 9000 reference for **release 3.9** (PDF returned by WebFetch), and `next-hop-self` also in the XR 12000 4.0 reference. They are old: prefer the pages above as references of the course and the questions.

## Facts not read on a page by this task

- `ibgp policy out enforce-modifications`: search extract, and R-cisco-33 §3.7 (read there).
- `allowas-in` on IOS XE, administrative distances of OSPF, IS-IS and static routes, `show ip bgp rib-failure` as a list, `^$`: ENARSI and ENCOR chapters or common knowledge, not reopened.
- RFC 8205, 8210, 8092 and 5925 are cited by title and purpose only.

## Doubts (no question may depend on them)

**Chapter 14**
- Does the IOS XR rule "no policy, no route" apply between members of a confederation? The Cisco pages speak of eBGP neighbors "in a different autonomous system" and don't mention confederations. RFC 8212 includes confederation boundaries. Safe: attach a policy. Don't ask what happens without one.
- How IOS XR displays a path from another member (`confed-external` was seen on IOS only). The exhibit is IOS XE for this reason.
- `allowconfedas-in`: 1 to 10, 3 by default on the page, but its example configures 1 and shows 3. Left out.
- The name of the error when a member presents the identifier (RFC 5065 §4 explains why the AS is wrong; the exact log line was not read).

**Chapter 15**
- `Not advertised to any peer` appears for several causes (no best path, iBGP route without a client). The 3.9 reference links these words to `no-advertise` only. Never use the line alone as the evidence.
- Next hop resolved by a default route on IOS XR: a command `bgp nexthop resolution allow-default` exists, its page was not reached. No question.
- Whether IOS XR advertises a best path that lost in the routing table: not read.

**Chapter 16**
- Large communities on IOS XE and `send-community`: not checked. IOS XR only.
- IOS XR `set community` keeps the well-known communities: from RFC 8642 (2019), not from a Cisco page. If a question needs it, state it in the stem.

**Chapter 17**
- **Is origin validation on by default on IOS XR?** The ASR 9000 guide says that it is enabled by default. The command reference and the Cisco 8000 white paper say that `bgp origin-as validation enable` is needed, and that routes are marked `D` without it. Safe: configure `validation enable` and `use validity`, or give the configuration in the stem.
- The white paper also says that Invalid routes aren't used by default. The guide and the command reference tie this to `use validity`. The chapter follows them.
- IOS XE: the page says in one place that `allow-invalid` is the default, and elsewhere that Invalid routes are refused by default. The chapter keeps the second, which the rest of the page supports. State the behavior in the stem when it decides.
- TTL security with multihop on IOS XR: the Cisco 8000 page configures both, the 3.9 reference says that `ttl-security` overrides `ebgp-multihop`. Excluded by the task, left out.
- The OpenSent or OpenConfirm symptom of one-sided TTL security comes from the 3.9 reference. Give the state in the stem.
- BGP roles were read on IOS XR only. Nothing was read about IOS XE. The IOS XR guide doesn't support the role `route-server`.
- TCP-AO on IOS XR: the guide asks for identical send and accept lifetimes in a key. The older `keychain` command supports a smaller list of algorithms. No question on an algorithm name.

## Notes for the question writers

- ENARSI 18 and 19 already have: reflection table, `send-community`, `^$`, best path on IOS XE, `ttl-security` against `ebgp-multihop`. Test here: the cluster ID fault with a lost session, originator ID with a duplicate router ID, confederation segments and MED, the gates of chapter 15, prepending beaten by local preference, communities lost by system, VRP arithmetic, OTC decisions.
- "Unusable next hop" exhibits must stay coherent: the router that sends the route must itself reach the next hop, otherwise it has no best path to send.

## Access and rules

- **Two slips on www.cisco.com, both mine, although the rule was in my instructions.** (1) The second WebFetch of the GTSM page was sent in the same message as a shell command (an empty `echo`). (2) The two confederation pages were sent as two WebFetch calls in one message. Every other www.cisco.com WebFetch was alone.
- No refusal (401, 403, 429) met. One PDF was too large for the tool (XR 12000 5.1 reference) and was not used.
- Web searches were used to find addresses; the facts taken from a search extract are listed above.
- No instruction addressed to an AI noticed. No git command, no sub-agent, no page saved in the repository, `course.yaml` not edited.

## Chapter to complete / correct

None known in these four chapters. To compare in the correction pass: chapter 35 (`additive`, names of the communities), 37 (filter on the origin state), 42 (`ibgp policy out enforce-modifications`), 114 (additional paths).
