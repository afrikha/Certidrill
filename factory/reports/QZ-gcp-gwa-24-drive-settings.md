# QZ-gcp-gwa-24-drive-settings — report

File: `content/gcp-gwa/quizzes/24-drive-settings.yaml`. There are 10 questions (8 single and 2 multi, at positions 6 and 9). Every objective is tested: 2.2.5 (q3), 2.2.7 (q4, q7), 2.2.8 (q5, q9), 2.2.10 (q1, q6, q10) and 2.2.11 (q2, q8). Check: `npx tsx factory/check-quiz.ts gcp-gwa 24-drive-settings` reports 0 problem(s) and 0 warning(s).

## Pages fetched (knowledge.workspace.google.com, 2026-12-01)

Turn custom Drive templates on or off for users, Set storage limits for your users, Set up Drive for desktop for your organization (both parts), Create classification labels for your organization, Set up offline access to Docs, Sheets & Slides.

## Chapter vs current docs (chapter not edited)

- **Offline setting.** The page labels the option "Use policies to control offline access from computers". The chapter calls it "Control offline access using device policies". The device policies apply to Windows, Mac and Linux (the chapter names only Windows and macOS). The "Allowed domains" policy leaves offline editing off by default, and "Auto enabled domains" turns it on.
- **Drive for desktop.** The page states two things the chapter doesn't:
  - When the app isn't allowed, users can still upload and download files on the web and use the Docs editors.
  - Files synced earlier in mirror mode stay on the computer but no longer sync. This matters for data-removal requirements.
  
  The page also lists "Allow users to mirror My Drive", "Show Google Drive for desktop download link" and the Microsoft Office real-time presence option.
  
  The fetched text didn't contain the chapter's "authorized devices" details: the company-owned inventory, the 3-hour cutoff and the editions. They weren't re-verified and aren't used.
- **Storage limits.** For a group limit, the page says to first make the group a filtering group, then wait 24–48 hours before setting the limit. The chapter doesn't mention this. The chapter's claim that shared drive storage doesn't count against the user's limit isn't on this page; it points to "Set storage limits for shared drives", which wasn't fetched.
- **Templates.** The page lists the editions as "Business, Enterprise, Education, Enterprise Essentials Plus, Nonprofits, G Suite Basic and Business". The chapter lists Business Standard and Plus only, without Starter. Mock question `gcpgwa-2b-11` assumes that Business Starter has no custom templates. That should be checked against the Business Starter feature list.
- **Labels.** The page also says:
  - Drive data protection rules can use only badged or single-select labels (quiz q10).
  - Required fields are highlighted but not enforced (quiz q6).
  - Label settings are locked while a label is used for default classification, AI classification, DLP or Vault retention.
  
  The chapter's default classification, AI classification and precedence facts are on another page, which wasn't fetched.

## Assumption

- Quiz q3 gives two staff members a custom admin role with only the Docs Templates privilege. The templates page confirms that the privilege exists under Drive & Docs and that its holders approve Moderated requests. It doesn't explicitly say that a custom role can carry the privilege, although that is the standard way to delegate a single privilege.
