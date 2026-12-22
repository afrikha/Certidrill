# FIX-dcnauto-bank-programmability — correction pass, bank domain `programmability`

Date: 2026-12-22. All 171 questions (`dcnauto-3a` to `dcnauto-3d`) were read. 13 were changed in their text, 71 only in the title of a reference; the others are unchanged. Ids, objectives, types, difficulty, answer letters and `status: draft` are unchanged.

Checks: `content:validate -- --cert dcnauto`: 0 problem(s), 0 warning(s). `shuffle` is used in no question of this domain, so nothing had to move out of `body`. No explanation describes how somebody tested a behavior.

Method: WebFetch, never more than one www.cisco.com page per message, no refusal. **Rule not followed once:** the message that opened the rollback chapter also contained a call to www.rfc-editor.org. It answers with summaries and short quotes, not the raw page. No page contained instructions addressed to an AI.

## Changed questions

- `dcnauto-3d-nx-use-vrf`: the stem now states that the web server listens only in the VRF named by the command. The 10.6(x) guide still attaches "NGINX listens on only one VRF" to release 7.0(3)I2(1) and says nothing about later releases; the command and its values are confirmed. https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/programmability/cisco-nexus-9000-series-nx-os-programmability-guide-106x/m-nx-api-cli.html (same text in `m-n9k-nx-api-cli-101x.html`)
- `dcnauto-3c-nd-role-template-author`: role names of Nexus Dashboard 4.1 and later (Observer, Fabric Administrator, Designer), with the former names in the options. The template article still uses the former names; the users article gives the mapping. https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/managing-template-library-lan.html and https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/configuring-users-and-security.html (added)
- `dcnauto-3c-nd-double-delete`: the pending removal is now shown in the stem. The article says that a TEMPLATE_CLI policy is removed "directly" at the first deletion, so the stem had to say that nothing was deployed yet. The rule of the second deletion is confirmed. https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/working-with-configuration-policies-for-lan-ipfm-fabrics.html
- `dcnauto-3c-nd-italic-policy`: the link between the policy and the settings of the interface is now a fact of the stem. The article confirms only that policies in italics cannot be edited. Same source.
- `dcnauto-3a-poap-misspelled-option`: the check of the option names, known only from the reference script, is now in the stem; the question asks for the cause. New wrong options, based on documented options. https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/fundamentals/cisco-nexus-9000-series-nx-os-fundamentals-configuration-guide-release-106x/m-using-poap.html
- `dcnauto-3a-poap-port-channels`: explanation limited to what the guide says (all links are activated; LACP on the vPC links; `no lacp suspend-individual`). Same source.
- `dcnauto-3a-poap-user-class`: use of the option by the server now sourced. https://www.rfc-editor.org/rfc/rfc3004 (added)
- `dcnauto-3a-poap-vrf-hard-coded`: explanation of option d attributes the variable to the reference script. `POAP_VRF` is confirmed. https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/fundamentals/cisco-nexus-9000-series-nx-os-fundamentals-configuration-guide-release-106x/m-using-poap.html
- `dcnauto-3a-nc-two-day-observation`: a checkpoint stays after a reload, unless `write erase` came before. The rollback chapter replaces RFC 6241 as second reference. https://www.cisco.com/c/en/us/td/docs/switches/datacenter/nexus9000/sw/106x/config-guides/sys-mgmt/cisco-nexus-9000-series-nx-os-system-management-configuration-guide-release-106x/m-configuring-rollback.html
- `dcnauto-3a-nc-two-locks`: the guide does not say that the candidate is shared; the explanation now uses the rule of RFC 6241, section 8.3, which replaces the guide as second reference. https://www.rfc-editor.org/rfc/rfc6241
- `dcnauto-3b-vsh-mode-lost`: "each `vsh -c` is a session" is not a sentence of the guide, so it is now in the stem, and the question asks for the correction. https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/programmability/cisco-nexus-9000-series-nx-os-programmability-guide-106x/m-bash.html
- `dcnauto-3b-ord-patch-activate`: the file (`<patch>.rpm`, in the `--add` step only) and the package (`<patch>`) are now distinguished. Same source.
- `dcnauto-3c-py-volatile-reload`: the explanation relies on the loss of the file given in the stem. https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/programmability/cisco-nexus-9000-series-nx-os-programmability-guide-106x/m-python-api.html
- Reference titles completed with the full page title: Programmability Guide chapters NETCONF Agent, Shells and Scripting, Kernel Stack, Guest Shell, Python API and NX-API CLI; Nexus Dashboard articles on the template library and on configuration policies. The full titles were seen in search results, except for NETCONF Agent 10.6(x) (seen for 10.4(x) and 10.5(x)) and the second NX-API CLI page, which follow the pattern of the guide. Files with only this change (prefix `dcnauto-`): `3a-nc-accounting-log`, `3a-nc-cancel-from-new-session`, `3a-nc-candidate-then-running`, `3a-nc-checkpoint-dispatch`, `3a-nc-cli-rpc-separator`, `3a-nc-commit-awaits-approval`, `3a-nc-dd-native-paths`, `3a-nc-dd-situation-call`, `3a-nc-default-target`, `3a-nc-drift-function-output`, `3a-nc-fleet-run-design`, `3a-nc-get-config-no-filter`, `3a-nc-idle-session-polling`, `3a-nc-lab-script-to-production`, `3a-nc-legacy-port-22`, `3a-nc-lock-denied-handling`, `3a-nc-oper-state-none`, `3a-nc-order-running-with-checkpoint`, `3a-nc-payload-three-operations`, `3a-nc-port-830-closed`, `3a-nc-port-key-format`, `3a-nc-replace-runtime-defaults`, `3a-nc-sibling-match-or`, `3a-nc-subscription-review`, `3a-nc-too-many-objects`, `3a-nc-vlan-name-filter`, `3b-awk-down-ports`, `3b-bootflash-sync-standby`, `3b-curl-management-vrf`, `3b-dd-linux-names`, `3b-dd-need-tool`, `3b-diff-header-time`, `3b-idle-shell-tmout`, `3b-iptables-wrong-namespace`, `3b-link-state-lower-up`, `3b-loop-last-line`, `3b-multi-consent-token`, `3b-multi-iptables-persist`, `3b-multi-protected-rpms`, `3b-multi-review-design`, `3b-run-script-from-nxos`, `3b-service-off-level3`, `3b-stop-respawned-service`, `3b-sudo-ask-password`, `3b-sudo-redirect-denied`, `3b-tcpdump-transit`, `3d-nt-assign-wrong-type`, `3d-nt-base-inputs`, `3d-nt-dd-properties`, `3d-nt-dd-value-type`, `3d-nt-evalscript-condition`, `3d-nt-evalscript`, `3d-nt-from-jinja`, `3d-nt-imports-substitute`, `3d-nt-ip-with-mask`, `3d-nt-last-cmd-else`, `3d-nt-loop-item`, `3d-nt-multi-iterative-types`, `3d-nt-multi-python-content`, `3d-nt-multi-required-properties`, `3d-nt-multi-two-faults`, `3d-nt-ord-create`, `3d-nt-platform-filter`, `3d-nt-read-rendered`, `3d-nt-regular-expression`, `3d-nt-report-content-type`, `3d-nt-struct-array`, `3d-nt-struct-member`, `3d-nt-subtype-ethernet`, `3d-nt-type-port-range`, `3d-nt-vlan-limits`.

