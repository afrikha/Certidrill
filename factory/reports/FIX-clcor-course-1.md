# FIX-clcor-course-1 — correction pass, CLCOR chapters 00 and 11 to 18, and their quizzes

Date: 2026-12-23. 8 chapters and 5 quizzes changed. Chapter 00 reread: nothing in it is made wrong by the corrections, not changed. Ids, objectives, types, difficulty, section markers and `status: draft` unchanged; no file created or deleted except this report. No answer key changed. No bank question changed: none is made wrong. `factory/profiles/clcor.md` not changed.

Checks: `check-cert.ts clcor` → 0 problem; `check-quiz.ts clcor` → 40 files, 0 problem, 0 warning; `content:validate -- --cert clcor` → 0 problem, 0 warning. The 8 chapters have 2,048 to 2,200 words by `wc -w` (limit 2,200), so some sentences were shortened or removed to make room.

`SG/` = https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cucm/admin/15/systemConfig/cucm_b_system-configuration-guide-15/cucm_b_system-configuration-guide-14_ ; `UG/` = https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cucm/upgrade/15/cucm_b_upgrade-and-migration-guide_15/ ; `SEC/` = https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cucm/security/15_0/cucm_b_security-guide-release-15/ ; `CB/` = https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/voice/cube/ios-xe/config/ios-xe-book/ ; `MRA/` = https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/expressway/config_guide/X15-2/mra/exwy_b_mra-deployment-guide-x152/ ; `P88/` = https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cuipph/8800-series/english/adminguide/P881_BK_C136782F_00_cisco-ip-phone-8800_series/P881_BK_C136782F_00_cisco-ip-phone-8811-8841_

## Changed chapters

