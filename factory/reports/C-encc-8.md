# C-encc-8 — course chapter 56 (ENCC)

File: `content/encc/course/chapters/56-diagnose-sdwan-policies.en.md` (5.4.1, 5.4.2, 5.4.3), under 2,200 words (`wc -w`). Same network and policy names as chapters 44, 45 and 46 (see C-encc-6.md, "Common example").

Checks: `check-cert.ts encc 56-diagnose-sdwan-policies`: 0 problem in the chapter. `content:validate --course --chapters`: 0 problem.

## Sources
- www.cisco.com, 26.x guides: monitor-policy-status-and-health-commands (`service-path`, `tunnel-path`, drop reason and exceptions), app-aware-firewall (statistics, drop counters, source VPN defaulted to the destination VPN, session resets, service VPN IPsec interfaces since 20.3.3), AAR, topology, policy groups. Technote 222711 (meaning of the firewall drop counters).
- IOS XE Catalyst SD-WAN qualified command reference (troubleshooting commands): layouts of `show sdwan omp routes`, `show sdwan app-route stats`, `show sdwan app-route sla-class`, the policy filters. Read in the text copies made by earlier ENSDWI tasks; see C-encc-6.md, "Sources" and "Access notes" (including the messages where a Cisco WebFetch was not alone).

## Exhibits
The outputs are illustrations: Cisco's layout, with the names, addresses and values of the example. The literal strings `Next Hop: Blackhole`, `Tunnels matching local color preference not found, dropping due to strict criteria`, `Tunnels matching SLA not found, SLA criteria ignored` and `"Inspect Drop"` are Cisco's. They were not produced on a device.

## Doubts (no question may depend on them)
- `service-path`: the syntax line of the command reference says `vpn-id`, all its examples use `vpn`. The chapter follows the examples.
- "Dropping due to strict criteria" is shown by Cisco for a local color preference; the chapter links it to `restrict` on the local TLOC of the data policy. Cisco's sample does not show the policy configuration behind it.
- `sla-class-index`: the command reference shows only the value 0, and index 0 named `__all_tunnels__`. How several indexes are displayed was not verified.
- The firewall drop counters for asymmetric sessions are not documented by name: the chapter tells the reader to compare the sessions on both routers, and names no counter.
- Source zone when the reverse route exists only through an `export-to` route: not documented; the chapter covers only the documented case (no reverse route).
- Dissociating a policy or device: Cisco says that the policy must be removed from the policy group and redeployed; no automatic removal.
