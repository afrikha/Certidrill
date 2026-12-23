# QZ-wlsi-71-catalyst-center-reports — report (2026-12-23)

10 questions on 7.1.1: single 7, multi 1, dragdrop 1, ordering 1. Difficulty 1, 1, 1, 2, 2, then 3. Check: `1 quiz file(s), 0 problem(s), 0 warning(s)`. The right answer is the longest option in 2 of the 7 `single` questions.

## Sources read

WebFetch returns extracts and paraphrases, not the full text. Platform guide 3.3.x: *Generate a client report*, *Manage generated reports*, *Generate a flexible report*, *Generate a rogue and aWIPS report*. DevNet: *Reports* (template names, formats). The titles of the platform guide pages follow the form used in the question bank; the full browser title was not seen.

## Doubts and choices

- Question 6: the page names the types Trend, Top N, Summary and Distribution without defining them. The definitions are those of the chapter. The limit of 90 days for the access point templates (access point page, not reread) is in the exhibit.
- Question 10: the limits (20 and 10 addresses, 180 days, seven copies) are in the exhibit. No question depends on the refusal of an attachment in another format than PDF.
- Question 9: the figures are invented. The question defines the Client Session report as one line for each session, and doesn't ask for the cause.
- Question 7: the refusal of the last run when seven copies exist isn't used: the copies are already deleted by the edit.

## Chapter to complete / correct

Chapter `71-catalyst-center-reports`:

- section `generate`, "**Email, attachment** | **PDF only**, up to 20 MB, up to 10 addresses": today's reading of the client report page gives "PDF only", while the flexible report page (CSV only) offers a link or an attachment. Limit the sentence to the template reports. Sources: https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/Catalyst-Center-Platform-Documentation/3-3-x/user-guide/cisco-catalyst-center-platform-ug-3-3-x/b-dnac-platform-ug-3-3-x-chapter-0110/t_run_client_report.html and https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/Catalyst-Center-Platform-Documentation/3-3-x/user-guide/cisco-catalyst-center-platform-ug-3-3-x/b-dnac-platform-ug-3-3-x-chapter-0110/t-generate-a-flexible-report.html
- section `manage`, "**Edit** | Changes the settings, and **deletes all the previous copies**": the deletion happens on **Save**, even without a change. Source: https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/Catalyst-Center-Platform-Documentation/3-3-x/user-guide/cisco-catalyst-center-platform-ug-3-3-x/b-dnac-platform-ug-3-3-x-chapter-0110/t_view_generated_reports.html

No mock-exam question of 7.1.1 was found wrong.

## Access and rules

One slip: the www.cisco.com fetch of the rogue report page went in the same message as the fetch of the developer.cisco.com page. Every other www.cisco.com fetch was alone. No `curl` on that site, no refusal, no instruction addressed to an AI in the extracts. No git, no sub-agent, no page saved in the repository.
