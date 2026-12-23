A company already keeps its employees in a directory, usually Microsoft Active Directory. Cisco Unified Communications Manager (Unified CM) can copy these people instead of asking an administrator to type them again, and it can let the directory check their passwords. These are **two separate functions**. The end of this chapter answers another question: what may each account see and change? Everything here is on premises, on Unified CM 15. How the cluster reaches the directory (name, port, certificate, account) is in chapter 18, and cloud directories are in chapter 58.

<!-- section: two-kinds-of-users | objectives: 3.7.1 -->
## End users and application users

Unified CM has two kinds of accounts.

| | End user | Application user |
| --- | --- | --- |
| Represents | A person | A program, or an administration account |
| Examples | An employee with a phone and a voicemail box | The account of a recording server, the administrator created at installation |
| Can come from LDAP | Yes | No |
| Credentials | A **password** and a **PIN** | A password |

The **password** opens web pages and applications, such as the Self Care Portal, where people change the settings of their own phone. The **PIN** is typed on a phone, for example for Extension Mobility (signing in on a shared phone).

An end user is either **local**, created in Unified CM, or **LDAP synchronized**, copied from the directory. A cluster can have both: the passwords of local users are always checked in the Unified CM database.

<!-- section: sync-or-authentication | objectives: 3.7.1 -->
## Synchronization and authentication are not the same thing

**LDAP synchronization** copies users and their data (name, user ID, phone number, email address) into the Unified CM database. **LDAP authentication** copies nothing. When an end user signs in, Unified CM asks the directory whether the password is right.

| Requirement | Answer |
| --- | --- |
| Create 3,000 end users without typing them | Synchronization |
| One password for the computer and the Self Care Portal | Synchronization **and** authentication |
| A recording application signs in to Unified CM | Neither: it is an application user |

Where each credential is checked:

| Credential | LDAP authentication off | LDAP authentication on |
| --- | --- | --- |
| Password of a synchronized end user | Unified CM database | **LDAP directory** |
| Password of a local end user | Unified CM database | Unified CM database |
| End user PIN | Unified CM database | Unified CM database |
| Application user password | Unified CM database | Unified CM database |

With LDAP authentication, the **credential policy** of Unified CM (minimum length, expiry, lockout) no longer applies to the passwords of synchronized users: the rules of the directory do. These passwords can't be changed in Unified CM either, only in the directory.

> **Exam trap.** "After LDAP authentication was enabled, users sign in to the Self Care Portal with their Windows password, but Extension Mobility refuses it." Nothing is broken. Extension Mobility asks for the PIN, and the PIN is never checked in LDAP.

The administrator account created at installation is an application user: its password is always checked in the Unified CM database. Keep it in a safe place for the day when the directory has a problem.

<!-- section: configure-sync | objectives: 3.7.1 -->
## Configuring synchronization, in order

The order matters: some choices can't be changed later.

1. **Prepare what the new users will receive.** Access control groups (see below), a default credential policy, and a **feature group template**. The template brings the user and service profiles, and the line and device templates.
2. **Activate the Cisco DirSync service** on the publisher, the node that holds the writable database. Without this service, nothing is synchronized.
3. **Enable synchronization in LDAP System.** Choose the type of LDAP server and the **LDAP attribute for user ID**. This attribute fills the **User ID** field of every end user. For Active Directory, it is usually `sAMAccountName`, the Windows sign-in name.
4. **Create a filter**, if you don't want everybody.
5. **Create the LDAP directory configuration**, also called the synchronization agreement.
6. **Run the first synchronization**, with **Perform Full Sync Now** or by waiting for the schedule.
7. **Configure LDAP authentication**, if it is required. It has its own page.

The agreement of step 5 holds these settings:

| Setting | What it decides |
| --- | --- |
| **LDAP Manager Distinguished Name** and password | The directory account that Unified CM uses to read the directory |
| **LDAP User Search Base** | The branch of the directory where the search starts |
| **LDAP Custom Filter** | Which users of this branch are kept |
| Schedule, user fields | When the copy is refreshed, which attribute fills which field |
| Access control groups | The groups that all imported users receive |
| Feature group template | The profiles and templates applied to new users |
| Mask, or pool of directory numbers | The primary extension given to new users |
| Server, port, **Use TLS** | Where the directory is, and whether the connection is encrypted |

