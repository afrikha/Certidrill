# FIX-dcit-bank-operations: correction pass, DCIT question bank, domain `operations`

Date: 2026-12-23. All 137 questions read (`dcit-5a-` 48, `dcit-5b-` 48, `dcit-5c-` 41). 23 files changed: 16 in their content, 7 only in a reference title. Ids, objectives, types, difficulty, answers and `status: draft` unchanged.

Checks: `CERT=dcit npx tsx factory/validate.ts --prefix dcit-5a-`, `5b-`, `5c-`: 0 problem. `npm run -s content:validate -- --cert dcit`: 0 problem, 0 warning. Right answer = longest option (ties included) in 26 of 100 `single` questions.

**Rule slip**: one www.cisco.com fetch (MACsec chapter) was sent in the same message as a useless local command (`echo`). The others were alone. No effect on the facts. No git, no sub-agent, no refused page, no page instruction addressed to an AI seen in the extracts.

Base addresses: **N9K** = https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/ ; **SEC** = N9K + configuration/security/cisco-nexus-9000-series-nx-os-security-configuration-guide-release-106x/ ; **MDS** = https://www.cisco.com/c/en/us/td/docs/dcn/mds9000/sw/9x/configuration/security/cisco-mds-9000-nx-os-security-configuration-guide-9x/ ; **ACI** = https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/all/apic-installation-aci-upgrade-downgrade/Cisco-APIC-Installation-ACI-Upgrade-Downgrade-Guide/ ; **ND** = https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/ ; **NOTE** = https://www.cisco.com/c/en/us/support/docs/cloud-systems-management/application-policy-infrastructure-controller-apic/225717-troubleshoot-remote-access-problems-in.html

## Changed files

- `dcit-5a-up-nx-epld-secure-boot-skip`: the separate EPLD image no longer exists since 10.5(3)F, it is bundled in the NX-OS image: option b corrected. Start release 10.6(2)F in place of 10.5(4)M, because the rule applies from 10.6(1)F. EPLD release notes added as reference. N9K + epld/nxos-n9k-epld-1064M.html
- `dcit-5a-up-nx-order-loader-recovery`: the recovery mode could also be set before the addresses; the stem now says that the network settings come first (order of the guide). N9K + configuration/troubleshooting/cisco-nexus-9000-series-nx-os-troubleshooting-guide-106x/m-troubleshooting-installations-upgrades-and-reboots.html
- `dcit-5a-up-aci-contracts-after-reboot`: the contract of application B is also correct (stem); explanation in the terms of the guide (a different set of contracts may deploy after a reboot or upgrade). ACI + m-pre-upgrade-checklists.html
- `dcit-5a-nd-aaa-snmpv3-attributes`: the link between the missing attribute and the status was a deduction. The exhibit now shows the mismatch: discovery with SHA, SNMPv3 user of the switch with MD5 (the default of the page). Full title. ND + working-with-inventory-lan-ipfm.html
- `dcit-5a-nd-rma-other-model`: explanation reduced to what the page says (same model, warning about a mismatch). Full title. Same page.
- `dcit-5a-is-certificate-expired-causes`, `dcit-5a-is-order-claim-behind-proxy`: the value of 10 minutes for the claim code isn't on the cited pages; replaced by a limited validity. https://intersight.com/help/saas/resources/configuring_device_connector (text saved the same day by another agent, not opened again)
- `dcit-5a-fp-swapped-server-cables`: the two ports were shut down after the denied logins: now a fact of the stem. MDS + configuring_port_security.html
- `dcit-5b-aaa-quiet-mode-acl`: command line removed from the exhibit, because the guide prints this output under two names (`show login`, `show system login`). SEC + m-configuring-aaa.html
- `dcit-5b-dd-fhs-traces`, `dcit-5b-dai-src-mac-responses`: no sentence of the guide defines the counter `DHCP Drops`; the finding and the explanation no longer use it. SEC + m-configuring-dai.html
- `dcit-5b-macsec-lldp-must-secure`: explanation completed: command of the MACsec policy, from 10.5(3)F. SEC + m-configuring-macsec.html
- `dcit-5b-radius-silent-timeout`: the note places the timeout counter on a leaf, not on the APIC: replaced by the documented symptom (timeout, no answer). The reject for an unknown user is now a fact of the stem. NOTE
- `dcit-5b-local-user-readpriv`: "create EPGs, and nothing more" contradicted the role `tenant-admin` with Write, which gives more; the requirement is now to configure these tenants and nothing outside them. NOTE
- `dcit-5c-mds-authz-disables-rbac`: the stem adds that the TACACS+ server permitted the commands, so the answer no longer rests on a reading. MDS + configuring_security_features_on_external_aaa_server.html
- `dcit-5c-ps-not-zoning`: option d depended on the state of the port after a refusal; it now uses the counter of denied logins of `show port-security statistics`. MDS + configuring_port_security.html
- Reference title only: `dcit-5a-nd-dd-discovery-status`, `dcit-5a-nd-out-of-sync-cli-shutdown` (ND + working-with-inventory-lan-ipfm.html); `dcit-5a-nd-api-server-down-data-network`, `dcit-5a-nd-member-cluster-redeployed` (ND + troubleshooting.html).
- Reference title only: `dcit-5a-up-mds-cardclient-message`, `dcit-5a-up-mds-standby-600-seconds`, `dcit-5a-up-mds-two-preconditions`. https://www.cisco.com/c/en/us/td/docs/dcn/mds9000/sw/9x/upgrade/cisco-mds-9000-software-upgrade-downgrade-guide-9x/upgrading-mds-nxos-release-9x.html

