Once an account exists, most administration is change: a name or address changes, an employee goes on leave, another leaves the company, licenses run short, a password is forgotten or too weak. The exam tests the consequences of each action as much as the action itself: what happens to mail, files and billing when you suspend, archive or delete a user, and which step must come first. This chapter covers user attributes, the account life cycle, transferring Drive data, licenses and passwords.

<!-- section: user-attributes | objectives: 1.1.7 -->
## Modifying user attributes

All per-user changes start from **Directory > Users**, then the user's account page. Most changes take effect within minutes but can take up to 24 hours.

| Change | Effect |
| --- | --- |
| **Profile name** (first and last name) | Changes the name shown in mail, the Directory and Google services; sign-in name and address are unchanged |
| **Primary email address** (rename the username or move to another domain you own) | The user signs in with the new address and keeps all mail, files and data; the old address stops working for sign-in and **becomes an email alias**, so mail sent to it still arrives |
| **Email alias** (Add Alternate Emails) | An extra receiving address at the primary domain, a secondary domain or a user alias domain; up to **30 aliases per user** at no cost |
| **Password** | Reset by an admin; see the password section below |
| Other profile fields (phone, department, manager, employee ID, custom attributes) | Directory information used by the Directory, by SSO apps and by dynamic groups |

Aliases are not accounts:

- A user **can't sign in** with an alias, only with the primary address.
- To **send** as an alias, the user adds it as a "Send mail as" address in Gmail settings; an admin can't do this from the Admin console.
- An alias delivers to **one** user. For an address that several people read, use a group (or Gmail delegation).
- Addresses from a **user alias domain** are added to every user automatically and can't be removed for one user.

Users can be allowed to edit some of their own profile fields and photo; this "Directory profile editing" setting can be applied to an OU or a configuration group.

> **Exam trap.** To keep receiving a departed employee's mail, the exam often expects adding the old address as an alias of the manager after the account is deleted. The address must be free: delete the old account (or rename it) first, because an address can't be both a user and an alias.

> **Exam tip.** Renaming a user is not the same as creating a new user and migrating data. When someone changes their name, rename the account: data, group memberships and shares stay attached.

<!-- section: account-lifecycle | objectives: 1.1.8 -->
## Suspending, archiving, deleting and restoring accounts

| Action | Sign-in | Data | Billing | When |
| --- | --- | --- | --- | --- |
| **Suspend** | Blocked; new email and calendar invitations blocked | Kept; collaborators keep access to shared files; events stay on invitees' calendars | **Charged at the same rate** as an active user, on Annual and Flexible plans | Temporary leave, investigation, departure while data is transferred |
| **Archive** (Archived User license) | Blocked on every system; removed from the Global Address List; can't receive new email or invitations | Kept in place, in the same data region, counted in pooled storage; Vault retention and holds still apply; DLP keeps scanning Drive | Full license freed within 24 hours; the cheaper Archived User license applies | Former employees whose data must be kept for compliance |
| **Delete** | Gone | Data not transferred is deleted after the **20-day** restore window; groups the user created remain | On Annual Plan the license count doesn't drop but the license can be reassigned; Flexible Plan billing is prorated | The person has left and the data is transferred or not needed |

Education Fundamentals, Standard and Plus include Archived User licenses; Enterprise Standard and Plus archive with an Archived User subscription; other eligible editions (such as Business editions) can archive through the **delete flow** (Delete user > archive option), buying the subscription if prompted. An archived user can be **unarchived** (back to the previous status and data; the edition license must then be **assigned manually**, and without an available license the user stays archived) or deleted. Archived users can't be suspended; suspended users can be archived.

**Deleting** (Directory > Users > Delete user):

1. Transfer data first. In the delete flow, a **super admin** can transfer **Drive** files (optionally including unshared files), the **primary calendar** and **Data Studio** (Looker Studio) assets to another user. Other admins must transfer Drive data before deleting.
2. Secondary calendars the user owns are deleted with the user: transfer them beforehand.
3. A user on a **Vault litigation hold** can't be deleted until a Vault admin removes the hold (lifting the hold can take up to 48 hours to take effect).
4. Allow Google Takeout first if the user may download personal data.

**Restoring** a deleted user is possible for **20 days**, by a super admin, if a matching license is available and the username isn't now used by another user, group or alias (rename that one first). Untransferred Gmail, Drive files and calendars come back. After 20 days the data can't be recovered. A suspended user is restored (reactivated) at any time.

> **Exam trap.** "Stop paying for a former employee's license but keep the mail for legal discovery" is archiving, not suspension: a suspended user is billed like an active one. "Stop paying and the data doesn't matter" is deletion.

> **Exam trap.** If you deleted a user without transferring Drive files, restore the user within 20 days, then transfer ownership. The transfer tool doesn't accept an already deleted user as the source.

<!-- section: drive-transfer | objectives: 1.1.9 -->
## Transferring Drive data to another account

