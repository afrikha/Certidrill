# QZ-md-102-21-windows-deployment — report (2026-12-28)

`content/md-102/quizzes/21-windows-deployment.yaml`: 10 questions (single 4, multi 2, yesno_statements 1, ordering 1, hotarea 1, dropdown 1). Difficulty 1, 1, 2, 2, 2, then 3. Objectives: 2.1.1 (Q5, Q10), 2.1.2 (Q8), 2.1.3 (Q6), 2.1.4 (Q7), 2.1.5 (Q3), 2.1.6 (Q1), 2.1.7 (Q2, Q9), 2.1.8 (Q4). Check: 0 problem, 0 warning. All pages in `references` were read with WebFetch.

## Doubts

- **Question 4**: restore at the first sign-in needs a minimum build (26100.7922 or 26200.7922). The stem says "with the latest quality update".
- **Question 6**: no page says that a deployment profile refuses `%USERNAME:X%`; it lists only `%SERIAL%` and `%RAND:x%`.
- **Question 7**: Learn gives this order in its tutorial. Whether the portal accepts a policy before the apps are assigned was not tried, so the stem says that the apps must already be assigned.
- **Question 9 (Cam)**: Learn says that provisioning "can be blocked" when all available licenses are tied to Cloud PCs in their grace period. The case in the stem is built on this sentence.
- **Question 10**: that Laptop4 gets no device preparation policy is documented on the device association page; it is applied here to a laptop with a corporate identifier.
- Device preparation for Cloud PCs is still in preview: not used.

## Not tested

Nothing was tried in a tenant or on a device.

## Chapter to complete / correct

- `21-windows-deployment`, section `windows-backup`, table, "Restore | Devices > Enrollment > Windows > **Windows Backup and Restore**, set *Show restore page* to On | Whole tenant; off by default", and key point "restore is a tenant setting that is off by default" (same in French): Learn also gives a settings catalog policy, **Enable Windows Restore**, applied after enrollment, for the restore at first sign-in. To add. https://learn.microsoft.com/en-us/windows/configuration/windows-backup/
- No sentence was found wrong. No mock-exam question of 2.1.x was found wrong.
