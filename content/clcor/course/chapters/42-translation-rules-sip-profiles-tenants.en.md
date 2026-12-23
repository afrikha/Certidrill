Chapter 41 showed how a router chooses its dial peers. Two networks can still disagree on the content of the call: one dials four digits and the other wants E.164 numbers, or one refuses a header that the other sends. IOS XE has three tools for these cases. **Translation rules** change numbers. **SIP profiles** change the text of SIP messages. **Tenants** group the SIP settings of one trunk.

<!-- section: rule-syntax | objectives: 4.1.2 -->
## A translation rule: match, then replace

```text
voice translation-rule 1
 rule 1 /^5\(1..\)$/ /+15550\1/
```

A rule has two parts between slashes: what the number must look like, then what replaces it. This one reads: a 5 at the start, then a 1 and two digits, then the end. It turns the extension 5123 into +15550123.

| Characters | Meaning in the match part |
| --- | --- |
| `^` and `$` | Start and end of the number |
| `.` | Any one digit |
| `[2-5]` | One digit of the range |
| `*`, `+`, `?` | The previous character, zero or more, one or more, zero or one time |
| `\+` | A real plus sign |
| `\(` and `\)` | Keep this part for the replacement |
| `^$` | An empty number |

In the replacement, `\1` is the first part kept, and `\2` the second. Everything matched outside the parentheses is lost. An empty replacement, `//`, deletes what was matched.

| Requirement | Rule | Example |
| --- | --- | --- |
| Remove an access code 9 | `/^9/ //` | 915550142 becomes 15550142 |
| Add a plus sign | `/^1/ /+1/` | 15550142 becomes +15550142 |
| E.164 number to extension | `/^\+15550\(1..\)$/ /5\1/` | +15550123 becomes 5123 |

**Only the matched part is replaced.** Without `^` and `$`, a rule can touch the middle of a number: `/123/ /999/` turns 5551234 into 5559994. Anchor your rules.

> **Exam trap.** `/^+1/` isn't "plus one": without a backslash, the plus sign is a repetition character. Write `/^\+1/` in the match part. In the replacement, a plus sign needs no backslash.

<!-- section: rule-order | objectives: 4.1.2, 4.2.2 -->
## The first match wins

A translation rule table can hold several rules. The router reads them from the top and **stops at the first one that matches**.

```text
voice translation-rule 2
 rule 1 /^5/ /+1555/
 rule 2 /^5\(1..\)$/ /+15550\1/
```

The number 5123 matches rule 1 first and becomes +1555123, which is wrong. Rule 2 is never used for a number that starts with 5. The most specific rules go first.

A rule can also ask for a numbering type or plan, information that ISDN carries next to the number, for example `type national unknown`: the type to match, then the new type. The number, the type and the plan must then **all** match. The rule `// // type unknown national` changes only the type and leaves the digits.

<!-- section: profiles | objectives: 4.1.2, 4.2.2 -->
## From the rule to the call: the profile

A rule alone does nothing. A **translation profile** says to which number it applies, and the profile is then attached in a direction:

```text
voice translation-profile FROM-CUCM
 translate calling 1
 translate called 3
!
dial-peer voice 300 voip
 description Inbound from Unified CM
 translation-profile incoming FROM-CUCM
```

- `translate called`: the number dialed.
- `translate calling`: the number of the caller.
- `translate redirect-called`: the number that redirected the call, after a forward.

The profile can be attached to a dial peer, a voice port, a trunk group of ISDN circuits, or globally for incoming VoIP calls. The incoming profile of a voice port overrides that of its trunk group. On a dial peer, the direction changes everything:

| Direction | When it acts | Effect on routing |
| --- | --- | --- |
| `incoming`, on the inbound dial peer | After the inbound dial peer is chosen, before the outbound one | The **new** called number chooses the outbound dial peer |
| `outgoing`, on the outbound dial peer | After the outbound dial peer is chosen | None: only the next system sees the new number |

> **Exam trap.** The outbound dial peer has `destination-pattern 5...`, the provider sends +15550123, and an `outgoing` profile on this dial peer converts to 5123. The call fails before the translation: with the number +15550123, this dial peer is never chosen. Translate with an `incoming` profile on the provider's dial peer, or change the pattern.

**Blocking a caller.** A rule can refuse instead of replace:

