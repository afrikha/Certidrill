# FIX-scor-bank-network — correction pass, SCOR bank, domain `network` (2026-12-15)

Scope: `content/scor/questions/network/` (276 questions, objectives 2.1.1–2.10.1). 16 files changed, none created or deleted; ids, objectives, types, difficulty and `status: draft` kept. Checks: `npm run -s content:validate -- --cert scor` → 1102 files, 0 problem(s), 0 warning(s); `CERT=scor npx tsx factory/validate.ts --prefix scor-2` → 276 files, 0 problem(s).

## Changed files

- `scor-2a-ftd-secure-syslog-reqs.yaml`: the correct answer no longer depends on the 1025–65535 port range, which the cisco4 notes list as contradictory with "configure TCP 1470 manually". Option a is now "TCP instead of UDP". Distractor e is now an IPv6 server address ("You cannot use IPv6 for secure logging"). https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/device-config/760/management-center-device-config-76/interfaces-settings-platform.html
- `scor-2d-ftd-secure-syslog.yaml`: the decision no longer rests on the port range or on the certificate, because the page says both one-way TLS and "upload the certificate from FTD to the server". Distractor b is now TCP with Cisco EMBLEM format (UDP only). The 7.6 Platform Settings page is added as a reference. Same URL as above.
- `scor-2c-test-aaa-tacacs.yaml`: added the "Sending password" line, from the 222880 output. The explanation now says the test works for TACACS+ and that Cisco calls the utility deprecated; reference 220919 added. https://www.cisco.com/c/en/us/support/docs/security/identity-services-engine-33/222880-configure-tacacs-with-ise-gigabit-ether.html, https://www.cisco.com/c/en/us/support/docs/lan-switching/8021x/220919-troubleshoot-dot1x-on-catalyst-9000-seri.html
- `scor-2c-dot1x-system-auth.yaml`: the stem now states a Catalyst 9300 with SISF-based device tracking already enabled. The 17.15 guide says "You must enable SISF-Based device tracking to use 802.1x authentication" and that it is disabled by default; without this sentence the exhibit had two missing prerequisites. https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/configuring_ieee_802_1x_port_based_authentication.html
- `scor-2c-mab-first.yaml`: removed the "30-second retransmission time" (the MAB and 802.1X retransmission timer conflict). Same URL as above.
- `scor-2b-dhcp-starvation-rate.yaml`: removed "there is no limit by default" (DHCP snooping default unconfirmed). It now says that the switch logs when the threshold is exceeded, as tech note 217055 shows. https://www.cisco.com/c/en/us/support/docs/ip/dynamic-host-configuration-protocol-dhcp-dhcpv6/217055-operate-and-troubleshoot-dhcp-snooping.html
- `scor-2b-dhcp-show-rogue.yaml`: removed "trusted ports usually have no limit" (unconfirmed default). Same URL.
- `scor-2e-s2s-inspect-decrypted.yaml`: "By default, FTD applies…" became "When the bypass option is not checked…", because the sysopt permit-vpn default was not confirmed. https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/device-config/760/management-center-device-config-76/secure-connections-s2s.html
- `scor-2d-https-path-needs-decrypt.yaml`: the explanation of option a now names the two inbound decryption types, Replace Cert (the default) and Known Key. https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/device-config/100/management-center-device-config-10-0/encrypted-traffic-overview.html
- `scor-2b-ssh-data-interface.yaml`: the menu path is now labelled as the management center 7.6 path (Devices > Platform Settings, then SSH Access), and the 7.6 Platform Settings page is added as a reference. Same URL as the first entry.
- `scor-2b-fdm-https-inside.yaml`: the stem now names a Secure Firewall 3110. The FDM 7.6 getting-started page gives inside HTTPS access "on most platforms" but no default data-interface access rules for Threat Defense Virtual, 4100/9300 and ISA 3000; the explanation says so. https://www.cisco.com/c/en/us/td/docs/security/firepower/760/fdm/fptd-fdm-config-guide-760/fptd-fdm-get-started.html
- `scor-2d-snmpv3-sha2-aes-only.yaml`: "AES (128, 192 or 256)" became "only AES". The 17.x guide says AES 256 users do not persist or function (QZ-scor-23). https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/snmp/configuration/xe-17-x/snmp-xe-17-book/nm-snmp-cfg-snmp-support.html
- `scor-2b-bpdu-guard-rogue-switch.yaml`: near-duplicate of `scor-2b-user-port-hardening` and `scor-2b-portfast-bpduguard-default` (all three had BPDU guard as the answer for a switch on a user port). Rewritten as a root guard placement decision (downlinks of the root switch, root-inconsistent state, no err-disable). Id, objective, type and difficulty kept; the answer moved to b. https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/lyr2/b_1715_lyr2_9300_cg/configuring_optional_spanning_tree_features.html
- `scor-2c-cis-program-order.yaml`: the CIS Hardened Images explanation ("VM images in cloud marketplaces") was not on an accepted CIS page; it was reworded so that it makes no product claim. https://www.cisecurity.org/cis-benchmarks
- `scor-2c-cis-free-pdf.yaml`: "free PDF for non-commercial use" is only on the overview page, so the second reference is now that page ("CIS Benchmarks"). https://www.cisecurity.org/cis-benchmarks-overview
- `scor-2c-radius-source-two-fixes.yaml`: the reference title is now the full page title ("Security Configuration Guide, Cisco IOS XE 17.15.x (Catalyst 9300 Switches) - Configuring RADIUS …"). https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/configuring_radius.html

