# Q-dcaci-5a — questions report (2026-12-22)

44 questions, domain `management`, prefix `dcaci-5a-`: 26 on 5.1.1 (`mgmt-*`) and 18 on 5.2.1 (`syslog-*`, `snmp-*`).

- Types: 32 single, 7 multi, 3 dragdrop, 2 ordering. Difficulty: 11 easy, 22 medium, 11 hard. 16 questions have an exhibit, in the `exhibits:` field only.
- `CERT=dcaci npx tsx factory/validate.ts --prefix dcaci-5a-`: 0 problem(s). `content:validate`: 0 problem(s), 0 warning(s).

## Sources

- APIC Basic Configuration Guide 6.2(x), sub-pages management access, syslog, SNMP, SNMP policy, SNMP trap destination; tech notes 218028, 221867, 225786 and 225787; ACI MIB Quick Reference; REST API Configuration Guide 4.0(x). Read with WebFetch, which returns extracts and paraphrases, not the raw page (a direct download was refused with 403).
- ACI Design Guide and Fundamentals 6.2(x) "Monitoring": read in the text saved the same day by C-dcaci-1, not fetched again.

## Exhibits

- Layouts from Cisco pages, with other names and addresses: `route -n` with the two metrics and `show ip interface vrf` (218028), `moquery -c syslogRemoteDest` and `syslogProf` (225786). The empty `epgDn` line is deduced from the description of the scenario, not copied from an output.
- The JSON payload of `mgmt-inband-epg-payload-encap` is a conversion of the Cisco XML example. It was not posted to an APIC.
- The other `text` exhibits are lists of settings or test results, not device output.

## Doubts and points for review

1. **SNMP sources by scope.** Tech note 225787 asks for an SNMP source in three policies (fabric default, common, access default), while Fundamentals and the syslog tech note say that the Common Policy covers all hierarchies. The questions use the Common Policy scope only for syslog.
2. **SNMP on switches.** The management access page says that a switch without client entries accepts any source, whatever the out-of-band contract. `mgmt-oob-effective-access` depends on it.
3. **`mgmt-oob-effective-access`**: ICMP is left out. The guide says both that ICMP is open to all subnets and that defined subnets restrict the listed traffic.
4. **`mgmt-apic-preference-metric`**: vCenter is an example in the Design Guide of traffic that follows the preference. The blocked sessions at the firewall are deduced. The answer rests on the metrics shown, not on the default preference (doubt 5 of C-dcaci-5).
5. **`mgmt-oob-strict-security`** depends on 6.1(1) or later, so the stem states release 6.2.
6. **`mgmt-inband-vrf-not-on-leaf`**: the rule (in-band address needed on the leaf) is documented. The symptom is deduced.
7. **`snmp-v3-client-not-enforced`**: Cisco recommends source filtering in the management contract. Using the subnets of the instance profile for it is the out-of-band form of this rule.
8. **`mgmt-inband-apic-port-lldp`**: the tech note requires LLDP without giving the reason. The reason comes from the fabric discovery chapter.
9. **Avoided**: monitoring policy DNs (inverted in the tech note), SNMP over IPv6 (contradictory pages), AES-256 for SNMPv3 (release-dependent), filters with only source ports (release-dependent), in-band for telemetry (objective 5.2.2).
