# C-ensld-6: ENSLD course chapters 41, 42, 43, 44 (English only)

Status: draft, four chapters, each under 2,200 words (`wc -w`: about 2,090 to 2,120). `factory/check-cert.ts` and `content:validate`: 0 problems in these chapters on 2026-12-22.

## Sources read (2026-12-22)

- **41, 42**: APIC-EM EasyQoS Design Guide (December 2017, PDF); tech note 19645 (policing and shaping); IOS XE 17.x QoS guide (applying MQC, scheduling, hierarchical scheduling, packet marking, NBAR restrictions seen in search extracts only); RSVP Scalability Enhancements; Catalyst 9300 QoS guide 17.14; Unified CM 12.5 call admission control; RFC 2475, 2998, 4594, 8100, 8622.
- **43**: out-of-band best practices white paper; IOS XE hardening guide (first part); Management Plane Protection (IOS XE 17.x); Catalyst 9600 Ethernet management port 17.14; Catalyst 9300 CoPP 17.18; `ip ssh dscp` and `snmp-server ip dscp` command references.
- **44**: IOS XE 17.x multicast guide (service reflection, SSM, SSM mapping, MSDP); basic multicast guide 16.9; Catalyst 9600 PIM guide 16.12; Catalyst 9200 IGMP guide 17.9; Catalyst 9500 release notes 17.15; tech note 221125; RFC 3446, 4611, 5015, 8815.

Most cisco.com pages were read through the fetch tool, which returns extracts, not the full page.

## Traps of the profile, checked

| Trap | Result |
|---|---|
| DiffServ vs IntServ | Confirmed, with a nuance taught in 41: RFC 2998 presents them as complementary (RSVP admits, DiffServ forwards) |
| Policing vs shaping | Confirmed (19645) |
| LLQ limit | **Made precise**: 33 % is a Cisco recommendation from tests, for the sum of strict priority classes, not a software limit |
| Trust boundary | Confirmed. The default differs by platform: Catalyst 9300 trusts DSCP, older `mls qos` switches don't |
| Provider class mapping | Confirmed (EasyQoS chapter 7, RFC 8100) |
| What management survives an outage | Principle confirmed (OOB paper, hardening guide). The failure table is reasoning from it, not a Cisco table |
| Source vs shared trees, SSM without RP | Confirmed (RFC 8815, SSM guide) |
| Anycast RP with MSDP | Confirmed for IPv4 (RFC 3446). Completed: IPv6 needs PIM Anycast RP, since MSDP is IPv4 only |
| Bidirectional PIM for many-to-many | Confirmed (RFC 5015, RFC 8815), with its cost: traffic goes to the RP even without receivers |
| Service reflection | Confirmed (IOS XE 17.x guide) |

## Doubts and deviations

1. **Signaling and broadcast video markings.** RFC 4594: CS5 and CS3. Cisco: CS3 and CS5. ENCOR chapter 14 gives only the RFC values. Chapter 41 shows both; questions must say which source they follow.
2. **WRED on CS2 and CS6**: RFC 4594 says yes, the EasyQoS guide says no. The chapters don't state it for these classes.
3. The EasyQoS guide describes a retired tool (APIC-EM): used for principles (33 %, 25 %, 1 %, class model), not for the product. No newer equivalent was found.
4. The voice targets (150 ms, 30 ms, 1 %) come from a search extract of a 2004 Cisco presentation; the 150 ms is also ITU-T G.114. Another Cisco paper gives 120 ms for voice. Written as "common planning targets".
5. **Phantom RP**: listed as not supported in the Catalyst 9600 16.12 guide and, per a search extract, the 9500 17.3 guide; not found in the later 9500 guide. Bidirectional PIM is not supported on C9500X (17.15 release notes). The chapter says only "check the platform".
6. "Don't mix TCP and UDP in a provider class" and separate CoPP classes for SSH and SNMP are engineering reasoning; for the second, the Cisco text was seen only in a search extract.
7. Voice bandwidth (80 and about 87 kbit/s per G.711 call) and the class table of chapter 42 are calculations. Default gets 23 %, said in the text.
8. The IOS XE extracts have not been run on a device. Worked examples are fictional.

## Access

- `www.cisco.com/c/en/us/about/security-center/copp-best-practices.html` now redirects to a "not found" page: not used as a link; the Catalyst 9300 CoPP guide is cited instead.
- One guessed NBAR tech note URL returned 404. No other refusal.
