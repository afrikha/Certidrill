# QZ-ccna-16-dhcpv4 — report

Quiz: `content/ccna/quizzes/16-dhcpv4.yaml`, 10 questions on 1.7.1 (formats: 8 single, 1 ordering, 1 multi). Check: `npx tsx factory/check-quiz.ts ccna 16-dhcpv4` → 0 problem(s), 0 warning(s).

## Pages fetched (2026-12-07)

- Configuring the Cisco IOS XE DHCP Server (IOS XE 3S DHCP configuration guide): one-day default lease; pings a pool address twice before assignment, 2-second default timeout; conflicts checked with ping and gratuitous ARP, conflicting address removed from the pool; interface addresses excluded automatically; `ip dhcp excluded-address low [high]`; pool chosen by the subnet that contains a nonzero giaddr; up to 8 default routers / DNS servers; manual bindings in a separate host pool; `no ip dhcp conflict logging`.
- Configuring the Cisco IOS XE DHCP Relay Agent: the relay generates a new message, unicasts it to the helper address and inserts the address of the interface holding `ip helper-address` as giaddr.
- RFC 2131: client→server messages to UDP 67, server→client to UDP 68; with a nonzero giaddr, replies go to the server port (67) of the relay agent; servers should probe an address (ICMP echo) before allocating; DHCPACK/DHCPNAK/DHCPDECLINE meanings.
- Troubleshoot DHCP in Enterprise Networks: server uses giaddr to determine the subnet; offer sent as unicast on UDP 67 back to the relay agent; the server assigns an address of the switch port's data VLAN subnet.

## Doubts and unverified points

- Q5 shows `show interfaces … switchport | include Access Mode` with the single line `Access Mode VLAN: 20 (VLAN0020)`: standard IOS XE format, not checked on a command reference page.
- Q8 avoids relying on whether `default-router` replaces or appends to the existing list (the guide does not say): the option reads "Change the pool's default router to 10.1.20.1".
- Q10: the source address that an IOS XE relay uses for the relayed unicast is not stated in the pages fetched; the stem makes every SW1 address match the ACL's source (10.1.0.0/16), so the answer depends only on the destination port.
- Q9: the guide says the server checks conflicts with ping and gratuitous ARP; how a gratuitous-ARP conflict is reported in `show ip dhcp conflict` was not checked, so the stem does not show that output.

## Chapter issues (not edited)

- None found against the pages fetched (default lease, ping count and 2-second timeout, automatic exclusion of interface addresses, giaddr pool selection, conflict removal all match).
- Not verified in this pass (not used by the quiz): the list of UDP services forwarded by `ip helper-address` by default, forwarding to all of several helpers, `no service dhcp` disabling both server and relay, and the DHCP snooping exam tip.

## Mock-exam overlap

All 34 mock-exam questions of 1.7.1 were read. The quiz tests other decisions: which message commits the lease, the default lease, leasable addresses of a /26 pool with exclusions, the giaddr value and pool chosen, an access port in the wrong VLAN, the server's internal order (giaddr → pool → free address → ping → offer), a /25 pool that does not contain a /25 giaddr, a /26 pool with an out-of-subnet gateway and no DNS server, a static host that defeats the ping check, and an ACL that permits `bootpc` instead of `bootps` toward the server.
