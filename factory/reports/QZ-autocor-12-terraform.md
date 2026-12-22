# QZ-autocor-12-terraform — report

Date: 2026-12-22. File: `content/autocor/quizzes/12-terraform.yaml`, 10 questions, objective 1.2.1, all `status: draft`.
Types: 1–5 single; 6 single, 7 multi, 8 ordering, 9 dragdrop, 10 multi.
Check: `npx tsx factory/check-quiz.ts autocor 12-terraform` → 0 problem(s), 0 warning(s).

## Verified locally

- Terraform 1.17.3 with provider `CiscoDevNet/iosxe` 1.3.0 in the scratch folder, no device. The Terraform exhibits of questions 2, 3, 5, 6, 9 and 10 pass `terraform validate`; for question 10, the option with `passive_interface_disable_gigabit_ethernets` also passes, and so does an ACL entry with `ace_rule_protocol = "ospf"`.
- Question 9: the four plan summaries were reproduced with `terraform plan -refresh=false` on a hand-written state. The plan layout of question 7 was reproduced the same way; its exhibit omits the `id` lines, because their real value was not checked on a device.

## Doubts and unverified facts

- Question 6: the symptom (SVI missing from the running configuration) is given as an observation in the stem. It follows from the provider guide ("Always use `depends_on`") and was not reproduced on a device.
- Question 8: the import into project B was not run, because it needs a device. The sequence follows the `removed` and import pages.
- Question 10: `passive_interface_disable_gigabit_ethernets` (IOS XE 17.16.1 or later, per the provider documentation) is not in chapter 12. The stem gives IOS XE 17.18, and the attribute name states its effect.
- Question 10: "no hellos on a passive OSPF interface" was checked on https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_iri-default-passive-interface.html, not cited because a question has at most two references.
- `www.cisco.com` pages were read through WebFetch, as extracts.

## For FIX-autocor-course (chapter 12)

- "State, drift and secrets", row "You accept the manual change": "Update the code to the new value, **or** run a `-refresh-only` plan and apply it". The two are not equivalent. A refresh-only apply updates only the state; if the code sets the attribute, the next normal plan proposes to revert the change. The code must be updated in every case. Question 7 depends on the correct behaviour. https://developer.hashicorp.com/terraform/tutorials/state/resource-drift
- "Resources and data sources", `iosxe_ospf.core` example: `passive_interface_default = true` without an exception makes the uplink passive, so R1 forms no adjacency there. Add `passive_interface_disable_gigabit_ethernets = [{ name = "0/0/1" }]` (IOS XE 17.16.1 or later) or a sentence on this trap. https://github.com/CiscoDevNet/terraform-provider-iosxe/blob/main/docs/resources/ospf.md
- `depends_on` for `iosxe_commit` is not mentioned; one sentence would support question 6.
- Lost state, "fails or duplicates": already logged in FIX-autocor-bank-automation-1; no question here depends on it.

## Mock-exam bank

- The page title of the `for_each` reference is now "for_each meta-argument reference | Terraform | HashiCorp Developer"; some 1b questions cite it as "for_each reference". No wrong answer found in the 1.2.1 questions.
