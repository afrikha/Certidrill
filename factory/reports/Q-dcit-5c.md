# Q-dcit-5c: 41 questions, DCIT, domain `operations` (compute security, storage security)

Files: `content/dcit/questions/operations/dcit-5c-*.yaml`. `CERT=dcit npx tsx factory/validate.ts --prefix dcit-5c-`: 41 files, 0 problem.

| Objective | 5.5.1 | 5.5.2 | 5.6.1 | 5.6.2 | 5.6.3 |
|---|---|---|---|---|---|
| Questions | 9 | 9 | 7 | 8 | 8 |

- Types: single 30, multi 7, dragdrop 3, ordering 1. Difficulty: 10 easy, 21 medium, 10 hard. 22 questions have an exhibit (15 lines at most).
- Right answers of the `single` questions: a 8, b 8, c 7, d 7. The right answer is the longest option (ties included) in 10 of 30.

## Rules not respected

Two messages with a www.cisco.com fetch contained something else:

1. The fetch of the UCS Manager "Remote Authentication" chapter was sent with a local shell command.
2. The second part of the MDS AAA chapter and the MDS port security chapter were fetched in the same message.

Seen each time just after; the later www.cisco.com fetches were alone. No effect on the facts. No git command, no sub-agent, no refusal (401, 403, 429), no instruction addressed to an AI seen, no page saved in the repository.

## Sources read on 2026-12-23

- www.cisco.com (WebFetch: extracts, not full text): UCS Manager 6.0 administration guide (role-based access, remote authentication, communication services), UCS Manager 6.0 storage guide (SED security policies), UCSM LDAP troubleshooting guide (200092), Intersight organizations note (222719), KMIP on standalone rack servers (216517), MDS 9.x security guide (users and roles, external AAA, port security, fabric binding). A first, guessed address of note 200092 answered 404.
- The full text of the MDS chapters and of three UCS Manager chapters (access, remote authentication, communication services) was also read in the copies that the agent of Q-dccor-5b and Q-dccor-5c left in the scratch folders on 2026-12-15. The wording of the exhibits comes from there.
- intersight.com help pages, built with JavaScript, opened with a local headless browser: secure self-encrypting drives, configuration sharing, managing roles, RBAC, server policies.

## Doubts

- All values in the exhibits are invented. The layouts of the CLI outputs are those of the guides, without the dashed lines in some of them. Event tables and finding tables are prose, not outputs.
- `ucsm-primary-group`: the guide says that **Use Primary Group** lets UCS Manager verify the primary group. That Active Directory leaves this group out of `memberOf` is given in the stem.
- `ucsm-49th-role`: the guide says that roles after the first 48 are inactive with a fault. The read-only effect is a fact of the stem.
- `ucsm-test-server-filter`: the note says only that the test of one server "can fail if there is no filter". The guide says that the filter is required on the provider or as a default.
- `ucsm-move-drives-lun`: the guide gives the rule (security details only, no LUN) and no symptom. The question asks for the guideline.
- `ucsm-scrub-raid`, `imm-trimode-unlock`: the behavior of the controller is stated in the stem, because it depends on the model.
- `ucsm-keyring-cluster-name`: the guide asks for a new certificate after a change of the cluster name. The rejection by a monitoring tool is a fact of the stem.
- `mds-authz-disables-rbac`: the guide says that command authorization disables RBAC. That the VSAN policy goes with it is a reading, supported by the stem (the change in VSAN 50 works). The guide prints this output with `local`; the exhibit has a group in its place.
- `mds-tacacs-tls-trustpoint`: CFS doesn't distribute trust points (guide). The state "no TLS session" is described in prose.
- `fb-or-port-security`: the guide prints the counters of fabric binding without defining them. The violation of port security is enough to decide.
- `fb-second-switch-list`: the active lists of MDS-1 and MDS-2 differ for a while. The guide doesn't say what EFMD does with this difference, so the stem gives the state of both ISLs.
- `ps-activation-two-blocks`: the first rejection case of the guide ("missing or conflicting entries exist in the configuration database but not in the active database") is badly worded. No option depends on it.
- Not asked, because the pages contradict each other or are silent: fallback of UCS Manager when all servers are down, limit of the user name length, order of the MDS role rules, reason `Database mismatch`, state of an MDS interface after a refusal.

