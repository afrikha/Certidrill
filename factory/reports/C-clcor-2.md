# C-clcor-2 — course chapters 14 to 17 (2026-12-23)

Files: `content/clcor/course/chapters/` `14-dial-plan-edge-qos-design.en.md` (2,177 words), `15-security-design-srtp.en.md` (2,094), `16-certificates-tls.en.md` (2,035), `17-sso-oauth.en.md` (about 2,075). Objectives 1.1.7, 1.2.1, 1.1.9, 1.1.8, 1.4.5, 1.4.2, 1.4.4, 1.4.1, 1.4.3 all covered.
Check: `npx tsx factory/check-cert.ts clcor 14-… 15-… 16-… 17-…` → 0 problem for these chapters.

## Sources read

`www.cisco.com` pages were read with WebFetch, which returns extracts: check the wording before quoting. `SEC/` = `https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cucm/security/15_0/cucm_b_security-guide-release-15/`; `SD/` = `https://www.cisco.com/c/en/us/support/docs/unified-communications/`; `CB/` = `https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/voice/cube/ios-xe/config/ios-xe-book/`; `MRA/` = `https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/expressway/config_guide/X15-2/mra/exwy_b_mra-deployment-guide-x152/`.

| Subject | Page |
|---|---|
| Dial plan, edge, security and QoS design | PA 15: https://www.cisco.com/c/dam/en/us/td/docs/solutions/PA/overview/15x/clbpa15x.pdf (full text read) |
| Partitions, CSS per site and class, ESN, overlaps, urgent emergency patterns | https://www.cisco.com/c/en/us/td/docs/solutions/CVD/Collaboration/enterprise/14/collbcvd/control.html (release 14; characters 0 to 200,000 of 242,646) |
| Marking, queues, admission control, CS3 for signaling | https://www.cisco.com/c/en/us/td/docs/solutions/CVD/Collaboration/enterprise/14/collbcvd/bwmgmt.html (characters 0 to 100,000 of 160,501) |
| CUBE role | `CB/voi-cube-overview.html` |
| Expressway, MRA, traversal zone, keys for tokens | `MRA/exwy_m_mra-overview-and-planning.html`, `MRA/exwy_m_basic-configuration.html` |
| ITL, TVS; modes; phone and trunk profiles; certificates; TLS version; SIP OAuth; identity | `SEC/` `cucm_m_default-security-setup_su2_reorg.html`, `cucm_m_ucm-security-modes_reorg.html`, `cucm_m_phone-security_reorg.html`, `cucm_m_overview.html`, `cucm_m_trunk-and-gateway-sip-security_reog.html`, `cucm_m_certificates.html`, `cucm_m_tls-setup.html`, `cucm_m_sip-oauth-mode-on-unified.html`, `cucm_m_identity-management.html` |
| SRTP on CUBE; TLS on CUBE | `CB/cube_m_srtp-srtp-interworking.html`, `CB/m_voi-srtp-rtp-int.html`, `CB/m_sip_tls_support_cube.html` |
| Handshake capture, alerts, trunk with CA certificates | `SD/unified-communications-manager-callmanager/200180-…`, `SD/unity-connection/200504-…`, `SD/unified-border-element/200614-…`, `SD/expressway/213872-…` |
| Order of renewal | `SD/unified-communications-manager-callmanager/214231-certificate-regeneration-process-for-cis.html` |
| SSO | https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cucm/SAML_SSO_deployment_guide/15/cucm_b_saml-sso-deployment-guide-release-15/cucm_m_saml-sso-configuration-1251.html ; `SD/unified-communications-manager-callmanager/217268-configure-and-troubleshoot-sso-on-cisco.html` |
| OAuth keys and faults | `SD/jabber/212794-cisco-collaboration-solutions-12-0-oaut.html` |
| Control Hub SSO | https://help.webex.com/en-us/article/lfu88u ; https://help.webex.com/en-us/article/nstvmyo |
| Standards | RFC 3261, 3711, 4568, 4594, 5246, 5280, 9846 |

The OpenSSL outputs of chapter 16 come from a real test with OpenSSL 3.0.13 and a private CA created for it. The `openssl s_client` extract is shortened. The patterns of chapter 14 were tested with a script. The SRTP keys are random values with the right length for their suite.

## Doubts (no question may depend on these points)

- **Who signs the ITL.** The security guide 15 says both that the TFTP server's private key signs it and that ITLRecovery signs the ITL and CTL files. Chapter 15 names no signer; chapter 16 says ITLRecovery (certificates chapter of the guide).
- **CallManager and TVS renewed together.** The TAC note limits the "never together" warning to 8.x–11.5, or to an ITL signed by CallManager. The chapters teach "one at a time, CallManager first, TVS last", which is safe in every release. Don't ask what happens in release 15 if both are renewed together.
- **Backup system and certificates.** The TAC note links it to the ipsec certificate; the security guide 15 lists it under tomcat. Left out.
- **Regenerating the OAuth keys.** The TAC note says to run the commands on all nodes, while the keys are created on the publisher. Don't ask where to run them, nor which services to restart. Its refresh token maximum (90 days) also differs from another Cisco page (365 days): only the default of 60 days is taught.
- **`utils sso recovery-url enable/disable`**: the descriptions are reversed in the TAC note. Only the default (enabled) is taught.
- **TLS 1.3 on CUBE**: 17.14.1a on the TLS page, 17.15.1a in R-cisco-30. No version is taught.
- **Extension 9115 and the emergency pattern 911** (chapter 14): based on the validated design, where emergency patterns are urgent. A question must state that the 911 pattern is urgent, and must not rest on a tie between patterns or partitions.
- **SRTP keys and silence** (chapter 15): one key per direction comes from RFC 4568, and the discarded packet after a failed tag check from RFC 3711. No Cisco page describes this symptom. A question must give both SDPs or both key values.
- **488 after an SRTP refusal**: "SHOULD" in RFC 3261. The exhibit must show the response.
- **SIP OAuth phones after a new CA for Tomcat** (chapter 17): the guide says that the phones must trust the Tomcat certificate; it describes no renewal case.
- **Signaling DSCP**: CS3 in Cisco's design guide, CS5 in RFC 4594. For Webex Calling, the port reference gives CS3 for devices and CS0 for the Webex App signaling. A question must say which design applies.
- The validated design 15 exists only as PDF files that WebFetch refuses (over 10 MB); the release 14 chapters were used for the dial plan and QoS.

## Access

- **Two rule slips on www.cisco.com**: one message contained two WebFetch calls (`edge.pdf` and `security.pdf` of the validated design 15, both refused for size), and the MRA overview fetch went out with a shell command in the same message. All other fetches of that site were alone. No `curl` on that site.
- No refusal by a site. No page read contained an instruction addressed to an AI in the extracts. No git, no sub-agent, no page saved in the repository.

## Chapter to complete / correct

None known. Chapter 14 has the least room: 2,177 words.
