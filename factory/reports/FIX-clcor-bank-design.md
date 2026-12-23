# FIX-clcor-bank-design — correction pass, CLCOR question bank, domain `design`

Date: 2026-12-23. 165 questions reread (59 `clcor-1a-`, 52 `clcor-1b-`, 54 `clcor-1c-`). 53 files changed: 12 in their content (one with new content), 41 in a reference title only. Only one answer changed, in the question with new content. Ids, objectives, types, difficulty and `status: draft` unchanged; no file created or deleted.

Checks: `factory/validate.ts` → 59, 52 and 54 files, 0 problem(s). `content:validate -- --cert clcor` → 1102 question files, 0 problem(s), 0 warning(s). The right answer is the longest option in 17 of the 120 `single` questions. Positions: a 26, b 30, c 35, d 29.

## Changed files: content

- `clcor-1a-active-active-pair`: option b rested on the reading of the course ("fewer phones register again"). It now gives the reason that Cisco writes: shorter failover response times. PA title corrected too. https://www.cisco.com/c/dam/en/us/td/docs/solutions/PA/overview/15x/clbpa15x.pdf
- `clcor-1a-cac-lowest-weight-path`: the stem says that only the links have a weight: the guide gives the weight to a link, but one sentence adds "the weight of all links and locations". 20 + 20 = 40 < 50 recomputed. https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cucm/admin/15/systemConfig/cucm_b_system-configuration-guide-15/cucm_b_system-configuration-guide-14_chapter_01101.html
- `clcor-1a-enable-sip-oauth-order`: the stem says that the refresh logins are also set: the guide has this step between the certificate and the command. Order confirmed. https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cucm/security/15_0/cucm_b_security-guide-release-15/cucm_m_sip-oauth-mode-on-unified.html
- `clcor-1a-replication-state-after-restore`: **new content, answer now a**: it had the same decision and the same exhibit (SUB2 in state 4) as `clcor-1b-replication-before-upgrade`. It now asks what to do with state 0 soon after a restore (wait: the setup is automatic and can take several hours). https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cucm/admin/15/adminGd/cucm_b_administration-guide-15/cucm_m_restore-the-system.html , https://www.cisco.com/c/en/us/support/docs/unified-communications/unified-communications-manager-callmanager/200396-Steps-to-Troubleshoot-Database-Replicati.html
- `clcor-1b-phone-address-in-sdp`: the stem says that the inbound dial peer has the same `media` command; the exhibit showed only one side. https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/voice/cube/ios-xe/config/ios-xe-book/m_media-path.html
- `clcor-1b-way-back-required`: explanations: version switching isn't supported for a migration or a fresh installation; a rollback after the data import needs a COP file. https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cucm/upgrade/15/cucm_b_upgrade-and-migration-guide_15/cucm_m_planning-the-upgrade-15.html
- `clcor-1b-wred-two-video-classes`: exhibit: `queue-limit 512 packets` added before WRED, because the maximum threshold (256) must be below the queue limit. Thresholds are those of the validated design. https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/qos/b-quality-of-service/m_qos-queue_management_and_congestion_avoidance.html , https://www.cisco.com/c/en/us/td/docs/solutions/CVD/Collaboration/enterprise/14/collbcvd/bwmgmt.html
- `clcor-1c-cdp-forbidden-use-lldp`: the stem says that the interfaces can send and receive LLDP: the default table of the guide gives "Disabled" for the global state and for transmit and receive on the interface, so `lldp run` alone was a deduction. https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-12/configuration_guide/int_hw/b_1712_int_and_hw_9300_cg/configuring_lldp__lldp_med__and_wired_location_service.html
- `clcor-1c-ldap-address-in-certificate-check`: distractor b: `ipsec-trust` replaces `CallManager-trust` (see the next line). https://www.cisco.com/c/en/us/support/docs/unified-communications/unified-communications-manager-callmanager/215437-configure-cucm-for-secure-ldap-directory.html
- `clcor-1c-ldap-secure-two-actions`: distractor a was defensible: the note asks to install the CA certificates as `tomcat-trust` **and** as `CallManager-trust` on the publisher. Now `ipsec-trust`. https://www.cisco.com/c/en/us/support/docs/unified-communications/unified-communications-manager-callmanager/215437-configure-cucm-for-secure-ldap-directory.html
- `clcor-1c-oauth-phones-two-faults`: explanation completed: the phones download their configuration over HTTPS with the token, which is why TFTP Encrypted Config isn't supported. https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cucm/admin/cucm_b_feature-configuration-guide-for-15/cucm_m_sip-oauth-mode-on-unified.html
- `clcor-1c-srtp-remote-key-differs`: the stem defines the local and the remote key, which the guide shows without a definition; explanation c spoke of an answer, but CUBE makes the offer; option b shortened. https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/voice/cube/ios-xe/config/ios-xe-book/cube_m_srtp-srtp-interworking.html

