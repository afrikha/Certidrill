# Q-clcor-1b — QUESTIONS, CLCOR domain `design` (2026-12-23)

52 questions in `content/clcor/questions/design/`, prefix `clcor-1b-`, English only.

- Per objective: 1.1.9 7, 1.2.1 16, 1.3.1 13, 1.4.1 7, 1.4.2 9.
- Types: single 38, multi 8, dragdrop 4, ordering 2. Difficulty: 12 easy, 28 medium, 12 hard. Exhibits: 20.
- The right answer is the longest option in 7 of the 38 `single` questions. Positions: a 8, b 10, c 10, d 10.
- `CERT=clcor npx tsx factory/validate.ts --prefix clcor-1b-`: 0 problem. `npm run content:validate` with the same prefix: 0 problem, 0 warning.

## Sources read today

- www.cisco.com HTML pages, read through WebFetch, which returns extracts: validated design 14, bandwidth management (whole page in two parts) and edge (characters 0 to 100,000 of 129,607); CUBE guide (overview, media path, SIP TLS); CUBE hardening guide; mobile and remote access guide X15.2 (overview, requirements, configuration, ICE); upgrade guide 15 (planning, sequencing, upgrade tasks, pre-upgrade tasks); SAML SSO guide 15; notes 217268, 214231 and 225746; security guide 15 (certificates, trunks); Expressway certificate guide X15.0 (loading certificates); IOS XE 17 queue limits and WRED, LLQ.
- PDF files, saved by WebFetch and searched as text in the private scratch folder: Preferred Architecture 15 (edge, security and bandwidth sections) and the Expressway certificate guide X15.0 (relevant passages).
- help.webex.com, with curl: lfu88u and nstvmyo. RFC 5280: the address answers, the text was read from a copy that task C-clcor-2 had saved.
- The certificate of `clcor-1b-certificate-purpose` has the format of a real OpenSSL output from a private test CA; the dates were changed. OpenSSL refuses this certificate for a client and accepts it for a server.

## Doubts and choices

- **Soft clients.** The Cisco design pages speak of Jabber (AF42, UDP 3000-3999 and 5000-5999). Jabber is out of scope, so the questions say "soft client" and give the ports in the stem.
- **Changes between the installation and the switch**: the upgrade guide says both that they are lost and that they are blocked. `clcor-1b-phones-between-two-dates` works in both cases.
- **Restart groups** (`clcor-1b-restart-groups`): the guide says that phones are unavailable without a backup subscriber. "Never both nodes of a pair" follows from it and isn't quoted; the stem gives the groups, the capacity and the goal.
- **Return after a fresh installation with data import** (`clcor-1b-way-back-required`): the guide says that the switch back exists for most direct upgrades and not for migrations. It doesn't name the import method separately.
- **Purpose of the certificate**: Cisco asks for client authentication in the certificate of CUBE. That Unified CM refuses the certificate is a fact of the stem. No date is given.
- **Media address in the SDP with `media flow-around`** (`clcor-1b-phone-address-in-sdp`): the guide says that the media goes directly between the endpoints. The SDP and the dial peer are in the exhibit.
- **Expired ipsec certificate**: the link with the Disaster Recovery System isn't used, because two Cisco pages disagree (C-clcor-2).
- **Order in which phone certificates are renewed**: not asked. The security guide says to regenerate the TFTP certificate last, note 214231 says TVS last.
- Titles of the guide chapters come from WebFetch: check them against the page titles.
- No question from `clcor-1c-` existed when this batch was finished. Compare `clcor-1b-public-dns-records` with its DNS questions, `clcor-1b-all-peers-look-invalid` and `clcor-1b-assertion-time` with its NTP questions, and `clcor-1b-certificate-purpose` with its handshake questions.

## Access

- **One slip on www.cisco.com**: the fetch of the configuration chapter of the mobile and remote access guide went out with a shell command (`echo`) in the same message. Every other fetch of that site was alone. No curl on that site.
- No refusal. No page read addressed an instruction to an AI in the extracts. No git, no sub-agent, no page saved in the repository.

## Chapter to complete / correct

- **13-availability-recovery-upgrade**, section `backup`: "Its backup covers the whole cluster: the database, the platform settings, the music on hold, the TFTP files of the phones and the call records, among others." The upgrade guide says that custom ringtones and background images aren't in this backup and must be saved apart. No question tests it. Source: https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cucm/upgrade/15/cucm_b_upgrade-and-migration-guide_15/cucm_m_pre-upgrade-tasks-15.html .
- **13-availability-recovery-upgrade**, section `upgrade-order`: complete. After "It checks the health of the cluster, replication for example.", add expired certificates and free disk space, and the phone firmware that can be installed in advance (same source). Tested by `clcor-1b-checks-before-upgrade` and `clcor-1b-firmware-in-advance`. "Switch the IM and Presence nodes after the Unified CM nodes, their own publisher first." is right; the chapter could add that their installation can start in parallel with that of the subscribers. Tested by `clcor-1b-assistant-upgrade-plan`. Source: https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cucm/upgrade/15/cucm_b_upgrade-and-migration-guide_15/cucm_m_sequencing-rules-time-requirements-15.html .
- **14-dial-plan-edge-qos-design**, section `expressway`: complete. The chapter doesn't say that no inbound port is opened on the internal firewall, that `_cisco-uds` must not be resolved from the Internet, or that a VPN between Expressway-C and Unified CM and a shared NAT address aren't supported. Source: https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/expressway/config_guide/X15-2/mra/exwy_b_mra-deployment-guide-x152/exwy_m_requirements-for-mra.html . "Media also crosses Expressway" is true without ICE, which can give a direct path: https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/expressway/config_guide/X15-2/mra/exwy_b_mra-deployment-guide-x152/exwy_m_ice-media-path-optimization.html .
- **14-dial-plan-edge-qos-design**, section `edge-devices`: complete. Media flow-through for connections outside the company, flow-around inside: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/voice/cube/ios-xe/config/ios-xe-book/m_media-path.html . CUBE between two networks with the same addresses: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/voice/cube/ios-xe/config/ios-xe-book/voi-cube-overview.html .
- **17-sso-oauth**, section `sso-diagnosis`: complete the table with "Failed to decrypt the secret key" after a renewal of the Tomcat certificate: import the new metadata of Unified CM in the identity provider. Source: https://www.cisco.com/c/en/us/support/docs/unified-communications/unified-communications-manager-version-15/225746-troubleshoot-common-issues-with.html .
