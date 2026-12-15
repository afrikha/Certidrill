# FIX-enarsi-bank-services: correction pass, ENARSI bank, domain `services` (2026-12-15)

Scope: the 171 files in `content/enarsi/questions/services/`. All of them were reread against the Q-enarsi-4a/4b/4c reports, the Decisions section, the enarsi Runs rows and the Review / FIX notes of `factory/cisco4-pipeline.md`. Ids, objectives, types, difficulty and `status: draft` are unchanged. No file was created or deleted.

Checks:
- `npm run -s content:validate -- --cert enarsi`: 684 files, 0 problem(s), 0 warning(s).
- `CERT=enarsi npx tsx factory/validate.ts --prefix enarsi-4`: 171 files, 0 problem(s).

## Changed files (one line each, with the source checked)

- `enarsi-4a-snmp-host-vrf`: the keyword order of `snmp-server host ... vrf` is logged as contradictory, so the options are now prose ("add the vrf keyword with Mgmt-vrf to the host entry", etc.). The exhibit title said R1 but the device is SW1; it now says SW1. Source: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/snmp/command/nm-snmp-cr-book/nm-snmp-cr-s5.html
- `enarsi-4a-vty-exec-timeout`: distractor `ip ssh timeout 30` is now prose. The spelling is contradictory: the command reference has `timeout`, the 9300 guide has `time-out` in the syntax and `timeout` in its example. Sources: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/security/d1/sec-d1-cr-book/sec-cr-i3.html and https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/configuring_secure_shell__ssh_.html
- `enarsi-4a-ssh-version-199`: distractor `ip ssh time-out 60` is now prose, for the same spelling conflict and with the same sources.
- `enarsi-4a-scp-openssh-sftp`: SCP and AAA (FIX note).
  - The stem now states that `aaa new-model`, AAA login authentication and exec authorization are configured, so no answer depends on whether SCP needs AAA.
  - The AAA distractor became a privilege-level distractor.
  - Distractor `ip ssh bulk-mode window-size` was replaced: the command is on no fetched page.
  - The claim "Cisco lists `ip ssh version 2` as optional for SCP" was removed (not on the fetched pages).
  - The 9600 Secure Copy reference was added (privilege 15, AAA requirement).
  - Sources: https://www.cisco.com/c/en/us/support/docs/troubleshooting/220371-scp-from-clients-on-openssh9-0-to-ios-xe.html and https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9600/software/release/17-15/configuration_guide/sys_mgmt/b_1715_sys_mgmt_9600_cg/secure_copy.html
