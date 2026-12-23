# Q-spcor-2c — 49 questions, domain `networking` (SPCOR)

Date: 2026-12-23. English only. Files: `content/spcor/questions/networking/spcor-2c-*.yaml`.

- Per objective: 2.4.1 = 12, 2.4.2 = 11, 2.4.3 = 10, 2.4.4 = 16.
- Types: 36 single, 8 multi, 3 dragdrop, 2 ordering. Difficulty: 14 / 21 / 14. Exhibits in 14 questions.
- Correct option is the longest (ties included) in 9 of 36 single questions. Positions of the right answer: a 10, b 11, c 7, d 8.
- Check: `CERT=spcor npx tsx factory/validate.ts --prefix spcor-2c-` → 49 files, 0 problem(s).

## Compared with the other batches

`spcor-2a-` (IS-IS) and the OSPF files of `spcor-2b-` share no subject with this batch. The questions of `spcor-2b-` on 2.3.1 (`spcor-2b-bp-*`) appeared at the end: nine of the seventeen were compared by content, the others by name. Three of my questions tested the same decision and were replaced (longest match before attributes, result of `bgp bestpath med always`, one path announced with multipath). `spcor-2b-bp-older-external-stays` asks for the default behavior, and `sel-xr-compare-router-id` for the command that changes it.

**The batches `spcor-2d-`, `spcor-2e-` and `spcor-2f-` didn't exist yet, so they weren't compared.** The closest risks:

- 2.4.5 and 2.5.1: `sel-dd-need-tool`, `sel-local-pref-direction`, `sel-weight-one-router`.
- 2.6.1 and 2.6.2: `nbr-xr-no-session`, `nbr-xr-ipv6-only-router-id`, `af-xr-ipv6-without-policy`, `af-xe-route-map-wrong-place`.

SPRI was compared through the list of names of `spri-1b-` and six of its files. Near subjects with another decision: `spri-1b-missing-med-wins` (the cause) and `sel-xr-missing-med` (the command); `spri-1b-xr-ipv6-client-missing` and `af-xr-ipv6-without-policy`. The ENCOR and ENARSI questions were compared by their last lines only.

## Pages read (WebFetch returns extracts, not the full text)

- IOS XR: ASR 9000 "Implementing BGP" 26.x (characters 0 to 300,000); ASR 9000 BGP command reference; Cisco 8000 BGP guide (path selection, order of comparisons, tuning, best path suppression, address families, timers, template precedence, route reflectors, aggregates, enabling BGP, private AS, soft reconfiguration, statistics); NCS 5000 BGP guide 7.2.x; the old CRS 4.0 BGP reference (`network`, `default-originate`, `aggregate-address`, `ignore-connected-check`, `next-hop-self`, `neighbor`).
- IOS XE: BGP command reference A–B and a part of M–N; "Configuring a Basic BGP Network" (first half); Catalyst 9300 "Implementing Multiprotocol BGP for IPv6"; notes 13753 and 5441.
- RFC 4271 and 5492: passages searched in the text. RFC 4760 and 4456: downloaded, 4760 only searched, 4456 not reread.

## Doubts

1. **Old reference.** The rules for `network`, `aggregate-address`, `default-originate` with a policy and `ignore-connected-check` were read in the CRS 4.0 reference, because the current references are cut before these commands. `default-originate` (Cisco 8000) and `ignore-connected-check` (Cisco 8000, "Enable BGP routing") are confirmed on current pages, except for the policy condition. Prefer a current page if one can be read.
2. **`nbr-xr-two-links-ttl-one`**: the page asks for a TTL of 1 with `ignore-connected-check`. That the packets leave with this TTL by default is common protocol behavior, not a sentence that I read.
3. **`af-xr-family-refused`**: the page says that the family can't be configured under the neighbor first. The stem says "refuses" and doesn't say when (line or commit).
4. **`af-xe-no-default-family`**: the stem says that no IPv4 route is exchanged, and says nothing about the state of the session.
5. **`sel-xe-policy-not-applied`**: the IOS XE guide says that sessions must be reset after a policy change. The unchanged value is a fact of the stem.
6. **`adv-xe-network-mask`**: the classful mask when `mask` is missing is standard IOS knowledge. It wasn't read on a page today, and only the explanation of a wrong option uses it.
7. **Exhibits** are composed: configurations from the commands read, one IOS XR summary on the format of chapter 25, and tables of facts elsewhere. Nothing was captured on a router.
8. **Titles**: the title of the M–N command page is taken from other questions of the repository. The extract that I read didn't show it.
9. The Cisco 8000 page on path selection doesn't separate the case of two external paths as clearly as the ASR 9000 guide (suppression only when both are external). The question follows the ASR 9000 guide and the page "Suppressing best path changes".

