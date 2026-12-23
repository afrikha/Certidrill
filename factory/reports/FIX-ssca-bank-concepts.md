# FIX-ssca-bank-concepts: correction pass, SSCA question bank, domain `concepts`

Date: 2026-12-22. All 68 questions (`ssca-1a-` 33, `ssca-1b-` 35) read; ids, objectives, types, difficulty and `status: draft` unchanged. 10 files changed, reference titles only. No answer, stem or explanation changes.

## Changed files

Full page title for the Google Cloud and Tetragon references:

- `ssca-1b-vis-gcp-missing-reads`: https://docs.cloud.google.com/logging/docs/audit
- `ssca-1b-vis-gcp-system-event`: https://docs.cloud.google.com/logging/docs/audit
- `ssca-1b-infra-gcp-subnet-scope`: https://docs.cloud.google.com/vpc/docs/vpc
- `ssca-1b-model-gcp-classification`: https://docs.cloud.google.com/architecture/framework/security/shared-responsibility-shared-fate
- `ssca-1b-posture-provider-evidence`: https://docs.cloud.google.com/architecture/framework/security/shared-responsibility-shared-fate
- `ssca-1b-sr-shared-fate`: https://docs.cloud.google.com/architecture/framework/security/shared-responsibility-shared-fate
- `ssca-1b-ebpf-tool-match`: https://tetragon.io/docs/overview/
- `ssca-1b-tetragon-needs-policy`: https://tetragon.io/docs/concepts/events/ and https://tetragon.io/docs/getting-started/file-events/
- `ssca-1b-tetragon-one-namespace`: https://tetragon.io/docs/concepts/tracing-policy/k8s-filtering/ and https://tetragon.io/docs/concepts/tracing-policy/selectors/
- `ssca-1b-tetragon-write-completed`: https://tetragon.io/docs/concepts/enforcement/ and https://tetragon.io/docs/concepts/tracing-policy/selectors/

## Doubts of the Q- reports settled without a change

- `ssca-1a-ztmm-stage-reading`, `ssca-1a-ztmm-devices-optimal`: each stage reread in Microsoft Learn's copy of the CISA model. The stages agree with the answers.
- `ssca-1a-idp-forged-saml`: the double rotation of the token-signing certificate is in ATT&CK T1606.002, for AD FS, as the stem says.
- `ssca-1a-iaas-metadata-credentials`: ATT&CK T1552.005 gives the WAF as a mitigation, and the AWS pages say that network ACLs and security groups don't filter the metadata service.
- `ssca-1a-zta-reporting-only` and the questions on migration: NIST SP 800-207, sections 7.3.3 to 7.3.6, gives the reporting-only mode, the low-risk first candidate and the identified subset of users.
- `ssca-1b-cilium-l4-cancels-l7`: the Layer 7 page says it for a similar Layer 4 rule. Both rules of the exhibit have the same source, port and protocol.
- `ssca-1b-infra-gcp-subnet-scope`, `ssca-1b-model-gcp-classification`: confirmed on Google's pages. The stems name Google.
- `ssca-1b-cilium-audit-mode-order`: the order of the steps is the order of the Cilium page.

## Close pairs compared

- Quizzes 11 to 14 against the bank, all the pairs named in the QZ- reports, and also: private and community cloud with quiz 14 question 1; Cilium FQDN rules with 14-06 and 14-07; `ssca-1b-tetragon-write-completed` with 14-09; the order of the network ACL rules with 13-06; the retention of the activity log with 13-10; `ssca-1a-iaas-rogue-idp` with 13-04 and 13-07; `ssca-1b-sr-paas-draft-error` with 13-08. The decision or the facts differ each time, and no answers contradict each other.
- Inside the domain: the questions on the responsibility matrix (`ssca-1b-sr-paas-to-iaas`, `ssca-1b-model-iaas-to-saas-tasks`, `ssca-1b-sr-always-customer`) share one source, but ask for different directions and tasks. Kept.
- With domain `operations`: `ssca-1b-ebpf-tool-match` and `ssca-1b-tetragon-needs-policy` against `ssca-5a-pod-connection-program`: different decisions. Kept.

## Not confirmed / left as is

- CISA stages: read in Microsoft Learn's copy of the model, not on www.cisa.gov.
- `ssca-1b-esx-strict-lockdown`: checked on the vSphere 8.0 page. The page of version 9.0 was not read.
- Reference titles: the suffix "| Microsoft Learn" and the Cilium version number stay out, as in the rest of the bank.

## Priority for the human review

- No question of the domain has an unsettled deciding fact.

## Chapter to complete / correct

- Nothing to add to `Q-ssca-1a.md` and `Q-ssca-1b.md`.

## Access

- No `www.cisco.com` page is cited in this domain. The other pages were read with curl and its own User-Agent. No refusal. The titles of all the references were compared with the pages.
- Microsoft Learn pages contain a pointer for AI tools. Ignored.