- `enarsi-4a-dd-file-transfer-commands`: this question overlapped `tftp-source-interface` and `ftp-passive` (same decision, same answer). The targets are now FTP source interface, FTP username, `ip tftp blocksize 8192` (range 512–8192, default 512) and copy to startup-config. TFTP source and passive FTP are now distractors. Source: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/fundamentals/command/cf_command_ref/F_through_K.html
- `enarsi-4b-dhcpv6-stateful-managed-flag` (orchestrator point, QZ-enarsi-43 item 1): exhibit `ipv6 nd prefix 2001:db8:20::/64 no-autoconfig` is now `... 2592000 604800 no-autoconfig`. That is the documented syntax: `no-autoconfig` comes only after valid-lifetime and preferred-lifetime, and the values written are the defaults. The explanation says so, and the IPv6 command reference was added. Source: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/ipv6/command/ipv6-cr-book/ipv6-i3.html
- `enarsi-4b-dhcpv6-stateless-other-flag`: same fix to distractor c, with the same reference added.
- `enarsi-4b-dhcp-multi-discover-not-arriving`: correct option a ("helper on the uplink") duplicated `dhcp-helper-wrong-interface`. It is now "helper address points to 10.1.99.3", and the stem gives R2's address 10.1.99.2. Source: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/ipaddr_dhcp/configuration/xe-3s/dhcp-xe-3s-book/dhcp-relay-agent-xe.html
- `enarsi-4b-log-timestamps-datetime-msec`: this was the same decision with the same answer as `log-multi-correlate-devices` (`service timestamps log datetime msec`). It was rewritten: log messages already carry the date and time, debug messages show uptime, and the answer is `service timestamps debug datetime msec`. The syslog exhibit was replaced by prose. Sources: https://www.cisco.com/c/en/us/support/docs/dial-access/integrated-services-digital-networks-isdn-channel-associated-signaling-cas/10374-debug.html and https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/fundamentals/command/cf_command_ref/R_through_setup.html (syntax `service timestamps [debug | log] [uptime | datetime [msec]] ...`)
- `enarsi-4c-sla-multi-verify-commands`: `debug ip sla error [operation-number]` is now confirmed (it was unconfirmed in Q-enarsi-4c), and the debug command reference replaces the ICMP echo reference. Source: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/debug/command/i1/db-i1-cr-book/db-i3.html
- `enarsi-4c-sla-multi-echo-timeouts`: "(5000 ms by default)" was removed from a distractor explanation. No Cisco page states the default timeout; it appears only in sample output. Source: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/26-x/configuration_guide/nmgmt/b_26x_nmgmt_9300_cg/configuring_service_level_agreements.html
- `enarsi-4c-sla-dd-symptom-cause`: its four targets duplicated `sla-one-way-zero`, `sla-jitter-zero-permanent-port`, `sla-pending-trigger` and `sla-life-default`. It was rewritten with three new symptoms:
  - no responder (runs fail although the target answers pings);
  - no source port, so UDP picked the reserved port 1967 and the responder CPU is high;
  - no IP SLA History support for UDP jitter.

  NTP and the permanent port are now distractors. Sources: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-addressing/b-ip-addressing/m_sla_udp_jitter-xe.html and the 9300 26.x IP SLA page above.
- `enarsi-4c-sla-dd-operation-choice`: targets t2 (path echo per hop) and t3 (TCP connect to a web server on 443) duplicated `sla-path-echo-hop` and `sla-tcp-connect-web`. They are now UDP echo toward an RFC 862 server and TCP connect to port 5000 of a Cisco router (any port is allowed on a Cisco target). Path echo is now the distractor. Sources: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-addressing/b-ip-addressing/m_sla_udp_echo.html and https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-addressing/b-ip-addressing/m_sla_tcp_conn.html
- **Reference titles completed to the full page title** (each page title was read with curl). No other change in these files.
  - Suffixes added:
    - ` [Support]` to the ESM command reference, the three IOS XE 3S DHCP guides, `iap-i1`, `ipv6-i1` and `db-c1`;
    - ` [Cisco IOS XE 17]` to the 17.18 telemetry guide;
    - the book name to "Trace Management".
  - Files concerned:
    - 4b-dhcp: clear-conflicts, client-option121-router, dd-option-codes, excluded-static-printers, helper-wrong-interface, lease-eight-hours, manual-binding-client-id, multi-helper-default-ports, multi-server-defaults, no-service-dhcp-relay, option-150-phones, option82-giaddr-zero, order-relayed-dora, pool-giaddr-mismatch, secondary-subnet-local-pool, smart-relay-secondary.
    - 4b-dhcpv6: relay-link-local-dest, relay-server-mode-conflict.
    - 4b-log: buffer-debug-level, condition-last-removed, dd-severity-levels, debug-condition-or, default-trap-level, history-snmp-severity, host-udp-custom-port, order-radioactive-trace, parse-config-message, source-interface-loopback, synchronous-console, trap-level-missing.
    - 4b-tel: dd-dial-in-dial-out, on-change-no-updates, periodic-centiseconds, receiver-resolving-connecting, remove-configured-subscription, subscription-invalid.
  - The rewritten files above also received this title fix.

## Facts confirmed without a change (sources fetched 2026-12-15)

