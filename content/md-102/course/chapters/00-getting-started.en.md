MD-102 is the exam of the endpoint administrator: the person who gets Windows, Apple and Android devices into Microsoft Entra ID and Intune, keeps them configured, updated and compliant, delivers the apps and automates the routine work. Questions are about doing: which join type, which enrollment method, which policy type, which assignment, which role, which remote action. This chapter covers the format, a method for reading the questions, the pairs of features the exam expects you to tell apart and a study plan.

<!-- section: exam-format -->
## How the exam works

| Item | Value |
| --- | --- |
| Exam | MD-102, Managing and Securing Microsoft 365 Endpoints by using Intune |
| Certification | Microsoft 365 Certified: Endpoint Administrator Associate |
| Duration | 100 minutes of exam time |
| Questions | Not published; about 40 to 60 on most Microsoft exams |
| Passing score | 700 on a scale of 1 to 1000 |
| Documentation | Microsoft Learn can be opened during the exam, on the same clock |
| Validity | One year, renewed free of charge by an online assessment on Microsoft Learn |
| Study guide | Skills measured as of October 27, 2026 |

The five domains don't weigh the same:

| Domain | Weight |
| --- | --- |
| Prepare infrastructure for devices | 20 to 25 % |
| Manage and maintain devices | 25 to 30 % |
| Protect devices | 15 to 20 % |
| Manage and secure applications | 15 to 20 % |
| Optimize endpoint operations by using automation, monitoring, and reporting | 10 to 15 % |

The first two domains make up about half of the exam: joining and enrolling devices, roles, compliance and Conditional Access, then deployment, configuration, remote actions and Windows 365. The last domain is the smallest, but it is where PowerShell, Microsoft Graph and Security Copilot appear. Most questions are about generally available features; a preview feature can appear if it is widely used.

Microsoft doesn't publish the list of question formats. Prepare for these: one answer among four, "select two", Yes/No statements, drop-down lists, drag and drop (matching), ordering of steps and hot areas. Two sections have their own rules:

- **Case study.** A company described in tabs (overview, existing environment, requirements) followed by a few questions. Once you leave it, you can't come back.
- **Problem-solution series.** The same goal is repeated with a different solution each time; you say whether the solution meets the goal. Each answer is final, and several solutions can be right, or none.

You may take a break, but the clock keeps running and the questions you saw before the break are locked. The exam is available in English, French and other languages; the localized versions are updated about eight weeks after the English one. If the exam isn't offered in your language, you can request 30 extra minutes.

> **Exam tip.** Microsoft Learn is available, but searching costs time. Use it to confirm a limit, a default value or a supported platform, never to learn a topic during the exam.

<!-- section: reading-questions -->
## Reading an endpoint question

A typical stem describes a tenant ("You have a Microsoft 365 E5 subscription that contains the devices shown in the following table"), gives a table of devices, users or groups, states a requirement and one constraint, then asks "What should you configure?", "Which devices receive the policy?" or "What should you do first?". Work in this order:

1. Read the last sentence: are you asked for a setting, a policy type, a role, a group, a device or an order of steps?
2. In the table, look at four columns before anything else: platform, ownership, join type and enrollment method. They eliminate most of the answers.
3. Check who is targeted: the user or the device, included or excluded, in the scope of the filter or not.
4. Underline the constraint. It separates the last two options.

| Words in the stem | What they usually select |
| --- | --- |
| "personally owned", "BYOD" | Registration, a work profile, user enrollment or an app protection policy; never a method that resets the device |
| "without enrolling the devices" | App protection policies, combined with Conditional Access |
| "shared", "kiosk", "no user affinity" | Dedicated Android, ADE without user affinity, Autopilot self-deploying mode; device groups rather than user groups |
| "Group Policy" or "machine authentication to on-premises apps" | Microsoft Entra hybrid join |
| "principle of least privilege" | A built-in Intune role or a narrow Entra role rather than Intune Administrator; Global Administrator is almost never right |
| "minimize administrative effort" | The built-in feature: a settings catalog policy rather than a script, automatic enrollment rather than manual, a dynamic group or a filter rather than manual membership |
| "the user must be prevented from accessing" | Conditional Access: a compliance policy alone blocks nothing |
| "personal data must be kept" | Retire or a selective wipe of the apps, not a wipe of the device |
| "What should you do first?" | The prerequisite: Apple MDM push certificate, managed Google Play connection, MDM user scope, licenses |

