# QZ-encc-41-cloud-onramp-multicloud (2026-12-22)

10 questions, objective 4.1.1. Check: `0 problem(s), 0 warning(s)`. Types: single 8, dragdrop 1, multi 1. The correct option is the longest in 2 of 8 `single`.

Pages read on 2026-12-22 with WebFetch, one per message (the answers are summaries with short quotes): the four pages of the Cloud OnRamp guide, 26.x (`cloud-onramp-for-multicloud.html` up to character 100,000, `cloud-onramp-multi-cloud-aws.html`, `-azure.html`, `-google-cloud.html`). No access was refused.

## Points tested that no bank question of 4.1.1 tests

Account used only for discovery; blue cell; size of the Azure pool; no mix of VPN-based and Connect-based; Branch-connect excluded by a policy in the cloud; obstacles by provider; effects of the audit with correction; audit with new and existing transit gateways; number of Catalyst 8000V entries for a plan; several gateways in one region.

## Doubts

- 09: the number of instances for SKU scale 60 (four) comes from the table of the Azure page. Another part of the same page says that only scales 2, 4 and 10 are supported (it concerns the configuration window). The stem gives the value, so the answer doesn't depend on it.
- 07: "audit-fix" deletes the attachments made outside the workflow (AWS page). The statement that a missing transit gateway isn't repaired follows the chapter and `encc-5b-dd-audit-findings`; the summary read today says only that this correction "is not configured".
- 03 rests on "A single /24 subnet pool is able to support one cloud gateway only" (Azure page).

## Chapter to complete / correct

Chapter `41-cloud-onramp-multicloud`, base URL https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/cloud-onramp/cloud-onramp-configuration-guide/

- "A cloud gateway and an interconnect gateway must use the same configuration method, either templates or configuration groups." Not found in the parts read of `cloud-onramp-for-multicloud.html`, nor on the AWS page. Not tested.
- "On AWS, the offset plus 30 gives the ASN of the Catalyst 8000V routers". The AWS page says that 30 numbers are reserved for the transit gateways and that the organization side uses the offset plus 30. Reread the exact words. Not tested.
- "Site-to-site needs a centralized control policy": the Google Cloud page adds that traffic is dropped, without a fallback, if the tunnel over Google's global network fails (`cloud-onramp-multi-cloud-google-cloud.html`). To add.
- "The audit can recreate it": the first periodic audit runs 15 minutes after the system starts, and the audit is set globally (`cloud-onramp-multi-cloud-aws.html`). Optional.
