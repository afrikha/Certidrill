# Q-ccna-1b — questions, CCNA objective 1.3.1 (2026-12-07)

## Output
- 58 files `content/ccna/questions/infrastructure/ccna-1b-*.yaml`, all objective `1.3.1`, `status: draft`, English only.
- Types: single 42, multi 10 (8 "Choose two.", 2 "Choose three."), dragdrop 4, ordering 2. Difficulty: 17 easy / 29 medium / 12 hard.
- 20 stems carry a ```` ```text ```` exhibit (running-config, `show ip interface brief`, `show ip interface`, `show ip route connected`, Windows `ipconfig`, AI assistant output). 4 stems evaluate an AI assistant's recommendation (`ai-voice-vlan-26`, `ai-slash31-link`, `ai-vlsm-overlap`, `ai-dot255-host`).
- Correct positions of single questions: a 9, b 14, c 9, d 10. Four numeric singles use `shuffle: false` (ascending values).
- Checks: `CERT=ccna npx tsx factory/validate.ts --prefix ccna-1b-` → 58 files, 0 problem(s); `npm run content:validate -- --cert ccna --prefix ccna-1b-` → 0 problem(s), 0 warning(s).
- All subnet arithmetic was checked twice (block sizes, ranges, host counts).

## Sources fetched (used as references)
- Cisco tech note "Configure IP Addresses and Unique Subnets for New Users" (13788-3): 2^n − 2, /31 warning text, /32 for loopbacks, VLSM.
- IOS XE 17.x IP Addressing Configuration Guide, "Configuring IPv4 Addresses" (secondary addresses, no same network on two interfaces when routing is enabled, /31, `show ip interface`) and "Address Resolution Protocol" (proxy ARP enabled by default, `no ip proxy-arp`).
- Catalyst 9300 IP Routing Configuration Guide 26.x, "Configuring IP Unicast Routing": IP routing and default gateway both disabled by default; `ip default-gateway ip-address`.
- RFC 1918, RFC 6890, RFC 3021, RFC 6598 (rfc-editor.org).
- Legacy www.cisco.com page "show ip interface" (E-Learning): the brief output lists primary addresses only. Used for `brief-hides-secondary`; it is an old IOS page, not an IOS XE command reference (no current page was found within the fetch budget).

## Doubts and choices
- **IOS error texts not verified**: the exact overlap message and the "Bad mask" message for subnet/broadcast addresses were not found on a fetched page. Stems say only "R1 rejects the command" or "cannot be assigned"; the overlap refusal itself is documented, the refusal of subnet/broadcast addresses as interface addresses is from general IOS behaviour (`accepted-interface-addresses`, `not-assignable-slash30`, `highest-host-27`).
- **Running-config order of secondary addresses** (`secondary-gateway-host`): the exhibit lists the `secondary` line before the primary, as IOS displays it from memory; not seen on a fetched page. The answer does not depend on the order.
- **Duplicate address log** (`duplicate-gateway-locate`): the `%IP-4-DUPADDR` message format was not verified, so the stem paraphrases it instead of showing it.
- **/31 on Ethernet**: the IOS XE 17 guide says the /31 task applies to point-to-point (non-multiaccess) interfaces, while the tech note shows IOS accepting a /31 on a broadcast interface with a warning. `ai-slash31-link` and `connected-routes-read` use a two-router Ethernet link and mention the warning; a reviewer may prefer a stricter wording.
- **Boundary distractors outside documentation ranges**: `rfc1918-172-range`, `rfc1918-three` and `assignable-unicast` use 172.32.x / 172.40.x, 100.64.x, 224.x, 240.x, 127.x as non-private or reserved examples, because the RFC 1918 boundary is the skill tested; they are not presented as real hosts.
- **Overlap with sibling batches**: `ccna-2a-routed-link-subnet` (switching) tests a /30 link with mismatched subnets; my equivalent question was replaced by `brief-hides-secondary` to avoid a duplicate decision. Objectives 1.6.1 and 1.7.1 (client commands, DHCP, APIPA) were left to their batches: 169.254.0.0/16 appears only in a drag-and-drop and as a distractor.
- `ip subnet-zero` default on IOS XE was not verified, so no question relies on subnet zero being usable or not.
- `l2-switch-default-gateway`: relies on the Catalyst 9300 guide's default "IP routing: Disabled"; the stem states it explicitly.
