# C-scor-3 — course report (2026-12-15)

Chapters written (English only, `content/scor/course/chapters/`):

| Chapter | Objectives | Words (wc) |
| --- | --- | --- |
| `22-layer2-security.en.md` | 2.3.1 | 2,175 |
| `23-telemetry-secure-management.en.md` | 2.2.1, 2.7.1 | 1,782 |
| `24-hardening-aaa.en.md` | 2.5.1, 2.6.1 | 1,926 |
| `25-ftd-access-control.en.md` | 2.8.1 | 1,872 |

Checks: `npx tsx factory/check-cert.ts scor 22-layer2-security 23-telemetry-secure-management 24-hardening-aaa 25-ftd-access-control` → 0 problems for these chapters; `npm run -s content:validate -- --cert scor --course --chapters ...` → 0 problem(s).

## Sources fetched (2026-12-15)

- Catalyst 9300 IOS XE 17.15 Security Configuration Guide: Port Security; Configuring Dynamic ARP Inspection; Port-Based Traffic Control; Configuring TACACS+; Configuring RADIUS; Configuring AAA Dead-Server Detection; Configuring IEEE 802.1x Port-Based Authentication (`https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/...`).
- Catalyst 9300 17.15 Layer 2 guide, Configuring Optional Spanning-Tree Features; VLAN guide, Configuring VLAN Trunks; TrustSec guide, Configuring Security Group ACL Policies.
- Tech notes: 217055 (DHCP snooping on Catalyst 9000), 217726 (QinQ, `vlan dot1q tag native` and its `show` output), 10588-74 (root guard), 220183 (TrustSec inline tagging), 13608-21 (Harden IOS Devices), 222665 (IOS XE TLS syslog), field notice FN72509 (weak SNMPv3 algorithms refused from IOS XE 17.11.1a).
- IOS XE 17.x SNMP configuration guide (nm-snmp-cfg-snmp-support), BSM NTP guide (bsm-ntp, xe-17), Programmability guide 17.15 (NETCONF, RESTCONF, service-level ACLs, model-driven telemetry).
- Secure Network Analytics data sheet (datasheet-c78-739398).
- FMC 10.0 Device Configuration Guide: access-rules, access-policies, advanced-access-prefilter, access-security-intelligence, access-url-filtering, advanced-access-file, access-intrusion, discovery-app-detection, encrypted-traffic-overview, interfaces-settings-platform.
- RFC 3417 (SNMP ports), RFC 5425 (syslog over TLS, TCP 6514), RFC 7011 (IPFIX, ports 4739/4740), RFC 8907 (TACACS+, TCP 49, obfuscation).
- CIS: https://www.cisecurity.org/benchmark/cisco , https://www.cisecurity.org/cis-benchmarks , https://www.cisecurity.org/cis-benchmarks/cis-benchmarks-faq ; ISE 1.0 troubleshooting guide on www.cisco.com (failure reasons 11007, 22040, 22056).

## Doubts and choices

- **DHCP snooping rate limit action**: still not stated on any fetched Cisco page (same open point as CCNA ch46); chapter 22 says only that the limit caps DHCP packets per second, no err-disable claim. The DHCP snooping defaults table of the 9300 IP addressing guide could not be fetched (17.12 and 17.15 URLs answered 404); option 82 insertion default and `ip dhcp snooping database` therefore left out.
- **SGT value range**: the 9300 TrustSec page gives two ranges (0–65,519 and 1–65,533); chapter gives none.
- **CIS benchmarks**: the benchmark PDFs were not read (registration). Only the CIS pages above were used: Level 1 / Level 2 / STIG profile definitions from the FAQ, benchmark titles from the Cisco page. Automated vs Manual assessment status not confirmed on a CIS page, left out. Benchmark versions not quoted (the CIS page showed IOS XE 17.x 2.2.2 on fetch, a search snippet 2.2.1). The plane-based hardening table follows Cisco's "Harden IOS Devices" tech note (13608), not the CIS benchmark's own section structure.
- **Use Cisco IOS XE Hardening Guide (220270)** returned only an index page through WebFetch; tech note 13608 (Harden IOS Devices) used instead. `no ip source-route`, `no ip redirects`, `no ip directed-broadcast` and `login block-for` not confirmed (sections truncated), so chapter 24 names those practices without commands.
- **Secure syslog on IOS XE**: no command reference fetched; commands (`logging tls-profile`, `tls-version TLSv1.2`, `logging host ... transport tls profile`) taken from tech note 222665 (SD-WAN IOS XE); the TLS-profile sub-mode prompt was not seen, so the chapter gives these commands in prose, not as a prompted exhibit.
- **SNMPv3 keyword**: the 17.x SNMP guide prints the privacy keyword as `privacy` in its syntax line, while FN72509 and tech note 13608 use `priv`; the chapter uses `priv` (FN72509 form). `auth sha-2 256` from FN72509 and the guide.
- **RADIUS ports**: the 9300 17.15 RADIUS page gives 1645/1646 as defaults in one step and 1812/1813 in another; the chapter says so and advises explicit ports.
- **`test aaa group`**: syntax and "does not work with TACACS+" from the older IOS reference found by search; no IOS XE 17 command reference page fetched.
- **ISE failure reasons** 11007, 22040, 22056 come from the ISE 1.0 troubleshooting guide (the only Cisco page fetched that lists them); wording kept generic.
- **Prompts not seen on a fetched page but used as in ENARSI ch31**: `R1(config-server-tacacs)#`, `R1(config-sg-tacacs+)#`; also `SW1(config-rb-acl)#` and `SW1(config-arp-nacl)#` (seen on Cisco pages / CCNA ch46).
- **Model-driven telemetry exhibit** is Cisco's own example (configuration lines without prompts, as on the guide page).
- **Encrypted traffic analysis**: the Secure Network Analytics data sheet describes the capability without decryption; the chapter does not name the "Encrypted Traffic Analytics" feature.
- **TACACS+ wording**: Cisco guides say exchanges are encrypted; RFC 8907 calls it obfuscation and not secure. The chapter states both.
