# Q-clcor-1c — QUESTIONS, CLCOR domain `design` (2026-12-23)

54 questions in `content/clcor/questions/design/`, prefix `clcor-1c-`, English only.

- Per objective: 1.4.3 6, 1.4.4 7, 1.4.5 8, 1.5.1 9, 1.5.2 5, 1.5.3 6, 1.5.4 7, 1.5.5 6.
- Types: single 39, multi 9, dragdrop 4, ordering 2. Difficulty: 14 easy, 27 medium, 13 hard. Exhibits: 31, more than a third, because every objective is a "Troubleshoot" one.
- The right answer is the longest option in 6 of the 39 `single` questions. Positions: a 10, b 9, c 11, d 9.
- `CERT=clcor npx tsx factory/validate.ts --prefix clcor-1c-`: 0 problem. `npm run content:validate` with the same prefix: 0 problem, 0 warning.
- Figures recomputed: 75 % of 400 calls = 300; /25 pool: 126 - 20 = 106 addresses, 118 - 106 = 12 phones.
- Three drafts were replaced because `clcor-1b-` or `clcor-2b-` tested the same decision (`_cisco-uds` in the public DNS, `srtp fallback` with `srtp negotiate cisco`, no common crypto suite).

## Sources read today

- www.cisco.com, through WebFetch, which returns extracts: tech notes 212794, 215572, 213718, 217581, 215537, 118718, 217268, 200614, 200504, 200180, 215437, 200562, 226237; Feature Configuration Guide 15 (SIP OAuth); System Configuration Guide 15, chapters 0111, 011011, 011111; Security Guide 15 (trunk, phone, TLS setup); Troubleshooting Guide 12.5, system issues; Expressway X15.2 MRA guide (requirements, configuration); CUBE guide (DNS, SRTP-RTP, SRTP-SRTP, SIP TLS); 8800 administration guide, chapters 01, 011, 01101, 01110; Catalyst 9300 17.12 (LLDP, voice VLAN). IOS SIP guide 15M&T (SRTP), read but not cited.
- help.webex.com: b2exve, WBX000023772, nj8v6wg, xbxgb3. RFC 1035, 2782, 3596, 3711, 4568, 5246, 9293, 9846 (relevant passages).

## Doubts and choices

- **SIP OAuth trace** (`oauth-bearer-challenge`): the messages come from note 215572 (2021), written for another client. No current guide shows them.
- **Restart of services and place of the OAuth key commands**: not asked (doubt of C-clcor-2).
- **Default of the LDAP name check** (`ldap-address-in-certificate-check`): from a note about 10.5(2)SU2. The exhibit gives the active setting. LDAP ports: from the 12.5 guide, the only Cisco page read that explains the four.
- **Primary DNS server that doesn't answer** (`dns-primary-server-dead`): the wait of about two minutes is described for a node of the IM and Presence Service, so the question is limited to this node.
- **NTPv3 answer** (`ntp-version-3-answer`): the case is in the old note 118718; note 215537 also asks for NTPv4.
- **CDP and LLDP for power** (`cdp-power-lock-accessories`): the stem states which protocol the switch locked to. No question asks which one wins.
- **Wrong SRTP key** (`srtp-remote-key-differs`): both SDP keys and both keys of CUBE are shown. The discarded packet comes from RFC 3711; no Cisco page read describes the symptom.
- **Simplified exhibits**: the captures, the results of `utils network host`, the trunk status and the phone settings are summaries, titled as such or in table form, not literal output.
- **Known from the IOS XE command syntax, not reread today**: `ip name-server vrf`, `cdp run`, and the distractors `cdp enable`, `ip host vrf`, `ip dhcp ping timeout`.
- Titles of the guide chapters are built from the guide and chapter names that WebFetch gave: check them against the page titles.

## Access

- **One slip**: the WebFetch of note 200180 went out with a shell command (`curl` of RFC texts) in the same message. Every other www.cisco.com fetch was alone. No curl on that site, no git, no sub-agent, no refusal. No page read addressed an instruction to an AI in the extracts.

## Chapter to complete / correct

- **15-security-design-srtp**, section `srtp-keys`: complete after "**Choice**: the answer takes exactly one line of the offer, with the same number and the same suite." When CUBE answers, it takes the suite with the highest preference **in its own list** that is also in the offer. Source: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/voice/cube/ios-xe/config/ios-xe-book/cube_m_srtp-srtp-interworking.html . Question `srtp-cube-answer-line`.
- **15-security-design-srtp**, section `srtp-diagnosis`: complete the list "**No lock.**" with the shared line: every device that shares it must be configured for encryption. Source: https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cucm/security/15_0/cucm_b_security-guide-release-15/cucm_m_phone-security_reorg.html . Question `srtp-shared-line-profile`.
- **17-sso-oauth**, section `oauth-tokens`: check the source of "The application asks for a new access token when 75% of its lifetime has passed, after 45 minutes with the default value." The extract of note 212794 doesn't contain it. No question uses it. Source read: https://www.cisco.com/c/en/us/support/docs/unified-communications/jabber/212794-cisco-collaboration-solutions-12-0-oaut.html
- **17-sso-oauth**, section `oauth-diagnosis`: optional, the normal exchange `407` with a `Bearer` challenge, then REGISTER with the token. Source: https://www.cisco.com/c/en/us/support/docs/unified-communications/jabber/215572-cisco-jabber-and-sip-oauth-mode.html . Question `oauth-bearer-challenge`.
- **18-network-services**, section `cdp-lldp`: complete with three points. (1) The voice VLAN must exist and be active on the switch: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-12/configuration_guide/vlan/b_1712_vlan_9300_cg/configuring_voice_vlans.html . (2) The Admin VLAN ID entered on the phone counts only if the switch gives no voice VLAN: https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cuipph/8800-series/english/adminguide/P881_BK_C136782F_00_cisco-ip-phone-8800_series/P881_BK_C136782F_00_cisco-ip-phone-8811-8841_chapter_011.html . (3) After "the switch locks to one protocol for the power negotiation: the first one in which the phone sends a power request": if this protocol is then disabled, the phone can't power up accessories (same guide, chapter_01). Also name the `network-policy` element of LLDP-MED, which carries the voice VLAN.
- **18-network-services**, section `startup-chain`: add `Duplicate IP` and `No default router` to the table of status messages. Source: same guide, chapter_01101. Section `dhcp`: a router without `ip dhcp database` forgets its leases at a reload. Source: https://www.cisco.com/c/en/us/support/docs/ip/dynamic-address-allocation-resolution/226237-operate-a-robust-ios-xe-dhcp-server.html
- **18-network-services**, section `dns-cube-cluster`: add the wait on a primary DNS server that doesn't answer (https://www.cisco.com/c/en/us/support/docs/unified-communications/unified-communications-manager-im-presence-service/217581-troubleshoot-im-p-inter-clustering-issue.html) and, for Webex Calling, DNS over TCP port 53 for large answers (https://help.webex.com/en-us/article/b2exve).
