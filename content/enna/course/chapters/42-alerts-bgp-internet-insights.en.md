Some outages start outside your network: a prefix disappears, another network announces it, or a provider fails in one city. Objective 4.1.2 covers the alert rules that watch the BGP routing table and the outages seen by Internet Insights. Chapter 32 explains how to read routes, chapter 38 how to recognize a hijack, a leak and an RPKI status. The general structure of a rule is in chapter 41.

<!-- section: routing-rule | objectives: 4.1.2 -->
## What is different in a routing rule

| Element | Agent-based rule (chapter 41) | Routing rule |
| --- | --- | --- |
| Observer | Cloud or Enterprise Agent | **BGP monitor**, public or private |
| Data | Packets sent by a test | Routes held by the monitors |
| Persistence | Rounds met out of a total | A **time interval** in minutes, 1 to 180 |
| Extra filter | Direction | **Prefix Length**, set separately for IPv4 and IPv6 |
| Assigned to | Tests of the same type | BGP tests, other tests with BGP data |

The time interval means **consecutive** minutes. With "1 monitor, Reachability `<` 80 %, 5 minutes", the same condition must hold for five minutes before the alert starts.

By default, the **Prefix Length** field covers /16 to /32 for IPv4 and /32 to /128 for IPv6. To monitor a /14, widen this range.

**any of**, **the same** and percentages work as they do for agents. The predefined BGP rule is: Reachability `<` 100 %, any of 10 % of monitors, for at least 1 minute. With 45 monitors, 10 % is 4.5, so 5 monitors are needed.

> **Exam trap.** A routing alert says what the routing table contains, not whether packets arrive. A firewall that drops all traffic leaves Reachability at 100 %. Add a network rule on the same target.

<!-- section: routing-conditions | objectives: 4.1.2 -->
## Conditions of the BGP routing table

