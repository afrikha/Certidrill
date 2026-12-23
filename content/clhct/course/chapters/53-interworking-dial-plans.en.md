During a migration, a user on Unified CM and a user on Webex Calling must dial each other as if nothing had changed. That takes three things: one numbering plan for both systems, routes in both directions, and a caller ID that the other side recognizes. The third is forgotten most often. This chapter builds the three, then reads the rejected calls. The trunks are in chapters 14, 15 and 34, and general dial plan diagnosis in chapter 33.

<!-- section: one-plan | objectives: 5.2.1 -->
## One numbering plan for two systems

Each destination has up to three forms:

| Form | Example | Used by |
| --- | --- | --- |
| Extension | `2101` | The same site |
| **ESN**: steering digit + site code + extension | `8` `202` `2101` | The other sites, on both systems |
| **+E.164** number | `+12125550101` | Everyone, and the PSTN |

ESN means *enterprise significant number*. In Webex Calling, the steering digit and the site code form the **routing prefix** of the location. On Unified CM, the same number is a pattern.

A company with three sites writes its plan before the migration:

| Site | Extensions | Code | ESN | +E.164 | System today |
| --- | --- | --- | --- | --- | --- |
| New York | 21XX | 202 | `820221XX` | `+121255501XX` | Unified CM |
| San Francisco | 31XX | 203 | `820331XX` | `+141555501XX` | Webex Calling |
| Raleigh | 21XX | 204 | `820421XX` | `+191955501XX` | Webex Calling |

Rules that avoid conflicts:

- A routing prefix is **unique on both systems together**. The same site code can't be in use on each side at the same time.
- An extension range doesn't start with the steering digit, or with the digit that gives an outside line.
- New York and Raleigh both have 21XX. This is acceptable, because the ESN separates them. Between these sites, people dial eight digits, not four.
- All the ESNs have the same length.

> **Exam trap.** Two sites with the same extensions don't need renumbering. They need a different routing prefix. Extension dialing *between* sites is the only thing that requires unique extensions.

<!-- section: webex-to-ucm | objectives: 5.2.1 -->
## From Webex Calling to Unified CM

Webex Calling knows its own users. A **dial plan** tells it which other numbers live on the premises, and which trunk or route group reaches them.

```text
Dial plan      Premises-UCM
Route choice   Route group RG-LGW
Patterns       +121255501XX
               820221XX
```

- Write **two patterns for each range**: +E.164 and ESN. Without the second, the dialing by eight digits fails while the full number works.
- Include only the premises. The numbers of the PSTN aren't in a dial plan: the PSTN choice of the location handles them.
- A dial plan is valid for the organization, not for one location.
- For SIP addresses, a pattern can be a domain, such as `video.example.com`.
- Call forwarding and the transfers of an auto attendant use the dial plans too. Single number reach doesn't.

The number arrives at the Local Gateway as the user dialed it. The gateway doesn't analyze it: everything from Webex goes to Unified CM, and everything from the Webex trunk of Unified CM goes to Webex. Unified CM must therefore understand both forms. A translation pattern `820221XX` that gives `+121255501XX` does this for the ESN.

<!-- section: ucm-to-webex | objectives: 5.2.1 -->
## From Unified CM to Webex Calling

On Unified CM, the numbers of Webex are external destinations with an internal permission:

| Object | Value |
| --- | --- |
| Partition | `WebexC`, for all the Webex destinations |
| Route patterns | `\+141555501XX`, `820331XX`, `\+191955501XX`, `820421XX` |
| Route list → route group | The SIP trunk toward the Local Gateway |
| Calling search space of the phones | Includes `WebexC` |
| Inbound calling search space of the trunk from Webex | Does **not** include `WebexC` |

The ESN patterns send the number unchanged. This lets Unified CM users reach a Webex user who has only an extension. A translation to +E.164 finds nobody for such a user. If an older translation pattern exists for the same ESN, remove it when the last line of the site has left Unified CM: otherwise it can hide the route pattern.

