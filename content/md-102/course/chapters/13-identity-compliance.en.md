Once devices are enrolled, two questions remain: who may manage them, and which of them may reach company data? This chapter covers both sides. First the administrators: Intune and Windows 365 roles, scope tags, multi-admin approval. Then the devices: compliance policies, Conditional Access, Windows Hello for Business, Windows LAPS and local group membership.

<!-- section: intune-roles | objectives: 1.3.1 -->
## Roles for Intune and Windows 365

Two role systems coexist. **Microsoft Entra roles** such as Intune Administrator cover the whole tenant and ignore scope tags. **Intune roles** (Tenant administration > Roles) are precise and can be limited to some users, devices and objects: they're the least-privilege answer.

| Task | Built-in role |
| --- | --- |
| Remote tasks for users and devices, assign apps and policies | Help Desk Operator |
| Manage apps and app protection policies | Application Manager |
| Manage configuration and compliance policies, Apple enrollment, corporate identifiers | Policy and Profile Manager |
| Manage security baselines, Defender for Endpoint, Endpoint security policies | Endpoint Security Manager |
| Manage Endpoint Privilege Management policies | Endpoint Privilege Manager |
| Create and assign Intune roles | Intune Role Administrator |
| See everything, change nothing | Read Only Operator |

Built-in Intune roles can't be edited. To change one, **duplicate** it and edit the copy, or create a custom role from individual permissions.

A role assignment has three parts:

| Part | Question it answers |
| --- | --- |
| Members (admin groups) | Who gets the permissions? |
| Scope groups | Which users and devices can they manage and target? |
| Scope tags | Which Intune objects can they see? |

Permissions add up across assignments; there is no deny. A security group is always needed: you don't assign an Intune role directly to a user.

For **Windows 365**:

| Role | Where | Allows |
| --- | --- | --- |
| Windows 365 Administrator | Entra role | Everything about Cloud PCs, Enterprise and Business |
| Cloud PC Administrator | Intune role | Images, provisioning policies, Azure network connections, Cloud PCs |
| Cloud PC Reader | Intune role | Read only |

Custom Intune roles can also contain Cloud PC permissions. An Azure network connection needs Azure rights as well, on the subscription, the resource group and the virtual network. Windows 365 doesn't support nested groups in scope groups.

> **Exam trap.** "An admin must be able to wipe only the devices of the Lyon office." Intune Administrator does it, but for the whole tenant. The right answer is a Help Desk Operator (or custom) assignment whose **scope group** contains the Lyon devices.

<!-- section: scope-tags | objectives: 1.3.2 -->
## Scope tags and scoped administration

A **scope tag** is a label on an Intune object: a policy, an app, a device, a filter. An administrator with tags in their assignment sees only the objects that have at least one of these tags. Create them in **Tenant administration > Roles > Scope (Tags)**.

Fabrikam wants the Seattle team to manage only Seattle:

1. Create the scope tag *Seattle*.
2. Create a role assignment for the group *Seattle admins*, with the scope group *Seattle devices and users* and the scope tag *Seattle*.
3. Put the tag on the existing policies and apps of Seattle.
4. Put the tag on the Seattle devices, by assigning the tag to a device group.

Rules worth points:

- Objects without a tag get the **Default** tag automatically. An object created by an admin inherits the tags of that admin.
- An assignment with **no** scope tag sees every object that its permissions cover.
- A tag assigned to devices through a group replaces the tags set by hand.
- An object or an assignment can have 100 tags at most.
- Not everything can be tagged: corporate device identifiers and Windows Autopilot devices can't. Apple volume-purchased apps inherit the tags of their token.
- Global Administrator and Intune Administrator see everything, whatever the tags.

If an admin has several assignments with different tags, their permissions are merged by default. An opt-in called **scoped permissions**, in public preview, keeps the permissions of each assignment within its own tags; it can't be undone.

> **Exam trap.** The scope **tag** limits what an admin sees; the scope **group** limits whom they can act on. "Regional admins can see the policies but can't assign them to their users" is a missing scope group, not a missing tag.

<!-- section: multi-admin-approval | objectives: 1.3.3 -->
## Multi-admin approval

