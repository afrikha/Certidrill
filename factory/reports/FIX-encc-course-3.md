# FIX-encc-course-3: correction pass, ENCC chapters 41 to 46 and their quizzes

Date: 2026-12-22. Part of FIX-encc-course. Ids, objectives, types, difficulty, section markers and `status: draft` unchanged. No file created or deleted (except this report), no bank question changed. All chapters stay at 2,200 words or less (`wc -w`).

Checks: `content:validate -- --cert encc` 0 problem, 0 warning; `check-cert.ts encc` 0; `check-quiz.ts encc` 0.

## Two points of the task that the pages don't fully support

1. **Chapter 41, "must use the same configuration method".** The sentence is on a Cisco page, in the last part of `cloud-onramp-for-multicloud.html` (after character 100,000, which the earlier readers had not reached): "Ensure that both Cloud Gateways and Interconnect Gateways use the same configuration method", "either templates or configuration groups", section "Multicloud Networks" (interconnect connections). The AWS page has the other limit (20.15.1, SDCI workflow). The chapter now gives both, each with its context, instead of dropping the first one.
2. **Chapter 46, "10 to 60 minutes".** Two official pages disagree. The monitoring page says "Every 60 minutes (every hour), application-aware routing acts" and "These default values take action only every hour". The SD-WAN Design Guide gives, with the same defaults, one poll interval at best and six at worst (60 minutes). The chapter now says that the mean covers one hour and gives both statements. `ensdwi-1a-bfd-app-route-poll` ("between 10 and 60 minutes") cites the Design Guide and stays supported by it.

## Title of the Cloud OnRamp guide

The site shows, on 2026-12-22, **"Cisco Catalyst SD-WAN Cloud OnRamp Configuration Guide, Release 26.x and Later"**: "Release", singular. Read character by character on the AWS page (browser title, main heading, book title), and again on the Multicloud, Google Cloud and SaaS (20.15.1 and later) pages. "Releases" appears only in chapter names such as "Cloud OnRamp for SaaS, Cisco Catalyst SD-WAN Releases 20.15.1 and Later". The text copies saved on 15 December, which FIX-encc-bank-sdwan used, have "Releases 26.x and Later" in their `<title>`: the site seems to have changed since, or the copy differs.

Consequence: the 72 titles changed by FIX-encc-bank-sdwan to "Releases" don't match the site today. At the time of this report, 106 files of `content/encc/questions` and one quiz of `content/encc/quizzes` have "Releases 26.x"; the other ENCC quizzes and the 36 ENSDWI files have "Release 26.x". Nothing changed here: the quizzes 41 to 45 already have the right form. To decide by the orchestrator: replace "Cloud OnRamp Configuration Guide, Releases 26.x" with "Release 26.x" in the bank. The titles come from WebFetch extracts: one look in a browser would settle it.

## Changed files

OR = https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/cloud-onramp/cloud-onramp-configuration-guide/

- `chapters/41-cloud-onramp-multicloud`:
  - configuration method (see above); one configuration group for each cloud gateway on AWS and Google Cloud. OR`cloud-onramp-for-multicloud.html`, OR`cloud-onramp-multi-cloud-aws.html`
  - AWS: conditions of an existing transit gateway, Connect later, PAYG limits, tunnel count of existing gateways, one VPN attachment for each service VPN, sites detached before the deletion, same license type and template for the two routers, default route option fixed after creation. Same two pages. The offset plus 30 is confirmed ("A band of 30 ASNs are reserved for transit gateway ASNs. Starting offset plus 30 will be the organization side BGP ASN", 64830 gives 64860); the sentence on the 30 reserved numbers is more precise.
  - Azure: Rebalance VNets moves only the Auto VNets; no static default route at a branch that uses a secured hub. OR`cloud-onramp-multi-cloud-azure.html`
  - Google Cloud: settings of an existing gateway can't be edited, same instance type, two or more zones, site-to-site traffic dropped if the global network tunnel fails. OR`cloud-onramp-multi-cloud-google-cloud.html`
  - shortened elsewhere to stay under the limit; the 40 minutes of an Azure deployment stay in chapter 55 only.
- `chapters/42-sse-secure-internet-gateway`:
  - manual tunnels (static routing, tunnel ID, passphrase), tracker source outside 169.254.0.0/16: https://securitydocs.cisco.com/docs/csa/olh/121340.dita
  - removal with the original credentials, tunnel group named after the chassis ID: https://www.cisco.com/c/en/us/td/docs/routers/sdwan/configuration/security/ios-xe-17/security-book-xe/m-cisco-secure-access-integration.html
  - source-only load sharing isn't sticky; jitter default of 20 ms confirmed and kept (80 ms is only the value of an example profile): https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/security/security-configuration-guide/secure-internet-gateway.html
  - site with two routers, one tunnel group each, NAT in Secure Access: https://www.cisco.com/c/en/us/support/docs/security/secure-access/225416-configure-secure-access-with-sd-wan.html
- `chapters/43-cloud-onramp-saas`:
  - SIG exits listed for 17.18.x and earlier; detach the site before the service VPN of a gateway changes: OR`cloud-onramp-saas.html`
  - no PPP interface at a gateway site, NBAR protocol discovery on its SIG tunnels, telemetry limit by release (whole network from 20.6.1 to 20.13.x): OR`cor-saas.html`. Its sentence "You can't select a loopback interface" is in a vEdge procedure, so "loopback from 17.13.1a" stays.
