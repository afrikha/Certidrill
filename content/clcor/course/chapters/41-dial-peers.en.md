Unified CM finds the way of a call with patterns, partitions and calling search spaces. A router does it with **dial peers**. The router can be a voice gateway, between the IP network and the telephone network, or a CUBE (Cisco Unified Border Element), between two SIP networks. This chapter shows how IOS XE chooses a dial peer, then how to find why it chose another one. Changes to numbers and SIP messages are in chapter 42; codecs, DTMF and backup servers are in chapter 43.

<!-- section: two-legs | objectives: 4.1.4 -->
## A call has two legs, and each leg needs a dial peer

A router sees a call as two **call legs**, named from its own point of view: one arrives (inbound), one leaves (outbound).

```text
Provider  ----- inbound leg ----->  CUBE  ----- outbound leg ----->  Unified CM
198.51.100.10     dial peer 100               dial peer 200          10.10.1.11
```

A **dial peer** is a set of rules for a leg. It says which calls it accepts, and how to treat them: protocol, codec, DTMF method, number changes. The outbound one also says where the call goes. A normal call therefore uses **two** dial peers, and a wrong inbound dial peer can break a call that is routed to the right place.

| | VoIP dial peer | POTS dial peer |
| --- | --- | --- |
| The leg goes to | An IP address: provider, Unified CM, another router | A **voice port**: a telephone line or an ISDN circuit |
| Command | `dial-peer voice 200 voip` | `dial-peer voice 10 pots` |
| Destination | `session target ipv4:10.10.1.11` | `port 0/1/0:23` |
| Protocol | `session protocol sipv2` | That of the port |
| Codec, DTMF relay | Configured here | Don't apply |
| Digits sent | All | Only those that a wildcard matched, by default |

POTS means *plain old telephone service*. CUBE has VoIP dial peers on both sides; a gateway to the PSTN has VoIP on one side and POTS on the other. Cisco often calls the VoIP dial peers of CUBE **LAN** (toward Unified CM) and **WAN** (toward the provider).

<!-- section: basic-configuration | objectives: 4.1.4 -->
## A small CUBE configuration

The company has the numbers +1 555 0100 to 0199. The provider sends calls from 198.51.100.10.

```text
voice service voip
 allow-connections sip to sip
!
voice class uri 1 sip
 host ipv4:198.51.100.10
!
dial-peer voice 100 voip
 description Inbound from provider
 session protocol sipv2
 incoming uri via 1
 dtmf-relay rtp-nte
 codec g711ulaw
!
dial-peer voice 200 voip
 description Outbound to Unified CM
 destination-pattern +155501..
 session protocol sipv2
 session target ipv4:10.10.1.11
 dtmf-relay rtp-nte
 codec g711ulaw
```

- `allow-connections sip to sip` lets the router join two SIP legs. CUBE needs it.
- `incoming uri` is an **inbound** criterion: dial peer 100 accepts the calls that this neighbor sent.
- `destination-pattern` is an **outbound** criterion: dial peer 200 serves the numbers +1 555 01xx.

Calls that leave need the mirror: an inbound dial peer for calls from Unified CM, and an outbound one to the provider.

<!-- section: patterns | objectives: 4.1.4 -->
## Writing the patterns

| Character | Meaning | Example |
| --- | --- | --- |
| `.` | One digit | `2...` matches 2000 to 2999 |
| `[ ]` | One digit in a list or a range | `[2-4]...` |
| `T` | A variable number of digits, up to 32 | `9011T` |
| `+` at the start | The plus sign of an E.164 number | `+1555.......` |
| `$` | End of the number. Without it, longer numbers also match | `555` matches 5557000, `555$` doesn't |

`T` makes the router wait when digits arrive one by one: the end is known only after the interdigit timeout, 10 seconds by default. The caller can end the wait with `#`. A SIP INVITE normally brings the whole number at once.

When many numbers go to the same place, one **E.164 pattern map** replaces many dial peers:

```text
voice class e164-pattern-map 5
 e164 +155501..
 e164 +15557...
!
dial-peer voice 200 voip
 destination e164-pattern-map 5
```

**Digits on POTS dial peers.** The router removes the digits written explicitly in the pattern and sends only the ones matched by wildcards. With `destination-pattern 9011T`, a call to 9011442079460100 sends 442079460100.

