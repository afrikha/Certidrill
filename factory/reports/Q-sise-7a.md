# Q-sise-7a — questions, SISE (300-715 v1.2), domain `devadmin`, English only

Date: 2026-12-15. 34 standalone questions in `content/sise/questions/devadmin/sise-7a-*.yaml`, all `status: draft`, `{ en }` only, written for Cisco ISE 3.5 (no patch-only feature as exam content).

| Objective | Count | Types | Difficulty (easy/medium/hard) |
| --- | --- | --- | --- |
| 7.1.1 Describe AAA protocols | 34 | 25 single, 6 multi, 2 dragdrop, 1 ordering | 8 / 18 / 8 |

Correct single answers a/b/c/d: 6/7/6/6. 7 questions carry an exhibit (IOS XE configuration lines, TACACS+ argument strings, ISE settings summaries, RADIUS attribute list); the topic is protocol description, so most stems are prose.

Checks: `CERT=sise npx tsx factory/validate.ts --prefix sise-7a-` → 34 files, 0 problem(s); `npm run -s content:validate -- --cert sise --prefix sise-7a-` → 0 problem(s), 0 warning(s).

## Sources fetched (2026-12-15)

- RFC 8907 (TACACS+), RFC 9887 (TACACS+ over TLS 1.3, December 2025), RFC 2865, 2866, 2869, 3579, 3580, 5176, 6614, 7360, 5997 (rfc-editor.org).
- ISE 3.5 Administrator Guide: Device Administration (`b_ISE_admin_device_admin.html`), Secure Access (`b_ISE_admin_secure_wired_access.html`); ISE 3.5 Installation Guide, Policy Service node ports; ISE 3.5 release notes.
- Catalyst 9300 IOS XE 17.15 Security Configuration Guide: Configuring RADIUS, Configuring TACACS+, Change of Authorization Support.
- Tech notes "Compare TACACS + and RADIUS" (13838) and 200208 (IOS TACACS+ configuration lines only); Cisco advisory "RADIUS Protocol Spoofing Vulnerability (Blast-RADIUS): July 2024".
- The ISE device administration URL `b_ISE_admin_device_administration.html` returns 404; the chapter is `b_ISE_admin_device_admin.html`.

## Coverage and overlap with sise-7b

Covered: transport and ports (TCP 49, UDP 1812/1813 and 1645/1646, RADIUS DTLS UDP 2083), what each protocol protects (password only vs body obfuscation, header in clear), RFC 8907 obfuscation limits and the unencrypted flag, shared-secret practices, RADIUS DTLS fixed secret, TACACS+ over TLS (RFC 9887 and ISE 3.5), Blast-RADIUS weakness, Message-Authenticator with EAP, EAP-Message concatenation, unknown client silent discard, AAA separation, session-based vs command-based authorization, PASS_ADD/PASS_REPL, enable authentication, accounting flags and task_id, single connection negotiation, Access-Challenge/State, Class, VSA 26 / Cisco AV pair, VLAN and 802.1X attributes, Session-Timeout with Termination-Action, interim accounting, CoA roles (RFC 5176), RADIUS limitations for device administration, ASCII login packet order.

sise-7b files were present when I finished. I removed three of my drafts that tested the same decision as a 7b question (optional custom attribute `*`, local fallback only on ERROR, ISE TACACS+ over TLS port 6049 and default state) and replaced them. Remaining close neighbours, different decisions: `sise-7a-single-connect-negotiation` (RFC negotiation outcome when ISE does not accept) vs `sise-7b-single-connect-mode` (which two settings enable it); `sise-7a-enable-authentication` (packet type, internal user) vs `sise-7b-enable-password-ad` (password for AD users); `sise-7a-command-accounting-protocol` (protocol choice) vs `sise-7b-command-accounting-report` (report). Also related, already in the bank: `sise-4b-coa-message-auth-required` (the ISE check box for CoA); `sise-7a-blast-radius-weakness` asks only what the attack forges.

## Doubts and choices

1. **TACACS+ authorization `cmd` argument**: RFC 8907 writes the empty value as `cmd=`; a `debug tacacs` exhibit in sise-7b shows IOS XE sending `cmd*`. My stems say "an empty cmd argument" and do not show the separator for session-based authorization. `sise-7a-command-based-authz` shows `cmd=show` / `cmd-arg=running-config` in RFC notation (arguments, not a device output).
2. **Unknown RADIUS client** (`sise-7a-unknown-nas-silent-discard`): the answer (no response, client times out) rests on RFC 2865 (silent discard) and the ISE default-device rule. I did not find a Cisco page that states ISE's RADIUS behaviour for an unknown client in those words; ISE logging for that case is not claimed.
3. **RFC-based answers**: `sise-7a-eap-message-authenticator` (RFC 3579 "SHOULD be silently discarded"), `sise-7a-tacacs-unencrypted-flag`, `sise-7a-radius-interim-override` (RFC 2869: local NAS value overrides) and `sise-7a-tacacs-task-id` state "according to RFC …" in the stem or explanation; device-specific behaviour (IOS XE interim settings) is not shown.
4. **Blast-RADIUS mitigation**: the Cisco advisory says DTLS/TLS is not exploitable and has no workaround; the link between Message-Authenticator and the fix comes from the ISE 3.5 release notes (base feature "Message-Authenticator Required On Response"). The patch-3 option "Send Message-Authenticator RADIUS attribute on all response packets" appears in the 3.5 guide but is not used.
5. **RADIUS DTLS fixed secret**: the ISE guide says the DTLS shared secret is a fixed value used for MD5 checks but does not print it; the value `radius/dtls` comes from RFC 7360.
6. **TACACS+ over TLS port**: ISE 3.5 uses 6049 by default; RFC 9887 assigns TCP 300 (alternative ports allowed). No correct answer depends on the TLS port (6049 appears only in the explanation of a distractor of `sise-7a-radius-dtls-port`); `sise-7a-tacacs-tls-statements` tests the RFC 9887 rules and SAN validation.
7. **CoA port**: no question depends on the CoA port (RFC 3799 vs ISE 1700, network device profiles).
8. **RADIUS switch default ports** (1645/1646 vs 1812/1813, contradictory on the 9300 page): the exhibits always set `auth-port`/`acct-port` explicitly.
9. **Exhibits** (7 of 34, under the one-third target: 7.1.1 is a describe topic): IOS XE lines come from pages I fetched: the 9300 17.15 RADIUS page (`radius server`, `address ipv4 … auth-port … acct-port …`, `key`), the 9300 17.15 TACACS+ page (`aaa new-model`, `aaa group server tacacs+`, `server name`) and tech note 200208 (`aaa authentication enable default group … enable`). `single-connection` under `tacacs server` is not on any page I fetched (the 9300 page shows it only in the `server-private` syntax), so `sise-7a-single-connect-negotiation` describes it in prose; chapter 71 and sise-7b use it under `tacacs server` (from tech note 225097, which returned 404 for me). ISE settings are plain GUI summaries, not command output. No `show` or `debug` output is used.