Questions with a table reward method. Work through one device at a time: platform, group membership, policy received, result. For the Yes/No statements, judge each one alone; they don't have to alternate.

> **Exam trap.** The distractors are real features used in the wrong place. A configuration policy that "requires BitLocker" is real, but it doesn't report the device as noncompliant to Conditional Access; a compliance policy does report it, but it doesn't turn BitLocker on.

<!-- section: confusing-pairs -->
## Pairs you must not confuse

| Pair | How to tell them apart |
| --- | --- |
| Registered vs joined vs hybrid joined | Registered: personal device, the user signs in to it with a local or personal account. Joined: organization device, signed in to with the Entra account. Hybrid joined: joined to the on-premises domain and registered in Entra ID |
| Registration or join vs enrollment | Registration and join create an identity in Entra ID; enrollment puts the device under Intune management |
| Compliance policy vs configuration policy | Compliance evaluates the device and reports a status; configuration sets the values |
| Compliance policy vs Conditional Access | Intune computes the status; Conditional Access uses it to allow or block access |
| Require compliant device vs Require app protection policy | The first needs an enrolled device; the second protects the apps on iOS and Android, enrolled or not |
| User group vs device group | A user assignment follows the person to all their devices; a device assignment stays on the device, whoever signs in |
| Scope tag vs scope group | The tag says which Intune objects an admin can see; the scope group says which users and devices they can manage |
| Retire vs wipe vs delete | Retire removes company data and keeps personal data; wipe is a factory reset; delete removes the record and triggers a retire, or a wipe on corporate-owned Android |
| Autopilot profile + ESP vs device preparation policy | Autopilot needs registered devices and supports hybrid join, pre-provisioning and self-deploying; device preparation needs no registration, but is Windows 11 and Entra join only |
| Update ring vs feature update vs quality update policy | Ring: deferrals, deadlines, restarts. Feature: locks devices to a Windows version. Quality: hotpatch and expedited monthly updates |
| Entra maximum number of devices vs Intune device limit | The first counts joined and registered devices (50 by default); the second counts enrolled devices (15 at most) |

Some names have changed. The study guide says Intune Suite and Apple Business Manager; the Intune documentation now says Advanced capabilities and Apple Business. Know both. On the other hand, treat as retired: Windows 10 (end of support on October 14, 2025), the Microsoft Deployment Toolkit, and Android device administrator on devices with Google services.

> **Exam tip.** When two options look equivalent, ask what each one needs: enrollment, a license, a platform, a join type. The scenario almost always excludes one of them with a detail in the table.

<!-- section: study-plan -->
## A study plan that works

1. Read the chapters in order. Join types, enrollment and compliance come first, because every later question assumes that you know how the device arrived in the tenant and who is targeted.
2. Get a Microsoft 365 trial tenant with Intune, one Windows 11 Pro or Enterprise virtual machine and, if you can, a spare Android phone. Join the machine to Microsoft Entra ID, let it enroll, then retire it: you will have seen half of the first domain.
3. Create at least one object of each family in the Intune admin center: a settings catalog policy, a compliance policy, an update ring, a Win32 app, an app protection policy, an assignment filter and a role assignment with a scope tag.
4. Learn the numbers as you meet them: limits, defaults, renewal dates. They're short and they come back.
5. After each domain, take a mock exam, read every explanation and reread the sections linked to your mistakes.
6. Book the real exam when three mock exams in a row are at 800 or more on questions you hadn't seen before.

Configuration Manager appears only through co-management, and threat hunting belongs to SC-200: don't spend time on their details.