| Requirement | Command |
| --- | --- |
| Send all the digits. Without it, the pattern `911` sends nothing | `no digit-strip` |
| Send only the last 11 | `forward-digits 11` |
| Add digits in front after the removal | `prefix 011` |

In the other direction, `direct-inward-dial` on the inbound POTS dial peer makes the router use the called number that the circuit delivered. With `no direct-inward-dial`, the router works in two stages: it collects the digits that the caller dials afterwards, and places the call at the **first** match, without waiting for a longer pattern.

> **Exam trap.** Digit stripping belongs to POTS dial peers. A VoIP dial peer sends the whole called number. If a 9 must disappear on the way to a SIP provider, you need a translation rule (chapter 42).

<!-- section: inbound-matching | objectives: 4.1.4, 4.2.1 -->
## Choosing the inbound dial peer

For a SIP call, the router tries criteria **in this order**. It goes to the next line only if the previous one matched no dial peer at all.

| Order | What is compared | Command on the dial peer |
| --- | --- | --- |
| 1 | A URI of the SIP message: Via, then Request-URI, then To, then From | `incoming uri via`, `request`, `to`, `from` |
| 2 | Called number | `incoming called-number`, `incoming called e164-pattern-map` |
| 3 | Calling number | `answer-address`, `incoming calling e164-pattern-map` |
| 4 | Calling number, against the outbound pattern | `destination-pattern` |
| 5 | Carrier ID | `carrier-id source` |

For an ISDN call on a POTS leg, there is no URI: called number, then `answer-address`, then `destination-pattern`, then the `port` of the dial peer.

Two consequences:

- **A URI beats a number.** A dial peer with `incoming uri via 1` wins against one with a perfect `incoming called-number`, however long the number is. Between two URI classes compared with the same header, a match on the host comes before one on the user, unless `voice class uri sip preference` changes this.
- **Line 4 surprises people.** On the inbound side, `destination-pattern` is compared with the **calling** number, not the called one.

The top Via entry is the neighbor that sent the request to the router, whatever the numbers look like. If the router uses VRFs (separate routing tables), it first keeps only the inbound dial peers of the VRF where the call arrived (IOS XE 16.3.1 and later).

**If nothing matches, the call isn't refused: it uses dial peer 0.** You can't configure this built-in dial peer. It accepts all voice codecs, has voice activity detection (VAD) on, has **no DTMF relay**, and doesn't support a VRF.

> **Exam trap.** "Calls work, but digits aren't recognized", and the trace shows `Incoming Dial-peer=0`. Don't look at the DTMF settings of dial peer 100: it wasn't used. Correct the **matching** of dial peer 100 first.

<!-- section: outbound-matching | objectives: 4.1.4, 4.2.1 -->
## Choosing the outbound dial peer

The outbound choice normally uses the called number, after the changes made on the inbound leg. Among the dial peers whose pattern matches:

1. **The longest match wins**: the pattern with the most explicit digits.
2. For an equal length, the lowest **preference** wins. The values go from 0, the default and the best, to 10.
3. If they are still equal, the choice is random.

This is the default order, `dial-peer hunt 0`. With the value 2, the preference comes before the longest match. For a call to 2001:

| Dial peer | Pattern | Preference | Rank |
| --- | --- | --- | --- |
| 10 | `2...` | 0 | 3 |
| 20 | `200.` | 2 | 2 |
| 30 | `200.` | 1 | 1 |

Dial peer 10 has the best preference and still comes last, because its match is shorter. If the call fails on dial peer 30, the router can try dial peer 20, then 10. This is **hunting**. `huntstop` on a dial peer ends the hunt there.

Unlike the inbound side, **there is no default outbound dial peer**: without a match, the call fails.

Two commands take the decision away from the called number:

- **Dial-peer group.** `destination dpg 1` on the *inbound* dial peer sends its calls to a fixed list of outbound dial peers. Their patterns are ignored, but each still needs one to be operational. If all the members are unavailable, the call is disconnected. If the group itself is in `shutdown`, the ordinary search returns.
- **Destination URI.** `destination uri` routes on the SIP address instead of the number.

```text
voice class dpg 1
 dial-peer 200 preference 1
 dial-peer 201 preference 2
!
dial-peer voice 100 voip
 destination dpg 1
```

