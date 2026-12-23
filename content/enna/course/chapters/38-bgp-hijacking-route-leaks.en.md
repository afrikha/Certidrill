BGP believes what a neighbor announces. A network can therefore attract the traffic of somebody else, by attack or by mistake. In a **hijack**, an AS announces a prefix that it isn't authorized to originate. In a **route leak**, an AS passes on a genuine route to a neighbor that should never have received it. The users see the same thing: latency, loss or an unreachable service. This chapter shows how to separate the two with the origin AS, the AS path and the RPKI status. Ordinary routing faults are in chapter 32, and the alert rules on BGP in chapter 42.

<!-- section: expected-state | objectives: 3.4.3 -->
## Know the expected state first

You can't recognize a wrong route without the right one. For each important prefix, write down four values:

| Value | Example used in this chapter |
| --- | --- |
| Prefix announced | 203.0.113.0/24 |
| Origin AS | AS 64500 |
| Transit providers | AS 64501 and AS 64502 |
| ROA | 203.0.113.0/24, maximum length 24, AS 64500 |

An AS path is read from right to left: the **rightmost** AS is the origin, the next one is its provider or peer, and the leftmost is the network next to the monitor. The normal state, in the fields of the [routing data table](https://docs.thousandeyes.com/product-documentation/tests/bgp-tests/viewing-and-analyzing-bgp-data/using-the-bgp-route-visualization-view):

| Monitor | AS path | Origin AS | RPKI status | Reachability |
| --- | --- | --- | --- | --- |
| Paris | 64505 64501 64500 | 64500 | Valid | 100 % |
| Dallas | 64508 64502 64500 | 64500 | Valid | 100 % |
| Singapore | 64507 64501 64500 | 64500 | Valid | 100 % |

Repeated numbers, as in `64502 64500 64500 64500`, are AS path prepending. The origin lengthens the path on purpose to make it less attractive. It is neither a leak nor a hijack.

> **Exam trap.** BGP data shows what the monitors know about routes, not what happens to packets. Reachability at 100 % doesn't prove that the service answers, nor that the traffic arrives at the right place.

<!-- section: hijack-forms | objectives: 3.4.3 -->
## The forms of a hijack

| Form | What the attacker announces | Who is attracted | RPKI status with the ROA above |
| --- | --- | --- | --- |
| **Exact prefix** | 203.0.113.0/24, origin 64510 | The networks for which this route is better, often the closest | Invalid (wrong origin) |
| **More-specific prefix** (sub-prefix) | 203.0.113.0/25, origin 64510 | Every network that accepts it: the longest prefix always wins | Invalid (wrong origin, too long) |
| **Forged origin** | 203.0.113.0/24, path `64510 64500` | Fewer networks: the path is one AS longer | **Valid** |
| **Squatting** | A prefix of yours that you don't announce | Everybody, as there is no competing route | Invalid or NotFound, according to the ROA |

The addresses are documentation examples. On the internet, many networks [reject IPv4 prefixes longer than /24](https://www.rfc-editor.org/rfc/rfc7454), so a real sub-prefix hijack is more likely to announce a /24 inside a /22.

The two first forms leave different traces:

- **Exact prefix**: the origin differs **between monitors**. Some still see AS 64500, others see AS 64510. The impact is partial and regional.
- **More-specific**: the /24 doesn't change at all. Its origin, its path and its reachability stay perfect for all monitors, while the traffic follows the /25.

> **Exam trap.** A test that follows only the /24 stays green during a sub-prefix hijack. In a [BGP test](https://docs.thousandeyes.com/product-documentation/tests/bgp-tests/monitoring-a-single-prefix), enable **Include covered prefixes**, and alert on an unexpected **Covered Prefix**. A covered prefix can take up to three hours to appear after you enable the option: do it before the incident.

<!-- section: leak-forms | objectives: 3.4.3 -->
## The forms of a route leak

[RFC 7908](https://www.rfc-editor.org/rfc/rfc7908) defines a leak as the propagation of an announcement **beyond its intended scope**. The usual scope follows the relation between the networks:

| Route learned from | May be announced to |
| --- | --- |
| A customer, or originated locally | Everybody |
| A peer | Customers only |
| A transit provider | Customers only |

A leak breaks one of the last two lines. The classic case (type 1, "hairpin turn") is a company connected to two providers that announces the routes of the first to the second. The second provider accepts them, because it prefers the routes of a customer. The small company becomes a transit network between two large ones.

| RFC 7908 type | In short |
| --- | --- |
| 1 | From one transit provider to another |
| 2 | From a peer to another peer |
| 3 | From a transit provider to a peer |
| 4 | From a peer to a transit provider |
| 5 | The prefix is **re-originated**: the AS path is replaced, but the data can still reach the real owner |
| 6 | Internal or more-specific prefixes escape from their own network |

In types 1 to 4, prefix and origin are genuine; only the path is abnormal. Type 5 changes the origin, so it looks like an exact-prefix hijack in BGP data. Most leaks are accidental, but they can also serve to observe traffic.

The effect depends on the capacity of the leaking AS. If it can carry the traffic, you see a detour and more latency. If it can't, you see heavy loss inside it, for all the leaked prefixes together.

<!-- section: rpki-status | objectives: 3.4.3 -->
## What the RPKI status says

A **ROA** is a signed statement: this AS may originate this prefix, up to this maximum length. [Origin validation](https://www.rfc-editor.org/rfc/rfc6811) compares each route with the ROAs:

| Announcement | Status | Reason |
| --- | --- | --- |
| 203.0.113.0/24, origin 64500 | **Valid** | Prefix covered, origin and length match |
| 203.0.113.0/24, origin 64510 | **Invalid** | Covered, but another origin |
| 203.0.113.0/25, origin 64500 | **Invalid** | Right origin, but longer than /24 |
| 203.0.113.0/24, path `64508 64511 64501 64500` | **Valid** | Only the origin counts, not the path |
| 198.51.100.0/24, no ROA covers it | **NotFound** | Nothing to compare with |

Three conclusions:

- **Invalid isn't always an attack.** The third line is the owner, who forgot to update the ROA. Check the origin first.
- **Valid isn't always safe.** A leak that keeps the origin stays Valid, and so does a forged origin. RPKI [authorizes the origin only](https://docs.thousandeyes.com/product-documentation/tests/bgp-tests/bgp-alerts/rpki).
- **NotFound isn't Invalid.** The prefix simply has no ROA. Create one.

A maximum length that is too generous helps the attacker. With a ROA up to /25, the announcement 203.0.113.0/25 with the path `64510 64500` would be Valid **and** more specific. [RFC 9319](https://www.rfc-editor.org/rfc/rfc9319) recommends ROAs that authorize only the prefixes really announced.

On an IOS XE router connected to an RPKI server, a letter shows the status (abridged output):

```text
R1# show ip bgp
RPKI validation codes: V valid, I invalid, N Not found
     Network          Next Hop            Metric LocPrf Weight Path
V*>  203.0.113.0/24   192.0.2.1                0             0 64501 64500 i
I*   203.0.113.0/25   192.0.2.9                0             0 64510 i
```

R1 doesn't choose the Invalid route as best path: the second line has no `>`. Cisco's documents disagree on the [default behavior of IOS XE](https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/iproute_bgp/configuration/xe-16/irg-xe-16-book/bgp-origin-as-validation.html), so check it in your release; `bgp bestpath prefix-validate allow-invalid` explicitly accepts these routes. The rejection keeps the /25 out of R1's own routing table, no more. Networks that don't validate still use it, and if R1's provider is one of them, R1's traffic is diverted there.

> **Exam trap.** RPKI origin validation doesn't stop a route leak. To prevent leaks, networks filter by customer and peer, or use the BGP roles of [RFC 9234](https://www.rfc-editor.org/rfc/rfc9234), which mark a route as "only to customer" (OTC). A route that arrives **from a customer** with this mark is a leak and isn't used.

<!-- section: diagnosis-updates | objectives: 3.4.3 -->
## Diagnosing three events

Extract of the **BGP Updates** table for the prefix and its covered prefixes. All lines are announcements:

| Time (UTC) | Monitor | Prefix | AS path | RPKI status |
| --- | --- | --- | --- | --- |
| 09:14 | Paris | 203.0.113.0/24 | 64505 64510 | Invalid |
| 11:02 | Paris | 203.0.113.0/25 | 64505 64510 | Invalid |
| 11:02 | Dallas | 203.0.113.0/25 | 64508 64502 64510 | Invalid |
| 15:30 | Dallas | 203.0.113.0/24 | 64508 64511 64501 64500 | Valid |

- **09:14, exact-prefix hijack.** The origin becomes 64510. Paris prefers it, since two AS are shorter than three. Dallas and Singapore report nothing: they keep the right route.
- **11:02, sub-prefix hijack.** A /25 that the company never announces, seen everywhere, even through its own provider 64502. The traffic to 203.0.113.0 – 203.0.113.127 is diverted for all networks that accept the route. The other half of the /24 isn't affected.
- **15:30, route leak.** The origin is right and the status is Valid. But AS 64511, a small customer of 64501 and 64508, now stands between its two providers. Dallas replaces a path of three AS with a path of four: 64508 prefers its customer, whatever the length.

Confirm the third event in the other views of the same period:

| View | 15:20 | 15:35 |
| --- | --- | --- |
| BGP path from Dallas | 64508 64502 64500 | 64508 64511 64501 64500 |
| Path visualization from Dallas | Through 64502 | Through 64511, forwarding loss there |
| Latency | 38 ms | 164 ms |
| Loss | 0 % | 22 % |

The loss begins in AS 64511 at the time of the path change. Your servers, your links and your announcement didn't change.

<!-- section: decision-response | objectives: 3.4.3 -->
## Decide, then act

| Origin | Prefix | Path | Diagnosis |
| --- | --- | --- | --- |
| Unknown AS | Same | New | Exact-prefix hijack, or a re-origination leak |
| Unknown AS | More specific | New | Sub-prefix hijack |
| Yours | Same | An unexpected AS **in transit** | Route leak |
| Yours | Same | An unknown AS **directly next to your origin** | Possible forged origin |
| Mitigation provider | Same or more specific | Through this provider | DDoS mitigation, if you ordered it (chapter 37) |
| Yours | Same | Other known provider | Failover or traffic engineering |

Intention isn't visible in the data. Report the facts: which origin, which path, since when, seen by which monitors.

The responses differ:

- **Hijack**: contact the providers of the wrong origin, so that they filter the announcement, and your own providers. For an exact prefix larger than /24, announcing more-specific prefixes brings the traffic back, but the ROA must authorize them first.
- **Leak**: contact the leaking AS and the provider that accepted its routes. Changing your ROA has no effect. If you leaked the routes yourself, correct the outbound filter to your providers: only your own prefixes and those of your customers. On the provider's side, a [maximum-prefix limit](https://www.cisco.com/c/en/us/support/docs/ip/border-gateway-protocol-bgp/25160-bgp-maximum-prefix.html) closes the session of a customer that suddenly sends too many routes.
- **In both cases**, follow the correction: withdrawals of the wrong route, then the former path for all monitors.

<!-- section: key-points -->
## Key points

- Origin wrong or prefix more specific: hijack. Origin right and path abnormal: leak. Look at both every time.
- Exact-prefix hijack: monitors disagree. Sub-prefix hijack: the original prefix stays green, so monitor covered prefixes.
- The longest prefix wins before the AS path length is compared.
- A route learned from a provider or a peer goes only to customers. Anything else is a leak.
- RPKI: Valid concerns origin and length only; Invalid can be a ROA error; NotFound means that no ROA covers the prefix.
- A re-origination leak changes the origin, and a forged origin stays Valid: the exceptions of the rule.
- A DDoS mitigation can look like a hijack. Check the contract and the ROA.
- Confirm with the path visualization, loss and latency at the same time.