```text
voice translation-rule 9
 rule 1 reject /^\+15550166$/
!
voice translation-profile BLOCK
 translate calling 9
!
dial-peer voice 100 voip
 call-block translation-profile incoming BLOCK
```

The profile is attached with `call-block`, not with `translation-profile`.

<!-- section: test-rules | objectives: 4.2.2 -->
## Testing translations

You can test a rule without a call:

```text
CUBE1# test voice translation-rule 1 5123
Matched with rule 1
Original number: 5123       Translated number: +15550123

CUBE1# test voice translation-rule 1 5723
Didn't match with any of rules
```

If the rule asks for a type, give it in the test too: `test voice translation-rule 5 5550142 type national`. Without it, `debug voice translation` shows `type didn't match`.

This test proves that the **rule** is right, not that it is used. If calls still keep the old number, follow the chain:

1. Is the rule called by the profile, for the right number (`called` or `calling`)? `show voice translation-profile`.
2. Is the profile on the dial peer that the call **really** uses, in the right direction? `debug voip ccapi inout` gives the two dial peers.
3. Does the number arrive in the form that you tested, with or without `+`? The same debug shows it.
4. `debug voice translation` shows each rule tried during a call.

| Symptom | Probable cause |
| --- | --- |
| The test works, the call isn't changed | Profile missing on the dial peer used, or wrong direction |
| The called number is right, the provider sees an extension as the caller | No `translate calling` |
| A new, specific rule has no effect | A more general rule above it matches first |
| The number is translated, then no outbound dial peer is found | The pattern was written for the old number |

<!-- section: sip-profiles | objectives: 4.2.3 -->
## SIP profiles: changing the message itself

A translation rule can't add a header or change a domain. A **SIP profile** edits the text of SIP messages and of the SDP inside them. Use it when a provider requires a form that CUBE doesn't produce.

```text
voice class sip-profiles 10
 rule 1 request INVITE sip-header From modify "(<.*:)(.*@)" "\1gateway@"
 rule 2 request ANY sip-header Cisco-Guid remove
 rule 3 request ANY sdp-header Audio-Attribute modify "a=inactive" "a=sendrecv"
!
dial-peer voice 400 voip
 description Outbound to provider
 voice-class sip profiles 10
```

Each rule says: request or response, which method, SIP header or SDP line, its name, then an action: `add`, `modify`, `remove` or `copy`. `request ANY` covers all the requests but no response, such as 180 or 200: these need `response ANY`. `rule before 2` inserts a rule in position 2 and moves the next ones down. A profile can't mix rules with and without a number. In a SIP profile, the parentheses that keep a part are written **without** a backslash, unlike in a translation rule.

**What a profile can't do.** Mandatory headers (To, From, Via, CSeq, Call-ID, Max-Forwards) and mandatory SDP lines can be modified, never added or removed. No syntax check is made after the change: a bad rule produces an invalid message, and the other side refuses the call.

**Direction decides the moment:**

| | Outbound profile | Inbound profile |
| --- | --- | --- |
| Acts | Last, just before the message leaves | First, before normal call processing |
| Can change the choice of dial peers | No | **Yes**, even the inbound dial peer |
| On a dial peer | `voice-class sip profiles 10` | `voice-class sip profiles 10 inbound` |
| Extra condition | None | `sip-profiles inbound` under `voice service voip`, `sip` |

```text
voice service voip
 sip
  sip-profiles inbound
```

This command enables inbound profiles for the whole router. It is required wherever the profile is applied.

Two other traps:

- **INVITE means the first INVITE.** A rule for `INVITE` doesn't touch the later INVITEs of the same call, those that put a call on hold for example. They have their own keyword, `REINVITE`.
- **CUBE doesn't remember an outbound change.** If a profile changes the SDP, CUBE sends the new text but doesn't act on it. Writing another codec in the SDP doesn't make CUBE use this codec.

> **Exam trap.** The call is established, and the provider rejects it only when the user presses hold. The profile corrects a header in the INVITE rule only. Add the same correction for `REINVITE`.

To check a profile, use `show dial-peer voice 400 | include profile`, then `debug ccsip messages` to read the message, and `debug ccsip feature sip-profiles` to see the rules at work.

<!-- section: tenants | objectives: 4.2.4 -->
## Tenants: one set of SIP settings for each trunk

