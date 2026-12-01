# QZ-gcp-gwa-65-support-resources (2026-12-01)

File: content/gcp-gwa/quizzes/65-support-resources.yaml (10 questions, 7 single + 3 multi; objectives 6.4.1–6.4.6). check-quiz: 0 problem(s), 0 warning(s).

## Pages fetched (all references)
knowledge.workspace.google.com: Contact Google Workspace support; Choose when users get new features; Capture Google Drive for desktop logs for support; About the audit and investigation tool. docs.cloud.google.com/support/docs/capture-browser-trace (Capture browser trace information). www.google.com/appsstatus/dashboard/.

## Mock-exam overlap
The bank (gcpgwa-6b-*) already covered: Status Dashboard first, Support privilege, Preserve log for SSO, Firefox HAR, HAR redaction, Generate Diagnostic Info, Scheduled Release for training, P1 and P3 with workaround, and documenting key information. The quiz tests other decisions: message headers, Essentials Starter, enabling Safari developer tools, Admin log export as evidence, features removed after switching to Scheduled Release, P2 for a single VIP user, interpreting isolation tests, refocusing an oversized HAR, rollout paces and early GA, and recommended practice for a Drive for desktop case.

## Doubts / not verified
- Q1: "Show original" for full headers comes from the chapter and was not fetched. Support asking for message headers is on the contact-support page.
- Q3: the exact Safari setting label for enabling the developer tools was not fetched. The option is paraphrased.
- Q7: the reasoning about isolation tests follows the chapter table. The contact-support page only mentions troubleshooting results.
- Q10: "one case for one issue" is a chapter recommendation. The fetched page shows only that you pick an existing case or a new issue.

## Chapter / bank issues
- Contradiction to resolve: chapter 65 (status-known-issues trap) says that a global outage does not appear as an alert center alert. The mock question gcpgwa-6b-status-outage-alert says to edit a system-defined "Apps outage alert" rule to get outage notifications in the alert center. One of the two is wrong; check the current alert center documentation.
- The contact-support page lists the Google Workspace Community, the Admins community and @askworkspace among the online resources. That matches the chapter.
- The release calendar link on the release page is workspace.google.com/whatsnew/calendar/, the same as in the chapter.