The two systems may use different formats during the migration, for example seven digits on Unified CM and eight in Webex Calling. Unified CM then converts the called number, and an ESN used as caller ID, before the call reaches the Local Gateway.

**The loop.** A Webex user dials `+14155550150`, a number that no longer exists in Webex, but a dial plan still covers it. The call goes to Unified CM. If the trunk can see `WebexC`, the route pattern sends it back to Webex, and so on. With the correct calling search space, Unified CM finds no destination and the call ends at once.

**During the move of a user.** Create the route pattern for the whole range *before* the migration. As long as `+14155550101` is a directory number on Unified CM, it is the better match, and the call stays there. Remove the directory number on the day of the move, and the same call follows the wider route pattern to Webex. No new pattern is needed for each user.

In the opposite direction, Webex looks for a number among its own users **before** it reads the dial plans. The +E.164 pattern of the whole range can therefore stay until the last user has moved.

**Two trunks.** If the same gateway also receives the PSTN, create two SIP trunks between it and Unified CM. Each has its own listening port in its SIP trunk security profile, and its own inbound calling search space. The gateway recognizes the trunk by the port in the `Via` header:

```text
voice class uri 300 sip
 pattern :5065
dial-peer voice 300 voip
 description Unified CM - Webex trunk
 incoming uri via 300
 destination dpg 100
```

| Call arriving on Unified CM | Must reach |
| --- | --- |
| From Webex Calling | Internal numbers; also the PSTN if the Webex locations use premises-based PSTN |
| From the PSTN | Internal numbers; also `WebexC` while the numbers of moved users still arrive here |

Convert the called numbers of the PSTN to +E.164 when they enter Unified CM. The same route patterns then serve the phones and the PSTN.

<!-- section: class-of-call | objectives: 5.2.1 -->
## Who is calling? The class of a call on a trunk

A call arrives in Webex Calling from a trunk. Before looking at the **called** number, Webex looks at the **caller ID** and gives the call a class:

| Test, in this order | Class |
| --- | --- |
| The caller ID is in a **route list** that uses this trunk | User |
| The caller ID matches a **dial plan** that uses this trunk, directly or in a route group | Premises |
| **Legacy behavior** is selected for unknown numbers | Premises |
| The caller ID is a short extension, and the routing of **unknown extensions** is active for the location of this trunk, toward this trunk | Premises |
| None of these | **External** |

The class decides what the call can reach:

| Class | Telephone number of a user | Extension or ESN of a user | Number of a dial plan | PSTN |
| --- | --- | --- | --- | --- |
| User | Yes | Yes | Yes | Yes |
| Premises | Yes | Yes | Yes | **No** |
| External | Yes | **No**, rejected with status 604 | **No** | **No** |

So the dial plan has two roles. It routes the calls *toward* the premises, and it **recognizes the callers** *from* the premises. If Webex Calling connects two on-premises systems, each one needs its dial plan: one for the route, the other to recognize the caller.

If the call was forwarded, the `Diversion` header is used before the caller ID. If the caller hides the number, Webex reads the `P-Asserted-Identity` header instead of `From`, when it is present.

A gateway extract shows the effect:

```text
INVITE sip:82033101@...                    trunk LGW-NY
From: <sip:2125550101@...>
Dial plan on LGW-NY: +121255501XX, 820221XX
Route lists: none      Unknown extensions: off
Answer: 604
```

The called user exists, but the caller ID arrives without `+1`. It matches no pattern, so the call is External, and an External call can't reach an ESN. Send the caller ID as `+12125550101` or as `82022101`.

> **Exam trap.** From the same phone, the call to `+14155550101` works and the call to `82033101` fails. The route is therefore good. An External caller may reach a telephone number, but not an ESN: correct the **caller ID** or the dial plan pattern, not the trunk.

**The setting for unknown numbers.** **Standard behavior** is the recommended value. **Legacy behavior** treats all the calls of the trunks as Premises. It hides the caller ID fault above, but calls from the PSTN are then seen as internal, and the permissions for incoming external calls no longer work.