A CUBE often has several SIP trunks: Unified CM, a provider, sometimes a second provider. Each wants its own registration, credentials, source interface or timers. The global settings (`voice service voip` and `sip-ua`) exist once for the router. Repeating everything on each dial peer is long. A **tenant** is a template between the two:

```text
voice class tenant 1
 registrar 1 ipv4:198.51.100.10:5060 expires 3600
 credentials username trunkA password 0 <password> realm example.com
 authentication username trunkA password 0 <password>
 bind control source-interface GigabitEthernet0/0/1
 bind media source-interface GigabitEthernet0/0/1
 sip-profiles 10
!
dial-peer voice 400 voip
 description Outbound to provider A
 voice-class sip tenant 1
```

`credentials` serves to register with the provider, and `authentication` answers when it asks the router to prove its identity. The **bind** commands choose the interface, therefore the source address, of signaling (`control`) and of `media`.

**The order of precedence is dial peer, then tenant, then global.** The most specific setting wins:

| Dial peer | Tenant 1 | Global | Result |
| --- | --- | --- | --- |
| Not configured | Gi0/0/1 | Gi0/0/0 | Gi0/0/1 |
| Gi0/0/2 | Gi0/0/1 | Gi0/0/0 | Gi0/0/2 |
| Not configured | Not configured | Gi0/0/0 | Gi0/0/0 |
| Gi0/0/2, no tenant applied | Not used | Gi0/0/0 | Gi0/0/2 |

On a dial peer, the keyword `system` means "take the value of the level above": the tenant, then global if the tenant also says `system`. Signaling and media have separate bind commands, and each follows this order. Without any bind, the source address is that of the interface chosen by the routing table. A bind changes the **source address**, not the way out: a capture on a bound loopback interface stays empty, because the packets leave through a physical interface.

**Listen port.** From IOS XE 17.8.1a, a tenant can have its own SIP port (`listen-port`). It needs a bind, no active call on its dial peers, and a pair of port and interface that is unique on the router. A call that arrives there can match only the inbound dial peers of the same tenant.

<!-- section: tenant-diagnosis | objectives: 4.2.4 -->
## Troubleshooting tenants

| Symptom | Check |
| --- | --- |
| The settings of the tenant have no effect on calls | `voice-class sip tenant` missing on the dial peer |
| One setting of the tenant is ignored, the others work | The same command on the dial peer wins |
| Calls to provider B leave with the credentials of provider A | Wrong tenant number on the dial peer |
| The provider rejects calls from an unknown address | Bind: dial peer, tenant, then global |
| Connections are cut during a configuration change | A change of bind or of tenant closes the active connections |

A tenant that contains registration settings registers **without** a dial peer. "The trunk is registered" therefore doesn't prove that calls use the tenant. Read it with `show running-config | section tenant`, and the registration with `show sip-ua register status`.

**Worked case.** A company adds a second provider. It creates tenant 2 with the credentials and a bind to Gi0/0/2, applies it to dial peer 500, and the trunk registers. Calls through dial peer 500 are refused, and a capture shows that they leave from the address of Gi0/0/1. The dial peer was copied from the first provider, and still contains `voice-class sip bind control source-interface GigabitEthernet0/0/1`. The dial peer wins over the tenant. Remove the bind commands from dial peer 500.

<!-- section: which-tool | objectives: 4.1.2, 4.2.3, 4.2.4 -->
## Which tool for which need

| Requirement | Tool |
| --- | --- |
| Send E.164 calling numbers to the provider | Translation rule and profile |
| Refuse calls from one number | `reject` rule with `call-block` |
| Remove a header that the provider doesn't accept | Outbound SIP profile |
| Repair a header before CUBE chooses the inbound dial peer | Inbound SIP profile, enabled globally |
| Different credentials for two providers | One tenant for each |
| One exception on one dial peer | The command on the dial peer: it wins over the tenant |

<!-- section: key-points -->
## Key points

- Rules are read from the top, and the first match stops the search. Anchor with `^` and `$`; write `\+` for a plus sign.
- Rule, profile (`called` or `calling`), direction, dial peer: a missing link means no translation.
- An `incoming` profile changes the choice of the outbound dial peer; an `outgoing` one doesn't.
- An outbound SIP profile acts last, an inbound one first, and only after `sip-profiles inbound`.
- `INVITE` rules don't cover later INVITEs: use `REINVITE`.
- Dial peer, then tenant, then global.
