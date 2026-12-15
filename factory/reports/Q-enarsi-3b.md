# Q-enarsi-3b — questions ENARSI, domain `security`, objectives 3.2.2, 3.2.3, 3.3.1

57 files `content/enarsi/questions/security/enarsi-3b-*.yaml`, all `draft`, English only (`{ en: … }`).

- Checks: `CERT=enarsi npx tsx factory/validate.ts --prefix enarsi-3b-` → `57 files, 0 problem(s). Types: multi=10 single=41 dragdrop=4 ordering=2`; `npm run -s content:validate -- --cert enarsi --prefix enarsi-3b-` → `57 files, 0 problem(s), 0 warning(s)`.
- Per objective: 3.2.2 = 12 (`v6-*`), 3.2.3 = 11 (`urpf-*`), 3.3.1 = 34 (`copp-*`).
- Types: single 41, multi 10, dragdrop 4, ordering 2 (as specified).
- Difficulty: 14 easy, 29 medium, 14 hard.
- Exhibits: 20 of 57.
- Single answers: a 11, b 9, c 10, d 11. Options were reworded where the correct one was clearly the longest.

## Sources fetched (2026-12-15, WebFetch)

- **Cisco configuration guides (IOS XE 17.x):**
  - QoS guide: Control Plane Policing; Applying QoS Features Using the MQC.
  - Security and VPN guide: IPv6 Access Control Lists.
  - IP Routing guide: Unicast RPF Strict Mode; Unicast RPF ACL Support.
  - IP Addressing guide: Unicast RPF for IPv6.
- **Catalyst 9300 17.15 security guide:** Configuring Control Plane Policing.
- **Command references:**
  - Cisco IOS IPv6 Command Reference pages ipv6-i1 (`ipv6 access-list`, `ipv6 access-class`) and ipv6-m1 (`permit (IPv6)`).
  - Cisco IOS IP Switching Command Reference isw-i1 (`ip verify unicast source reachable-via`).
- **Tech note:** "Harden IOS Devices" (13608-21).
- **RFCs:** 2328, 3417, 3704, 4271, 4861, 4890, 5340, 7868, 8415.

## Exhibit layouts

Every command-output exhibit uses a layout seen on a fetched page:
- `show policy-map control-plane` (17.x CoPP page, bps policer).
- `show ipv6 access-list` (17.x IPv6 ACL page). It prints "(n matches) sequence n", with no match count on an entry that has never matched.
- The uRPF lines of `show cef interface` (uRPF ACL Support page).
- `%CP-5-FEATURE` (17.x CoPP page).

Configurations are shown as typed commands with prompts, not as `show running-config` output, because I did not see how the running configuration displays `police` lines.

## Doubts and choices

- **IPv6 implicit ND permits.** These are platform-dependent (FIX note on ch32). No answer depends on them: every IPv6 filter in the batch ends with an explicit `deny ipv6 any any`.
- **RADIUS ports, NHRP, EIGRP auto-summary and the other logged contradictory defaults:** not used.
- **CoPP `drop` action.** The 17.x CoPP page says only `police` and `set` are supported, but its examples and the hardening note use `drop`. `drop` never appears as an option. The `copp-actions-police-set` question relies on the page's "only police and set" statement.
- **Catalyst CPU policer command.** The 9300 page spells it three ways: `qos que stats`, `qos que stat` and `qos queue stats`. `copp-c9k-zero-counters` uses the `qos queue stats` form from the page's example output and its Catalyst 9000 note.
- **Catalyst zero counters.** The same page says that `show policy-map control-plane` "may display 0 packets" on Catalyst 9000 switches. The question rests on that note.
- **uRPF and GRE (`urpf-gre-tunnel`).** The answer applies uRPF on the tunnel interface. Cisco's wording is "configure it on the home gateway, after tunneling and encryption are removed"; I did not see an explicit tunnel-interface example.
- **CoPP input policy and IPv6 (`copp-ospfv3-ipv6-class`).** The 17.x CoPP page shows an IPv6 access list only in an output marking example, and it lists `match protocol ipv6` as a criterion. I inferred that an input class can match an IPv6 access list from those two facts.
- **DHCPv6 relay-reply port (`v6-dhcpv6-relay`).** I derived it from RFC 8415 §7.2 ("servers and relay agents listen on UDP port 547"). I did not read §19 itself.
- **Not used because not verified:**
  - a `show policy-map control-plane` output with a pps policer;
  - IPv6 ACL syslog message formats;
  - `show ip traffic` uRPF lines;
  - the `ipv6 access-list resequence` command;
  - the `25 permit ...` prefix form of sequence numbers in IPv6 ACL mode;
  - the `police` burst default.
- **Other batches.** I grepped the stems of `content/enarsi/questions/` before writing. The only related question is enarsi-1c-bfd-echo-urpf-flap (BFD echo with uRPF), and no 3b question tests that decision. The enarsi-3a and enarsi-3c files present at the end had no traffic-filter, uRPF or CoPP stems.
