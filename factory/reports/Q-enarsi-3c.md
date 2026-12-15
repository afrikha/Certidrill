# Q-enarsi-3c — questions ENARSI, domain `security`, objective 3.4.1

34 files `content/enarsi/questions/security/enarsi-3c-*.yaml`, all `draft`, English only (`{ en: … }`).

- Checks: `CERT=enarsi npx tsx factory/validate.ts --prefix enarsi-3c-` → `34 files, 0 problem(s). Types: dragdrop=2 multi=6 single=25 ordering=1`; `npm run -s content:validate -- --cert enarsi --prefix enarsi-3c-` → `34 files, 0 problem(s), 0 warning(s)`.
- Types: single 25, multi 6, dragdrop 2, ordering 1 (as specified). Difficulty: 8 easy, 17 medium, 9 hard.
- Single answers: a 6, b 6, c 7, d 6. Options rebalanced where the correct one was clearly the longest.
- Exhibits: 11 of 34 (configuration blocks with IOS XE prompts; `show ipv6 source-guard policy` and `show device-tracking policy` with the layout of the Catalyst 9300 17.15 FHS page). No `show device-tracking database` exhibit: its exact spacing could not be read (the command reference is cut off by WebFetch, curl gets Akamai "Access Denied").
- Topics: RA guard (roles, RS forwarding, trusted-port, VLAN attachment, placement, RFC 6105 limits, RFC 7113 evasion), DHCPv6 guard (client/server role, server ACL with a relay, reply prefix list, cascaded switches per RFC 7610), SISF (replacement of snooping/ND inspection, uplink design, interface vs VLAN precedence, programmatic policy, policy settings, entry lifecycle and lifetimes, static entries after clear, data-glean recovery and leasequery, address-count limit), legacy snooping policy at guard level blocking RA/DHCPv6, source/prefix/destination guard, EtherChannel restriction. No stem of `content/enarsi/questions/` covered 3.4.1 before (grep for raguard, source-guard, device-tracking, first hop: none).

## Sources fetched (2026-12-15, WebFetch)

Catalyst 9300 IOS XE 17.15 Security Configuration Guide: "Configuring IPv6 First Hop Security" and "Configuring Switch Integrated Security Features"; Command Reference IOS XE 17.16 (Catalyst 9300) Security (device-tracking binding, clear device-tracking database); IOS XE 17.x Security and VPN Configuration Guide: IPv6 RA Guard, IPv6 Source Guard and Prefix Guard, IPv6 Destination Guard; FHS and SISF Configuration Guide (C9000) IPv6 FHS; RFC 6105, RFC 7113, RFC 7610.

## Doubts and deviations

1. **Guard level blocking RA/DHCPv6 (enarsi-3c-sisf-snooping-guard-blocks-ra).** Cisco states it for the (deprecated) `ipv6 snooping policy` only; the SISF page does not say a device-tracking policy at `guard` rejects RA or DHCPv6 server messages. The question therefore uses a legacy `ipv6 snooping policy`. Course chapter 34 states it for device-tracking policies as well: FIX-course should check this wording.
2. **EtherChannel.** The 9300 17.15 guide forbids FHS policies only on EtherChannel member ports (and a port with a policy cannot join a group); the IOS XE 17.x router guide says RA guard is "not supported on EtherChannel and EtherChannel port members". The question (enarsi-3c-etherchannel-member) depends only on the member restriction, stated by both. Chapter 34 says EtherChannels (port channels) are supported: unconfirmed on the router guide.
3. **Source guard `trusted`.** The 9300 page says the trusted option is not supported in a source guard policy; the router guide shows a `trusted` keyword. No question depends on it (no option uses it).
4. **Relay address in `match server access-list` (enarsi-3c-dhcp-relay-acl).** Cisco: "the advertised DHCPv6 server or relay address"; the question says the ACL must permit the relay R1 without naming which R1 address (global or link-local) sources the messages.
5. **Unverified, kept out of correct answers:** semantics of `managed-config-flag on/off`, `hop-limit minimum/maximum`, `router-preference maximum` (Cisco pages say only "enables filtering by..."; chapter 34's direction of these checks is not on a fetched page), RA guard device roles `monitor` and `switch`, destination guard `enforcement always|stressed`, RA guard port vs VLAN precedence, `limit address-count` packet action (the SISF page contradicts itself), DHCPv6 guard `preference` direction.
6. References: 1–2 per question, all fetched; titles as the page titles without the trailing " - Cisco".