**Multi-admin approval** requires a second administrator to approve a sensitive change before it applies: protection against an error or a compromised account. Configure it in **Tenant administration > Multi Admin Approval > Access policies**. An access policy protects one type of resource: apps, compliance policies, configuration policies from the settings catalog, scripts, RBAC, tenant configuration (device categories), or device actions (wipe, retire, delete).

You need two administrator accounts at least. The approvers are a security group, which must also be a member group of an Intune role assignment.

1. The requester makes the change and enters a **business justification**.
2. An approver opens the request, reads the difference and approves or rejects it. Nobody can approve their own request, not even a Global Administrator.
3. After approval, the **requester** opens the request and selects **Complete**. Only then does the change apply.

| Fact | Value |
| --- | --- |
| Expiration of a request that nobody processed | 3 days |
| Notifications | None: tell the approver yourself |
| Requests per object | One pending at a time |
| Changes to access policies | Need approval too |
| Automation through Microsoft Graph | Also intercepted; up to 50 enterprise apps can be excluded per policy |

> **Exam trap.** "The request was approved but the app hasn't changed." The approver has nothing left to do: the requester must still select **Complete**.

<!-- section: compliance-policies | objectives: 1.3.4 -->
## Compliance policies for every platform

Compliance has two levels. The **compliance policy settings** apply to the whole tenant (Endpoint security > Device compliance):

| Tenant setting | Default | Recommendation |
| --- | --- | --- |
| Mark devices with no compliance policy assigned as | Compliant | **Not compliant** if you use Conditional Access |
| Compliance status validity period | 30 days (1 to 120) | A device that hasn't reported within this period becomes noncompliant |

**Compliance policies** are created per platform (Devices > Compliance), then assigned to users or devices:

| Platform | Typical settings |
| --- | --- |
| Windows | BitLocker, Secure Boot, code integrity, version and builds, TPM, antivirus, firewall, Defender for Endpoint risk level |
| iOS/iPadOS | Jailbroken devices, version, password, restricted apps, threat level |
| macOS | System integrity protection, FileVault, firewall, Gatekeeper, version |
| Android Enterprise | Rooted devices, Play Integrity verdict, security patch level, encryption, threat level; one profile for personal work profiles, one for corporate models |
| Linux | Distribution and version, encryption, password; settings catalog, device groups only |

BitLocker, Secure Boot and code integrity are measured at startup: a device that has just been encrypted stays noncompliant until it restarts. For a check that no setting covers, Windows, macOS and Linux accept **custom compliance**: a discovery script and a JSON file.

Each policy has **actions for noncompliance**:

| Action | Note |
| --- | --- |
| Mark device noncompliant | Always present, after 0 days by default; a later schedule is a **grace period** |
| Send email to end user | Needs a notification message template |
| Send push notification | iOS/iPadOS and Android, through Company Portal |
| Remotely lock | Not on Windows |
| Add device to retire list | An admin must still confirm the retire |

> **Exam trap.** A compliance policy fixes nothing by itself. To make devices compliant, pair it with a configuration policy that sets the same value: one turns BitLocker on, the other checks it.

<!-- section: compliance-conditional-access | objectives: 1.3.5 -->
## Conditional Access based on compliance

Intune sends the compliance status to Entra ID, and **Conditional Access** decides. It needs Entra ID P1 and the Conditional Access Administrator role.

1. Create and assign the compliance policies, and set devices without a policy to Not compliant.
2. Create the Conditional Access policy: users, target resources, grant control **Require device to be marked as compliant**.
3. Exclude the emergency access accounts and the directory synchronization accounts.
4. Start in **Report-only**, check the sign-in logs, then switch to **On**.

| Requirement | Grant control |
| --- | --- |
| Only devices managed by Intune and healthy | Require device to be marked as compliant |
| Only domain computers, even without Intune | Require Microsoft Entra hybrid joined device |
| Personal phones without enrollment, company data protected in the apps | Require app protection policy (iOS and Android) |
| Compliant device **or** hybrid joined device | Both controls, with **Require one of the selected controls** |

The older control **Require approved client app** has been read-only since June 30, 2026: use Require app protection policy.

A user who isn't enrolled yet isn't locked out: requiring a compliant device doesn't block the Intune enrollment itself. In a browser, the device must be identified: an Edge InPrivate window on Windows counts as noncompliant.

> **Exam trap.** Selecting several controls requires **all** of them by default. "Compliant or hybrid joined" configured with the default option blocks every device that is only one of the two.

