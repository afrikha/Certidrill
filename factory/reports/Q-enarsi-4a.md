# Q-enarsi-4a — questions ENARSI, domain `services`, objectives 4.1.1–4.2.1

49 files `content/enarsi/questions/services/enarsi-4a-*.yaml`, all `draft`, English only. Validator: `49 files, 0 problem(s)`.

- Per objective: 4.1.1 = 8, 4.1.2 = 8, 4.1.3 = 8, 4.2.1 = 25.
- Types: single 36, multi 8, dragdrop 3, ordering 2 (as planned).
- Difficulty: 13 easy, 25 medium, 11 hard.
- Single answers spread: a 9, b 9, c 9, d 9.
- Exhibits: 15 of 49. Command-output exhibits follow layouts seen on fetched Cisco pages (`show snmp user`, `show snmp group`, `show snmp view`, `show snmp counters`/`show snmp`, `show snmp host`, `show ip access-lists`, `show ip ssh`, snmpwalk "No Such Object", the "Password required, but none set" Telnet session, the OpenSSH 9 SCP error); the others are configuration excerpts.

## Sources fetched (2026-12-15)

Cisco: Configuring SNMP (Catalyst 9300 17.15), Configuring SNMP Support (IOS XE 17, ISR 1000), SNMP Support Command Reference (s2–s5), Secure Simple Network Management Protocol, Harden IOS Devices, Configuring SSH / SSHv2 Support / Secure Socket Layer HTTP / IPv4 ACLs / Controlling switch access with passwords (Catalyst 9300 17.15), Secure Copy (IOS XE 17 sec-vpn guide and Catalyst 9600 17.15), Use the -O Option for SCP from OpenSSH 9.0, Configure Telnet Password on a Router, Controlling Access to a Virtual Terminal Line (15.1MT), VRF Awareness Access Class Line, Configuration Fundamentals Command Reference (D–E, F–K, I–R), Managing Configuration Files (Catalyst 9300 17.17). RFCs 959, 1350, 3414, 3415.

## Contradictions avoided (no correct answer depends on them)

- SCP: the IOS XE Secure Copy guide requires AAA (`aaa new-model`, `aaa authorization exec`), the OpenSSH 9 tech note shows SCP with local login. The SCP multi only asks for `ip scp server enable` and privilege 15.
- Named ACLs on `access-class`: pages disagree; all VTY questions use numbered standard ACLs.
- `priv` vs `privacy` keyword of `snmp-server user`: syntax lines differ from examples; the questions use `priv` as in the examples.
- SNMP compliance shield (MD5/DES rejection) text is self-contradictory: not used.
- `snmp-server inform` default timeout (15 vs 30 s) and `snmp trap link-status` default vs "no trap enabled except tty": not used.
- AES 256 37-character limitation: questions use AES 128 only.
- Multiple notification types on one `snmp-server host` line: no fetched page shows it, so enarsi-4a-snmp-host-overwrite uses a host entry without notification type (all enabled notifications are sent).
- `snmp-server host ... vrf`: syntax lines conflict on keyword order; enarsi-4a-snmp-host-vrf uses the command-reference example order `snmp-server host <addr> vrf <name> <community>` (hence SNMPv1 in that stem).
- Engine ID change: the 9300 guide says communities must also be reconfigured; the stem does not claim SNMPv2c keeps working.

## Doubts to review

- `show snmp` exhibit (enarsi-4a-snmp-unknown-community): chassis serial and counter values are fictional; layout from the Secure SNMP tech note.
- `show snmp host` exhibit adapted to a v2c trap entry from the guide layout.
- enarsi-4a-vty-access-class-out: outbound `access-class` semantics (destination address checked by a standard ACL) taken from the 15.1MT VTY page, not from an IOS XE page.
- enarsi-4a-order-tftp-write follows RFC 1350 and assumes no blocksize option negotiation (default 512 bytes, stated in the stem).
- enarsi-4a-https-temporary-cert: does not rely on the HTTP(S) server being enabled by default.
- enarsi-4a-ssh-kex-upgrade: relies on IOS XE 17.10 removing dh-group14-sha1 and the SHA-1/SHA-2 HMACs listed on the 9300 SSH page from the defaults.
- enarsi-4a-order-snmp-inform: "R1 removes the inform from memory" is inferred from "held in memory until a response is received or the request times out".
