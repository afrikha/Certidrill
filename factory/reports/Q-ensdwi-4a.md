# Q-ensdwi-4a — report

## Result

- 55 questions, all `status: draft`, English only, in `content/ensdwi/questions/policies/`, prefix `ensdwi-4a-`.
- Per objective: 4.1.1 (control policies) 28, 4.2.1 (data policies) 27.
- Types: single 40, multi 9 (8 "Choose two", 1 "Choose three"), dragdrop 4, ordering 2.
- Difficulty: 14 easy, 27 medium, 14 hard.
- Exhibits: 18 questions (15 with a Controller or router configuration, 4 with a `show` output; `cp-wrong-site-list` has both). One more question (`dp-local-tloc-restrict`) quotes a `service-path` result in prose.
- Correct answer positions of the single questions: a 10, b 10, c 10, d 10. One single uses `shuffle: false` (the four TLOC actions in Cisco's order).
- Check: `CERT=ensdwi npx tsx factory/validate.ts --prefix ensdwi-4a-` → `55 files, 0 problem(s)`; `npm run content:validate -- --cert ensdwi --prefix ensdwi-4a-` → 0 problem(s), 0 warning(s).
- Scope kept away from the other batches of the domain: no question on VPN membership or topology templates (4.3), application-aware routing (4.4), or direct internet access, NAT and DNS redirection (4.5); service insertion (5.1) appears only as one item of a drag-and-drop list and as a distractor.

## Sources (fetched on 2026-12-22)

- Policies Configuration Guide, Release 26.x and Later: Configure centralized policies (CLI, wizard, match and action tables, apply, activate), Centralized policies configuration examples, Policy architecture, Controller Policy components, Configure and execute Controller policies, Best practice for Controller policy processing and application, Controller policy operation, Policy status and health monitoring, Policy validation, Localized policies, Configure localized policy using classic policies, Configure localized policy for IPv4 using the CLI.
- Cisco Catalyst SD-WAN Command Reference, Configuration Commands (`action`, `apply-policy`, `set tloc-action`).
- Qualified Command Reference: Policy Commands (`action` with `next-hop-loose`, `exceed`, `count`) and Troubleshooting Commands (`show sdwan omp routes`, `show sdwan policy from-vsmart`, `data-policy-filter`, access-list commands).
- The English chapters 41 and 42 were read; the questions stay within them.

## Exhibits

- Controller configurations use the compact layout of Cisco's examples page (change-tloc, prefer-west-hub, tcp-only: two-space indent, no `!`), with `apply-policy` written `site-list NAME control-policy NAME out` as in the command reference example. `set preference 50` and `set tloc ... encap ipsec` stay on one line as in those examples; `set tloc-list` likewise.
- The data policy `apply-policy` exhibit with no direction copies the layout of Cisco's vm9 example.
- Router access lists and the `sdwan` / `interface` / `tunnel-interface` / `access-list ... in` block follow the layouts of the localized policy pages (SCP example, SNMP fragment example).
- `show sdwan policy from-vsmart` exhibits follow the IOS XE samples of the Troubleshooting Commands page (policer example with `direction`, next-hop example). `show sdwan omp routes` uses the legend layout of the same page, as Q-ensdwi-1a did.
- The `service-path` output was not reproduced as an exhibit: Cisco's only sample also contains an AAR block, and the question states that no AAR policy applies, so its lines are quoted in prose.

## Doubts for review

1. **Overlapping site lists.** The 26.x best-practice page says a site in two site lists with the same policy type gives "unpredictable" behavior; the command reference says the commit fails (release 15.4), then that overlapping sites are supported (16.3), and its own example overlaps at site 70. Only one distractor (`cp-one-policy-per-direction`, option c) touches this, and it is wrong under every reading; its explanation quotes the 26.x wording.
2. **TLOC list preference.** The 26.x guide (control policy actions) says the TLOC with the highest preference is used and equal preferences give ECMP; the command reference says the lowest preference wins for `set tloc-list` in data policy. `cp-tloc-list-ecmp` uses two equal preferences, so its answer (ECMP) holds under both texts; no question depends on high-versus-low.
3. **Default direction `all`.** Only the command reference states it ("The all option (which is the default)"); the 26.x guide lists the three options without naming a default, but Cisco's 26.x example applies a data policy with no direction. `dp-direction-default-all` depends on it.
4. **Standard community lists.** `cp-community-list-match` relies on Cisco's standard community list example (a route matches when one listed community is present). The page has no prose rule for standard lists, only the MATCH / NO MATCH example.
5. **Data policy counters.** The 26.x action table points to `show policy access-lists counters` for data policy counters, whereas the Troubleshooting Commands page shows them with `show sdwan policy data-policy-filter`. The drag-and-drop item uses `data-policy-filter`; no question uses `access-list-counters` as a distractor for that purpose.
6. **Policer drop.** The command reference describes `exceed drop` as "equivalent to setting the PLP to low" and gives no default. Chapter 42 calls drop the default; `dp-plp-remark` does not depend on the default.
7. **Avoided, as the pipeline notes ask:** `set preference` ranges (0–255 vs 1–256), NAT fallback direction, `export-to` versus route leaking, VPN membership default action. A further contradiction to note: the 26.x page "Activate a localized policy" says activation pushes a localized policy to the Controllers, which conflicts with the rest of the guide (localized policy goes through device templates); no question uses it.
8. **Hub-and-spoke by control policy.** `cp-reject-spoke-tlocs` and `cp-reject-tloc-color` build on the documented `match tloc` / reject actions and on the architecture page ("TLOC routes" are what routers build tunnels to). No Cisco page shows exactly that policy (same remark as C-ensdwi-4, doubt 4).
