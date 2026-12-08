# C-encor-7: course chapters 53, 54, 61, 62 (ENCOR, English only)

Files written:

| Chapter | Objectives | Prose words (code excluded, tables included) |
| --- | --- | --- |
| `content/encor/course/chapters/53-rest-api-security.en.md` | 5.3.1 | about 2,040 |
| `content/encor/course/chapters/54-security-design.en.md` | 5.4.1, 5.4.2, 5.4.3, 5.4.4 | about 2,190 |
| `content/encor/course/chapters/61-python.en.md` | 6.1.1 | about 1,460 |
| `content/encor/course/chapters/62-json-yang.en.md` | 6.2.1, 6.3.1 | about 1,650 |

Checks: `npx tsx factory/check-cert.ts encor 53-rest-api-security 54-security-design 61-python 62-json-yang` reports 0 problems for these chapters (31 for all chapters, from other chapters not yet written). `npm run content:validate -- --cert encor --course --chapters ...` reports 0 problem(s).

## Sources checked (2026-12-08)

- **Catalyst 9300 Security Configuration Guide 17.16, "Configuring MACsec Encryption"**: 802.1AE definition, MKA (802.1X-REV, EAPOL, key server, SAK, CAK from MSK), default cipher suite GCM-AES-128, GCM-AES-256 and XPN need Network Advantage, XPN for 40 Gbps and above (17.13 guide, from the search excerpt), `macsec` (switch-to-host only), `macsec network-link`, `mka policy`, `mka pre-shared-key key-chain`, `key chain ... macsec`, `cryptographic-algorithm aes-128-cmac`, `macsec-cipher-suite`, all traffic except EAPOL encrypted, should-secure and must-secure, `show mka sessions`.
- **Catalyst 9300 TrustSec Configuration Guide** (17.15 overview, 17.16 SGT mapping, 17.17 SGACL): 16-bit security group number, ingress classification, egress enforcement, SXP speaker and listener, `cts role-based sgt-map` (IP, subnet, `vlan-list`), `cts role-based enforcement` (+ `vlan-list`), `ip access-list role-based` with prompt `config-rb-acl`, `cts role-based permissions from ... to ...` and `default`, `cts sxp enable`, `cts sxp default source-ip`, `cts sxp default password`, `cts sxp connection peer ... password default mode local speaker|listener`, SAP negotiation for 802.1AE.
- **Catalyst 9000 TrustSec guide, "SGT Inline Tagging" (PDF)**: hop-by-hop clear-text SGT over Ethernet, `cts manual`, `propagate sgt` (peer supporting Cisco EtherType CMD `0x8909`), `policy static sgt ... trusted` and the meaning of `trusted`.
- **Secure Firewall Management Center 10.0 device guide** (PDFs "Inline Sets and Passive Interfaces", "Transparent or Routed Firewall Mode"): routed versus transparent mode quotes, bridge group and BVI, IPS-only interfaces (Snort), inline set, tap mode, passive interface (SPAN), the note that inline sets are unrelated to transparent mode.
- **cisco.com product and topic pages**: "What is a next-generation firewall" (capabilities, Security Cloud Control), Secure Endpoint ("Formerly AMP for Endpoints" in the title, EDR, XDR, USB control), Secure Client ("including AnyConnect", modules), Secure Network Analytics (behavioral modeling, encrypted traffic), Umbrella (blocks before a connection is established); talosintelligence.com about page.
- **IOS XE Programmability Configuration Guide 17.17 (RESTCONF) and 17.15 (service-level ACLs), 17.17 NETCONF**: `restconf`, `ip http secure-server`, NGINX TLS-based HTTPS, AAA required, privilege level 15 RADIUS/TACACS+ users, media types, `curl -k -u` examples, `restconf {ipv4|ipv6} access-list name`, named ACLs only, no ACL = all permitted, NETCONF SSH port 830, Cisco-defined models YANG 1.1 from 17.10.1.
- **developer.cisco.com**: Catalyst Center authentication API (POST `/dna/system/api/v1/auth/token`, Basic, `Token`, `X-Auth-Token`, 1 hour) and `getDeviceListResponse` (fields `response`, `version`, `hostname`, `managementIpAddress`, `softwareVersion`, `reachabilityStatus` "Reachable / Unreachable").
- **RFCs**: 6749 (roles, four grants), 6750 (bearer), 7617 (Basic not secure without TLS), 6585 (429), 7519 (JWT), 8446 (TLS properties), 9700 (implicit SHOULD NOT, password grant MUST NOT, PKCE for public clients), 8259, 7950, 7951, 8340, 8343.
- **OWASP API Security Top 10 2023** (api-security.owasp.org, redirected from owasp.org).
- **requests Quickstart**: `raise_for_status`, `json()` does not mean success, no default timeout, `json=` sets the content type.
- Every Python snippet of chapters 61 and 62 was run with Python 3.13 (the REST script with `requests` mocked); the outputs shown are the real ones. The example YANG module was validated with `pyang --strict` and its tree diagram is pyang's output. All JSON blocks parse.

## Doubts and choices

1. **SXP TCP port (64999)** not stated on any page I could read (Cisco guide, IETF draft); left out. The chapter only says SXP runs over TCP.
2. **"Cisco Meta Data" and 16-bit in the frame**: the CMD name and `0x8909` come from the inline tagging PDF ("Cisco Ethertype CMD 0x8909 frame format"); "16-bit value in the Cisco Meta Data field" is from a Cisco design guide seen only in a search excerpt. The 16-bit size itself is quoted from the TrustSec overview.
3. **MACsec frame format** (SecTAG size, ICV size, EtherType 0x88E5) not verified (IEEE 802.1AE is paywalled, not on the Cisco page): left out. "Hop by hop" is my wording; the Cisco page says MACsec protects packets between two MACsec-capable devices and that the switch decrypts received frames.
4. **RESTCONF configuration in 53**: the guide's procedure uses AAA with a RADIUS group; the chapter uses `aaa authentication login default local` and `aaa authorization exec default local` with a local `username ... privilege 15 secret` account. The guide's privilege 15 sentence is about RADIUS/TACACS+ users; the local privilege 15 account is common practice but not quoted. `ip http authentication local` (often seen in tutorials) is not in the 17.17 guide and was not used. `no ip http server` is presented as hardening, without claiming RESTCONF would otherwise run on plain HTTP.
5. **Restconf IPv4 ACL**: the guide's example is IPv6; the IPv4 form follows the documented syntax line `restconf {ipv4 | ipv6} access-list name`.
6. **Threat defense (5.4.a)**: no single Cisco page defines the exam's "threat defense"; the section is a layered design with current product names checked on cisco.com. Cisco SAFE and the "before, during, after" attack continuum were not used (not re-verified as current). Secure Malware Analytics was left out (its product page returned 404).
7. **ISE posture states** (Compliant, Noncompliant, Unknown) come from the ISE 3.4 compliance guide and a Cisco troubleshooting note seen through search excerpts, not a full page read.
8. **OpenConfig** is named as a vendor-neutral model family; no Cisco page fetched today names it (the NETCONF guide page does not). Low risk, but a question writer should not build an answer on IOS XE OpenConfig support details.
9. **Python error messages** are version-dependent (the trailing-comma message is Python 3.13); chapter 62 says so.
10. Chapter 54 is at the 2,200-word ceiling.