## Overlaps to check in the correction pass

- `mds-test-authorization` and `dcit-5b-aaa-test-authz-console`: same command, other decision.
- `fb-two-violations` and `dccor-5c-fb-domain-mismatch`; `fb-second-switch-list` and `dccor-5c-fb-no-cfs`; `ps-copy-lock` and `dccor-5c-ps-cfs-pending-activation`: same rule, other symptom.
- `ps-moved-server` and the worked case of chapter 56 (port security): there a new pWWN on a reserved port, here a known pWWN on a free port.
- Batch 5b (48 files present at the end of this task) covers port security and AAA on Nexus and APIC, not on MDS or UCS: no other overlap seen from its file names, its AAA and port security stems and a keyword search. Batch 5a was still being written and wasn't compared.

## Chapter to complete / correct

- `55-compute-security`, section `ucsm-aaa-symptoms`, "Write access needs both.": add that a user without a locale, or with a locale that contains no organization, isn't restricted. Also missing and used by questions: 48 roles at most, the next ones are inactive with a fault (https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Admin-Management/6-0/b_cisco_ucs_admin_mgmt_guide_6_0/m-role-based-access-configuration.html); **Use Primary Group**, a filter on each LDAP provider, a bind account whose password doesn't expire (https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Admin-Management/6-0/b_cisco_ucs_admin_mgmt_guide_6_0/m-remote-authentication.html).
- `55-compute-security`, section `intersight-rbac`, missing: read access to the source organization (partial access, https://intersight.com/help/saas/resources/config_sharing_across_orgs); an organization converted to shared loses its resource groups by default, and the role of a user with an API key can't be changed (https://intersight.com/help/saas/resources/Managing_Roles_and_Privileges).
- `55-compute-security`, section `key-symptoms`, row "HTTPS certificate of the default key ring has expired": add the change of the cluster name, and the alarms 30 and 15 days before the expiry date from 6.0(3) (https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Admin-Management/6-0/b_cisco_ucs_admin_mgmt_guide_6_0/m-ucs-manager-communication-services.html). Also missing: security that survives a scrub, prerequisites of **Disable Security**, first association without LUN (https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Storage-Mgmt/6-0/b_ucsm_gui_storage_management_guide_6_0/m-sed-security-policies.html); **Secure JBOD Disk Slot** in the Storage policy (https://intersight.com/help/saas/resources/Secure_Self_Encrypting_Drives).
- `55-compute-security`, section `locked-drive-case`, "On the controller, choose **Unlock Disks** and enter the passphrase of server 3, not that of server 5.": add that Trimode M1 24G controllers don't support this unlock on another server; a secure erase on the original server comes first (https://intersight.com/help/saas/resources/server_policies).
- `56-storage-security-fabric-binding`, section `mds-aaa-symptoms`, missing: an account without a local password, `terminal verify-only` and `test aaa authorization`, the largest timeout kept by a merge, trust points not distributed by CFS (https://www.cisco.com/c/en/us/td/docs/dcn/mds9000/sw/9x/configuration/security/cisco-mds-9000-nx-os-security-configuration-guide-9x/configuring_security_features_on_external_aaa_server.html).
- `56-storage-security-fabric-binding`, section `port-security-symptoms`, missing: activation and end of learning in one commit log the learned devices out; a shutdown deletes the learned entries of the port while learning is on; `port-security database copy` locks the VSAN when distribution is on (https://www.cisco.com/c/en/us/td/docs/dcn/mds9000/sw/9x/configuration/security/cisco-mds-9000-nx-os-security-configuration-guide-9x/configuring_port_security.html).
- `56-storage-security-fabric-binding`, section `fabric-binding-symptoms`, missing: `fabric-binding database copy` goes from active to configuration and overwrites new entries, `fabric-binding database diff active vsan 10`, saving after an activation (https://www.cisco.com/c/en/us/td/docs/dcn/mds9000/sw/9x/configuration/security/cisco-mds-9000-nx-os-security-configuration-guide-9x/configuring_fabric_binding.html).