## Changed files: full page title only

Titles as on the page or on the cover of the document: "Preferred Architecture for Cisco Collaboration **Release** 15…", "Cisco Preferred Architecture for Webex Calling**, Design Overview**", "Preferred Architecture for Cisco Collaboration 14 Enterprise On-Premises Deployments, CVD - Call Control", and the guide name before "Configure and Troubleshoot DNS Resolution".

- `clcor-1a-calls-without-opus`: https://www.cisco.com/c/dam/en/us/td/docs/solutions/CVD/Collaboration/hybrid/AltDesigns/PA-WbxCall.pdf
- `clcor-1a-certificate-design-choices`: https://www.cisco.com/c/dam/en/us/td/docs/solutions/PA/overview/15x/clbpa15x.pdf
- `clcor-1a-cube-ha-call-states`: https://www.cisco.com/c/dam/en/us/td/docs/solutions/CVD/Collaboration/hybrid/AltDesigns/PA-WbxCall.pdf
- `clcor-1a-deleted-phones-recovery`: https://www.cisco.com/c/dam/en/us/td/docs/solutions/PA/overview/15x/clbpa15x.pdf
- `clcor-1a-di-customer-task`: https://www.cisco.com/c/dam/en/us/td/docs/solutions/CVD/Collaboration/hybrid/AltDesigns/PA-WbxCall.pdf
- `clcor-1a-e164-directory-benefits`: https://www.cisco.com/c/dam/en/us/td/docs/solutions/PA/overview/15x/clbpa15x.pdf
- `clcor-1a-expressway-nodes-n-plus-one`: https://www.cisco.com/c/dam/en/us/td/docs/solutions/PA/overview/15x/clbpa15x.pdf
- `clcor-1a-five-clusters-sme`: https://www.cisco.com/c/dam/en/us/td/docs/solutions/PA/overview/15x/clbpa15x.pdf
- `clcor-1a-gdpr-between-clusters`: https://www.cisco.com/c/dam/en/us/td/docs/solutions/PA/overview/15x/clbpa15x.pdf
- `clcor-1a-lgw-g729-provider`: https://www.cisco.com/c/dam/en/us/td/docs/solutions/CVD/Collaboration/hybrid/AltDesigns/PA-WbxCall.pdf
- `clcor-1a-lobby-phone-number`: https://www.cisco.com/c/en/us/td/docs/solutions/CVD/Collaboration/enterprise/14/collbcvd/control.html
- `clcor-1a-new-class-css-count`: https://www.cisco.com/c/en/us/td/docs/solutions/CVD/Collaboration/enterprise/14/collbcvd/control.html
- `clcor-1a-new-site-esn-pattern`: https://www.cisco.com/c/en/us/td/docs/solutions/CVD/Collaboration/enterprise/14/collbcvd/control.html , https://www.cisco.com/c/dam/en/us/td/docs/solutions/PA/overview/15x/clbpa15x.pdf
- `clcor-1a-node-loss-overload`: https://www.cisco.com/c/dam/en/us/td/docs/solutions/PA/overview/15x/clbpa15x.pdf
- `clcor-1a-oauth-instead-of-lsc`: https://www.cisco.com/c/dam/en/us/td/docs/solutions/PA/overview/15x/clbpa15x.pdf
- `clcor-1a-overlapping-extension-range`: https://www.cisco.com/c/en/us/td/docs/solutions/CVD/Collaboration/enterprise/14/collbcvd/control.html , https://www.cisco.com/c/dam/en/us/td/docs/solutions/PA/overview/15x/clbpa15x.pdf
- `clcor-1a-pstn-option-per-site`: https://www.cisco.com/c/dam/en/us/td/docs/solutions/CVD/Collaboration/hybrid/AltDesigns/PA-WbxCall.pdf
- `clcor-1a-pstn-trunk-inbound-css`: https://www.cisco.com/c/dam/en/us/td/docs/solutions/PA/overview/15x/clbpa15x.pdf , https://www.cisco.com/c/en/us/td/docs/solutions/CVD/Collaboration/enterprise/14/collbcvd/control.html
- `clcor-1a-region-choice-rtt`: https://www.cisco.com/c/dam/en/us/td/docs/solutions/CVD/Collaboration/hybrid/AltDesigns/PA-WbxCall.pdf
- `clcor-1a-route-group-priority-reroute`: https://www.cisco.com/c/dam/en/us/td/docs/solutions/CVD/Collaboration/hybrid/AltDesigns/PA-WbxCall.pdf
- `clcor-1a-second-cluster-reasons`: https://www.cisco.com/c/dam/en/us/td/docs/solutions/PA/overview/15x/clbpa15x.pdf
- `clcor-1a-single-points-of-failure`: https://www.cisco.com/c/dam/en/us/td/docs/solutions/PA/overview/15x/clbpa15x.pdf
- `clcor-1a-sso-second-factor`: https://www.cisco.com/c/dam/en/us/td/docs/solutions/PA/overview/15x/clbpa15x.pdf
- `clcor-1a-unity-cluster-ports`: https://www.cisco.com/c/dam/en/us/td/docs/solutions/PA/overview/15x/clbpa15x.pdf
- `clcor-1a-video-rate-is-average`: https://www.cisco.com/c/dam/en/us/td/docs/solutions/CVD/Collaboration/hybrid/AltDesigns/PA-WbxCall.pdf
- `clcor-1a-webex-site-access-mix`: https://www.cisco.com/c/dam/en/us/td/docs/solutions/CVD/Collaboration/hybrid/AltDesigns/PA-WbxCall.pdf
- `clcor-1b-calls-between-companies`: https://www.cisco.com/c/dam/en/us/td/docs/solutions/PA/overview/15x/clbpa15x.pdf
- `clcor-1b-dscp-by-traffic`: https://www.cisco.com/c/dam/en/us/td/docs/solutions/PA/overview/15x/clbpa15x.pdf
- `clcor-1b-edge-roles-match`: https://www.cisco.com/c/dam/en/us/td/docs/solutions/PA/overview/15x/clbpa15x.pdf
- `clcor-1b-eleventh-call`: https://www.cisco.com/c/dam/en/us/td/docs/solutions/PA/overview/15x/clbpa15x.pdf
- `clcor-1b-fraud-attempts-from-internet`: https://www.cisco.com/c/dam/en/us/td/docs/solutions/PA/overview/15x/clbpa15x.pdf
- `clcor-1b-internet-no-qos`: https://www.cisco.com/c/dam/en/us/td/docs/solutions/PA/overview/15x/clbpa15x.pdf
- `clcor-1b-one-video-marking`: https://www.cisco.com/c/dam/en/us/td/docs/solutions/PA/overview/15x/clbpa15x.pdf
- `clcor-1b-plain-media-inside`: https://www.cisco.com/c/dam/en/us/td/docs/solutions/PA/overview/15x/clbpa15x.pdf
- `clcor-1b-pri-only-region`: https://www.cisco.com/c/dam/en/us/td/docs/solutions/PA/overview/15x/clbpa15x.pdf
- `clcor-1b-sip-trunk-provider`: https://www.cisco.com/c/dam/en/us/td/docs/solutions/PA/overview/15x/clbpa15x.pdf
- `clcor-1b-unmanaged-computers`: https://www.cisco.com/c/dam/en/us/td/docs/solutions/PA/overview/15x/clbpa15x.pdf
- `clcor-1b-who-controls-remote-phone`: https://www.cisco.com/c/dam/en/us/td/docs/solutions/PA/overview/15x/clbpa15x.pdf
- `clcor-1c-dns-cube-vrf-server`: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/voice/cube/ios-xe/config/ios-xe-book/configure-and-troubleshoot-dns-lookup-on-cube.html
- `clcor-1c-dns-dd-record-types`: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/voice/cube/ios-xe/config/ios-xe-book/configure-and-troubleshoot-dns-lookup-on-cube.html
- `clcor-1c-dns-srv-weight-share`: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/voice/cube/ios-xe/config/ios-xe-book/configure-and-troubleshoot-dns-lookup-on-cube.html

