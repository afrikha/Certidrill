Adding a user to Webex takes one minute. Choosing the right *way* to add three hundred, finding the forty who already created an account by themselves, and removing somebody without surprises takes more thought. This chapter compares the methods, explains how to claim existing accounts, and follows a user through changes of licence, address and status. Chapter 12 configures the synchronization with a directory, chapter 11 single sign-on, and chapter 22 the administrator roles.

<!-- section: methods | objectives: 4.1.1 -->
## Which method for which need

| Method | Choose it when | Remember |
| --- | --- | --- |
| **Manual**, by email address | A pilot, a few people | Not available for users who come from a synchronized directory |
| **CSV file** | Many users, no directory, or many licence changes | One import can add and modify |
| **Directory Connector** | Active Directory is the reference | The directory decides afterwards |
| **Entra ID or Okta** (SCIM) | The cloud directory is the reference | No server to install |
| **People API** | A script or an HR tool creates the accounts | Can also assign licences and roles |
| **Claim users** | People already have a Webex account with your domain | The domain must be verified |
| **SAML just-in-time** | An account should appear at the first sign-in with SSO | Creates and updates, but doesn't remove leavers |
| **Self-registration** | Nothing was planned | People sign up alone, by default outside your organization |

Two questions separate most cases. *Is there a directory that must stay the master?* Then synchronize. *Do the accounts already exist elsewhere in Webex?* Then claim them: adding them again isn't the answer.

A language school with 25 employees and no directory uses the manual method or a file. A hospital that wants leavers to lose their access automatically needs a synchronization: neither a CSV file nor just-in-time creation follows departures.

> **Exam trap.** "Users come from Directory Connector, and one new employee is urgent: add this person by hand in Control Hub." It isn't possible. Create the account in Active Directory, then synchronize.

<!-- section: before-adding | objectives: 4.1.1 -->
## Prepare before you add

Three settings act at the moment of creation. Prepare them first.

**Licences.** An **automatic licence assignment** gives services to new users, for the whole organization or for a group. Without it, a user who arrives by synchronization has an account but no paid service.

**Emails.** By default, each new user receives an invitation. If the setting for automatic activation emails is off, new users don't receive one: send your own message with the instructions. Users converted from a free account still receive theirs.

**Domain.** When the domain is verified and claimed, single sign-on is active and the emails are suppressed, accounts are ready before the first sign-in. Chapter 42 explains verified and claimed domains.

The rules of automatic assignment are tested in detail:

| Situation | Result |
| --- | --- |
| Assignment for the organization and another for the group | The user receives both sets |
| User in two groups with assignments | The licences add up |
| User in a group nested inside the group | Nothing: only direct members count |
| Existing users | Concerned only if you choose **Existing users** |
| User created with specific licences, by file, by API or by hand | The automatic assignment doesn't apply |
| Assignment deleted later, or user removed from the group | **Preserve licenses for existing users** decides: on, the users keep the licences; off, they lose them, and those given by hand too |

> **Exam trap.** The administrator creates a group assignment, and only the people added afterwards receive the service. The assignment was limited to **Future users**. No synchronization or new invitation corrects this: edit the scope to include existing users.

<!-- section: csv | objectives: 4.1.1 -->
## The CSV file

Export the current file from Control Hub each time. An old file carries old values and causes errors. Only the email address is mandatory to create an account; users with calling also need a location.

For the services, each column contains `TRUE` or `FALSE`, and the **import behavior** decides what `FALSE` means:

| Import behavior | `TRUE` | `FALSE` |
| --- | --- | --- |
| **Add services only** | Adds the service | Ignored |
| **Add and remove services** | Adds the service | **Removes** it |

A company imports this shortened file:

```text
User ID/Email              Messaging   Meetings   Calling
ana.lopez@example.com      TRUE        TRUE       FALSE
karim.haddad@example.com   TRUE        FALSE      TRUE
```

Today, both users have the three services. With **Add services only**, nothing changes. With **Add and remove services**, Ana loses calling and Karim loses meetings: four licences remain out of six. Same file, two results.

For new users who should receive the automatic licences, leave the service columns empty and choose **Add services only**.

Never change the column **User ID/Email** to give somebody a new address: the import creates a *second* user, without the old data.

One more classic: a spreadsheet program can remove the `+` at the start of phone numbers when it saves the file. Check the numbers before the import.

> **Exam tip.** An import runs as a task in Control Hub. Open the task and read its errors before you tell the users that everything is ready.

<!-- section: claiming | objectives: 4.1.1 -->
## Claiming users who already exist

Somebody signed up with a work address before the company bought Webex. The account is in the general organization of free users, or in another organization. The administrator can't add this address, and can't manage the account. **Claiming** brings the user into your organization.

The conditions:

1. Your domain is **verified**. It doesn't need to be claimed.
2. If Directory Connector is active, **stop the synchronization** first. A run could delete claimed users who aren't in the directory.
3. The user's present organization doesn't use SSO or directory synchronization, and hasn't verified the domain itself. Otherwise the user isn't in the list.

