Many companies move to Webex Calling site by site. Meanwhile, cloud users and the users of the old telephone system must call each other as before. This chapter configures the four objects that make this possible: **trunks**, **route groups**, **dial plans** and **translation patterns**. They are **cloud** objects, created in Control Hub. The complete order of the routing decisions is in chapter 51, and locations and prefixes in chapter 52.

<!-- section: four-objects | objectives: 5.4.4, 5.4.5, 5.4.6 -->
## Four objects, four questions

| Object | Question that it answers | Scope |
| --- | --- | --- |
| **Trunk** | By which link does the call leave for the premises? | Belongs to **one location** |
| **Route group** | Which trunks share the calls, and which one replaces a lost one? | Can contain trunks of **several locations** |
| **Dial plan** | Which numbers are on the premises? | The **whole organization**, all users |
| **Translation pattern** | Which number must replace the dialed one? | The organization or one location |

A dial plan sends to a trunk or to a route group. A translation pattern sends nowhere: it changes the number, then the search starts again.

There are no partitions or calling search spaces here (chapter 32). The limits on what each user can call are set with permissions (chapter 54).

<!-- section: trunks | objectives: 5.4.5 -->
## Trunks: registration or certificate

A **trunk** connects Webex Calling to a **Local Gateway**, a session border controller of the company such as CUBE. Behind it, there is a public network provider, a telephone system such as Unified CM, or both. Signaling uses SIP over TLS and media uses SRTP.

Two types exist:

| | **Registration-based** | **Certificate-based** |
| --- | --- | --- |
| How the gateway proves its identity | A user name and password created by Control Hub, used in the SIP registration | A certificate, with **mutual TLS** |
| Who opens the connection | Always the gateway, towards the cloud | Both sides |
| Firewall of the company | Outbound only, no inbound rule | Inbound rules for signaling and media |
| Address of the gateway | Can be private | Reachable from the internet: public IPv4 address, or one-to-one static NAT |
| DNS | Nothing to publish | Public A or SRV record, in a domain **verified** in Control Hub |
| Gateway of another manufacturer | No | Yes, if it is in the list of Control Hub |

**For a registration-based trunk**, Control Hub displays the values to copy to the gateway: registrar domain, trunk group identifier (OTG/DTG), line/port and outbound proxy. If the password is lost, you generate a new one. This interrupts the service, so do it outside working hours.

**For a certificate-based trunk**, prepare three things:

- a name or SRV address that no other trunk of the organization uses. A different port isn't enough to make it unique;
- a certificate signed by an authority that Webex accepts, not expired, with this name in its common name or subject alternative name. Wildcard certificates aren't supported, and a host name must resolve to an A record, not to a CNAME;
- the answer to the SIP OPTIONS messages, with which each side checks that the other is alive.

To change the address of a certificate-based trunk, create a new trunk, replace the old one everywhere, then delete it: a trunk in use can't be deleted.