## Notes of `factory/cisco13-pipeline.md` that concern DCIT

- **F0467 (chapter 17)**: `dcit-5a-up-aci-dd-fault-consequence` uses it only for a port that leads to an APIC. The upgrade guide settles this case: the policy is denied, then can be deployed when the link of the APIC flaps, and the APIC can't rejoin. No question of the domain asks whether the VLAN of another port is deployed.
- **401 and 403 (chapters 44 and 53)**: no question of the domain shows or uses these codes.
- **MDS command authorization (run Q-dcit-5c)**: settled. "Command authorization disables user role-based authorization control (RBAC), including the default roles", and the roles chapter gives the VSAN policy as a part of the role.
- **Two stems with an incomplete rule (run Q-dcit-5a)**: the two questions corrected above (contracts after a reboot, SNMPv3 attributes).
- **Answers on one sentence (run Q-dcit-5b)**: `aaa-server-dead-alive` and `rbac-rule-cli-navigation` reread, explicit sentences (below).
- **DAI log message, state of an MDS interface after a refusal (run C-dcit-8)**: no question depends on them any more.
- The other DCIT notes (chapters 15, 33, 41, vPC timers) concern other domains.

## Doubts of the Q- reports settled without a change

- `aaa-server-dead-alive`: the guide says it in full: to avoid a server marked DEAD and ALIVE periodically, it must always answer the test request. SEC + m-configuring-tacacs.html
- `up-nx-smu-four-tries`, `up-nx-macsec-issu-findings`, `up-nx-reserved-vlan-issu`, `up-nx-9800-older-release-image`, `up-aci-modular-spines-image`, `up-aci-queued-scheduler-events`, `up-nx-standby-boot-failed`: reread, confirmed.
- `up-mds-two-preconditions`, `up-mds-standby-600-seconds`, `up-mds-cardclient-message`: reread, confirmed. The FSPF timers must have their default values, otherwise the service ends the upgrade (also the doubt of QZ-dcit-51).
- `macsec-lifetime-utc`: the time zone can be local or UTC, UTC by default. The stem gives no time zone. 22:00 at UTC-5 = 03:00 UTC the next day: recomputed.
- `ps-mac-move`, `ps-vpc-primary-decides`, `ps-vlan-maximum`: reread, confirmed.
- `rbac-rule-cli-navigation`, `ops-role-monitoring`: the page says both in explicit sentences.
- `ps-consolidated-commit`, `ps-pending-diff`, `ps-copy-lock`, `ps-learned-after-shut`, `ps-activation-two-blocks`, `fp-merge-learning-state`: reread in the port security chapter, confirmed.
- `fb-copy-overwrite`, `fb-force-outage`, `fb-status-inactive`, `fb-second-switch-list`: reread in the fabric binding chapter, confirmed.
- `mds-merge-timeout`, `mds-tacacs-tls-trustpoint`: reread, confirmed.
- `ucsm-primary-group`, `ucsm-test-server-filter`, `ucsm-move-drives-lun`, `ucsm-disable-security`, `ucsm-unlock-relock`, `ucsm-scrub-raid`: reread in the UCS Manager 6.0 guides, confirmed.

