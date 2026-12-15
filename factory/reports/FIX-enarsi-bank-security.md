# FIX-enarsi-bank-security — correction pass, `content/enarsi/questions/security/` (137 files)

Check: `npm run -s content:validate -- --cert enarsi --prefix enarsi-3` → `137 files, 0 problem(s), 0 warning(s)` (single 99, multi 24, dragdrop 9, ordering 5). Ids, objectives, types, difficulty and `status: draft` are unchanged. No file was created or deleted. All pages were read with WebFetch on 2026-12-15. RFCs were also downloaded as text from www.rfc-editor.org.

## Changed files

- `enarsi-3a-aaa-console-authorization-global.yaml`: removed the `%Authorization without the global command ...` line from the exhibit. I could not read its exact wording: the A-C command reference is cut off by WebFetch before the `aaa authorization console` entry. The explanation now rests on "AAA authorization is disabled on the console by default", and the unconfirmed claim that console authorization "always succeeds" is gone. Source: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/sec-vpn/b-security-vpn/m_sec-cfg-authorizatn-0.html
- `enarsi-3a-aaa-guarantee-first.yaml`: the correct option is now the documented form `no aaa accounting system guarantee-first start-stop radius`. The explanation gives Cisco's "about two minutes" at startup and the condition that login lists must still be able to authenticate. Source: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/security/a1/sec-a1-cr-book/sec-cr-a1.html
- `enarsi-3a-aaa-lockout-clear.yaml`: replaced distractor c. It was "removing max-fail keeps lockouts", and no page states what removing max-fail does, so the option could have been a second correct answer. The new distractor is `show aaa local user lockout`. Source: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/sec-vpn/b-security-vpn/m_sec-login-pw-retry-xe.html
- `enarsi-3a-aaa-tacacs-source-interface.yaml`: the rule that the server-group source interface wins is now attributed to the Catalyst 9300 guide, the only page that states it. The answer does not depend on it. Source: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/configuring_tacacs_.html
- `enarsi-3a-acl-numbered-remove-entry.yaml`: removed the unconfirmed claim that a missing numbered ACL permits all traffic. Cisco states this only for ACLs referenced by name. Kept: "the no form deletes the entire list". Source: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/sec-vpn/b-security-vpn/m_sec-acl-seq-num.html
- `enarsi-3b-copp-c9k-facts.yaml`: removed "the only action is police", which no page states. The explanation now keeps the pps rates rounded to multiples of 200. Source: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/configuring_control_plane_policing.html
- `enarsi-3b-copp-c9k-zero-counters.yaml` (logged CPU policer spelling): the option keeps the `qos queue stats` form, which appears in the page's Catalyst 9000 note and verification output. The explanation says the page also uses `que` and `stat`, and the distractors are other commands, so the answer does not depend on the spelling. The output description (default and set rates, drops in bytes and frames) now matches the page. Source: same 9300 CoPP page.
- `enarsi-3b-copp-show-one-class.yaml`: the `show control-plane features` distractor now uses the page's own description ("configured control plane features"). Source: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/qos/b-quality-of-service/m_qos-plcshp-ctrl-pln-plc-0.html
- `enarsi-3b-copp-http-https-ports.yaml`: rewritten because it was a near-duplicate of `enarsi-3b-copp-ssh-source-port` and `copp-dd-protocol-entries` (same decision: a service port is the destination port in an input CoPP ACL). It now tests HSRPv1 hellos (UDP 1985 to 224.0.0.2) against VRRP advertisements (IP protocol 112 to 224.0.0.18). Same id, objective, type (multi, 5 options, choose 2) and difficulty. Sources: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ntw-servs/b-network-services/m_fhp-hsrp-0.html and https://www.rfc-editor.org/rfc/rfc5798.html
- `enarsi-3b-v6-nd-explicit-deny.yaml` (logged IPv6 ACL implicit ND permits): the explanation no longer presents implicit ND permits as universal. The answer works on every platform: where implicit permits exist they come after the written entries, and the ASR 1000 has none. Sources: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/ipv6/command/ipv6-cr-book/ipv6-i1.html and https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/sec-vpn/b-security-vpn/m_ip6-acls-xe.html
- `enarsi-3c-dd-binding-lifetimes.yaml`, `enarsi-3c-sisf-static-after-clear.yaml`: static entries are now described as Cisco says: they stay in STALE or DOWN indefinitely and clear commands do not delete them. The earlier text said "removed only with the no form", which is too narrow: since 17.4.1, a local SVI entry also replaces a static entry. Sources: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/configuring_sisf_based_device_tracking.html and https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-16/command_reference/b_1716_9300_cr/security_commands.html
- `enarsi-3c-order-binding-lifecycle.yaml`: the last step now includes the final unanswered poll before deletion, as the SISF page describes. Source: SISF page above.
- `enarsi-3c-sg-slaac-host-dropped.yaml`: added the 17.16 command reference as a second reference. Its `show device-tracking policy default` sample ("Device-tracking policy ... configuration:", "gleaning from DHCP6", "NOT gleaning from ...", target table) is the layout of the exhibit, which was not on the cited FHS page.
- Reference titles completed with the page's " [Support]" suffix: "Cisco IOS IP Switching Command Reference - ip cache-invalidate-delay through monitor event-trace cef ipv6 global [Support]", "Cisco IOS IPv6 Command Reference - IPv6 Commands: ipv6 a to ipv6 g [Support]" and "... n to re [Support]". The trailing " - Cisco" is dropped, as in the rest of the bank. Changed in 14 files:
  - enarsi-3b-v6-vty-access-class
  - enarsi-3b-urpf-null-route-source
  - enarsi-3b-v6-ospfv3-link-local
  - enarsi-3b-urpf-self-ping
  - enarsi-3b-urpf-default-route-only
  - enarsi-3b-v6-packet-too-big
  - enarsi-3b-v6-entry-after-deny
  - enarsi-3b-urpf-dd-keywords
  - enarsi-3b-v6-shared-name
  - enarsi-3b-v6-first-match-counters
  - enarsi-3b-urpf-multihomed-strict
  - enarsi-3b-urpf-loose-spoofed-internal
  - enarsi-3b-v6-nd-explicit-deny
  - enarsi-3b-v6-routes-vs-vty