## Chapter to complete / correct

No error found. Subjects that the bank tests and the chapters don't teach:

- `25-bgp-sessions-address-families`, after "**eBGP between addresses that aren't directly connected** needs `ebgp-multihop`, with a maximum number of hops, on both routers. An example is a session between the loopbacks of two border routers joined by two links.": add that IOS XR has `ignore-connected-check` for adjacent routers, with a TTL of 1, and that `ebgp-multihop` is for a path through other routers (three hops for two routers between the peers). Source: https://www.cisco.com/c/en/us/td/docs/iosxr/cisco8000/bgp/bgp-config-cisco8000/r-wrapper-enabling-and-setting-up-bgp/t-enable-bgp-routing.html
- Same chapter, "If the hold times differ, the lower one is used.": add that `timers` under the neighbor overrides `timers bgp`. Source: https://www.cisco.com/c/en/us/td/docs/iosxr/cisco8000/bgp/bgp-config-cisco8000/r-wrapper-bgp-neighbor-and-session-configuration/t-adjust-bgp-timers.html
- Same chapter, section `ipv6`: on IOS XE, link-local peers (`update-source` with the interface, route map with a global next hop), and a neighbor command outside a family acts on IPv4 unicast. Source: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/16-6/configuration_guide/b_166_rtng_9300_cg/b_166_rtng_9300_cg_chapter_0100.html
- Same chapter, "The summary shows one family.": add that `show bgp summary` without a family means IPv4 unicast on IOS XR. Source: https://www.cisco.com/c/en/us/td/docs/iosxr/cisco8000/bgp/bgp-config-cisco8000/r-wrapper-core-bgp-configurations/r-bgp-address-family-configuration-and-behavior.html
- `27-bgp-attributes-path-selection`: `bgp bestpath as-path ignore`, `bgp default local-preference` (a policy overrides it), and `default-metric`. Also: the MED option must be the same on all the routers of the AS. Sources: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/routing/command/reference/b-routing-cr-asr9000/bgp-commands.html , https://www.cisco.com/c/en/us/td/docs/iosxr/cisco8000/bgp/bgp-config-cisco8000/r-wrapper-bgp-path-selection-and-route-preference/r-influencing-path-selection.html and https://www.cisco.com/c/en/us/support/docs/ip/border-gateway-protocol-bgp/13753-25.html
- `28-bgp-advertisement-redistribution`: `network … backdoor` (an unused item of `adv-dd-sources`) and `show bgp neighbors … advertised-routes` on IOS XR. Sources: https://www.cisco.com/c/en/us/td/docs/routers/crs/software/crs_r4-0/routing/command/reference/rr40crs1book_chapter1.html and https://www.cisco.com/c/en/us/td/docs/iosxr/cisco8000/bgp/bgp-config-cisco8000/r-wrapper-bgp-dynamic-neighbors-and-resource-management/display-bgp-system-and-network-statistics.html

## Access and rules

- **Two rule slips, both mine:**
  1. The WebFetch of note 217097 went out in the same message as a shell command (reading SPRI questions and downloading RFC texts).
  2. Two www.cisco.com WebFetches (address families and timers, Cisco 8000 guide) went out in one message.
  All the other www.cisco.com fetches were alone in their message. No `curl` on www.cisco.com.
- Two web searches limited to cisco.com were sent in one message with a local command.
- No refusal by any site. No instruction addressed to an AI noticed in the extracts.
- No git command, no sub-agent, no page saved in the repository. Private folder: RFC texts and the scripts that wrote the files.
