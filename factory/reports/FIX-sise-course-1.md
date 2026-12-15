# FIX-sise-course-1 — correction pass, SISE chapters 00, 11, 12, 21–25 and their quizzes (2026-12-15)

Scope: `content/sise/course/chapters/{00,11,12,21,22,23,24,25}-*.en.md` and `content/sise/quizzes/{11,12,21,22,23,24,25}-*.yaml`. Ids, objectives, types, difficulty, section markers and `status: draft` are unchanged. No files were created or deleted, and no bank question had to change.

Checks: `npm run -s content:validate -- --cert sise` gives 681 files, 0 problem(s), 0 warning(s); course 23 chapters, 36/36 objectives, 0 problem(s); quizzes 22 files, 0 problem(s), 0 warning(s). `npx tsx factory/check-cert.ts sise` gives course problems 0. `npx tsx factory/check-quiz.ts sise <chapter>` gives 0/0 for each of the seven quizzes.

Sources: every change was checked on www.cisco.com pages. WebFetch was used on the key pages; very long pages were also read in full from copies downloaded from www.cisco.com today.

## Changed files

- `11-personas.en.md`:
  - **Secondary MnT promotion.** The chapter now cites both guides without taking a side. The Administrator Guide says the secondary "does not become the primary node"; the Installation Guide says it "automatically becomes the primary Monitoring node". It then gives the documented manual role change that both guides agree on: set the Monitoring role on the PAN, or deregister the failed primary. The key points were updated to match. Sources: https://www.cisco.com/c/en/us/td/docs/security/ise/3-5/admin_guide/b_ise_admin_3_5/b_ISE_admin_deployment.html and https://www.cisco.com/c/en/us/td/docs/security/ise/3-5/install_guide/b_ise_Installation_Guide_35/b_ise_InstallationGuide_chapter_1/c_node_types_and_personas_in_distributed_deployments.html
  - **Node groups.** "Must be a RADIUS server and CoA client" is now the guide's "should be configured ... as RADIUS clients authorized for CoA". The chapter keeps "L2 adjacency recommended" and "no hard limit", which the Deployment chapter states.
  - **Ports.** Added TCP 6379 (profiler endpoint ownership synchronization and replication) from the all-nodes ports page (QZ-sise-11 remark).
  - **pxGrid.** The approval wording is now "pxGrid clients are not approved automatically", the guide's wording.
- `12-deployment-sizing-ztp.en.md`:
  - **Hypervisor table.** Added Red Hat OpenShift Virtualization 4.19 and later: supported from ISE 3.4 patch 4, ISO only, never the OVA. https://www.cisco.com/c/en/us/td/docs/security/ise/3-5/install_guide/b_ise_Installation_Guide_35/b_ise_InstallationGuide_chapter_2/r_hardwareandvirtualappliancerequirements.html
  - **Reimage rule.** The "decreasing RAM or CPU forces a reimage" rule is confirmed and now cites its page: "If you decrease the RAM or CPU allocation for a VM, you must reimage Cisco ISE with the new VM configuration". The back up / reimage / restore steps come from the disk space guidelines page. The disk-growth sentence now follows that page: deregister the node, update the VM settings, reinstall. https://www.cisco.com/c/en/us/td/docs/security/ise/3-5/install_guide/b_ise_Installation_Guide_35/b_ise_InstallationGuide_chapter_2/r_vmware_appliance_size_recommendations.html and https://www.cisco.com/c/en/us/td/docs/security/ise/3-5/install_guide/b_ise_Installation_Guide_35/b_ise_InstallationGuide_chapter_2/r_disk_space_guidelines.html
- `21-ad-ldap.en.md`:
  - "Join credentials are not stored" now notes the **Store credentials** option of the Join Domain dialog, which is used for passive identity monitoring of domain controllers. The guide says the join credentials are not saved "but not for Passive ID" (QZ-sise-21 remark). The key points were updated to match.
  - Added the guide's second spelling of the alarm name, "AD: ISE account password update failed".
  - Source: https://www.cisco.com/c/en/us/td/docs/security/ise/3-5/admin_guide/b_ise_admin_3_5/b_ISE_admin_asset_visibility.html
