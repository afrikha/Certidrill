# Q-dcid-4b: questions, dcid, domain `automation`, objectives 4.1.5, 4.1.6, 4.2.1, 4.2.2 (2026-12-23)

42 standalone questions in `content/dcid/questions/automation/`, prefix `dcid-4b-`, English only, `status: draft`.

- Per objective: 4.1.5 9, 4.1.6 10, 4.2.1 13, 4.2.2 10.
- Types: single 31, multi 7, dragdrop 3, ordering 1 (as asked).
- Difficulty: easy 11, medium 20, hard 11 (26 / 48 / 26 %).
- Correct option of the singles: a 6, b 8, c 10, d 7. It is the longest option in 5 of the 31 singles.
- 17 questions have an exhibit (40 %, a little above the third asked).
- Checks: `CERT=dcid npx tsx factory/validate.ts --prefix dcid-4b-` gives 42 files, 0 problem(s). `content:validate` with the same prefix: 0 problem(s), 0 warning(s).
- Overlap: compared with the 25 files of batch 4a present at the end (4.1.1 and 4.1.2 only). Nearest pair: `dcid-4a-ra-parallel-clients` (NX-API clients) and `dcid-4b-tf-parallelism-window` or `dcid-4b-py-waiting-threads` (same kind of calculation, different tool and limits). Batch 4c, and the 4.1.3 and 4.1.4 questions of 4a, had written nothing: **not checked**. Closest risks: vHBA templates (4.2.3) and Ansible against Python (4.1.4).

## Sources

- `www.cisco.com`, WebFetch, each alone in its message (8 fetches): UCS Manager 6.0 service profiles (twice), network-related policies (three times), deferred deployments; UCS Manager 4.3 server pools; NX-OS 10.6(x) Python API. WebFetch returns extracts, so quotes were not compared with the full pages.
- HashiCorp (plan, apply, locking, purpose of state, workspaces, import, lifecycle, remote state data, lock file, sensitive data, backend, drift, automation), docs.python.org, docs.ansible.com.
- Intersight help (servers, server policies, managed mode guide), read with Playwright, because it needs JavaScript.
- The Intersight SDK README was read on `raw.githubusercontent.com`; the reference points to the same file on github.com, which was not opened.
- No page refused access, and none addressed an instruction to an AI. No git command, no sub-agent, nothing downloaded into the repository.

## Doubts

- **Edit of a policy object against edit of a template (UCS Manager).** No page read says whether an edit made inside a shared policy also reaches the profiles bound to an *initial* template that refer to this policy. The questions therefore speak of edits of the template (`sp-dd-template-design`, `sp-fewest-templates`, `sp-ten-servers-other-bios`, `sp-restart-without-approval`, `sp-mu-needs-updating`).
- **`is-initial-equivalent`**: "detach" as the equivalent of an initial template is the comparison of chapter 44, built on the documented attach, detach and synchronize actions. No page makes the comparison.
- **`vn-monthly-vlan-chain`**: updating service profile template with initial vNIC templates. No page shows this exact chain. The exhibit gives the type of each template, and the answer rests on the definition of an initial vNIC template.
- **`vn-native-vlan-order`**: the 20 to 40 seconds are on the page. The order "one fabric, check, then the other" is design advice, not a quotation.
- **`sp-sunday-windows`**: the limit of hosts that change together is given in the stem and the exhibit, because the extract of the page doesn't describe this field of the schedule.
- **`py-python27-on-switches`**: the guide says "Future NX-OS software deprecates Python 2.7 support" and names no release. The question names none.
- **`py-placement-file`, `py-author-left`, `py-effort-two-years`, `tf-which-project`**: the choice of tool follows from the requirements in the stem. The references support the properties of the tools, not the choice itself.
- Durations, efforts and API limits of the calculations are invented and given in the exhibits.

## Chapter to complete / correct

1. **Chapter 44**, section "The chain is as strong as its weakest type", table row "Delivered servers are frozen by contract | Initial templates at every level", and option E of the worked example ("Databases: their own initial templates"): an initial template stops the edits of the template, but the chapter doesn't say what an edit inside a **shared policy** does to these servers. Find a page that settles it, or advise separate policies for frozen servers. Source for the template part: https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Server-Mgmt/6-0/b_cisco_ucs_manager_server_mgmt_guide_6_0/m-service-profiles.html
2. **Chapter 44**, section "What an updating template doesn't do", maintenance policy table: add the *On Next Boot* option (pending changes are applied when the operating system restarts the host) and the actions that can't be deferred (first association, final disassociation). Tested in `sp-apply-at-host-restart` and `sp-mu-design-review`. Source: https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Admin-Management/6-0/b_cisco_ucs_admin_mgmt_guide_6_0/m-deferred-deployments-of-service-profile-updates.html
3. **Chapter 44**, section "vNIC templates: one role, one fabric": add the LAN connectivity policy rules (it erases the existing vNICs of the profile, excludes local vNICs, its deletion deletes the vNICs, `ls-compute` can use it but not create it), the port flap of 20 to 40 seconds after a change of native VLAN, and the condition for binding a vNIC (service profile not bound to a template). Also say that iSCSI, with one VLAN per fabric, can't use a redundancy pair. Source: https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Network-Mgmt/6-0/b_UCSM_Network_Mgmt_Guide_6_0/b_UCSM_Network_Mgmt_Guide_chapter_01010.html
4. **Chapter 44**, section "The Intersight equivalent": add that a profile moved to another template keeps its identifiers, as a best effort, if the same ones are available in the new pools (https://intersight.com/help/saas/configure/servers), and that a MAC pool without enough free addresses makes derived vNICs *Out of Sync* (https://intersight.com/help/saas/resources/cisco_intersight_managed_mode_configuration).
5. **Chapter 43**, section "Terraform CLI: a plan, and a state to protect": after "divide it: one state for each fabric or site", add that CLI workspaces share one backend and aren't suitable when access rights differ (https://developer.hashicorp.com/terraform/cli/workspaces); that a saved plan file can contain secrets and must be applied on the same operating system and architecture (https://developer.hashicorp.com/terraform/tutorials/automation/automate-terraform); that `terraform_remote_state` needs access to the complete state (https://developer.hashicorp.com/terraform/language/state/remote-state-data); and the `-parallelism` option, 10 by default (https://developer.hashicorp.com/terraform/cli/commands/apply).
6. **Chapter 43**, exam trap "A saved plan describes the objects at the time of the plan, not a manual change made after it": add that a manual change that must stay has to be written in the files; `-refresh-only` updates the state only (https://developer.hashicorp.com/terraform/tutorials/state/resource-drift).
7. **Chapter 43**, section "Python: anything, at the price of ownership": add one virtual environment per program (https://docs.python.org/3/tutorial/venv.html), a pool of threads for programs that wait for devices (https://docs.python.org/3/library/concurrent.futures.html), and the end of support of Python 2.7 for scripts on the switch (https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/programmability/cisco-nexus-9000-series-nx-os-programmability-guide-106x/m-n9k-python-api-101x.html).
