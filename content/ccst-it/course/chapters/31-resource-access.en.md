"I can't get to the shared folder" is one of the most frequent help desk calls. The answer sits in a short chain: the user's identity in a directory, the way they prove it (password and MFA), the connection to the share, the policies applied to the computer, the groups the user belongs to and the permissions on the resource. The exam asks which directory or tool fits a situation, which step comes first, and why access fails when the account looks fine.

<!-- section: directory-services | objectives: 3.1.1 -->
## Directory services: Active Directory, Entra ID and AWS IAM

A **directory service** stores the accounts of an organization (users, groups, computers) and checks who they are (authentication) and what they may do (authorization).

| Service | Where it runs | What it manages | Admin tools a technician meets |
| --- | --- | --- | --- |
| **Active Directory Domain Services (AD DS)** | On-premises servers called **domain controllers** | Domain user and computer accounts, groups, organizational units (OUs), **Group Policy** for domain-joined Windows computers | Active Directory Users and Computers (part of the Remote Server Administration Tools), Group Policy |
| **Microsoft Entra ID** (formerly Azure AD) | Microsoft cloud | Identities for Microsoft 365 and other cloud apps: users, groups, devices, MFA, self-service password reset | Microsoft Entra admin center |
| **AWS Identity and Access Management (IAM)** | Amazon Web Services | Who can sign in to an AWS account and which AWS resources they can use: IAM users, user groups, roles and policies | AWS Management Console |

- Many organizations are **hybrid**: accounts are created in AD DS and synchronized to Entra ID. Groups synchronized from on-premises AD can be managed only on-premises.
- In AWS, the **root user** created with the account has complete access to everything; AWS strongly recommends not using it for everyday tasks. Permissions come from **policies** attached to users, user groups or roles. IAM user groups contain only users: they cannot be nested.

> **Exam trap.** Entra ID is not "Active Directory in the cloud" for domain-joined PCs: it has no domain controllers to join with Group Policy. A setting that must reach domain-joined computers through Group Policy comes from AD DS.

<!-- section: mfa | objectives: 3.1.2 -->
## Multifactor authentication

**Multifactor authentication (MFA)** asks for at least two different kinds of proof: something you **know** (password, PIN), something you **have** (phone, security key, token) and something you **are** (fingerprint, face). Two passwords are still one factor.

| Method | How it works | Notes |
| --- | --- | --- |
| Authenticator app push notification (Microsoft Authenticator) | The app asks the user to approve the sign-in | With **number matching**, the user types into the app the number shown on the sign-in screen; it is enabled for all Authenticator push notifications in Entra ID |
| Software OATH token (authenticator app code) | The app shows a time-based one-time code | Works without a data connection on the phone |
| Hardware OATH token | A small device shows the code | For users without a smartphone; still labelled preview in Entra ID |
| SMS or voice call | A code by text message, or a phone call to approve | Easy, but prone to phishing |
| Passkey (FIDO2), security key, Windows Hello for Business, certificate-based authentication | Cryptographic proof bound to the device or key | **Phishing-resistant**: the methods Microsoft recommends |
| Temporary Access Pass | A time-limited code issued by an administrator | To sign in and register methods when the user has none, for example a new phone |

Help desk situations:

- **New or lost phone**: the user must register MFA methods again. Verify the user's identity first, then let them register (a Temporary Access Pass can be issued for that); do not register a method for them on your own phone.
- **Unexpected MFA prompts** the user did not start: the password is probably known to someone else. The user must deny the request and report it; the password is reset.
- Never ask a user to read you an MFA code.

> **Exam trap.** A user who keeps receiving approval requests they did not trigger must not approve "to make them stop". This is MFA fatigue: deny, report, and have the password changed.

<!-- section: mapped-drives | objectives: 3.1.3 -->
## Mapping shared drives and cloud drives

An **SMB share** is a folder that a server shares over the network, reached by a UNC path `\\server\share`. **Mapping** gives it a drive letter.

In **File Explorer** on Windows 11: select **This PC**, then **More** (…) > **Map network drive**; choose a **Drive** letter, enter the **Folder** path (or **Browse**), select **Reconnect at sign-in** to keep it after the next sign-in, then **Finish**.

From the command line, `net use` maps, lists and removes connections:

```powershell
net use Z: \\fileserver01\finance /persistent:yes
net use
net use Z: /delete
```

`/persistent:yes` restores the connection at the next sign-in; `net use` without parameters lists the current connections. On macOS, the Finder's **Go** > **Connect to Server** takes an address such as `smb://fileserver01/finance`.

If mapping fails, check in order: network or VPN connection, that the server name resolves (try the IP address), the credentials, then the user's permissions on the share. Along the way, compare the path with the documented one: a mistyped server or share name fails whatever the credentials.

**Cloud drives** are reached through each provider's own app, not with `net use`:

| Service | How the user gets a drive-like view |
| --- | --- |
| OneDrive | The OneDrive sync app shows the files in File Explorer and in the Finder; files can stay online-only until opened |
| Google Drive | Google Drive for desktop shows a Google Drive location with My Drive and Shared drives; files are **streamed** (almost no local space) or **mirrored** (full local copy) |
| Dropbox, Box | The desktop app (Dropbox app, Box Drive) adds the cloud storage to File Explorer and the Finder |
| Amazon S3 bucket | Object storage, used through the AWS console, tools or applications. **Mountpoint for Amazon S3** mounts a bucket as a local file system on **Linux only**; it can read and create files but cannot modify existing files |

```bash
mkdir ~/mnt
mount-s3 amzn-s3-demo-bucket ~/mnt
umount ~/mnt
```

> **Exam trap.** A mapped drive that shows a red X or "disconnected" after the user works from home is usually a network or VPN problem, not a permission problem: the server cannot be reached until the VPN is connected.

<!-- section: group-policy-update | objectives: 3.1.4 -->
## Forcing a group policy update: gpupdate and adgpupdate

Domain-joined Windows computers apply **Group Policy** at startup, at sign-in and periodically in the background. After an administrator changes a policy, a technician can apply it immediately with `gpupdate`:

| Option | Effect |
| --- | --- |
| (none) | Applies the policy settings that have changed, for the user and the computer |
| `/force` | Reapplies **all** policy settings, changed or not |
| `/target:computer` or `/target:user` | Updates only the computer or only the user settings (default: both) |
| `/wait:<seconds>` | Time to wait for processing to finish (default 600 seconds; 0 = do not wait, -1 = wait indefinitely) |
| `/logoff` | Signs the user out after the update, for settings applied only at sign-in (user software installation, folder redirection) |
| `/boot` | Restarts the computer after the update, for settings applied only at startup (computer software installation) |
| `/sync` | Makes the next startup or sign-in policy processing synchronous |

```powershell
gpupdate
gpupdate /force
gpupdate /target:user /logoff
gpresult /r
```

`gpresult /r` shows a summary of the policy settings applied and the groups seen for the user and the computer.

On **Linux and UNIX computers joined to Active Directory with the Delinea Server Suite agent** (formerly Centrify), `adgpupdate` is the equivalent: it retrieves group policies from the domain controller and applies them to the computer and the current user immediately.

```bash
adgpupdate
adgpupdate --target Computer
```

> **Exam tip.** Plain `gpupdate` is enough after a policy change. Add `/force` to reapply everything; a setting that still is not applied after `gpupdate` may need a sign-out or a restart (`/logoff`, `/boot`).

<!-- section: password-reset | objectives: 3.1.5 -->
## Resetting passwords

**Verify the caller's identity first**, with the method the organization defines (call back to the number in the directory, manager confirmation, identity questions, an in-person check). A password reset given to the wrong person hands them the account: help desk calls are a favorite social engineering target. Never ask for the user's current password.

| Directory | How to reset | Details |
| --- | --- | --- |
| Active Directory | Active Directory Users and Computers: select the user, **Action** > **Reset Password** | Enter and confirm the new password; select **User must change password at next logon**; select **Unlock the user account** if the account is locked out after too many wrong passwords |
| Microsoft Entra ID | Microsoft Entra admin center: **Entra ID** > **Users**, select the user, **Reset password** | Requires at least the **Password Administrator** role; Entra ID generates a temporary password that the user must change at the next sign-in. For an account synchronized from AD, reset it in AD unless password writeback is enabled |
| Self-service password reset (SSPR) | The user resets their own password after proving their identity with registered methods | Removes the help desk call when it is enabled and the user has registered methods |

