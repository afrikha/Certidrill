# QZ-md-102-13-identity-compliance — report (2026-12-28)

`content/md-102/quizzes/13-identity-compliance.yaml`: 10 questions (single 5, yesno_statements 2, dragdrop 1, dropdown 1, multi 1). Difficulty 1, 1, 2, 2, 2, then 3. Objectives: 1.3.1 (Q2), 1.3.2 (Q8), 1.3.3 (Q5), 1.3.4 (Q7), 1.3.5 (Q4, Q10), 1.3.6 (Q1), 1.3.7 (Q3, Q9), 1.3.8 (Q6). Check: 0 problem, 0 warning. All pages in `references` were read with WebFetch.

## Doubts

- **Question 4**: Security Administrator can also create Conditional Access policies (Learn lists it as an additional role). It isn't among the options.
- **Question 6**: Learn says that Replace wins over Update across policies, and that conflicting settings aren't sent. That two Replace actions with different members are such a conflict is deduced from these two sentences; it is only used to reject option a.
- **Question 7**: "the most restrictive value applies" is documented for compliance policies in general. No page gives the example of the minimum OS version.
- **Question 8**: no page describes the exact case of problem 3. It follows from two documented rules: tags assigned through a group overwrite manual tags, and a device keeps the tags of all its groups.
- **Question 9**: the managed account signs in on Monday at 09:00 and the default reset delay is 24 hours, so the statement asks about Wednesday to keep a margin.
- **Question 10**: that a Mac can't be hybrid joined was not checked on a page during this task. The answer doesn't depend on it alone: the stem says Device1 is registered.

## Not tested

Nothing was tried in a tenant.

## Chapter to complete / correct

- `13-identity-compliance`, Windows LAPS section, "Two configurations are needed for the cloud: 1. In Entra ID, **Devices > Device settings**, enable Microsoft Entra Local Administrator Password Solution." / « Deux configurations sont nécessaires pour le cloud : 1. Dans Entra ID, **Devices > Device settings**, activez Microsoft Entra Local Administrator Password Solution. »: Learn requires this step for Microsoft Entra **joined** devices only, not for hybrid joined ones. To add to step 1. https://learn.microsoft.com/en-us/intune/device-security/laps/overview
- No mock-exam question of 1.3.x was found wrong.
