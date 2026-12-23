# QZ-wlsi-83-control-plane-protection — report (2026-12-23)

`content/wlsi/quizzes/83-control-plane-protection.yaml`: 10 questions on 8.3.1 (single 5, multi 3, dragdrop 1, ordering 1). Difficulty 1, 1, 2, 2, 2, then 3. The right answer is never the longest option of a `single` question. Check: 0 problem, 0 warning.

## Rule slip

- **Once**, a www.cisco.com WebFetch was not alone in its message: the read of `m_dns_based_acls.html` went out with a local `grep`. Every other one was alone.

## Sources read (WebFetch: extracts and paraphrases, not whole pages)

- 17.18 guide: `m_dns_based_acls.html`, `m-acl-and-traffic-filtering-on-ap.html`; 17.18.1 release notes (port matrix, seen as a summary)
- Notes 221965 (CPU), 221107 (web access list), 200718 (`access-class`, `vrf-also`); 17.17 page on NETCONF and RESTCONF service-level ACLs; best practices guide (characters 0 to 200,000); IOS XE hardening guide (first 100,000 characters)

## Doubts

- **Question 2**: the hardening guide defines the three planes for IOS XE in general and gives no wireless example. CAPWAP control as control plane follows the chapter; it isn't the answer.
- **Question 4**: note 200718 enters the access class on two ranges of lines (routers). No page describes the symptom of a partial application; it is in the stem.
- **Question 6**: "Management via wireless is disabled by default" is in the best practices guide. The exhibit doesn't show the command: its title says that it lists the settings that differ from the defaults.
- **Question 8**: the order of the entries is the normal rule of an IPv4 ACL and the pattern of the infrastructure ACL in the hardening guide.
- **Question 9**: no page describes an interface ACL and a service list together (note 221107 is silent). The question applies one after the other, from the documented place of each filter.
- **Question 10**: the functions follow from the port matrix and the implicit deny. No page describes this case. The list is on a physical uplink, never on a port channel or an SVI. The images can still arrive by CAPWAP, so the option says "over HTTPS".
- Not tested: an ACL on the management SVI, a VTY access class and web sessions, the messages dropped at each admission control level, a CoPP command for the 9800, the NMSP transport.

## Chapter to complete / correct

- `83-control-plane-protection.en.md`, section `cpu-protection`, "**Wireless call admission control** | Drops part of the incoming messages when the wireless processes (WNCD) are loaded": to add, the protection is removed automatically as soon as the load decreases. https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/221965-troubleshoot-wireless-lan-controller-cpu.html
- Same chapter, section `netconf-snmp`, "The controller can push an ACL to it, through the AP join profile": to add, the feature was introduced in IOS XE 17.18.1. https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m-acl-and-traffic-filtering-on-ap.html
- Same chapter, section `interface-acl`, port table, "Other controllers | UDP 16666, 16667 | Mobility": the summary read today also gives UDP 16670 (client policy). Check on the page. https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/release-notes/rn-17-18-9800.html
- No sentence was found wrong.

## Access

- No refusal, no instruction addressed to an AI in the extracts, no git, no sub-agent, no page saved.
