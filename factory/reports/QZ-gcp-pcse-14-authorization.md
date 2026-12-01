# QZ-gcp-pcse-14-authorization

File: `content/gcp-pcse/quizzes/14-authorization.yaml` (10 questions, 8 single + 2 multi; check: 0 problem(s), 0 warning(s)).

## Chapter issues (against the official docs, fetched 2026-12-01)

- **Policy Intelligence table** (section policy-intelligence) presents two Preview features as ordinary tools:
  - **Activity Analyzer** ("View recent usage for service accounts and keys", `gcloud policy-intelligence query-activity`) is **Preview**.
  - **Service account insights** ("Find unused service accounts", unused for 90 days) is **Preview**.

  The chapter should state their stage. Mock-exam questions must not use them as the correct answer. The quiz avoids both.
- Policy Troubleshooter: troubleshooting **Principal Access Boundary** policies, and the section on conditional role bindings, are marked **Preview**. The chapter says without qualification that it "evaluates allow, deny and PAB policies".
- Policy Troubleshooter also rejects **workload identities** and **domains** as the principal, as well as groups and workforce identities. The chapter trap lists only groups and federated identities, so it could be completed.
- Access Context Manager: the "Access level attributes" page requires Endpoint Verification (MDM for mobile devices) for device attributes. It doesn't mention the paid subscription that the chapter states. That wasn't verified on this page.
- PAM: the overview page doesn't give the 30-minute to 7-day duration range. It wasn't re-verified here, and the quiz doesn't use it. The page also lists "notification preferences customization" and "agent identity approvals" as Preview. The chapter's Preview list could add them.

## Doubts / not verified explicitly

- Q6: Cloud Run IAM roles were verified: Developer on the resource plus Service Account User on the service identity, Developer has no `setIamPolicy`, and roles can be granted at service level. No page says in so many words that Service Account User granted on a project covers every service account in it. This is standard IAM inheritance, and the chapter states it.
- Q8: the same inheritance argument applies to Service Account Token Creator granted on the project.
- Q9: the PAB page has no launch-stage banner, so it is treated as GA.