- **DHCP relay (relay guide).** The relay discards a packet that has option 82 and giaddr 0. `ip dhcp relay information trusted` (interface) and `trust-all` (global) accept such packets. The relay information check is on by default. Option 82 insertion is off by default. Smart relay switches giaddr to the secondary address after three retries. The server and relay are enabled by default. `enarsi-4b-dhcp-option82-giaddr-zero` keeps SW1's behaviour in the stem.
- **DHCP server (server guide).** Pools on secondary subnets are used only after the primary subnet is exhausted. The server sends 2 ping packets by default. The default lease is one day. The interface address is excluded automatically. The client identifier is written as 01 plus the MAC address.
- **SNMP (9300 guide and s5 reference).**
  - No version keyword means SNMPv1. By default no trap is enabled except tty.
  - Host, user, community or manager opens the SNMP ports. `no snmp-server` disables the agent.
  - An engine ID change requires users and communities to be reconfigured. SNMPv3 auth/priv users are not shown in the running configuration. Do not set a notify view.
  - SHA-2 (17.10.1a) supports only AES.
- **SSH and SCP.** SSH: the 17.10 default lists drop diffie-hellman-group14-sha1, hmac-sha1, hmac-sha2-256 and hmac-sha2-512. The prerequisites, the "No domain specified" message, zeroize disabling SSH and the 1024-bit minimum recommendation are on the 9300 SSH page. SCP needs privilege 15 (9600 page).
- **Logging and debug.**
  - ESM reference: logging defaults to UDP 514, and the TCP default port is 601. `logging trap` defaults to levels 0–6. `logging history` defaults to warnings. Without `logging source-interface`, the wildcard address is used.
  - `debug condition`: output appears if any condition matches. After the last condition is removed, output resumes for all interfaces, after a confirmation prompt.
- **IP SLA.**
  - UDP jitter: num-packets defaults to 10. A permanent responder port gives zero jitter. One-way delay is 0 without clock synchronization. No History support.
  - The codec option is needed for MOS/ICPIF.
  - Threshold page: RTT violations of non-jitter operations produce SNMP traps only. Rising/falling notifications are confirmed.
  - 9300 26.x page: life 3600 s, frequency 60 s, ageout 0 (never). Since 17.14.1, `configure replace` cannot change the probe type or socket parameters.

## Not confirmed / left as is

- **`ip ssh timeout` vs `time-out`.** The spelling stays contradictory: the 9300 guide uses both, the security command reference uses `timeout`. No question shows either spelling any more.
- **`snmp-server host ... vrf` keyword order.** The s5 reference syntax lines differ by platform; its example is `snmp-server host example.com vrf trap-vrf public`. No option shows the command any more.
- **DHCP ping timeout.** The XE 3S server guide says 2 s; the conflicting 500 ms value is in the FIX notes. No question uses either value.
- **Logging defaults.** The buffer default is "varies by platform, mostly disabled" in the ESM reference. The `logging monitor` default is "disabled" in the ESM reference, against debugging on the 9300 page. No question depends on either.
- **UDP jitter default interval.** The UDP jitter page says 10 ms, against 20 ms in the FIX note. No question uses it.
- **IP SLA default timeout (5000 ms) and history lives kept (0).** They appear only in Cisco sample output. The history-lives value stays in one distractor explanation of `sla-multi-verify-commands`; the stem says no history parameter was configured.
- **`ip ssh bulk-mode`.** Not found on the fetched pages; removed from `enarsi-4a-scp-openssh-sftp`.
- **Overlaps left as is.** Several multi-select questions include a fact that a single-answer question of the same objective tests as its only decision. I judged these distinct enough (a multi combining two causes versus a single fix), but a reviewer may disagree:
  - `nf-multi-sent-zero` option a vs `nf-exporter-vrf`;
  - `cca-multi-prerequisites` vs `cca-device-no-site` and `cca-path-trace-cdp`;
  - `cca-device-health-minimum` vs `cca-router-cpu-poor`, which share the minimum rule;
  - `snmpv3-engineid-change` vs `snmpv3-users-not-in-config`, which share the answer "recreate the user" for different causes.
- **Behaviours not stated on an IOS XE page:**
  - `enarsi-4a-vty-access-class-out`: the outbound `access-class` semantics come from the 15.1MT VTY page.
  - `enarsi-4a-order-snmp-inform`: the step "R1 removes the inform from memory" is inferred.
  - `enarsi-4c-sla-echo-vrf`: that an operation without `vrf` uses the global table is inferred.