## Doubts settled without a change

- `nt-assign-wrong-type`: "If there is a mismatch, the value is not assigned." https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/managing-template-library-lan.html
- `nt-last-cmd-else`: the `else` rule is stated for this case. Same source.
- `poap-location-file-name`: the guide gives `conf_remote-switch_Eth1_8.cfg` as its example. https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/fundamentals/cisco-nexus-9000-series-nx-os-fundamentals-configuration-guide-release-106x/m-using-poap.html
- `nd-group-different-values`: a group applies the same template and shared field values. Configuration policies article.
- `nd-out-of-band-change`, `nd-in-sync-extra-feature`, `nd-leading-spaces-diff`, `nd-mu-strict-compliance`: confirmed. https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/configuration-compliance.html
- 3.1.1, limits and differences of the NETCONF agent (OR rule, 250,000 objects, `replace`, same property, no replay, 5 minutes): confirmed. https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/programmability/cisco-nexus-9000-series-nx-os-programmability-guide-106x/m-netconf-agent.html
- `py-not-from-bash`, consent token, protected RPMs, `kill`: confirmed. https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/programmability/cisco-nexus-9000-series-nx-os-programmability-guide-106x/m-bash.html

No near-duplicate had to be rewritten, and no two questions contradict each other.

## Not confirmed / left as is

- `nc-dd-*`, `nc-vlan-name-filter` and other paths of the native model: the YANG files were not opened again.
- `sudo vsh -c "..."` is kept; the guide writes `sudo bash -c 'vsh -c "..."'`. No answer depends on the form.
- More than 10 show commands: the guide says both "ignored" and error 413. `nx-dd-error-correction` starts from the error.
- PUT with DME: the guide names one platform, N9K-92348GC-X. The stems say that the switch supports the operation.
- `py-single-row-object`: no Cisco sentence on a single `ROW_`; the data is in the exhibit.
- Not reread in this pass: Developer Sandbox, Kernel Stack, Guest Shell and the DNS tech note.

## Chapter to complete / correct

- `35-nexus-dashboard-templates-policies`, "The `network-operator` role can only view templates; `network-stager` can create and edit them": give the current names, Observer and Designer. https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/configuring-users-and-security.html
- `37-nx-api`, "It listens in **one** VRF only.": the guide says this of release 7.0(3)I2(1). https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/programmability/cisco-nexus-9000-series-nx-os-programmability-guide-106x/m-nx-api-cli.html
- `32-poap`: the additions asked in `Q-dcnauto-3a.md` and `QZ-dcnauto-32-poap.md` are confirmed for the console lockout and the `X-Vendor-*` headers. https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/fundamentals/cisco-nexus-9000-series-nx-os-fundamentals-configuration-guide-release-106x/m-using-poap.html
