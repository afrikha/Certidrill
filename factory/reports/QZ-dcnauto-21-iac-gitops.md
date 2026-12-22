# QZ-dcnauto-21-iac-gitops — chapter quiz (2026-12-22)

10 questions, objective 2.1.1, English only, all draft: 6 single, 2 multi, 1 dragdrop, 1 ordering. Difficulty 1, 1, 2, 2, 2, then 3 for positions 6 to 10. `npx tsx factory/check-quiz.ts dcnauto 21-iac-gitops`: 0 problem, 0 warning. The correct option is the longest in none of the 6 `single` questions.

## Run here

- `terraform plan -input=false -detailed-exitcode` with the built-in `terraform_data` resource: exit code 0 without a difference, 1 with a missing attribute in the variables, 2 with one VLAN to create. The log of 21-03 is this real output, shortened, plus the last line that GitLab adds, written by hand.
- Not run: the GitLab jobs, the agent of 21-06, and the runs of 21-09 and 21-10. No switch and no APIC were used. The tables of 21-08, 21-09 and 21-10 are written by hand.

## Read

opengitops.dev and the OpenGitOps glossary, Terraform `plan` and state, git-revert, GitLab (scheduled pipelines, resource groups, job control, runner), Ansible network resource modules and `nxos_vlans`, Cisco Network as Code white paper (first 100,000 characters), Nexus Dashboard 4.3.1 configuration compliance. All through a page summariser. No site refused access.

The text of the Nexus Dashboard compliance page ends with instructions addressed to an AI. They were not followed.

## Doubts

- **21-07**: the GitLab page says that the runner "connects to your GitLab instance and waits for CI/CD jobs" and shows that it asks for the jobs. It doesn't write "no inbound connection". The answer follows from this direction of the connection.
- **21-08**: the page says that a schedule that becomes inactive may have an owner who was blocked or removed, and that a maintainer can take ownership. The exhibit shows no `Inactive` status, because the question would then be too easy.
- **21-09**: the behavior is deduced from the Terraform documentation (refresh of the objects of the state, comparison with the configuration, one binding for each resource). It was not tested with `CiscoDevNet/nxos`. The question asks what the plan proposes, not what `apply` does with a VLAN that already exists.
- **21-10**: the GitLab page doesn't say whether a resource group is shared between projects. Option c is wrong in both cases, because the runs of the exhibit never overlap.
- **21-10**: the page of `nxos_vlans` says that `overridden` replaces the configuration of all the VLANs, VLAN 1 included, so the list of the exhibit contains VLAN 1.

## Chapter to complete / correct

No error found in `21-iac-gitops`. Points used by the quiz and only implied there:

- Section `push-pull`, after "A scheduled pipeline runs with the permissions of the owner of the schedule: when that person leaves, the check can stop.": add the symptom (no pipeline with the source `schedule` any more, the schedule is `Inactive`) and the solution (a maintainer takes ownership). Source: https://docs.gitlab.com/ci/pipelines/schedules/
- Section `desired-actual-drift`, after "Nobody declared or imported that VLAN, so Terraform does not manage it.": add the opposite case, an object that is declared but not imported: the plan proposes to create it although it exists. Source: https://developer.hashicorp.com/terraform/language/state
- Section `change-rollback`, row "Two teams want to manage the same VRF": add the symptom, an object that appears and disappears at each run. Source: https://docs.ansible.com/projects/ansible/latest/network/user_guide/network_resource_modules.html