**PSTN for the premises.** A Premises call can't leave by the PSTN of Webex. Only a caller whose number is in a **route list** can (chapter 52). If a stem doesn't mention route lists, the users of Unified CM keep their own PSTN access.

<!-- section: caller-id | objectives: 5.2.1 -->
## The return call

A Webex user calls the premises. What does the phone display, and does the return call work? The setting **caller ID format** for calls between Webex Calling and the premises decides:

| Format | Sent for a user with extension 3101 in San Francisco | Return call |
| --- | --- | --- |
| **ESN** (recommended) | `82033101` | Works, also for users without a telephone number |
| **+E.164** | `+14155550101` | Works only if the user has their own number |

With the ESN format, if the user has no extension, Webex sends a +E.164 number according to the caller ID settings of the user. Always give the location a routing prefix: without one, no ESN can be sent.

The selective services of a user, such as selective call forwarding, compare the **+E.164** number of the caller. Don't enter a premises ESN in their criteria.

ESN has one weak point. If Unified CM forwards the call to a mobile phone, `82033101` isn't valid on the PSTN. Unified CM must then replace it with a valid number, for example the main number.

> **Exam trap.** A user without a direct number calls the premises, and the display shows the main number of the site. The return call reaches the auto attendant. The format is +E.164: change it to ESN and check the routing prefix of the location.

<!-- section: unknown-extensions | objectives: 5.2.1 -->
## Sites with users on both systems

If a whole site moves together, four-digit dialing stays inside one system. In a **mixed site**, half of the 31XX extensions are in Webex and half on Unified CM. A user dials `3150`, and Webex doesn't know this extension.

The option **Enable routing unknown extensions to the Premises as internal calls** solves it. It is set for **each location**, with a trunk or a route group. A second value, **Maximum Unknown Extension Length**, limits the length of the numbers concerned. If you increase it, a PSTN caller that arrives with a national number, for example ten digits, can be taken for an extension and become Premises. Have the gateway send PSTN callers in +E.164 format.

| Direction | Effect |
| --- | --- |
| From a Webex user of this location | An unknown extension is sent to the premises, as an internal call |
| From the premises, on the trunk of this location | A caller ID with an unknown extension gives the class Premises |

An extension received from the trunk is searched in the **location of the trunk**. For a mixed site, the trunk must therefore belong to this location. Elsewhere, the location of the trunk isn't important for the routing.

> **Exam trap.** 30 sites stay on Unified CM and 70 are in the cloud, but no site is mixed. The answer is a dial plan with the +E.164 and ESN patterns of the 30 sites. Unknown extensions are for mixed sites only: leave the option off elsewhere, because a dialing error would go to the premises.

<!-- section: diagnosis | objectives: 5.2.1 -->
## Diagnosis

| Symptom | Cause to look for |
| --- | --- |
| Webex → premises: +E.164 works, ESN fails | ESN pattern missing in the dial plan, or not translated on Unified CM |
| Premises → Webex: number works, ESN gives 604 | Caller ID not recognized: format, or pattern missing |
| Premises → moved user: the old phone rings | Directory number still on Unified CM |
| The same call crosses the gateway many times | Inbound calling search space of the trunk contains the Webex partition |
| Four digits fail in a mixed site only | Unknown extensions not enabled for this location |
| Return call reaches the main number | Caller ID format +E.164 for a user without a number |

**Verify Call Routing** in Control Hub simulates a call. The source can be a user or a **trunk**. Test both directions, once with the +E.164 number and once with the ESN.

<!-- section: key-points -->
## Key points

- One plan for both systems: unique routing prefixes, ESNs of one length, no extension that begins with the steering digit.
- For each premises range, the Webex dial plan contains a +E.164 and an ESN pattern.
- On Unified CM, the Webex destinations have their own partition, and the trunk from Webex can't see it.
- The caller ID gives the class: route list, dial plan, unknown extension, otherwise External.
- External callers reach telephone numbers only. An ESN gives 604.
- ESN is the recommended caller ID format, because the return call works for everyone with an extension.
- Unknown extension routing is for mixed sites, location by location.
