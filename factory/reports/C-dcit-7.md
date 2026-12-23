# C-dcit-7: DCIT chapters 44, 51, 52, 53

## Result

| Chapter | Objectives | Words |
| --- | --- | --- |
| `44-intersight-automation.en.md` | 4.2.7 | 2184 |
| `51-nxos-aci-mds-upgrades.en.md` | 5.1.1 | 2174 |
| `52-nexus-dashboard-intersight.en.md` | 5.2.1, 5.2.2 | 2122 |
| `53-aaa-rbac-aci-security-domains.en.md` | 5.3.2, 5.4.1 | 2141 |

Check: `npx tsx factory/check-cert.ts dcit 44-… 51-… 52-… 53-…` → referential OK, 0 course problems (0 in all chapters). English only, no `.fr.md`. The chapters stay in draft.

## Rule slips

1. Two www.cisco.com fetches (the upgrade guide pages "Verifying whether the switch upgrade is paused" and "Verifying cluster convergence") were sent in the same message.
2. The www.cisco.com fetch of tech note 220345 was sent together with a developer.cisco.com fetch.

All the other www.cisco.com fetches were alone in their message. No git command, no sub-agent, no refused page opened by another way.

## Sources

Pages of www.cisco.com were read through WebFetch, which returns extracts, not the full page.

- NX-OS 10.6(x): Troubleshooting Guide (installations, upgrades and reboots); Software Upgrade and Downgrade Guide (guidelines, upgrade procedure); Security Configuration Guide (AAA, TACACS+, user accounts and RBAC).
- MDS: Software Upgrade and Downgrade Guide 9.x; tech note 118952 (nondisruptive upgrade).
- ACI: APIC Installation and ACI Upgrade and Downgrade Guide (checklists, pre-upgrade validation, troubleshooting failures); tech note 213618 (old, APIC 2.0); tech note 225717 (remote access problems); Security Configuration Guide 6.2(x) (user access, restricted domains).
- Text of the ACI pre-upgrade validation script, https://datacenter.github.io/ACI-Pre-Upgrade-Validation-Script/validations/ : the upgrade guide points to the script. This host isn't in the accepted reference hosts, so the chapters don't link to it; don't use it as a question reference.
- Nexus Dashboard 4.3.1 articles: troubleshooting, inventory, ACI fabrics, Intersight; white paper "Getting ACI ready for Nexus Dashboard".
- Intersight help (intersight.com/help/saas): troubleshooting, device connector, claim targets, system requirements, targets, servers, workflow designer, monitoring workflows, rollback, settings, RBAC. API documentation (intersight.com/apidocs/introduction): error, security, faq, overview. Tech note 220345.
- docs.ansible.com, collection `cisco.intersight`; registry.terraform.io, provider `CiscoDevNet/intersight`.
- DCCOR 18, 34, 44, 51 and DCACI 52, 54, 55 of this repository, for facts already checked there (AV pair format, `fallback` domain, impact table, EPLD, SMU, guest shell).

No page contained an instruction addressed to an AI.

## Access

- developer.cisco.com: time-outs with curl and with two WebFetch calls; later answers were truncated.
- community.cisco.com appeared in search results only; not opened, not used.

## Doubts

1. **Intersight 401 and 403 (ch. 44).** Their exact definition comes from search extracts of developer.cisco.com, not from a page read in full. The page read gives the 404 body and 429. "Expired or disabled key" is written as "refused", without a code, because no page gives the code.
2. **Clock tolerance (ch. 44).** Intersight asks for a synchronized clock; no Cisco page read gives the limit. The case uses 97 minutes. Don't ask for a number.
3. **Write refused on the APIC (ch. 53).** The security guide says HTTP 401; tech note 225717 says 403 for a user without a security domain. The chapter gives both. No question should depend on the code.
4. **AV pair with a domain that doesn't exist (ch. 53).** The tech note describes a login without visible tenants, DCACI 54 a refusal (with No Login). The chapter avoids this case.
5. **NX-OS `test aaa group` (ch. 53).** The 10.6 guide shows no output. The chapter says only "Fails"; the wrong-key row gives no message.
6. **Failure in the middle of an MDS upgrade.** `show install all status` is available on MDS after the reboot into the new image, and at any time from another session on Nexus 9000.
7. **LACP fast rate and VRRP during ISSU (ch. 51).** The guide says "not supported" and shows the VRRP error message; it doesn't describe the effect on traffic.
8. **STP conditions of an ISSU** were seen in a search extract only: not in the chapter.
9. **MDS EPLD syntax** differs between Cisco pages: not in the chapter.
10. **Downgrade across APIC 6.2(1)**: the script text says that it isn't possible. DCACI 55 says "downgrades follow the same order" without this limit: to check at its next review.
11. **Nexus Dashboard statuses.** The inventory page writes both "Switch Key Mismatch" and "SSH Host Key Mismatch"; the chapter uses the second. The connectivity states of an ACI fabric aren't listed, so the chapter describes them in prose.
12. **Intersight Unreachable (ch. 52).** Cisco only says "invalid network configurations". The link with the proxy in the worked case comes from the table of settings, not from the message.
13. **SSH host key case (ch. 52).** The page quotes a cleared key and a reload; the replaced switch is my example.

## Exhibits

- Quoted from documents, with changed names, addresses and dates: 404 body, workflow log, impact table, `0x401E0066` and `cfs` messages, F0467 fault, APIC log lines, AAA messages.
- Built for the course: tables of settings and test results, the NX-OS TACACS+ configuration. The `show cfs lock` finding is in prose.

## For the question writers

- Chapter 44: 401 / 403 / 404 / 429; profile created without `action`; Inconsistency Reason; vNIC VLANs on one uplink.
- Chapter 51: moment of the failure; "default upgrade is not hitless" or "Incompatible image for ISSU"; F0467 on an APIC port; pending CFS lock.
- Chapter 52: discovery statuses; Out-of-Sync; Re-register Fabric; Not Claimed or Intersight Unreachable; Read-only access mode.
- Chapter 53: reject or unreachable; missing `use-vrf`; slash missing in `shell:domains`; tenant without tag.
