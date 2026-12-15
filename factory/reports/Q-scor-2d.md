# Q-scor-2d — questions report (2026-12-15)

54 standalone questions in `content/scor/questions/network/`, prefix `scor-2d-`, English only, `status: draft`.

| Objective | Count | single | multi | dragdrop | ordering | easy / medium / hard |
| --- | --- | --- | --- | --- | --- | --- |
| 2.7.1 | 27 | 20 | 4 | 2 | 1 | 7 / 13 / 7 |
| 2.8.1 | 27 | 19 | 5 | 2 | 1 | 7 / 13 / 7 |
| Total | 54 | 39 | 9 | 4 | 2 | 14 / 26 / 14 |

Checks: `CERT=scor npx tsx factory/validate.ts --prefix scor-2d-` → 54 files, 0 problem(s); `npm run -s content:validate -- --cert scor --prefix scor-2d-` → 0 problem(s), 0 warning(s). Single answers: a 9, b 11, c 10, d 9.

## Sources fetched (2026-12-15)

- IOS XE 17 SNMP guide (nm-snmp-cfg-snmp-support): group/user/view/host syntax, standard ACLs only, SHA-2 auth pairs only with AES, no `snmp-server host` → no notifications, `show snmp user` layout.
- Field notice FN72509: MD5, DES, 3DES refused from IOS XE 17.11.1a; fix with SHA/SHA-2 + AES; compliance shield = last resort.
- IOS XE 17.x NTP guide (bsm-ntp): key types, trusted key, `ntp access-group` types, `show ntp associations detail` line layout.
- Programmability guide 17.15 (NETCONF, RESTCONF), 17.17 (service-level ACLs), 17.18 (model-driven telemetry); RFC 8040 (PUT/PATCH, host-meta, TLS); RFC 6241 used as reference for the candidate workflow.
- Tech note 222665 (IOS XE TLS syslog, trustpoint and `crypto pki authenticate`), RFC 5425, docs.manage.security.cisco.com "Configure a syslog server" (FTD secure syslog conditions).
- Tech note 215918 (FMC REST API token: 30 min, 3 refreshes, API/GUI same-user logout).
- FMC Device Configuration Guide 10.x: Access Control Rules, Access Control Policies, Prefilter Policies, Security Intelligence, URL Filtering Rules, File Policies for Network Malware Protection, Intrusion Prevention, Application detection, Traffic Decryption Overview.

## Exhibits

13 of 54 questions have exhibits (about a quarter, below the one-third target): IOS XE configurations, `show snmp user`, `show ntp associations detail` (first line only), `show platform software yang-management process`, and two curl exchanges, each in a layout seen on the fetched Cisco page. For 2.8.1, FMC is configured in a GUI and the profile allows policy descriptions only in layouts seen on Cisco pages, so rules are given in the stem or as a plain Markdown list (two questions), never as invented command output.

## Doubts and choices

- **SNMP privacy keyword**: the 17.x guide prints `privacy` in its syntax line; FN72509 and chapter 23 use `priv`. Exhibits use `priv aes 128` (FN form); no answer depends on the keyword spelling.
- **NTP authentication and encryption**: the Cisco NTP guide calls the scheme "encrypted NTP authentication", while chapter 23 says it does not encrypt packets. No question asks this.
- **IOS XE TLS syslog**: commands come from tech note 222665 (SD-WAN routers; the page has inconsistent fingerprint, IP and profile names). The TLS-profile submode prompt was never seen, so `scor-2d-syslog-tls-trustpoint` describes the configuration in prose; the answer rests only on trusting the issuing CA through a trustpoint.
- **FTD secure syslog** facts come from the Security Cloud Control (cloud-delivered FMC) page on docs.manage.security.cisco.com; the FMC 10.0 platform-settings page URL tried answered 404.
- **NETCONF and privilege**: Cisco's RESTCONF page mentions RADIUS or TACACS+ users with privilege 15; the NETCONF page says only privilege 15 and AAA when `aaa new-model` is set. `scor-2d-netconf-privilege-15` treats local AAA accounts as valid (as chapter 23 does).
- **MDT TLS keyword**: the 17.18 page writes both `grpc-tls` and `grpc_tls`; the question describes "gRPC over TLS" in words.
- **Default variable set values** (`$HOME_NET`) are not stated on the fetched page; `scor-2d-home-net-variable` relies only on Cisco's advice to set the variables to the protected network.
- **Default action and file policy**: Cisco's file policy page states that a file policy cannot be associated with the default action (used by `scor-2d-default-action-no-file-policy`).
- Retired or contradictory facts from the cisco4 pipeline notes (RADIUS ports, Trust Monitor, DLP counts, DHCP snooping defaults, SGT ranges) are not used.
- The FMC REST API refresh endpoint name (`refreshtoken`) was seen only in a Cisco codelab, so no question names it.