<!-- section: windows-hello | objectives: 1.3.6 -->
## Windows Hello for Business

Windows Hello for Business replaces the password with a key protected by the TPM and unlocked by a PIN or biometrics. It satisfies the MFA requirement of Conditional Access.

| Scope | Where in Intune | When it applies |
| --- | --- | --- |
| Whole tenant | Devices > Enrollment > Windows > Windows Hello for Business | At enrollment, for every user; can't target a group |
| Selected groups | Endpoint security > **Account protection**, or the settings catalog | At policy sync, also on devices already enrolled |

| Tenant setting | Default or range |
| --- | --- |
| Use a TPM | Required; Preferred also accepts devices without one |
| Minimum PIN length | 6 (from 4 to 127) |
| Letters and special characters in the PIN | Not allowed |
| PIN expiration | 41 days |
| PIN history | 5 |

To pilot with 50 users, leave the tenant policy on **Not configured** or Disabled and assign an account protection policy to the pilot group.

<!-- section: windows-laps | objectives: 1.3.7 -->
## Windows LAPS

Windows LAPS gives each device a unique local administrator password, rotates it and backs it up. Two configurations are needed for the cloud:

1. In Entra ID, **Devices > Device settings**, enable Microsoft Entra Local Administrator Password Solution. This step is required for Entra joined devices, not for hybrid joined ones.
2. In Intune, **Endpoint security > Account protection**, create a **Local admin password solution (Windows LAPS)** profile and assign it to a **device** group.

| Setting | Values |
| --- | --- |
| Backup directory | Disabled (default), Microsoft Entra ID, or Active Directory: never both |
| Password age | 30 days by default; at least 7 with Entra ID; 365 at most |
| Password length | 14 by default, from 8 to 64 |
| Administrator account name | If empty, the built-in administrator is managed. LAPS doesn't create the account you name, except with automatic account management (Windows 11 24H2 or later) |
| Post-authentication actions | By default, reset the password and sign out, 24 hours after use |

Joined and hybrid joined devices are supported, registered ones aren't. The Intune policy wins over Group Policy and over the legacy LAPS settings.

| Need | Right |
| --- | --- |
| Read a password stored in Entra ID | Cloud Device Administrator or Intune Administrator |
| See when it changes, without reading it | Helpdesk Administrator, Security Reader |
| Rotate it from Intune | Custom Intune role with **Rotate Local Admin Password** |

> **Exam trap.** Deleting the device in Entra ID also deletes its LAPS password. Read the password first if you might still need to sign in locally.

<!-- section: local-groups | objectives: 1.3.8 -->
## Local group membership

The **Local user group membership** profile, also in Endpoint security > Account protection, manages the built-in local groups of Windows: Administrators, Users, Guests, Power Users, Remote Desktop Users and Remote Management Users.

| Action | Result |
| --- | --- |
| Add (Update) | Adds the listed members, keeps the others |
| Remove (Update) | Removes the listed members, keeps the others |
| Add (Replace) | The group contains **only** the listed members |

| Device | How to name the members |
| --- | --- |
| Entra joined | **Users**: pick Entra users or groups; or **Manual**: SID or user name |
| Hybrid joined | **Manual** only, with Active Directory names (`CONTOSO\helpdesk`) or SIDs |

If one policy replaces a group and another updates it, Replace wins. Two policies with conflicting settings for the same group: the conflicting settings aren't sent to the device, so keep one policy per group and per device.

> **Exam tip.** "Remove every local administrator except the helpdesk group" calls for **Add (Replace)**. "Add the helpdesk group and touch nothing else" calls for **Add (Update)**.

<!-- section: key-points -->
## Key points

- Least privilege: a built-in Intune role assigned to a group, limited by scope groups (whom) and scope tags (what they see).
- Scope tags never limit Global Administrator and Intune Administrator; an assignment without a tag sees everything.
- Multi-admin approval: justification, approval by someone else, then **Complete** by the requester.
- Set devices without a compliance policy to Not compliant; the validity period is 30 days by default.
- Compliance reports, configuration sets, Conditional Access blocks.
- Windows Hello for Business: tenant policy at enrollment for everyone, account protection policy for groups.
- Windows LAPS: Entra switch, Intune policy on devices, one backup directory; only a few roles read the password.
- Local groups: Update adds or removes, Replace overwrites the list.