The [BGP alert page](https://docs.thousandeyes.com/product-documentation/tests/bgp-tests/bgp-alerts) documents these conditions:

| Condition | It triggers on | Typical use |
| --- | --- | --- |
| **Reachability** | A percentage above or below a value | Prefix withdrawn, provider outage; above 0 % for a prefix that nobody should announce (squatting) |
| **Path Changes** | A number of AS path changes in a round | Route flapping, instability |
| **Prefix** | A prefix in or not in a list | Limit the rule to one prefix |
| **Covered Prefix** | A more-specific prefix that exists, is in or is not in a list | More-specific hijack |
| **BGP Origin** | The origin AS in or not in a list | Hijack with a wrong origin |
| **Any BGP Hop** | An AS present anywhere in the path | Unwanted transit, leak |
| **No BGP Hop** | An AS that must be absent from the whole path | Policy on an AS; to detect a path **through** it, **Any BGP Hop** is clearer |
| **BGP Hop #** | The AS at a position from the origin or the monitor | Wrong upstream provider |
| **Path** | A match, or not, with a regular expression | A whole expected path |
| **Path Length** | A number of ASes above a value | Detour, leak |
| **RPKI Status** | Valid, Invalid or NotFound | Unauthorized origin, missing ROA |

**Reachability** counts routes to the **exact** target prefix. A stranger can announce a more-specific /25 while your /24 stays at 100 %: a rule on Reachability alone misses this hijack. The documentation defines the metric in two ways: the share of monitors that have a route, or, for one monitor, the share of the round during which it had one. Use the definition that the exhibit gives.

**Path Changes** counts a withdrawal followed by a new announcement as **two** changes. A threshold of "more than 1" therefore reacts to a single brief withdrawal; to find flapping, use a higher number.

<!-- section: covered-prefix | objectives: 4.1.2 -->
## Covered prefixes: the BGP test only

A **covered prefix** is a more-specific prefix inside the monitored one, such as 203.0.113.0/25 inside 203.0.113.0/24. The /25 wins wherever it is accepted, whatever its path length.

In a BGP test, the covered prefixes that are found are compared **only** with the **Covered Prefix** condition. The other conditions look at the target prefix. A rule "BGP Origin not in AS64500" therefore ignores a /25 announced by another AS.

| Your routing policy | Condition to choose |
| --- | --- |
| You never announce a more-specific prefix | **Covered Prefix** exists |
| You announce two known /25 for load sharing | **Covered Prefix** not in the list of these two |

Only BGP tests supply covered prefix data. Don't assign a rule with this condition to another test that collects BGP data, such as agent-to-server. Add a separate [BGP test](https://docs.thousandeyes.com/product-documentation/tests/bgp-tests/monitoring-a-single-prefix) for the prefix, with **Include covered prefixes** enabled and its own rule.

> **Exam trap.** "Covered Prefix exists" is right only if you announce no more-specific prefix yourself. With legitimate /25 routes, this rule stays active all the time; use **not in**.

<!-- section: security-rules | objectives: 4.1.2 -->
## Rules for a hijack, a leak and RPKI

A company owns AS64500 and announces 203.0.113.0/24 through its providers AS64501 and AS64502. Its ROA authorizes AS64500 for the /24 with a maximum length of 24. A BGP test watches the /24. One morning, three monitors report:

```text
Monitor     Prefix            AS path (monitor ... origin)   RPKI
Frankfurt   203.0.113.0/24    64510 64501 64500              Valid
Singapore   203.0.113.0/24    64505 64508 64502 64500        Valid
Singapore   203.0.113.0/25    64505 64499                    Invalid
Chicago     203.0.113.0/24    64511 64502 64500              Valid
```

| Rule on the BGP test | Triggers? | Why |
| --- | --- | --- |
| Reachability `<` 100 %, 1 monitor | No | The three monitors have the /24 |
| BGP Origin not in AS64500 | No | The /24 still has the right origin; the /25 is a covered prefix |
| Covered Prefix exists | **Yes** | The /25 is visible in Singapore |
| Path Length above 3 | **Yes** | The /24 seen from Singapore has 4 ASes |
| BGP Hop #, next to the origin, not in AS64501, AS64502 | No | The two providers are the expected ones |

There are two separate facts. The /25 comes from AS64499 with an Invalid status: this has the signature of a more-specific hijack. The /24 reaches Singapore through AS64508, which is not a provider of the company: this may be a leak, and the origin is still correct. No RPKI rule can see the second fact, because RPKI checks the origin and the length, **not the path**.

A complete set of rules for an important prefix:

| Threat | Rule | Interval |
| --- | --- | --- |
| Hijack of the exact prefix | BGP Origin not in the list of your ASes | 1 minute |
| Hijack with a more-specific prefix | Covered Prefix exists, or not in | 1 minute |
| Unauthorized announcement or bad ROA | RPKI Status is Invalid | 1 minute |
| Leak or wrong transit | BGP Hop # next to the origin, not in your providers; Any BGP Hop in a list of unwanted ASes | A few minutes |
| Withdrawal | Reachability `<` 90 %, 10 % of monitors | A few minutes |

Use **NotFound** as an inventory rule, not as an emergency: the prefix has no ROA.

> **Exam trap.** During DDoS mitigation, your own traffic goes through the provider that cleans it, and this provider may even originate your prefix. Put the AS of the mitigation provider in the allowed lists, and authorize it in a ROA if it originates the prefix. Otherwise every activation looks like a hijack.

<!-- section: internet-insights-rule | objectives: 4.1.2 -->
## Rules on internet outages

**Internet Insights** uses the anonymized results of the tests of all ThousandEyes customers. It distinguishes two types of outage, and a rule is written for one of them:

| | **Network Outage** | **Application Outage** |
| --- | --- | --- |
| What fails | Interfaces of a provider, in one AS and one metropolitan area | Servers of one application |
| Evidence | Traces that stop there, 100 % loss | Errors of the servers, beyond the system's thresholds |
| Its own conditions | Affected Interfaces Count, Affected Locations Count, Locations | Affected Applications, Affected Servers Count, Outage Error Type, Server Locations and their count |
| Conditions of both | Affected Tests Count, Affected Domains, ASN | The same |

The system's own thresholds detect the outage. Your rule decides only **which** outages interest you. Its scope has two parts:

- **Affected Tests**: any, or specific ones. They can belong to any account group of the organization.
- **Catalog Providers**: any, or specific ones, within the packages to which the organization subscribes. A package groups one type of provider and one region.

Unlike a test rule, it **isn't assigned to a test**: it is active as soon as it is saved. It works even without tests of your own, but your tests show whether you are concerned.

An **affected test** is a test whose target or path is related to the outage. It may show **no error**: the word means "may be concerned", not "has failed". A rule with Affected Tests Count ≥ 1 can therefore warn you before your own tests do.

> **Exam trap.** If no alert comes for a provider that is clearly failing, check the subscription first. A provider outside your packages can't trigger the rule, whatever its conditions.

<!-- section: design-outage-rule | objectives: 4.1.2 -->
## Choose the conditions of an outage rule

| Requirement | Rule |
| --- | --- |
| "Tell us when our internet provider fails in Germany" | Network Outage, provider specified, **Locations** in the German cities |
| "Only if at least three of our tests are concerned" | Network Outage, any provider, **Affected Tests Count** ≥ 3 |
| "Tell the service desk when our mail service is down for everybody" | Application Outage, **Affected Applications** in that service |

To reduce the noise, start from the providers in your contracts, then add the count of affected tests.

<!-- section: correlate | objectives: 4.1.2 -->
## Three sources, one conclusion

| Source | Scope of the data | It says |
| --- | --- | --- |
| Alert of a test | One test, your agents | My service has a problem |
| Event Detection | All tests of your organization | Several tests share a faulty component |
| Internet Insights | Tests of all customers, anonymized | Others have the problem too |

Case: at 09:10, a retailer receives an alert from its HTTP server test, Error Type is Connect, for the same 4 agents.

| Observation | Conclusion | Action |
| --- | --- | --- |
| Reachability of the prefix 100 %, origin and path unchanged | Routing isn't the cause | Leave BGP alone |
| The traces of the 4 agents stop in AS64501 in Milan | Forwarding is broken inside the provider | Collect the traces |
| Internet Insights: Network Outage, AS64501, Milan, 09:08 | Other customers see it as well | Open a ticket with the provider, move traffic to AS64502 |

With an outage alert and no alert on its own tests, the retailer would inform the service desk and watch: an affected test isn't yet a failed test.

If your tests fail everywhere and Internet Insights shows nothing, look first at your own servers, DNS and firewall. This isn't a proof: an outage can stay below the thresholds, or concern a provider outside your packages.

> **Exam tip.** Read who sees the fault. Only my tests: start at home. My tests and an outage in the same AS and city: call the provider. BGP monitors only: a route changed, but the traffic of my agents may not use it.

<!-- section: key-points -->
## Key points

- A routing rule uses BGP monitors, a prefix length and a number of consecutive minutes (1 to 180), not agents and rounds.
- Reachability looks at the exact prefix and proves nothing about packet delivery. A more-specific hijack can leave it at 100 %.
- **Covered Prefix** needs a BGP test. Choose "exists" if you announce no more-specific prefix, "not in" if you do.
- BGP Origin finds a wrong origin; hop, path and length conditions find a leak or a wrong transit; RPKI checks the origin and the length only.
- Add the DDoS mitigation provider to the allowed ASes and to the ROA when it originates the prefix.
- An Internet Insights rule isn't assigned to a test, works as soon as it is saved, and covers only the subscribed packages.
- Network Outage: interfaces of a provider. Application Outage: servers of an application. An affected test hasn't necessarily failed.