> **Exam trap.** With a dial-peer group, adding an outbound dial peer with a longer pattern changes nothing. The group is consulted first. Add the dial peer to the group, or remove `destination dpg`.

<!-- section: trusted-list | objectives: 4.1.4, 4.2.1 -->
## Who may send a call: the trusted list

People who want free international calls look for open routers on the internet. IOS XE therefore checks the source address of incoming SIP calls. It accepts:

- addresses that already appear in a `session target` of a dial peer, or in a server group;
- addresses that you add by hand.

```text
voice service voip
 ip address trusted list
  ipv4 198.51.100.10
  ipv4 203.0.113.0 255.255.255.0
```

By default, a call from another address is dropped **silently**: the sender gets no answer. The command `no silent-discard untrusted` sends an error instead, but Cisco prefers silence, which tells an attacker nothing. A typical case: the provider sends its INVITEs from an address that is in no `session target`, and says that you never answer. Check with `show ip address trusted list`, and add the address. `no ip address trusted authenticate` also makes the symptom disappear, but it opens the router to everybody.

An entry learned from a dial peer leaves the list when this dial peer is shut down, or when its keepalive fails.

<!-- section: diagnosis | objectives: 4.2.1 -->
## Finding which dial peers were used

| Question | Command |
| --- | --- |
| Are my dial peers up? What are their patterns, preferences and targets? | `show dial-peer voice summary` |
| Which outbound dial peers match this number? | `show dialplan number +15550123` |
| Which inbound dial peer matches this URI? | `show dialplan incall uri sip from sip:...` |
| Which dial peers did a real call use? | `debug voip ccapi inout` |
| Which criterion decided? | `debug voip dialpeer inout` |

Extracts of these two debugs, shortened:

```text
dpAssociateIncomingPeerCore:
   Calling Number=+15550199, Called Number=+15550123
   Result=Success(0) after DP_MATCH_INCOMING_DNIS; Incoming Dial-peer=300
cc_api_call_setup_ind_common:
   Calling Number=+15550199, Called Number=+15550123,
   Incoming Dial-peer=300
ccCallSetupRequest:
   Called Number=+15550123, Outgoing Dial-peer=200
```

`DNIS` is the called number, and `ANI` the calling one. The call was associated with dial peer 300 by its called number. If you expected dial peer 100 by its URI, criterion 1 failed: compare the address in the top Via header with the voice class URI.

**Method for a call that takes the wrong way:**

1. Read `Incoming Dial-peer`. 0, or an unexpected tag, is the first error to correct.
2. Compare the called number at the start and in `ccCallSetupRequest`. If it changed, a translation did it.
3. Read `Outgoing Dial-peer`. If this line is missing, no outbound dial peer matched the number **as it is now**.
4. Check the state in `show dial-peer voice summary`. A VoIP dial peer is `up` only with a pattern (or another match) and a session target. `busyout` means that a keepalive failed (chapter 43).

| Symptom | Probable cause |
| --- | --- |
| Incoming dial peer 0 | No inbound criterion matches |
| Provider's calls use the dial peer made for Unified CM | A higher criterion, or a longer match, on the wrong dial peer |
| No outgoing dial peer, but the pattern looks right | The number has a `+` or a prefix that the pattern doesn't have |
| The provider's INVITEs get no answer at all | Source address not trusted |
| CUBE itself answers 503 at busy hours | `max-conn`, the limit of calls on a dial peer, is reached |

**Worked case.** A provider starts to send numbers in E.164 format, +15550123 instead of 5550123. All incoming calls fail. The inbound dial peer is still right, because it matches on Via. The debug shows no outgoing dial peer: the pattern is `55501..`, and the number now begins with `+1`. Two repairs are possible: change the pattern to `+155501..`, or translate the called number on the inbound leg.

<!-- section: key-points -->
## Key points

- Two legs, two dial peers. VoIP goes to an address, POTS to a voice port.
- Inbound SIP order: URI, called number, calling number, `destination-pattern` against the calling number. No match: dial peer 0, without DTMF relay.
- Outbound: longest match, then lowest preference, then random. No match: the call fails.
- POTS removes the explicit digits of the pattern; VoIP doesn't.
- `destination dpg` on the inbound dial peer ignores the patterns of the outbound ones.
- An address outside the trusted list is dropped without an answer.
- Read `Incoming Dial-peer`, then the number, then `Outgoing Dial-peer`.