## Doubts of the Q- reports settled without a change

- **Titles of the guide chapters** (three reports): every cited www.cisco.com HTML page was opened today and its browser title compared. Only the call control chapter and the DNS chapter were wrong. The help.webex.com titles are right.
- **Call in progress when a node fails**: the guide describes call preservation, without call processing features. https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cucm/admin/15/systemConfig/cucm_b_system-configuration-guide-15/cucm_b_system-configuration-guide-14_chapter_0111.html
- **Backup device before the choice of the file**: the restore page asks for it after a rebuild. The publisher restarts first, then the other nodes. https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cucm/admin/15/adminGd/cucm_b_administration-guide-15/cucm_m_restore-the-system.html
- **G.729 on Webex Calling**: "We don't support calls with only the G.729 codec", and the Preferred Architecture adds G.729 beside G.711 for such a provider. https://help.webex.com/en-us/article/gm3pa0
- **Changes between the installation and the switch**: the two pages still differ (lost, or blocked until the end). The three questions concerned work with both. https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cucm/upgrade/15/cucm_b_upgrade-and-migration-guide_15/cucm_m_upgrade-tasks.html , https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cucm/upgrade/15/cucm_b_upgrade-and-migration-guide_15/cucm_m_sequencing-rules-time-requirements-15.html
- **Purpose of the certificate of CUBE**: Cisco asks for client authentication in it. https://www.cisco.com/c/en/us/support/docs/unified-communications/unified-border-element/220380-cisco-guide-to-harden-cisco-unified-bord.html
- **VPN link and shared NAT address with mobile and remote access**: both are written as unsupported, on two pages (overview, requirements). https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/expressway/config_guide/X15-2/mra/exwy_b_mra-deployment-guide-x152/exwy_m_mra-overview-and-planning.html
- **`ip name-server vrf`**: syntax confirmed in the command reference. https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/ipaddr/command/ipaddr-cr-book/ipaddr-i3.html . `ip host vrf` is on the same page, `ip dhcp database` and `ip dhcp ping timeout` in note 226237.
- **Tie between protocols for power, option 150 against 66, 75 % of the token lifetime, signer of the ITL, order of certificate renewal**: no question rests on them.
- **Figures**: bandwidth, erlang, node, port, call attempt, address pool, SRV weight and freeze figures recomputed by hand from the exhibits: all right. The three SRTP keys have 40 characters.