## Close pairs compared, all kept

- `fp-replaced-chassis-both-features` and `fb-second-switch-list`: a replaced sWWN in both features; a switch missing in one list.
- `fp-swapped-server-cables` and `ps-moved-server`: what to do; why the login is denied.
- `fp-unknown-host-learned` and `ps-any-wwn`: accepted by learning, accepted by a wildcard. Each exhibit gives the reason.
- `ps-consolidated-commit` and `ps-pending-diff`: same rule, opposite aims (learn the servers; learn nothing). Each stem gives the aim.
- `macsec-plan-unsupported` and `macsec-portchannel-member`: the first rejects the port channel, the second finds the member without a session.
- `aaa-test-authz-console` and `mds-test-authorization`: default method against console method; choice of the test commands.
- With DCCOR and DCACI, the eight pairs named in the reports: other evidence or other question, no contradiction. `macsec-restore-traffic` and `dccor-5a-macsec-security-policy` have opposite answers, and each stem gives the requirement.

## Not confirmed / left as is

- `macsec-no-mkpdu-received`: extract of an output. No page says how a wrong key ID is counted; the stem says that all the failure counters are at zero.
- `switch-ssh-not-admin`: the AV pair page also gives `shell:domains=all//admin` for a read-only access. The answer (role admin in the domain all) is right in both cases.
- `ldap-map-no-match`: the note says that an unmatched user has no role; the stem gives the effect of the default role.
- `ucsm-49th-role`, `ucsm-keyring-cluster-name` and the Intersight questions of batch 5c: pages not opened again; the uncertain facts are in the stems.
- Tables of findings and values are made for the questions, not captures.

## Priority for the human review

- `dcit-5a-nd-aaa-snmpv3-attributes`: the page gives the MD5 default and the attribute, but doesn't link them to the status in one sentence; the exhibit gives the mismatch.
- `dcit-5a-up-aci-contracts-after-reboot`: the guide describes the services that stop working. An application that starts to work is the other side of the same sentence.
- `dcit-5b-ldap-map-no-match`: the log lines are described in prose from one support note.

## Chapter to complete / correct

- `52-nexus-dashboard-intersight`, section "NX-OS fabrics: discovery status": add that a switch creates the SNMPv3 user of a remote AAA account with MD5 by default, and that `snmpv3:auth=SHA priv=AES-128` changes it. The page has two names for the key problem: "SSH Host Key Mismatch" in the section on keys, "Switch Key Mismatch" (RMA in progress) in the table of statuses. ND + working-with-inventory-lan-ipfm.html
- `54-first-hop-security-macsec`: the counter `DHCP Drops` is only in sample outputs, without a definition: the text must not present it as defined. SEC + m-configuring-dai.html
- `52-nexus-dashboard-intersight`, "It changes every 10 minutes": source found by the DCCOR bank, https://www.cisco.com/c/en/us/products/collateral/cloud-systems-management/intersight/compute-intersight-hardening-guide-wp.html (not opened in this pass).