## Pipeline notes checked (no answer depends on a contradictory value)

- **RADIUS 1645/1812:** every exhibit sets the ports explicitly (`radius-port-mismatch`). The drag-and-drop attributes 1812 to RFC 2865. No question states a Cisco default.
- **`aaa authorization config-commands`:** appears only as a distractor, and no default is stated.
- **CoPP `drop` action:** no question uses `drop` as a class action. `copp-actions-police-set` asks which actions can be used, and `drop` is not among its options, so the page's contradiction does not change the answer.
- **CPU policer spelling:** see `copp-c9k-zero-counters` above.
- **IPv6 ACL implicit ND:** every IPv6 filter ends with an explicit deny. `v6-nd-explicit-deny` is now worded so that it holds on every platform.
- **Guard level:** `sisf-snooping-guard-blocks-ra` uses a legacy `ipv6 snooping policy`. The 9300 FHS page says guard blocks RA and DHCP server traffic "even though the uplink port ... is configured as a trusted port", and recommends RA guard / DHCPv6 guard policies, with a lower level as "less preferable". No question attributes this to SISF device-tracking policies.
- **Mixed-source AAA example:** no question uses it.
- **Police burst default:** every policer either has explicit burst sizes, or no answer depends on the burst.
- **Exhibit layouts re-checked against fetched pages:**
  - `show policy-map control-plane` (17.x CoPP page)
  - `show ipv6 source-guard policy` (9300 FHS page)
  - `show device-tracking policy` (9300 17.16 command reference)
  - `show time-range`, `(inactive)` ACL entries and `%SEC-6-IPACCESSLOGP` (9300 IPv4 ACL page)
  - `debug aaa authorization` (Debug A-D reference)
  - `%AAA-5-USER_LOCKED` (lockout page)
  - `%CP-5-FEATURE` (CoPP page)
  - IPv6 uRPF `show cef interface` lines: the uRPF ACL Support page shows exactly "IPv6 verify source reachable-via rx, ACL ...".

## Not confirmed / left as is

- **`enarsi-3a-aaa-level0-commands`:** the five level-0 commands are confirmed on the 9300 command reference. The sentence that lists for levels above 0 exclude them comes from the A-C reference, whose entry WebFetch cuts off.
- **`enarsi-3a-aaa-cmd-author-local-fallback`:** that a privilege-15 local user is authorized for level-15 commands by `local` is standard behaviour but not stated on a fetched page (Q-enarsi-3a doubt). Left as is.
- **`enarsi-3a-acl-second-access-group`:** "the second `ip access-group` replaces the first" is inferred from "one access list per interface, per protocol, per direction". The stem gives the deciding symptom: EDGE-IN's counters stopped. Left as is.
- **`enarsi-3a-acl-dd-keywords`:** "`established` = ACK or RST" is not on the fetched 17.x pages, which only say "matches an established connection". The meaning is standard and the target text is unambiguous among the items. Left as is. The 100-character remark limit is confirmed on the 9300 IPv4 ACL page.
- **`enarsi-3a-aaa-multi-server-ignores`:** that the server identifies the client by its source address is not on a Cisco page. RFC 8907 §10.5.2 says that servers "MUST only accept network connection attempts from these defined known clients". Left as is.
- **`enarsi-3b-v6-dhcpv6-relay`:** RFC 8415 §7.2 ("servers and relay agents listen on 547") and §18.3.10 (the server unicasts the Relay-reply to the relay agent's address) give the answer. The RFC does not name the destination port of the Relay-reply in words.
- **`enarsi-3b-urpf-gre-tunnel`:** Cisco says to apply uRPF where the tunnel and encryption layers have been removed. "The tunnel interface" is inferred from that.
- **`enarsi-3b-urpf-default-route-only`:** the command reference does not say whether, in strict mode with allow-default, the default route must point to the receiving interface. In this stem it does (single ISP link), so the answer holds either way.
- **`enarsi-3c-sisf-data-glean-leasequery`:** RFC 5007 leasequery is confirmed on the 9300 FHS page. The SISF page itself does not mention it.
- **Near-duplicates kept as different decisions:**
  - `aaa-fail-stops-local` (a FAIL ends the list before `local`), `aaa-server-group-order` (a FAIL ends the list before the second server) and `aaa-order-login-sequence` (ordering: ERROR failover, then FAIL)
  - `v6-vty-access-class` and the multi `v6-routes-vs-vty` (adds the prefix-list decision)
  - `copp-c9k-facts` and `copp-c9k-user-class`
- **Questions that depend on a single Cisco page:**
  - `enarsi-3b-copp-mgmt-interface-bypass` and `copp-which-packets-seen`: the management interface bypassing CoPP rests on the 17.x CoPP page's statement.
  - The Catalyst 8300 / ISR 4000 `GigabitEthernet0` naming is unchanged.