## Checked, no change needed

- **CIS.** These facts were confirmed on the accepted CIS pages, and no answer depends on a benchmark item number or on PDF content:
  - Level 1, Level 2 and STIG definitions, and the advice to test first (FAQ);
  - the benchmark list, and CIS-CAT Pro covering IOS XE, IOS XR and NX-OS but not FTD or ASA (benchmark/cisco);
  - Build Kits and older versions on WorkBench (cis-benchmarks).
- **Pages fetched today.** Facts confirmed on these pages:
  - DAI defaults (9300 17.15);
  - port security modes: restrict sends syslog and an SNMP trap, protect sends nothing, defaults, port types, voice VLAN maximum of 2;
  - dead-criteria and deadtime, retransmissions only, accounting counted (9300 page and tech note 225882);
  - dynamic VTI: IKEv2 only, hub and spoke only, from 7.3, no static routes;
  - backup VTI: no certificates, no flow resiliency, distinct tunnel source;
  - sysopt permit-vpn does not work for route-based VPNs;
  - RA VPN menu paths and wizard order (7.6);
  - FTD syslog "Allow user traffic…" behaviour;
  - 9300 logging trap default (informational);
  - Flexible NetFlow defaults (1800 s / 15 s);
  - cdFMC facts: Thursday 09:00–12:00 UTC, versions 7.0.3+ and 7.2+ (not 7.1), migration prerequisites, same FMC API;
  - IPsec lifetime defaults (28,800 s / 4,608,000 KB, infinite data not allowed).
- **Already compliant.** No dynamic VTI question uses the tunnel source or the borrow-IP loopback. No question uses SGT ranges or a RADIUS default port; 1812/1813 appear only as explicit configuration, and the Blast-RADIUS distractor does not depend on a default. Port security questions do not depend on shutdown-mode notifications.
- **IOS XE TLS syslog.** Commands are from SD-WAN tech note 222665 (`logging tls-profile`, `logging host … transport tls profile`, `tls-version TLSv1.2`, `crypto pki authenticate`). `scor-2d-syslog-tls-trustpoint` states the trust failure in its stem; its distractor `logging source-interface` appears on the same tech note.
- **"Cisco Cloud Control".** The cdFMC documentation title still reads "Cisco Security Cloud Control", like exam topic 2.4. Questions keep "Security Cloud Control"; no answer uses the new product-page name.
- **Exhibits rechecked:**
  - PRI 131 is facility 16, severity 3;
  - `%LINK-3-UPDOWN` is severity 3;
  - MDT period 6000 is 60 s;
  - protected networks 10.20.30.0/24 lie inside 10.20.0.0/16;
  - IPsec SA counters are consistent with their stems;
  - wildcard 0.0.0.255 matches 10.20.0.0/24;
  - storm control thresholds (20 % rising / 10 % falling, rate at 15 %).

## Not confirmed / left as is

- **RADIUS default ports.** The 9300 17.15 RADIUS page contradicts itself: 1645/1646 in "Identifying the RADIUS Server Host", 1812/1813 in the DSCP procedure. No answer depends on either.
- **FMC 7.6 Platform Settings, syslog section.** The page says both "one-way TLS only" and "upload the certificate from FTD to the syslog server". The answers above now avoid both the certificate and the port range. `scor-2a-ftd-tcp-syslog-blocks` keeps 1470 only in its exhibit and in a distractor explanation.
- **`test aaa`.** Tech note 220919 prints the hidden command as `test platform-aaa group …` in its PARSER-5-HIDDEN warning. The exhibits keep `test aaa group …` as shown in 222880.
- **sysopt permit-vpn default state** not found on the fetched 7.6 pages.
- **Other items from the Q-scor-2a…2e reports**, left as they were:
  - UTD policy signature counts (581 / 7,884 / 11,224) come from Cisco example outputs (`scor-2a-utd-policy-coverage`);
  - ISE failure codes 11007, 22040, 22056 and 11514 come from the ISE 1.0 troubleshooting guide;
  - the DTLS fallback in `scor-2e-ts-sessiondb-no-dtls` is inferred, and RESPONDER is used as the IKEv2 role value;
  - "IP source routing enabled by default" rests on Cisco's hardening guide (13608).
- **Near-duplicates.** `scor-2b-switch-spoofing-access` and the DTP part of `scor-2b-user-port-hardening` share the `switchport mode access` decision. The second question combines three defenses, so I kept both.