Give the temporary password to the verified user through an approved channel, and record the reset in the ticket without writing the password.

> **Exam trap.** A locked-out account and a forgotten password are different problems. If the user knows the password but typed it wrong too many times, **unlocking** the account is enough; a reset is needed only when the password is forgotten or compromised.

<!-- section: group-membership | objectives: 3.1.6 -->
## Checking membership in security and distribution groups

Access to shared resources is granted to **groups**, not to individual users. Two types exist in Active Directory:

| Type | Use | Can grant permissions? |
| --- | --- | --- |
| **Security group** | Assign permissions to shared resources and user rights; can also receive email | Yes |
| **Distribution group** | Email distribution lists only (with an email system such as Exchange) | **No**: it cannot appear in a permission list |

Group **scope** says where the group can be used: **domain local** (permissions within its domain), **global** (members from its own domain) and **universal** (members and use across the forest). In Entra ID, the types are **security groups** and **Microsoft 365 groups**; distribution lists and mail-enabled security groups are managed in the Exchange or Microsoft 365 admin center.

How to check membership:

- **Active Directory Users and Computers**: the user's **Properties** > **Member Of** tab (add or remove groups there).
- **Microsoft Entra admin center**: the user's **Groups** page.
- On the user's computer, what the current session actually uses:

```powershell
whoami /groups
gpresult /r
```

`whoami /groups` lists the groups in the user's **current access token**. A group added after the user signed in is not in that token: the user must **sign out and sign in again** (over a VPN connected after sign-in, lock and unlock while connected, then sign out and in).

> **Exam trap.** A user added to the right group still gets "access denied" on a local resource: they have not signed out and back in since the change. And a user placed in a **distribution** group gains no access at all: permissions need a **security** group.

<!-- section: permissions | objectives: 3.1.7 -->
## Verifying permissions

On a Windows file server, two layers of permissions apply to a shared folder:

| Layer | Applies to | Where to see it |
| --- | --- | --- |
| Share permissions | Access through the network share only | Folder **Properties** > **Sharing** > **Advanced Sharing** > **Permissions** |
| NTFS permissions (file system) | Every access, local or over the network | Folder **Properties** > **Security** tab |

- When both apply, the **most restrictive** one wins: Read on the share and Modify in NTFS gives Read over the network.
- An explicit **Deny** overrides an **Allow**.
- Permissions are usually inherited from the parent folder.
- **Advanced** (on the Security tab) > **Effective Access** shows the resulting access for a chosen user.

Diagnosis order for "access denied": the right account is signed in, the user is in the expected security group (and has signed in again since), the group has the needed permission at both layers, and no Deny applies. Cloud storage follows the same idea: check the sharing settings of the OneDrive or Google Drive item, or the IAM policy for an S3 bucket.

Permissions are changed by the resource owner or an administrator, following **least privilege**: grant only what the job needs, to a group.

> **Exam trap.** Granting Full Control or adding the user to an administrators group "to make it work" is never the right fix. Find the missing permission or group membership, and escalate to the data owner if you are not allowed to change it.

<!-- section: key-points -->
## Key points

- AD DS: on-premises domain, domain controllers, Group Policy. Entra ID: cloud identities for Microsoft 365. AWS IAM: users, user groups (not nested), roles, policies; do not use the root user daily.
- MFA = two different factors. Number matching in Authenticator; phishing-resistant: passkeys, FIDO2 keys, Windows Hello for Business, certificates. Deny unexpected prompts.
- Map SMB shares with File Explorer (Reconnect at sign-in) or `net use Z: \\server\share /persistent:yes`. Cloud drives use the provider's app; Mountpoint for Amazon S3 is Linux only.
- `gpupdate` applies changed policies, `/force` reapplies all, `/logoff` and `/boot` for sign-in and startup settings. `adgpupdate` on Linux or UNIX with the Delinea agent.
- Verify identity before any password reset. Unlock is not reset. Entra ID: at least Password Administrator.
- Security groups grant access; distribution groups only send email. `whoami /groups` shows the current token: sign out and in after a group change.
- Share and NTFS permissions: most restrictive wins, Deny overrides Allow, Effective Access shows the result.