**The search base** is written as a distinguished name. `OU=Lyon,DC=example,DC=com` keeps only the people in the Lyon branch and below.

**The filter** uses the LDAP filter syntax of RFC 4515, always in parentheses. This one keeps user accounts that have a phone number:

```text
(&(objectClass=user)(telephoneNumber=*))
```

Use a filter when the people that you want are spread over several branches. If several agreements search the same branch, their filters must not overlap: no user may match two of them.

**Two fields.** The email addresses in the directory must be unique or empty. The **directory URI**, an address that can be dialed like a number, is filled from the attribute that you choose.

**People who aren't imported.** With **LDAP Search**, UDS (chapter 37) sends the searches of the clients to the directory, without any import.

**The mask** builds an extension from the phone number of the directory. The digits of the mask replace those of the number, and each `X` keeps one, counted from the right:

| Number in the directory | Mask | Primary extension |
| --- | --- | --- |
| 5550123 | 2XXX | 2123 |
| 5550187 | 2XXX | 2187 |

<!-- section: secure-ldap | objectives: 3.7.1 -->
## Encrypting the connection

Unified CM supports **LDAPS**, LDAP inside TLS from the first byte. It doesn't support **StartTLS**, where a clear connection is upgraded later.

- Load the certificate chain of the LDAP server into the **tomcat-trust** store. Cisco's technical note also loads it into CallManager-trust on the publisher.
- Restart the Cisco Tomcat service. If synchronization on the secure port fails after this restart, restart Cisco DirSync.
- Select **Use TLS** and set the secure port: 636, or 3269 for the global catalog of Active Directory, a server that knows the users of all the domains of a forest.
- Enter the server by its **name**. By default, Unified CM compares the name that you typed with the name in the certificate, so an IP address fails.

Synchronization and authentication have separate pages: secure both. User passwords travel through the second.

<!-- section: life-of-a-user | objectives: 3.7.1 -->
## After the first synchronization

**The agreement is closed.** After the first synchronization, you can't edit its configuration: not the feature group template, and not the access control groups. New people in the directory are still imported. To change users already imported, use the **Bulk Administration Tool**.

**The template works once.** The feature group template is applied when a user is created. If you change the template and run a full synchronization, the existing users keep their old settings.

**The directory owns the fields.** The synchronized fields of an end user can't be changed in Unified CM. Correct a wrong last name in the directory, then synchronize.

**A deletion takes time.** When a person is deleted in LDAP, Unified CM removes the user after **24 hours**, not at once.

**Leaving LDAP is possible for one user.** The button **Convert to Local User** cuts the link: the fields can be edited, and later synchronizations no longer update this user.

> **Exam trap.** A template or a group that was forgotten in the agreement isn't repaired by **Perform Full Sync Now**.

<!-- section: ldap-diagnosis | objectives: 3.7.1 -->
## Finding the fault

Which function fails? "The user doesn't exist in Unified CM" is synchronization. "The user exists, but the password is refused" is authentication.

| Symptom | First check |
| --- | --- |
| No user at all is imported | Cisco DirSync activated on the publisher; synchronization enabled; manager account |
| Some users are missing | Search base, filter |
| Synchronization stopped after the change to LDAPS | Port, certificate chain in tomcat-trust, server name |
| All synchronized users exist, all passwords are refused, PINs work | LDAP authentication page: server, port, search base, manager account |
| An imported user can't open the Self Care Portal | Access control group: Standard CCM End Users |

**Worked case.** A company has the search base `OU=Lyon,DC=example,DC=com` in its LDAP directory configuration. It opens an office in Nantes and creates a second agreement with `OU=Nantes,DC=example,DC=com`. The Nantes users appear in Unified CM, but none can sign in with a password. The cluster has a single authentication configuration, with **one** search base, still the Lyon branch. It must cover the users of all agreements, here with `DC=example,DC=com`.