- `11-telephony-deployment-offerings`: PSTN options of Dedicated Instance added (quiz question 10 relies on them). https://www.cisco.com/c/dam/en/us/td/docs/solutions/CVD/Collaboration/hybrid/AltDesigns/PA-WbxCall.pdf
- `12-codecs-bandwidth-sizing`: path with the lowest total weight; the priority queue also carries the Layer 2 header (25 calls: 25 x 80 = 2,000 and 25 x 87.2 = 2,180 kbps, recomputed). `SG/`chapter_01101.html , https://www.cisco.com/c/en/us/support/docs/voice/voice-quality/7934-bwidth-consume.html (note not opened again; its figures are already in the chapter)
- `13-availability-recovery-upgrade`: call preservation (`SG/`chapter_0111.html); reasons for active/active replaced by those of Cisco, load balancing and shorter failover (https://www.cisco.com/c/dam/en/us/td/docs/solutions/PA/overview/15x/clbpa15x.pdf); ringtones and background images not in the backup, expired certificates and disk space, phone firmware in advance (`UG/`cucm_m_pre-upgrade-tasks-15.html); IM and Presence publisher installed in parallel with the subscribers (`UG/`cucm_m_sequencing-rules-time-requirements-15.html); rollback COP file for the fresh install with data import (`UG/`cucm_m_planning-the-upgrade-15.html).
- `14-dial-plan-edge-qos-design`: media flow-through and flow-around (`CB/`m_media-path.html); overlapping addresses (`CB/`voi-cube-overview.html); no inbound port on the internal firewall, no shared NAT address (`MRA/`exwy_m_requirements-for-mra.html); no VPN link between Expressway-C and Unified CM (`MRA/`exwy_m_mra-overview-and-planning.html); direct media path with ICE (`MRA/`exwy_m_ice-media-path-optimization.html).
- `15-security-design-srtp`: CAPF certificate in the ITL, unsigned files accepted while the rollback parameter is True (`SEC/`cucm_m_default-security-setup_su2_reorg.html); MIC for the installation of the LSC only, shared line (`SEC/`cucm_m_phone-security_reorg.html); CUBE answers with the suite that is highest in its own list (`CB/`cube_m_srtp-srtp-interworking.html). The example of the chapter agrees with this rule.
- `16-certificates-tls`: trunks in Authenticated mode no longer connect with a minimum of TLS 1.3. `SEC/`cucm_m_trunk-and-gateway-sip-security_reog.html
- `17-sso-oauth`: the 75 % and 45 minutes rule removed, not in note 212794 (https://www.cisco.com/c/en/us/support/docs/unified-communications/jabber/212794-cisco-collaboration-solutions-12-0-oaut.html); "Failed to decrypt the secret key" (https://www.cisco.com/c/en/us/support/docs/unified-communications/unified-communications-manager-version-15/225746-troubleshoot-common-issues-with.html); the browser resolves both names (https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cucm/SAML_SSO_deployment_guide/15/cucm_b_saml-sso-deployment-guide-release-15/cucm_m_saml-sso-configuration-1251.html); name and CA of Expressway-C on Unified CM (https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cucm/admin/cucm_b_feature-configuration-guide-for-15/cucm_m_sip-oauth-mode-on-unified.html); `407` with a `Bearer` challenge (https://www.cisco.com/c/en/us/support/docs/unified-communications/jabber/215572-cisco-jabber-and-sip-oauth-mode.html).
- `18-network-services`:
  - `Duplicate IP` and `No default router` (`P88/`chapter_01101.html); Admin VLAN ID (`P88/`chapter_011.html); accessories without power after the protocol is disabled (`P88/`chapter_01.html).
  - `lldp transmit`, `lldp receive`, `network-policy`: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-12/configuration_guide/int_hw/b_1712_int_and_hw_9300_cg/configuring_lldp__lldp_med__and_wired_location_service.html ; voice VLAN present and active: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-12/configuration_guide/vlan/b_1712_vlan_9300_cg/configuring_voice_vlans.html
  - `ip dhcp database`: https://www.cisco.com/c/en/us/support/docs/ip/dynamic-address-allocation-resolution/226237-operate-a-robust-ios-xe-dhcp-server.html
  - Split DNS: `MRA/`exwy_m_requirements-for-mra.html ; wait on the primary DNS server: https://www.cisco.com/c/en/us/support/docs/unified-communications/unified-communications-manager-im-presence-service/217581-troubleshoot-im-p-inter-clustering-issue.html ; DNS over TCP: https://help.webex.com/en-us/article/b2exve
  - `CallManager-trust` and CTIManager for LDAPS: https://www.cisco.com/c/en/us/support/docs/unified-communications/unified-communications-manager-callmanager/215437-configure-cucm-for-secure-ldap-directory.html
  - Removed for room: plain LLDP frames before LLDP-MED, CDP and QoS trust (chapter 62 has it), a few repeated sentences.

## Changed quizzes

- `18-network-services`, question 09: distractor a was defensible, because note 215437 installs the CA in `CallManager-trust` too. Now `ipsec-trust`, as in the mock exam. Same source as above.
- `13-availability-recovery-upgrade`, question 07: the stem says that a check of the cluster ends the sequence, because the procedure of the guide stops at the reset of the replication. `UG/`cucm_m_upgrade-tasks.html
- `11`, `13`, `14`, `15`: reference titles (the only change in `11`, `14` and `15`), aligned with the mock exam: "…Release 15 On-Premises Deployments…", "Cisco Preferred Architecture for Webex Calling, Design Overview", "Preferred Architecture for Cisco Collaboration 14 Enterprise On-Premises Deployments, CVD - Call Control".
- `12`, `16`, `17`: reread, no change. The questions listed as deductions already have the rule or the deciding facts in the stem or exhibit.

## Not confirmed / left as is

- **Changes between the installation and the switch**: one page says that they are lost, another that none can be made before the end. The chapter keeps "stop all changes" and "lost". `UG/`cucm_m_upgrade-tasks.html , `UG/`cucm_m_sequencing-rules-time-requirements-15.html
- **CAPF certificate in the ITL**: the guide lists it, and adds that it isn't required there.
- **Weight**: the guide gives the weight to a link, but one sentence adds "the weight of all links and locations". The chapter speaks of links.
- **"Failed to decrypt the secret key"**: the note links it to the renewal of the Tomcat certificate and gives the repair; that the IdP still has the old metadata is the reading of the repair.
- **Shared line, `407` with `Bearer`**: the second comes from an older note written for another client; no page for release 15 shows it.
- **Quiz 14, question 10** (limit equal to the priority queue) rests on the principle of the chapter; figures in the exhibit.
- Optional supplements not taken, because no question of these chapters needs them and there is no room: IPsec policy and Smart Licensing at a restore, static model of Enhanced Locations, trust list of Expressway that appends.
- `_cisco-uds` not resolvable from the Internet is in chapter 18, so not repeated in chapter 14.

## Priority for the human review

1. Chapter 18, section `cdp-lldp`: the guide gives "Disabled" as the default of LLDP on an interface. To test on a switch if possible.
2. Chapter 15, section `srtp-keys`: rule for the answer of CUBE, new.
3. Quiz 18, question 09: new distractor.

## Access

- **Two rule slips on www.cisco.com**: the WebFetch of the ICE page (`MRA/`exwy_m_ice-media-path-optimization.html) and the one of note 217581 each went out in the same message as a local shell command. Every other www.cisco.com WebFetch was alone.
- No curl on that site, no git, no sub-agent, no refusal, no instruction addressed to an AI in what was read. WebFetch returns extracts, not whole pages. PDF files and help.webex.com pages: read in the text copies saved earlier today by the question tasks, not downloaded again.
