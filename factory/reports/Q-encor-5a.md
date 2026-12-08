# Q-encor-5a — report

56 draft questions (English only) in `content/encor/questions/security/`, prefix `encor-5a-`:

| Objective | Count | single | multi | dragdrop | ordering | easy / medium / hard |
| --- | --- | --- | --- | --- | --- | --- |
| 5.1.1 Lines and local user authentication | 28 | 22 | 4 | 2 | 0 | 7 / 14 / 7 |
| 5.1.2 Authentication and authorization using AAA | 28 | 19 | 5 | 2 | 2 | 7 / 14 / 7 |
| Total | 56 | 41 | 9 | 4 | 2 | 14 / 28 / 14 |

17 questions have an exhibit (8 outputs or configurations for 5.1.1, 6 configurations and 3 technician notes for 5.1.2).

Checks: `CERT=encor npx tsx factory/validate.ts --prefix encor-5a-` gives 0 problem(s). `npm run -s content:validate -- --cert encor --prefix encor-5a-` gives 0 problem(s) and 0 warning(s).

## Sources fetched (2026-12-08)

- Catalyst 9300 IOS XE 17.15 Security Configuration Guide: Controlling Switch Access with Passwords and Privilege Levels, Configuring Secure Shell, Secure Shell Version 2 Support, Configuring Authentication, Configuring Authorization, Configuring Accounting, Configuring TACACS+, Configuring RADIUS, Configuring AAA Dead-Server Detection, Configuring Local Authentication and Authorization, IPv4 ACLs.
- Catalyst 9300 IOS XE 17.15 Command Reference: Security, System Management Commands.
- Cisco IOS Security Command Reference A to C (`sec-cr-a1`), Cisco IOS Configuration Fundamentals Command Reference D through E (`exec-timeout`), User Security Configuration Guide XE 16 "Cisco IOS Login Enhancements-Login Block", tech note "Configure SSH on Routers" (4145-ssh, revised 30-Jul-2026).
- RFC 8907 (TACACS+), RFC 2865 and RFC 2866 (RADIUS).

## Exhibit layouts

The `show` outputs follow layouts seen on the fetched pages: `show ip ssh` (SSHv2 guide and tech note), `show login` in watch mode and quiet mode (Login Enhancements guide), `show running-config | section line vty` (line layout of the `line auto-consolidation` example in the System Management command reference). Configurations are shown as entered commands or as `show running-config` excerpts without secrets or keys, so that no hash value had to be made up. No `show aaa servers`, `show tacacs` or `show privilege` output is shown: no complete layout was available.

## Doubts and choices

1. **Named ACL on VTY lines.** The 9300 17.15 IPv4 ACL guide says "You cannot apply named ACLs to lines", while chapter 51 of the course uses a named standard ACL with `access-class`. The questions use only numbered ACLs (`access-class 10 in`) to stay consistent with the guide; the IPv6 question uses a named ACL with `ipv6 access-class`, as the command reference documents. To be settled in the course chapter.
2. **Enable secret given in clear text.** The configuration guide says a secret entered without a type is stored as type 9 (16.10.1 and later), while the `enable secret` command reference says that type 0 input is converted to a SHA-256 secret. No question depends on this: the scrypt question asks for `algorithm-type scrypt`.
3. **No default authorization list.** The configuration guide says that local authorization takes place by default, while the command reference says that no authorization takes place. No question depends on it.
4. **Console with no default login list.** The IOS Security command reference notes that console logins succeed without any check when no default login list is set. This was left out (not confirmed for IOS XE 17); the questions about missing default lists concern only VTY lines, for which the local database is checked.
5. **RADIUS default ports.** The 17.15 RADIUS chapter gives 1645/1646 in one place and 1812/1813 in another. The questions always set `auth-port 1812 acct-port 1813` explicitly and rely on RFC 2865/2866 for the ports.
6. **Line privilege command.** The 9300 guide shows `privilege exec level 15` in line mode in its example but names the `privilege level` line command in its text. No question uses this command.
7. **`ip ssh time-out` and the "Authentication timeout" field.** The guide calls the value the timeout of the SSH negotiation phase and shows `ip ssh time-out 120` with an "Authentication timeout: 120 secs" output; `encor-5a-ssh-timeout` links the two on that basis.
8. **TACACS+ setup order.** `encor-5a-order-tacacs-setup` follows the order the TACACS+ chapter states must be followed (server and key, AAA, login list, apply to lines). In practice some of these steps can be swapped on the CLI; the question says "the order that Cisco documents".
9. **Login Enhancements source.** The `show login` layout and the quiet-mode rules come from the IOS XE 16 User Security guide (CSR 1000V page); no IOS XE 17 edition was found. Long-standing behaviour, referenced as is.
10. **`login` versus `login local` and `transport input`.** These semantics come from the tech note "Configure SSH on Routers" and the examples of the 9300 command reference; no IOS XE 17 command reference entry for `login` (line) or `transport input` was fetched.