## Close pairs

- Rewritten: `clcor-1a-replication-state-after-restore` against `clcor-1b-replication-before-upgrade`. The two now have opposite results (wait for state 0 soon after a restart, repair state 4) and each stem gives the reason.
- Kept, different decisions: `clcor-1a-replacement-node-match` and `clcor-1a-restore-version-mismatch` (list of conditions, then a diagnosis); `clcor-1a-cac-second-link-full` and `clcor-1b-eleventh-call`; `clcor-1b-public-dns-records` and `clcor-1c-dns-uds-protocol-label`; `clcor-1a-trunk-srtp-keys-exposed` and `clcor-1c-srtp-trunk-no-lock`; `clcor-1b-all-peers-look-invalid`, `clcor-1b-assertion-time` and `clcor-1c-ntp-subscriber-ahead`; `clcor-1b-certificate-purpose` and `clcor-1c-tls-client-certificate-missing`.

## Not confirmed / left as is

- `clcor-1c-ntp-version-3-answer`, `clcor-1c-oauth-bearer-challenge`, `clcor-1c-ldap-address-in-certificate-check`: documented in older Cisco notes only (NTP, Jabber, 10.5(2)SU2). The exhibits show the facts that decide.
- `clcor-1c-ldap-dd-ports`: the four ports are explained in the 12.5 troubleshooting guide; the release 15 chapter names none.
- `clcor-1c-srtp-remote-key-differs`: no Cisco page describes the symptom of a wrong key; the discarded packet comes from RFC 3711.
- `cdp run`, `cdp enable` and `switchport mode trunk`, in distractors only: known syntax, not read again.
- PDF files (Preferred Architecture 15, Webex Calling, Sizing Guide 15, Expressway certificates): read in the text copies saved earlier today by the question tasks, not downloaded again.

