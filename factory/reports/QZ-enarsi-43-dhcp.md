# QZ-enarsi-43-dhcp: end-of-chapter quiz, ENARSI chapter 43 (2026-12-15)

## Output
- `content/enarsi/quizzes/43-dhcp.yaml` has 10 questions in English only, all on objective 4.4.1.
- Types and difficulty:
  - Questions 1 to 5 are `single`, with difficulty 1, 1, 2, 2, 2.
  - Questions 6 to 10 are difficulty 3: dragdrop (no reuse), single, ordering (4 of 8), multi (choose two), single.
- `npx tsx factory/check-quiz.ts enarsi 43-dhcp` gave 0 problems and 0 warnings, both before and after the candidate reread.

## Mock-exam overlap avoided
I read the 25 bank questions on 4.4.1 (`enarsi-4b-dhcp*`). The quiz tests other decisions:
1. A pool with no `default-router`.
2. An empty binding table is normal on a stateless DHCPv6 server.
3. Option 12, sent with `ip dhcp client hostname`.
4. DHCPv6 prefix delegation as a client (`ipv6 dhcp client pd`).
5. A pool exhausted by an excluded range that is too wide (arithmetic: total minus leased and excluded).
6. RA flags mapped to what the hosts obtain, including the double address when M is set and A is still set, and the link-local-only result when A is cleared without M.
7. A relayed Offer lost because the server has no route to giaddr (a /25 route that misses 10.1.10.1).
8. A relayed DHCPv6 exchange with Rapid Commit (Relay-forward, link-address, Relay-reply).
9. An inbound ACL that drops Discovers sent from 0.0.0.0.
10. A DHCP default route (AD 254) against a floating static route (200), with the AD 255 and 250 traps.

Question 10 ends with "release and renew". The bank question `enarsi-4b-dhcp-client-distance-new-dora` tests that step, but the decision here is which distance to choose.

## Sources fetched (curl and WebFetch, 2026-12-15)
- Cisco DHCP pages:
  - IOS XE 3S DHCP guide: the server, client and relay agent chapters.
  - Tech notes 226237 (`show ip dhcp pool` counters), 213272 (RA flags, stateless bindings, two addresses), 221891 (`show ip route 0.0.0.0` layout, AD 254, new DORA) and 15986 (AD 255 not installed, floating static).
  - Tech note 26448 (implicit deny, inbound filtering).
- Cisco command references:
  - IP Addressing Services i1: `ip dhcp client` hostname, client-id, class-id, request, default-router distance.
  - IPv6 i1: `ipv6 dhcp server` rapid-commit and preference, `ipv6 dhcp client pd`, `ipv6 address dhcp`, `ipv6 dhcp relay destination`, `ipv6 dhcp pool`.
  - IPv6 i3: `ipv6 nd prefix`, managed and other flags.
  - IPv6 s2: `show ipv6 dhcp interface`.
- RFCs:
  - RFC 2131: source 0.0.0.0 and replies sent to giaddr.
  - RFC 8415: Relay-forward and Relay-reply, link-address, Rapid Commit.
- The only command-output exhibit is `show ip route 0.0.0.0` in question 10. It copies the lines of tech note 221891, with the usual IOS indentation, which that page does not show. The `show ip dhcp pool` counters in question 5 are given in prose.

## Doubts and points for FIX-course / FIX-bank
1. **`ipv6 nd prefix ... no-autoconfig` syntax.** In the IPv6 command reference syntax, `no-autoconfig` comes only after valid-lifetime and preferred-lifetime, and every example has lifetimes. Tech note 213272 also uses `ipv6 nd prefix default 1800 1800 no-autoconfig`. Chapter 43 and the bank question `enarsi-4b-dhcpv6-stateful-managed-flag` (exhibit) use `ipv6 nd prefix 2001:db8:x::/64 no-autoconfig` with no lifetimes, which no fetched page shows. The quiz writes the default lifetimes explicitly (`2592000 604800 no-autoconfig`). FIX-course and FIX-bank services should check this.
2. **Tech note 226237 arithmetic.** It says 254 - (61 + 62) = 123, but the result is 131. The formula (total minus leased and excluded) is consistent, and question 5 relies only on the formula.
3. **Chapter 43, DHCPv6 pool selection.** The chapter says the server uses the link-address to choose the pool. The IPv6 command reference says link-address and longest-match selection apply with `ipv6 dhcp server automatic`, and a pool bound by name to an interface serves that interface. The chapter is simplified, and no quiz answer depends on it (question 8 makes no pool-selection claim).
4. **Chapter 43, option 121.** `ip dhcp client request` shows that `classless-static-route` is not in the default request list of an IOS client. The chapter statement that "option 121 overrides option 3" is right when the server sends both, but the chapter could say that the IOS client does not request option 121 by default. No quiz answer depends on it.
5. **Logged conflicts, kept out of every answer.** The DHCP ping timeout (2 s or 500 ms), the 169.254 fallback, and a snooping switch inserting option 82 with giaddr 0. Question 5 uses the ping only as a distractor (`ip dhcp ping packets 0`), and no correct answer depends on the default timeout.
6. **Question 9.** No Cisco page states that an inbound interface ACL must permit the 0.0.0.0 to 255.255.255.255 Discover for the relay to see it. The answer combines RFC 2131 (source address 0) with ACL matching and the implicit deny (26448, which also shows inbound ACLs having to permit routing updates the router receives). Port numbers are used rather than the `bootps` keyword, which the fetched security command reference does not list.
7. **Question 6.** Host behaviour depends on the operating system, so the stem states that the hosts follow the M, O and A flags strictly.
