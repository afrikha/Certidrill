# Q-ccna-1e — CCNA questions, objective 1.7.1 (DHCPv4 client, server, relay)

## Output

33 files in `content/ccna/questions/infrastructure/ccna-1e-*.yaml`, all `objective: "1.7.1"`, `status: draft`, English only.

- Types: single 24, multi 6 (five "Choose two.", one "Choose three."), dragdrop 2, ordering 1.
- Difficulty: 10 easy, 16 medium, 7 hard (30 / 48 / 21 %).
- 13 stems have a `text` exhibit (configuration or `show` output); 2 evaluate an AI assistant's recommendation (`ai-helper-server-side`, `ai-exclude-gateway`).
- Correct single-answer positions: a 5, b 6, c 7, d 6.
- Checks: `CERT=ccna npx tsx factory/validate.ts --prefix ccna-1e-` → 33 files, 0 problem(s); `npm run content:validate -- --cert ccna --prefix ccna-1e-` → 0 problem(s), 0 warning(s).
- No existing DHCP question in `content/ccna/questions/` before this batch (only passing mentions in ccna-1b/1d). Each question tests a different decision: helper placement (AI), helper address typo, missing pool for a giaddr, no route back to the giaddr, local pool/interface mismatch, Catalyst server without SVI, trunk VLAN missing, ACL dropping DISCOVER from 0.0.0.0, option 82 with giaddr 0 on the relay, `no service dhcp`, rogue server, conflicts and `clear ip dhcp conflict`, pool exhaustion, default router, reservation `client-identifier` vs `hardware-address`, automatic exclusion of interface addresses, lease syntax, client `ip address dhcp` and its `show ip interface brief` state, DHCPNAK, T1/T2, multiple helpers, helper-forwarded UDP services, message roles, relay sequence.

## Sources fetched (2026-12-07)

- IP Addressing: DHCP Configuration Guide, Cisco IOS XE Release 3S — Configuring the Cisco IOS XE DHCP Server (one-day default lease; pool selection by giaddr, or by the receiving interface's subnet when giaddr is 0; interface addresses auto-excluded; `excluded-address low [high]`; ping + gratuitous ARP conflict detection; manual binding pool cannot hold `network`; `client-identifier` 01+MAC; `hardware-address` for clients that send no client identifier).
- Same guide — Configuring the Cisco IOS XE DHCP Relay Agent (giaddr, unicast to server, relay discards packets with giaddr 0.0.0.0 that already carry option 82; `ip dhcp relay information trusted` / `trust-all`; `ip dhcp smart-relay`).
- Same guide — Configuring the Cisco IOS XE DHCP Client (`ip address dhcp`, `ip dhcp client lease`).
- IP Addressing Services Configuration Guide, IOS XE Cupertino 17.9.x (Catalyst 9300) — Configuring DHCP (service dhcp default on, relay default, snooping defaults incl. information option enabled).
- Tech notes "Troubleshoot DHCP in Enterprise Networks" (27470: ports, DORA, giaddr, helper default UDP list, multiple helpers forward to all, `no service dhcp`, T1 = 0.5, T2 = 7/8, option 82 issues) and "Operate a Robust IOS XE DHCP Server" (226237: current `show ip dhcp pool` and `show ip dhcp binding` layouts, server needs an L3 interface in the client subnet).
- RFC 2131 (DHCPNAK on wrong network, DHCPDECLINE, renew unicast / rebind broadcast, ports).

## Doubts and deviations

1. **`show ip interface brief` with `unassigned YES DHCP up up`** (`ccna-1e-client-unassigned`) and the Method value `unset` in its explanation: well-known IOS output, but not on a fetched page.
2. **`show ip dhcp binding` State value `Active`** (`reservation-client-id`, `binding-client-id`): the column layout (Type / State / Interface) is from tech note 226237, which only shows rows in the `Terminated` state; `Active` for a current lease is from memory.
3. **`show ip dhcp pool`** exhibit (`pool-exhausted`) is shortened to the counters shown in 226237 (the "Current index" lines were dropped to avoid guessing their values on an exhausted pool). The explanations of the distractors on "Utilization mark" and "Subnet size" avoid stating what those lines mean (not documented on the fetched pages).
4. **Course chapter 16 conflict**: the chapter says the ping-check timeout is 2 seconds; the IOS XE 3S guide confirms 2 pings and 2 s, while tech note 226237 uses 400 ms in an example (configured value, not a default). Not used in any question.
5. **Report C-ccna-6** says `ip dhcp relay information trust-all` and the giaddr-0 drop were not confirmed: the IOS XE 3S relay agent chapter confirms both (used in `option82-relay-drop`); the course could add it.
6. `excluded-range` distractor `ip dhcp excluded-address 10.1.10.0 255.255.255.224`: the explanation only says the second value is read as the end of a range; whether IOS XE accepts or rejects that input was not checked.
7. `acl-blocks-discover`: the fix entry `permit udp host 0.0.0.0 host 255.255.255.255 eq bootps` is standard ACL syntax; the tech note shows the `permit ip host 0.0.0.0 host 255.255.255.255` form.
8. The relay references are the IOS XE 3S guides (the IOS XE 17 DHCP book URLs tried returned 404); the behaviour is unchanged in current releases as far as the 17.9 Catalyst guide shows.
