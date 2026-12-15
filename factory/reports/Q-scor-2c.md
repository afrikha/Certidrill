# Q-scor-2c — questions report (2026-12-15)

56 questions in `content/scor/questions/network/`, prefix `scor-2c-`, English only, all `status: draft`.

| Objective | Count | single | multi | dragdrop | ordering |
| --- | --- | --- | --- | --- | --- |
| 2.5.1 CIS benchmarks, hardening IOS XE and FTD | 28 | 20 | 5 | 2 | 1 |
| 2.6.1 Troubleshoot AAA (TACACS+, RADIUS) | 28 | 21 | 4 | 2 | 1 |

Difficulty 14 / 28 / 14 (25 / 50 / 25 %). 16 questions have an exhibit (configurations, `test aaa group` output, `show authentication sessions` output, each in a layout seen on a fetched Cisco page). Single-answer positions: a 9, b 10, c 11, d 11.

Check: `CERT=scor npx tsx factory/validate.ts --prefix scor-2c-` → 56 files, 0 problem(s). `npx tsx factory/check-cert.ts scor` → course problems 0.

## Sources fetched (2026-12-15)

- CIS: `cis-benchmarks/cis-benchmarks-faq`, `benchmark/cisco`, `cis-benchmarks`, `cis-benchmarks-overview`.
- Cisco: Harden IOS Devices (13608); Protecting Secrets on Cisco Network Devices (trust center); Understand Resilient Infrastructure on IOS XE Devices (225978); FMC 7.6 Device Configuration Guide, Platform Settings; Catalyst 9300 17.15 guides (TACACS+, RADIUS, AAA Dead-Server Detection, 802.1X); IOS XE 17.x Configuring Authorization; IOS Security Command Reference A to C; tech notes 222880, 224924, 223384 (ISE TACACS+), 225882 (dead detection), 226277 (5440); ISE 1.0 troubleshooting guide; Blast-RADIUS advisory (sec.cloudapps.cisco.com).
- RFC 8907, RFC 9887 (TACACS+ over TLS 1.3, TCP 300, Dec 2025), RFC 2865.

## Doubts and choices

- **CIS pages outside the accepted paths.** `lib/vendors.ts` accepts only `/benchmark/` and `/cis-benchmarks*` on www.cisecurity.org. The facts on Automated/Manual assessment status, recommendation sections (Description, Rationale, Impact, Audit, Remediation), CIS-CAT Lite coverage and the full CIS-CAT Pro supported list are only on `/insights/blog/...` and `/cybersecurity-tools/...` pages, so no question depends on them. If the orchestrator wants them, add those paths. The FTD question (`scor-2c-cis-cat-ftd-manual`) rests on the CIS-CAT Pro section of `benchmark/cisco`, which lists IOS XE, IOS XR and NX-OS but not Firepower Threat Defense or ASA (true on 2026-12-15; it can change).
- **CIS benchmark content.** The benchmark PDFs were not read (registration). I cross-checked the IOS XE 17.x benchmark recommendation titles on tenable.com audit pages (not an accepted host, not cited). Questions never quote a recommendation number or a CIS value: remediation commands come from Cisco's hardening guide.
- **`test aaa group` with TACACS+**: chapter 24 says it does not work for TACACS+. Tech note 222880 (ISE 3.3) shows `test aaa group isegroup ... new` succeeding against a TACACS+ group. `scor-2c-test-aaa-tacacs` follows the tech note. FIX-course: correct chapter 24.
- **Server group prompt**: the 9300 page shows `Device(config-sg-tacacs)#` while chapter 24 uses `(config-sg-tacacs+)#`. Questions show running-config excerpts without that prompt.
- **ISE failure reasons 11007, 22040, 22056, 11514** come from the ISE 1.0 troubleshooting guide (the only Cisco page fetched that lists them). 13017, 13036, the "possibly mismatched Shared Secrets" message and the silent drop when the Device Admin Service is off come from current ISE 3.3 tech notes. Whether the Device Admin Service is off by default was not confirmed on a fetched page; no answer depends on it.
- **Avoided contradictory facts**: RADIUS default ports (1645 vs 1812), the `aaa authorization config-commands` default, the `ip ssh timeout`/`time-out` spelling, MPP on IOS XE 17 (no current page found), and the AES password-encryption command spelling (the Protecting Secrets page writes `password-encryption aes`). Type 6 is described in prose with `key config-key` only.
- **Overlap with other batches**: FTD secure syslog and the "Allow user traffic to pass when TCP syslog server is down" option are already tested by `scor-2a-ftd-*`, so they are left out here. SNMPv3 priv is tested by `scor-1a-snmp-community-cleartext` and 2d, so `scor-2c-snmp-least-privilege` tests v2c least privilege only.
- `scor-2c-insecure-config-list` relies on IOS XE 26.1.1 (Insecure Mode, tech note 225978, 2026): it is recent content.