- `quizzes/21-ad-ldap.yaml`:
  - **Q9** is now four steps: rewrite, badPwdCount check, credential validation, group retrieval. The inferred "look up the account" step was removed, so every step now follows an order stated in the guide. Strip and bind are still the distractors, and the explanation now quotes "before authenticating a user".
  - **Q2**: option c and the explanation no longer say that the internal store is the only possible place for EAP-MD5 accounts, because the protocol table also gives ODBC Yes. The answer is unchanged.
  - Same Asset Visibility URL.
- `22-pki-mfa-local-stores.en.md`:
  - **Protocol table.** Added the **ODBC** column (Yes for PAP/GTC, MS-CHAP/LEAP, CHAP/EAP-MD5; No for EAP-TLS) and renamed the token column "RADIUS token or RSA". The CHAP/EAP-MD5 exam trap and the key points were reworded so they no longer say "only the internal store has the password".
  - **Account Disable Policy.** Added that "disable after n days of inactivity" applies only to Internal Users with internal passwords, and the collection-filter warning.
  - **Identity source sequences.** The stop rule now cites both wordings: "first match" in Asset Visibility, "until the authentication succeeds" in Segmentation. Only the points the two chapters share are taught, and Cisco's three-to-four-store recommendation was added. The exam tip that relied on first match (wrong password in the first store) was replaced by one on the documented Advanced Search List option.
  - **RADIUS Token.** Added the **Message Authenticator Required On Response** row (BlastRADIUS), which is not enabled by default after an upgrade to 3.5.
  - Sources: Asset Visibility URL above; https://www.cisco.com/c/en/us/td/docs/security/ise/3-5/admin_guide/b_ise_admin_3_5/b_ISE_admin_segmentation.html
- `23-wireless-dot1x.en.md`:
  - **"Supplicant Stopped Responding" row.** The link to certificate trust was removed. The row now gives the generic causes from the Troubleshoot chapter: the supplicant is not set up for a full EAP conversation, the NAS does not relay EAP, or an EAP timeout is too short. https://www.cisco.com/c/en/us/td/docs/security/ise/3-5/admin_guide/b_ise_admin_3_5/b_ISE_admin_troubleshooting.html
  - **EAP-MD5.** "Never on wireless" (not found on any page) was replaced by its documented host-lookup use.
  - **PEAP Allow Password Change.** The "disabled by default because of Windows Server 2025" statement is a **3.5 patch 3** change: the release notes list it in the patch 3 table, and the base 3.5 release notes still require DC changes for Windows Server 2025. The chapter now says that.
  - **PEAP options.** Added Cisco's descriptions of Require Cryptobinding TLV and Allow PEAPv0 Only for Legacy Clients.
  - **Called-Station-ID.** The chapter no longer claims a default format. It cites the 9800 802.1X example and the `radius-server attribute wireless authentication call-station-id` command, which can change the format. Sources: Segmentation URL; https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/213919-configure-802-1x-authentication-on-catal.html; the 9800 17.15 RADIUS Call Station Identifier chapter.
- `quizzes/23-wireless-dot1x.yaml`:
  - **Q5 rewritten** (same id, objective, type and difficulty). The old answer rested on the patch-3 Windows Server 2025 default. The new question asks which setting lets legacy supplicants that do not follow PEAPv1 authenticate: Allow PEAPv0 Only for Legacy Clients, in Cisco's words. The bank uses PEAPv0 only as a distractor (sise-2b-macos-eap-fast-preferred).
  - **Q3**: the stem now states that WLC1 sends a Called-Station-ID that ends with the SSID, so the answer does not rest on an undocumented default.
  - **Q10**: the stem now states the observed name-to-local-VLAN behaviour, so the answer does not rest on the inference.
- `24-wired-ibns2-host-modes.en.md`:
  - **IBNS keywords.** Added the event, class and class-map keyword meanings in Cisco's CLI-help words, from tech note 207193 (match-first "Evaluate the first class", do-all, do-until-success, match-any and so on). https://www.cisco.com/c/en/us/support/docs/switches/catalyst-3750-x-series-switches/207193-Configure-IBNS-2-0-for-Single-Host-and-M.html
  - **Result types.** `authoritative`, `agent-not-found` and `aaa-timeout` are now presented as Cisco's examples use them, not as definitions.
  - **Interface template.** `switchport mode access` moved from the template to the interface, with the stateful switchover warning. https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/interface_templates.html
  - **MAC move.** Added that the legacy `authentication mac-move permit` has the opposite default (17.18 command reference).
  - **Multi-auth voice.** Cites both Cisco wordings: one voice device in the command reference, multiple clients in the 17.15 guide.
