# QZ-dcit-54-first-hop-security-macsec — end-of-chapter quiz, DCIT chapter 54 (2026-12-23)

`content/dcit/quizzes/54-first-hop-security-macsec.yaml`: 10 questions, 5.3.3 (5) and 5.3.4 (5). `npx tsx factory/check-quiz.ts dcit 54-first-hop-security-macsec`: 0 problem, 0 warning. Types: 6 single, 2 multi, 1 dragdrop, 1 ordering. Right answer = longest option in 1 of 6 `single` questions (question 2).

## Rule not respected

A www.cisco.com fetch must be the only tool call of its message. It wasn't twice:

1. The second part of the DHCP chapter and the port security chapter were fetched in the same message.
2. The interfaces chapter (second address) was fetched in the same message as a local shell command.

The other fetches of this chapter were alone.

## Pages read (WebFetch extracts)

- NX-OS 10.6(x) Security Configuration Guide: DAI, DHCP (both parts), port security, MACsec (both parts).
- NX-OS 10.6(x) Interfaces Configuration Guide, basic interface parameters (first 100,000 characters). A first, guessed address of this page answered 404.

## Doubts

- Exhibits are configuration extracts and summary tables written for the questions, not captures.
- Question 3: the guide says that the binding database has no entry for hosts on trusted interfaces. The renewal of the lease after the correction follows from "adds an entry when the device receives a DHCPACK"; it is only in the explanation.
- Question 6: the syntax of `ip source binding` comes from the chapter (taken from DCCOR); the DAI page only says that static bindings can be used.
- Question 9: the guide says that the enforced list works when the NX-OS switch is the key server. The 128-bit result while the other switch is the key server is a fact of the stem.
- Question 10: identical CKN in the fallback and in the primary keychain is forbidden by the guide, which gives no symptom. The question asks for the correction only.
- Not used, because unsettled: DAI log message, action `protect`, wrong octet string with the same key ID as a symptom, confidentiality offset mismatch, interface that is err-disabled after a MAC move.

## Chapter to complete / correct

- `54-first-hop-security-macsec`, section `fhs-evidence`. Sentence: "Only a DHCPACK creates a dynamic binding. A host with a fixed address never gets one." To complete: a host on a port with `ip dhcp snooping trust` never gets one either (question 3). Source: https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/security/cisco-nexus-9000-series-nx-os-security-configuration-guide-release-106x/m-configuring-dhcp.html
- `54-first-hop-security-macsec`, section `fhs-symptoms`. Row "Clients have addresses, the binding table stays empty | The same switch is the DHCP relay, or the VLAN is a VXLAN VLAN | … | Move the function, or protect the VLAN in another way". To complete: since 10.1(1), the relay has a DAI option that builds the binding database. Source: https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/security/cisco-nexus-9000-series-nx-os-security-configuration-guide-release-106x/m-configuring-dai.html
- Same chapter, section `macsec-symptoms`. Sentence: "The fallback key must have a CKN that differs from every primary CKN, and an infinite lifetime." To complete: only one key in the fallback keychain; several keys aren't supported. Source: https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/security/cisco-nexus-9000-series-nx-os-security-configuration-guide-release-106x/m-configuring-macsec.html
- Same chapter, section `port-security`. "300 seconds by default, but it is off by default": confirmed on the 10.6(x) edition (C-dcit-8 had read 9.3(x)). Source: https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/interfaces/cisco-nexus-9000-series-nx-os-interfaces-configuration-guide-release-106x/m_configuring_basic_interface_parameters_93x.html

## Overlaps to know

- Question 4 (gap between two keys) and `dcit-5b-macsec-lifetime-utc` (time zone): other decision.
- Question 5 (recovery cycle) and `dcit-5b-ps-restrict-maximum`: same missing limit, other evidence and other question.
- Question 8 and `dcit-5b-order-dai-tcam`: that one orders the TCAM steps, this one the bindings.

## Access

No refusal, no page instruction addressed to an AI noticed. No git command, no sub-agent.