To move all files a user owns, go to **Apps > Google Workspace > Drive and Docs > Transfer ownership** (Drive and Docs administrator privilege), enter the source and the destination user, and start the transfer.

- What moves: files and folders the source **owns in My Drive**, including the Computers folders backed up by Drive for desktop. They land in a transfer folder in the destination's My Drive. Files whose parent folder isn't shared with the new owner get a shortcut.
- Sharing doesn't change: everyone who had access keeps it.
- **Shared drive** files belong to the organization, not to a user: they need no transfer when a member leaves.
- Items in the source's **Trash** are not transferred, and are deleted with the user.
- Requirements: both users in your organization; the destination is active (not suspended, archived or deleted), has Drive turned on and enough storage; the source isn't on a litigation hold and isn't deleted. Google recommends suspending the source during the transfer.
- No transfer to or from accounts outside the organization.
- A transfer that runs longer than 36 hours fails and must be restarted. Both users and the admin get an email at the end.

For a **single file**, the owner transfers it, or an admin uses the security investigation tool when the owner is unavailable.

> **Exam trap.** Transferring ownership doesn't remove the source account or its license. The usual offboarding order is: suspend, transfer Drive (and calendars, Looker Studio), then archive or delete.

<!-- section: licenses | objectives: 1.1.10 -->
## Managing licenses

Each user needs a license for the edition, and add-ons (Vault, Google Voice...) are separate licenses.

| Task | Where |
| --- | --- |
| Turn **automatic licensing** on or off per subscription, for the whole organization or per OU | Billing > License settings |
| Assign or remove a license for one user or several users | Directory > Users (user page or list) |
| Assign licenses in bulk | CSV column "New Licenses [Upload Only]" (existing users, 200 per file); CSV can't revoke licenses |

- Assignments can take up to 24 hours. Requires the License management or User management privilege.
- If several subscriptions exist for the same service, automatic licensing can be on for only one of them.
- Automatic licensing on an OU overrides a license given by CSV, without error.
- When licenses run out, automatic licensing leaves some users without a license; in a CSV, rows are served top to bottom and later rows fail with insufficient licenses.
- **Reassigning**: remove the license from the first user, then assign it to the other; no direct move. Wait up to 24 hours before reassigning.
- **Mutually exclusive** licenses: a user can't hold two editions of the same product (a Business Standard license fails for a user who already has Business Starter).
- **Removing** a license can cause data loss: to keep data, archive the user instead.

> **Exam trap.** New users from GCDS or the IdP land without a license if automatic licensing is off for their OU: the account exists but services don't work. Turn on automatic licensing for that OU.

<!-- section: passwords | objectives: 1.1.11 -->
## Administering passwords

**Resetting a password**: on the user's account page, click **Reset password**, generate or type a password, and select the option that asks the user to change it at the next sign-in. Admin-set passwords bypass the strength and length rules, so always force the change.

**Password policy** (Security > Authentication > Password management), per OU (child OUs inherit unless overridden):

| Setting | Behavior |
| --- | --- |
| Enforce strong password | Rejects common, easily guessed and breached passwords; doesn't require character classes |
| Length | Minimum and maximum between 8 and 100 characters |
| Enforce password policy at next sign-in | Users whose password doesn't meet the policy must change it at next sign-in; otherwise they keep it until they change it |
| Allow password reuse | On or off; no configurable history |
| Expiration | Off by default; a period such as 90 or 180 days; pop-up reminders start 30 days before; applies to browser sign-ins, not to OAuth apps or phone-only use |

**Monitoring**: Reporting > User Reports > Accounts shows each user's password strength and length compliance (Reports privilege).

Passwords set by CSV with a hash, the Directory API, Password Sync or GCDS bypass strength and length rules. With SSO, the IdP checks the password: turn off Google password enforcement for those users (policies still apply to SAML users, not to OIDC users).

> **Exam trap.** Raising the minimum length doesn't affect existing passwords until users change them. To force compliance now, select "Enforce password policy at next sign-in"; to force one user, reset the password and ask for a change at next sign-in.

<!-- section: key-points -->
## Key points

- Renaming a primary address keeps the data and turns the old address into an alias; up to 30 aliases per user; aliases can't sign in.
- Suspend = blocked, data kept, still billed. Archive = blocked, data kept for Vault, cheaper Archived User license. Delete = data gone after 20 days unless transferred.
- Super admins can transfer Drive, primary calendar and Looker Studio data in the delete flow; restore within 20 days if you forgot.
- Drive transfer: Drive and Docs > Transfer ownership; My Drive items owned by the source; shared drives need nothing; Trash isn't transferred.
- Automatic licensing per subscription and per OU; reassign = remove then assign; removing a license can lose data.
- Password policy per OU, 8 to 100 characters; force compliance at next sign-in; monitor strength in Reporting > User Reports > Accounts.