- `quizzes/24-wired-ibns2-host-modes.yaml`: the Q9 and Q10 stems now state the result types the answers need. In Q9, the 802.1X attempt ends with agent-not-found and MAB ends with aaa-timeout while ISE1 is down. In Q10, the stem gives the meanings of agent-not-found and authoritative. The answers are unchanged.
- `25-deployment-modes-mab.en.md`:
  - **Modes.** Checked against current cisco.com pages. The switch behaviour now cites the Catalyst 9300 IOS XE 17.15 guide: unauthorized state (802.1X/CDP/STP only), open1x with the port ACL, IBNS 2.0 open access by default and `access-session closed`. The three modes and the brownfield/greenfield progression now cite the current SD-Access design guide. The chapter says openly which details come only from the 2011 TrustSec 802.1X and MAB deployment guides. https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/configuring_ieee_802_1x_port_based_authentication.html, https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/configuring_identity_control_policies.html, https://www.cisco.com/c/en/us/td/docs/solutions/CVD/Campus/cisco-sda-design-guide.html
  - **User-Name format and 90-second defaults.** Both are now attributed to the MAB deployment guide.
  - **Service-Type for `mab eap`.** Now given as Framed, with the 1-vs-2 numbering conflict against RFC 2865 stated.
  - **MAB learning phase.** Added the "no timeout in the MAC learning phase" sentence and the critical-VLAN stale-address sentence (QZ-sise-25 remark; Q5 and Q10 rely on them). https://www.cisco.com/c/en/us/td/docs/solutions/Enterprise/Security/TrustSec_1-99/MAB/MAB_Dep_Guide.html
- `quizzes/25-deployment-modes-mab.yaml`:
  - Q1 stem and explanation now name the MAB deployment guide as the source of the default format.
  - Q3 and Q6 now cite the 17.15 802.1X chapter instead of the 2011 MAB guide.
  - Q7 now quotes the MAB guide's best practice: no dynamic VLANs for MAB endpoints in open access.

Chapter 00 and quizzes 11, 12 and 22 needed no change. Quizzes 11 and 12 do not depend on MnT promotion, OpenShift or the reimage rule.

## Not confirmed / left as is

- **Low-impact and closed modes have no single current definition page.** No current cisco.com page defines all three modes in one place. The Catalyst Center authentication-template page was not reachable (the URL guessed returned 404), and community.cisco.com is not an accepted host. The chapter now rests on the 17.15 guide, the SD-Access design guide and the 2011 guides, and says so.
- **Chapter 25 details from the 2011 guides only.** The User-Name lowercase format, the 30 s / 2 timer defaults and "no VLAN on open ports" are stated only in those guides. They are attributed in the chapter. The quiz items that use them name the guide.
- **Chapter 23, quiz Q10.** Option a's explanation, "the VLAN must exist on the controller", is stated by tech note 217043 for a VLAN ID only.
- **Chapter 12, Extra Small VM.** The chapter already gives both Cisco positions (PSN only vs ISELite) and was left as is.
- **Chapter 21, Join Point Prioritization.** It is a 3.3 patch 4 / 3.4 patch 1 feature, so it is in the 3.5 base release. It is kept.
- **Chapter 22, Duo.** The native integration is from 3.3 patch 1, which is in the 3.5 base release. It is kept.
- **Factory files.** `factory/profiles/sise.md` has no outdated trap in this scope and was not edited.
- **Possible bank issue, not edited.** The bank fixer (FIX-sise-bank-architecture) removed "L2 adjacency highly recommended" and "no hard limit on PSNs in a node group" from sise-1a-node-group-statements as unconfirmed. Both sentences are in the ISE 3.5 Deployment chapter ("L2 adjacency is highly recommended"; "There is no hard limit on the number of PSNs that you can have in a node group cluster"). This only matters to the bank, which is out of scope here.