- `chapters/44-security-policies`:
  - zone pair with shared routes (the router of the sender applies the pair from its VPN to the VPN of origin of the route): https://www.cisco.com/c/en/us/support/docs/routers/sd-wan/217758-cisco-sd-wan-zone-based-firewall-zbfw.html
  - the paragraph on the far router now applies to `set vpn` and `set service` only. It applied the "destination VPN as source" rule to the partner traffic of the example, although the example shares the routes in both directions.
  - interfaces of one VPN in a zone, default and self zone, DNS rule for an FQDN, rule profile before device profile, reclassification within ten packets, renamed rule resets sessions: https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/security/security-configuration-guide/app-aware-firewall.html
  - deployment fails if a zone names a VPN or an interface missing on the router: https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/policy-groups/policy-groups-configuration-guide/ngfw-security-policy/security-policy-restrictions.html
- `chapters/45-routing-policies`:
  - each `export-to` policy is applied `in` on the site that announces the routes, as in tech note 217758 (`LEAK_VPN10_20_to_30 in` on site 12, `LEAK_VPN30_to_10_20 in` on site 11)
  - `ecmp-limit` of the routers, 4 by default, 1 to 16: https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/routing/routing-configuration-guide/OMP-routing-protocol-ref/configure-omp.html
  - AS path set on the BGP neighbor, not in the redistribution route map: https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/routing/routing-configuration-guide/OMP-routing-protocol-ref/omp-route-advertisements.html
  - `advertise network` needs a non-OMP route: https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/routing/routing-configuration-guide/OMP-routing-protocol-ref/omp-route-redistribution.html
  - service TE on the hub, disjoint underlay: https://www.cisco.com/c/en/us/td/docs/routers/sdwan/command/sdwan-cr-book/config-cmd.html
  - rejecting a more specific prefix doesn't block it while a shorter one remains (quiz question 10; longest-match rule).
- `chapters/46-application-policies`:
  - reaction time and mean of the intervals: https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/policies/policies-configuration-guide/AAR/configure-the-monitoring-of-data-plane-tunnel-performance.html and https://www.cisco.com/c/en/us/td/docs/solutions/CVD/SDWAN/cisco-sdwan-design-guide.html
  - "AAR selects a tunnel among those that routing allows … AAR does not move the traffic to the data center" removed: not found on the AAR pages, the Design Guide (first 200,000 characters) or the AAR deployment guide. The text now says that the choice of the site belongs to the control policy.
  - remote preferred color: https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/policies/policies-configuration-guide/AAR/sla-aar.html
  - rewrite policy in the CLI add-on: https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/policy-groups/policy-groups-configuration-guide/pg/policy-groups-info.html
  - policies left on a device removed from a policy group: https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/policy-groups/policy-groups-configuration-guide/pg/add-policy-group.html
- `quizzes/45-routing-policies`, question 3: the rule on the tunnels, reported as a deduction, is documented in the Design Guide ("By default, WAN Edge routers attempt to connect to every TLOC over each WAN transport"). Explanation aligned, second reference replaced. Answer unchanged.

Quizzes 41, 42, 43, 44 and 46: read again, no change. Their other doubts are covered by the stem or by a page. 41-07: the AWS audit table says that a missing transit gateway isn't repaired and that the gateway must be created again.

## Not confirmed / left as is

- What application-aware routing does when several sites advertise the same prefix with different OMP preferences: no page describes it. The chapter and the quizzes no longer depend on it.
- Whether SIG exits of Cloud OnRamp for SaaS remain in 26.x: the page only says "17.18.x and earlier". The chapter quotes this. Quiz 43 question 7 uses Release 17.15.1a.
- How loss and latency are combined for the best SaaS path: not published. In quiz 43 questions 3 and 10, the best exit isn't worse on either criterion.
- 1 Gbps per Secure Access tunnel: the tech note gives it for a tunnel group with a single hub. Sentence left as is.
- Not added, for lack of space or need: first periodic audit 15 minutes after the start, passage without inspection between the default zone and the self zone, BGP AS Path Auto-Translation, note on the TLOC preference with application-aware routing. The bank questions on the last two explain them.
- `factory/profiles/encc.md`: nothing outdated for these chapters.

## Priority for the human review

1. Chapter 44, "Which pair applies with shared routes?" and "Which zone does the far router see?"; chapter 45, direction `in` of the two sharing policies. Applied to our example from tech note 217758, not run.
2. Chapter 46, "Reaction time": two Cisco guides disagree.
3. Title of the Cloud OnRamp guide in the bank.

## Access

- www.cisco.com: WebFetch only, one page at a time, no curl, no refusal. **One slip:** the third fetch of `cloud-onramp-for-multicloud.html` was sent in the same message as a shell command (`sleep 1`). The answers are extracts, not full pages. Partly read: SIG chapter and command reference (first 100,000 characters), firewall chapter (first 200,000).
- The `<title>` of the copies saved on 15 December in the scratch folder was read, to compare the guide title; no fact comes from these copies.
- securitydocs.cisco.com: WebFetch returned only the menu of page 121340; the page was then read with plain curl into the private scratch folder.
- No instruction addressed to an AI was seen.
