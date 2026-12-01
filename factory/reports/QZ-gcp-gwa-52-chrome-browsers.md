# QZ-gcp-gwa-52-chrome-browsers — report

File: `content/gcp-gwa/quizzes/52-chrome-browsers.yaml` (10 questions, en only). Check: 0 problem(s), 0 warning(s).

Pages fetched on 2026-12-01: Manage Chrome updates (Chrome Enterprise Core); 2. Enroll cloud-managed Chrome browsers; Understand Chrome policy management; Allow or block apps and extensions; Automatically install apps and extensions.

## Chapter issues (not edited)

- **macOS enrollment is per macOS user**: the enrollment page says that on macOS the token/device data is stored under the home directory and "each macOS user must enroll separately". The chapter's trap "Enrollment is per machine, not per user" is true for Windows/Linux but needs a macOS caveat. The page also says macOS deletes manually set policy files on every sign-in, and that if the token is pushed both by policy and by file, the policy wins. Mandatory enrollment on Mac can also be set with the `CloudManagementEnrollmentMandatory` policy (chapter gives only the options file).
- **Force install + pin**: the fetched "Automatically install apps and extensions" page names the option "Force install + pin to ChromeOS taskbar" and doesn't show "pin to browser toolbar"; the chapter's "Force install + pin to browser toolbar" was not verified (no quiz question uses it).
- **Force install bypasses blocks**: the page states force-installed items bypass blocked apps settings and install even when the Chrome Web Store is turned off; worth adding to the chapter (tested in Q2).
- **Block removes installed extensions**: the chapter's table says Block "removes if already installed"; not confirmed on the fetched pages (not tested).
- **Rollback**: beyond the three most recent majors, the documented downgrade process applies (chapter mentions only the limit).
- **Release channel purposes** (Beta ahead of Stable, Extended stable slower) are not described on the updates page; it links to a separate channels page. Q7 relies on the general meaning of Beta.
- **Affiliation** is not defined on the policy page (links to "Understand user affiliation"); Q6 and Q10 rely on the chapter's definition (profile managed by the same organization as the browser).
- Group limit: apps × groups total is limited to 500 (not in the chapter).