## Priority for the human review

1. `clcor-1a-active-active-pair`: the Preferred Architecture 15 recommends active/active and the validated design 14 a 100%:0% pair. The question only asks what the active/active design does.
2. `clcor-1c-cdp-forbidden-use-lldp`: the guide gives "Disabled" as the default for LLDP on an interface; the stem therefore states the state of the interfaces. To test on a switch if possible.
3. `clcor-1a-replication-state-after-restore`: new content.

## Chapter to complete / correct

- **13-availability-recovery-upgrade**, section `groups-failover`: "so a failure moves only half of the phones, and the change is shorter. The other choice, a primary with all the phones and an idle backup, moves everybody at once." The first reason is a deduction. Cisco writes: load balancing, and shorter failover response times. Source: https://www.cisco.com/c/dam/en/us/td/docs/solutions/PA/overview/15x/clbpa15x.pdf
- **18-network-services**, section `cdp-lldp`: "**Disabled** by default: `lldp run` turns it on" and "The fix is `lldp run`". Complete: the guide also has `lldp transmit` and `lldp receive` on the interface, with a default of "Disabled" in its table. Source: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-12/configuration_guide/int_hw/b_1712_int_and_hw_9300_cg/configuring_lldp__lldp_med__and_wired_location_service.html
- **18-network-services**, LDAP point 3: "the CA certificates of the directory in the **tomcat-trust** store". Complete: note 215437 also installs them as `CallManager-trust` on the publisher, without giving a reason. Source: https://www.cisco.com/c/en/us/support/docs/unified-communications/unified-communications-manager-callmanager/215437-configure-cucm-for-secure-ldap-directory.html
- Outside this domain: the old title "Preferred Architecture for Cisco Collaboration 15 On-Premises Deployments, Design Overview" is also in `clcor-6b-audio-larger-than-link`, `clcor-6b-vid-sound-good-picture-bad` and the quizzes of chapters 11, 13, 14 and 15. It should read "Release 15".

## Access

- **One rule slip**: the WebFetch of the call routing chapter of the System Configuration Guide went out in the same message as a local shell command. The page answered normally. Every other www.cisco.com WebFetch was alone in its message.
- No curl on www.cisco.com, no git, no sub-agent, no refusal. No instruction addressed to an AI in what was read. WebFetch returns extracts, not whole pages. No page saved in the repository.