**Dual Identity Support**, a setting of the trunk, lets the SIP headers `From` (number shown) and `P-Asserted-Identity` (the user's own number) differ in calls to the gateway. When it is off, both carry the value of `From`.

> **Exam trap.** The location of the trunk must have a **main number**, even if it has no user. Without it, the trunk isn't usable.

**The status in Control Hub** guides the diagnosis:

| Status | Meaning | First check |
| --- | --- | --- |
| **Online** | Connected to all the Webex Calling edge proxies | — |
| **Impaired** | At least one edge proxy can't reach the gateway | Firewall rules, DNS records, for all the proxies |
| **Offline** | No connection | Certificate, name, credentials, OPTIONS |
| **Unknown** | Recent trunk, connection in progress | Wait, then refresh |

<!-- section: route-groups | objectives: 5.4.5 -->
## Route groups

A **route group** contains one or more trunks, each with a priority. **1 is the highest.**

- Between trunks of the **same** priority, calls are distributed at random: load balancing.
- The trunks of the **next** priority are used only when those of the first can't take the call: redundancy.

```text
Route group RG-CUCM
Trunk        Location    Priority
TR-SJC-1     San Jose    1
TR-SJC-2     San Jose    1
TR-NYC-1     New York    2
```

San Jose's two trunks share the calls. New York receives calls only if both fail.

**What makes Webex Calling try another trunk?** A trunk that doesn't answer, or an error such as a SIP 5xx response. A certificate-based trunk already known as unavailable is skipped at once. On the other hand, `486 Busy Here` (the called person is busy), `404` and `403` don't cause a new attempt: another trunk would change nothing.

A trunk can be in several route groups. Cisco advises choosing a route group everywhere, even with one trunk in it. When a second gateway arrives, you add it to the group, without touching the dial plans or the locations. A **route list** (chapter 51) also points to a route group.

**A route group or a trunk is used in three places:**

| Place | Calls sent there |
| --- | --- |
| **PSTN connection** of a location | Calls of this location to the public network |
| **Dial plan** | Calls of all users to the numbers of the premises |
| **Unknown extensions** of a location | Short numbers that Webex Calling doesn't know |

<!-- section: dial-plans | objectives: 5.4.6 -->
## Dial plans

A **dial plan** has a name, a list of patterns and **one** routing choice, a trunk or a route group. It applies to all users, whatever their location.

| Pattern | Matches |
| --- | --- |
| `+14085550147` | This number only |
| `+140855501XX` | `X` is one digit, 0 to 9: 100 numbers |
| `+49610077!` | `!` is any sequence of digits: every number that begins like this |
| `8121XXXX` | An ESN: prefix 8121 and a 4-digit extension |
| `example.com` | SIP addresses in this exact domain |
| `*.example.com` | SIP addresses in its subdomains, but **not** in `example.com` itself |

Three rules of syntax for numbers:

- `!` only once, at the end, and only in a pattern that begins with `+`;
- `X` only at the end: `6174X5XX` is refused;
- never `X` and `!` in the same pattern.

A pattern can exist in only one dial plan. If a number matches several patterns, the most specific one wins, and `X` is preferred to `!`.

**Write both forms.** Users dial a colleague on the premises in two ways: by the full number, or by prefix and extension. The company in the example therefore needs:

```text
Dial plan  CUCM-NY       Routing choice  RG-CUCM
Patterns   +121255501XX  full numbers (+E.164)
           8121XXXX      location prefix and extension (ESN)
```

Call forwarding also uses the dial plans, but single number reach doesn't: it treats its destination as an outside number.

These patterns have a second use. When a call **arrives** by the trunk, Webex Calling compares the caller's number with them to know if the caller is a colleague (*Premises*) or somebody outside (*External*). If the pattern is missing, calls from Unified CM to extensions are rejected (chapter 51). A setting of the organization chooses the format of the caller's number in calls with the premises: ESN or +E.164.

> **Exam trap.** Don't put public numbers, such as the whole national range, in a dial plan. Outside callers would be taken for colleagues, and outside calls for internal ones. The public network is the **PSTN connection of the location**, not a dial plan.

**A location in the cloud PSTN can use a dial plan.** Example: the PSTN of San Jose is a Cloud Connected PSTN provider, and New York is on Unified CM. Calls to New York numbers match the dial plan and go to the trunk; outside calls go to the provider. But Unified CM users keep their own PSTN access. They can use the cloud PSTN of Webex Calling only with a **route list** that contains their numbers (chapter 51).

**Two telephone systems.** With one dial plan for each, Webex Calling can also connect them: a call that arrives by one trunk and matches the other dial plan leaves by the other trunk.

<!-- section: unknown-extensions | objectives: 5.4.5, 5.4.6 -->
## Mixed sites: unknown extensions

A site moves in several weeks. Extension 4120 is in the cloud, 4155 is still on Unified CM, and users want to dial four digits. A dial plan applies to the whole company, and would have to follow each migration.

The answer is a setting of the **location**: route unknown extensions to the premises as internal calls, with a trunk or a route group. A user dials `4155`; Webex Calling doesn't know this extension; the call goes to the trunk. The day user 4155 moves to the cloud, the extension is known, and the call stays there.

| Situation | Solution |
| --- | --- |
| Whole site on the premises, called from everywhere | **Dial plan**, with +E.164 and ESN patterns |
| One site with users on both sides, short dialing | **Unknown extensions** of this location |
| Outside numbers | **PSTN connection** of the location |

<!-- section: translation-patterns | objectives: 5.4.4 -->
## Translation patterns

A **translation pattern** has a matching pattern and a replacement pattern. It changes the number of **outbound** calls, and of calls that are transferred or forwarded, before the route is chosen. It doesn't apply to emergency calls, repair calls and the callbacks of a call center. Its level, organization or location, can't be changed after creation.

| Symbol | In the matching pattern | In the replacement |
| --- | --- | --- |
| `X` | One digit | — |
| `!` | One or more digits, at the end | — |
| `[2-4]` | One digit in this range | — |
| `( )` | A group to keep | — |
| `$1`, `$2` | — | First group, second group |
| `$0` | — | The whole dialed number |

| Need | Matching | Replacement | Result |
| --- | --- | --- | --- |
| Dial 0 for the reception | `0` | `4100` | `0` becomes `4100` |
| Keep the old short codes of a shop | `77(XX)` | `+140855501$1` | `7745` becomes `+14085550145` |
| Dial New York without its prefix | `[2-3]XXX` | `8121$0` | `2345` becomes `81212345` |

After a replacement, the search starts again **with the new number**, which can match another translation pattern. Webex Calling applies at most 10 translations to one call. So this limit also stops two patterns that send to each other.

**Which pattern wins?** Patterns of the **location** come before those of the **organization**. Then the best match is the pattern with the fewest possible numbers. Count 1 for a fixed digit, the size of the range for `[ ]`, 10 for `X`, and 10 for each digit covered by `!`. With equal counts, an exact digit comes before a range, a range before `X`, and `X` before `!`. For the dialed number `84120`:

| Pattern | Calculation | Possible numbers |
| --- | --- | --- |
| `8XXXX` | 1 × 10 × 10 × 10 × 10 | 10,000 |
| `84!` | 1 × 1 × 10 × 10 × 10 | 1,000 |
| `841[0-5]X` | 1 × 1 × 1 × 6 × 10 | **60**: selected |

**Test Pattern**, in the creation page, tests one pattern alone. **Verify Call Routing** follows the whole call: all the translations, the route and the permissions. The call history of the user shows the translated number, not the one that was dialed.

> **Exam trap.** Dial plan or translation pattern? A user dials `7745` and the call must reach a cloud number: translation pattern. A user dials a correct number that lives on Unified CM: dial plan.

<!-- section: diagnosis | objectives: 5.4.4, 5.4.5, 5.4.6 -->
## From the symptom to the object

| Symptom | Probable object |
| --- | --- |
| Calls to New York arrive, but as outside calls through the PSTN | Pattern missing in the **dial plan** |
| ESN calls work, calls by full number leave through the PSTN | +E.164 pattern missing in the **dial plan** |
| All calls use one gateway, the second is idle | Different priorities in the **route group** |
| Calls fail when the only gateway restarts | One **trunk** used directly, or alone in its group |
| One location reaches a wrong number, the others don't | **Translation pattern** of this location |
| New trunk unusable, gateway correctly configured | **Main number** of its location |

<!-- section: key-points -->
## Key points

- Trunk: one location. Route group: priority 1 first, random choice at equal priority. Dial plan: whole organization.
- Registration-based: password, outbound connection only. Certificate-based: mutual TLS, public address, verified domain.
- A dial plan lists the numbers of the premises, in +E.164 and ESN form, never the public network.
- Unknown extensions keep short dialing in a mixed site.
- A translation pattern changes the number and restarts the search. Location before organization, then the fewest possible numbers.