<!-- section: rbac-model | objectives: 3.7.2 -->
## Role, access control group, user

**Role-based access control (RBAC)** puts two objects between a person and a right:

- A **role** is a list of permissions on the pages (resources) of one application, for example Cisco Unified CM Administration. Each resource has the privilege **read**, **update**, or nothing. Read shows the settings; update changes them.
- An **access control group** is a list of users, with one or more roles attached.

A role covers one application: for a second one, create a second role. Privileges go in a role, the role in a group, the user in the group. Changing the roles of a group changes the rights of all its members.

Standard groups to recognize:

| Standard group | What its members can do |
| --- | --- |
| Standard CCM Super Users | Everything in Unified CM Administration |
| Standard CCM Read Only | Look at the configuration, without changing it |
| Standard CCM End Users | Open the Self Care Portal |
| Standard CCM Server Monitoring | Use the monitoring tools and Cisco Unified Serviceability |
| Standard CTI Enabled | Let an application control phones (CTI, computer telephony integration). Add **Standard CTI Allow Control of All Devices** to avoid an association for each phone |

A **standard role** can't be edited, and the roles of a **standard group** can't either: you can only add or remove its users and change its rank. To adapt one, **copy** it, then edit the copy.

**Worked case: a help desk.** The help desk must add phones and users, but not touch the call routing.

1. Create a custom role for Cisco Unified CM Administration, with update on the phone and end user pages, and nothing on route patterns.
2. Create an access control group, for example `Help Desk`.
3. Attach the role to the group, with the standard role **Standard CCM Admin Users**. According to Cisco's administration guide, this role grants the right to sign in to Unified CM Administration.
4. Add the help desk users to the group.

Without step 3, the group has members but gives no right. If the agents must not assign users to groups, remove this right in the **Advanced Role Configuration** of the custom role, before step 2. The same page can also stop them from changing their **own** permissions. If you use ranks (next section), define them before everything else, because each group receives one.

<!-- section: rank-and-overlap | objectives: 3.7.2 -->
## User rank and overlapping rights

A help desk agent who may edit access control groups could try to join the super users. The **user rank** prevents this. It goes from 1, the highest, to 10. Every user and every group has a rank, and a user can join only the groups whose rank number is **equal to or greater than** the user's own.

| User | Group of rank 1 | Group of rank 4 | Group of rank 8 |
| --- | --- | --- | --- |
| Rank 1 | Allowed | Allowed | Allowed |
| Rank 4 | **Refused** | Allowed | Allowed |
| Rank 8 | **Refused** | **Refused** | Allowed |

By default, everything has rank 1, so rank protects nothing until you configure it.

**Overlapping rights.** A user can be in several groups that give different privileges on the same page. An enterprise parameter, **Effective Access Privileges For Overlapping User Groups and Roles**, decides:

| Value | A user has read from one group and update from another |
| --- | --- |
| **Maximum** (default) | Update |
| **Minimum** | Read |

> **Exam trap.** Adding a person to Standard CCM Read Only doesn't make this person read-only if another group gives update. With the default value, the highest privilege wins. Remove the other group.

The **User Privilege Report**, opened from the page of a user, lists the groups, roles and privileges of this user. The service parameter **Disable User Accounts unused for (days)** disables the accounts that nobody uses any more. The default, 0, turns it off.

<!-- section: key-points -->
## Key points

- Synchronization copies users; authentication checks end user passwords in the directory. PINs, local users and application users always stay in Unified CM.
- Order: groups and template, Cisco DirSync, LDAP System, filter, agreement, first synchronization, authentication.
- After the first synchronization, the agreement can't be edited, and the template isn't applied again.
- LDAPS yes, StartTLS no; the chain goes in tomcat-trust; use the server's name.
- A user deleted in LDAP leaves Unified CM after 24 hours.
- Privileges, role, group, user. Standard roles are copied, not edited.
- Rank 1 is the highest. Overlapping rights: maximum by default.