You then select users from a list, or use a CSV file for a larger number, and assign the licences. After the claim, add the users to the directory if needed, do a **dry run**, and start the synchronization again.

What the user sees: an email explains that the company now manages the account. The person chooses what happens to the *old* one:

| Choice of the user | Old content |
| --- | --- |
| Change the email address of the old account | Stays in the old account, under the new address |
| Delete the old account | Deleted for good |

In both cases, the old messages and files **don't move** to the managed account.

A claim is presented as permanent. There is one way back, **Retract user claim**, and it is narrow: the user hasn't signed in since the claim, the claim is at most 14 days old, and the domain isn't claimed at that moment. If it is claimed, release it, retract the claim, then claim the domain again. Once the person has signed in, it is too late.

> **Exam trap.** *Claim a domain* and *claim a user* are different actions. Claiming the domain reserves it for the future: new sign-ups arrive in your organization. It doesn't move a single existing account. For those, claim the users.

If the company also has a site still managed in Site Administration, claim the users **before** you convert the site. Users claimed afterwards can lose access to their meetings and recordings.

<!-- section: self-registration | objectives: 4.1.1 -->
## Self-registration

By default, anybody can create a Webex account with an email address, alone or after an invitation from a colleague. The result depends on the domain:

| State of the domain | Where the new account goes |
| --- | --- |
| Not claimed | The general organization: you must claim the user later |
| Claimed | **Your** organization |
| Claimed, and self-registration turned off | Nowhere: the sign-up is refused |

The option to turn off self-registration is available only when you have claimed a domain. Use it when the directory must be the only source of accounts. But keep it on if you rely on SAML just-in-time creation.

<!-- section: modify | objectives: 4.1.1 -->
## Modifying a user

| Change | How | Consequence |
| --- | --- | --- |
| Licences of one person | On the page of the user | Host or attendee is chosen for each site |
| Licences of many people | CSV file, group assignment or API | See the import behavior above |
| Settings of a team | Group and template (chapter 42) | Not a licence |
| Main email address | Control Hub, or the directory if users are synchronized | The user must sign in again, and the devices must be assigned again |
| Second address for sign-in | **Alternative email address** | Its domain must be verified, and the address unique |

Changing the address keeps the same user. Deleting the account and creating another one with the new address makes a *different* person for Webex, without the old spaces.

The alternative address solves a frequent case: people sign in with one address and their calendar uses another. The **main** address must be the one of the calendar; the other becomes the alternative.

> **Exam trap.** With Directory Connector, the email field can't be edited in Control Hub. This isn't a missing role: change the address in Active Directory and synchronize.

**External people** are a special case. To let a consultant from another company host meetings on your site, assign a Webex Meetings licence to the consultant's existing Webex account. The consultant accepts the invitation and stays a user of the other organization. Automatic assignments don't apply. To end the arrangement, remove the licences.

<!-- section: status-removal | objectives: 4.1.1 -->
## Status, deactivation, deletion

| What you see | Meaning | Action |
| --- | --- | --- |
| **Active** | The user has signed in | None |
| **Pending** | The identity isn't confirmed yet | **Resend invitation** |
| **Suspended** | An administrator stopped the access | Reactivate when appropriate |
| Locked by Cisco for suspected fraud | Not an action of your administrators | Contact support |

When someone leaves, choose between two actions:

- **Deactivate**: the user can't sign in, but the account still exists. This is right for a long leave, or while someone checks what must be kept. After a configurable delay, a deactivated user who isn't synchronized is deleted. A user deactivated in the *directory* is kept without a time limit.
- **Delete**: the user loses the services and disappears from spaces and teams. The messages already posted in spaces **aren't** deleted with the account: the retention policy of the space's owner decides.

If the user had a multiplatform desk phone, the deletion also removes the phone from Control Hub. The phone resets itself if it is online; otherwise, reset it by hand (chapter 36).

For synchronized users, both actions belong to the directory. In Control Hub, you can resend an invitation, but not deactivate or delete. A synchronized user who was deleted stays for a few days in the list of deleted users, and a permanent deletion from there frees the licence earlier. To disable Directory Connector doesn't shorten this wait.

A case to finish. An employee leaves a company on Friday, and the manager asks: "Block the access now, and keep the messages for the lawyers." The users come from Active Directory. The right action is to **disable** the account in Active Directory and run a synchronization. Deleting it starts a countdown, and an action in Control Hub isn't possible. Keeping content for a legal case is the work of the compliance officer (chapter 62).

<!-- section: key-points -->
## Key points

- A directory is the master: synchronize. The account already exists: claim. A few people: by hand.
- Prepare the automatic licences first. Default scope: future users. Nested groups don't count.
- CSV: `FALSE` removes a service only with **Add and remove services**.
- Claiming users needs a verified domain, and the synchronization stopped, then a dry run.
- Old content never moves to the managed account. A claim can be retracted only before the user signs in.
- A claimed domain captures new sign-ups; it doesn't move existing accounts.
- Synchronized users: address, deactivation and deletion are changed in the directory.
- Deactivate keeps the account; delete removes it, but not the messages posted in spaces.
