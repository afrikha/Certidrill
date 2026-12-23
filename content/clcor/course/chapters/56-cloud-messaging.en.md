A pharmaceutical company opens Webex messaging to all its employees. The legal department has four questions. Can a researcher write to a competitor? Can a document leave the company? How long is a message kept? Can we find a deleted message during a trial? The Webex App shows none of these answers: they are policies in Control Hub. This chapter describes who owns a space, the levels of messaging settings, then the policies on external and internal communication, files, retention and compliance. Everything here is cloud. The installation of the Webex App is in chapter 22, and the keys held on-premises (Hybrid Data Security) in chapter 59.

<!-- section: spaces | objectives: 5.6.1 -->
## Spaces, and who owns them

Messages live in **spaces**. A **direct** space connects two people. A **group** space connects several, and can have **moderators**, who alone manage its members and its name. The person who creates a space isn't a moderator automatically: moderation must be turned on for the space. In **announcement mode**, only moderators, bots and integrations can post.

One notion decides most policies: the **owner** of the space, which is an organization, not a person.

| Space | Who owns the content |
| --- | --- |
| Group space | The organization of the person who created it, even after this person has left the company, as long as the organization still has people in the space |
| Direct space between two companies | Each organization owns the content of its own user |

The owner decides how long the content is kept. A user can read this with **View space policy**, in the information of the space.

> **Exam trap.** An employee is a member of a space created by a partner. The retention policy of your company doesn't decide for this group space: the policy of the partner does. Being a member doesn't give ownership.

<!-- section: levels | objectives: 5.6.1 -->
## The service and the levels of settings

A user needs the messaging service first. It is a license, given to one user or by automatic assignment, to the whole organization or to a group. Then the settings apply from the widest to the narrowest:

1. The **organization**: the default values for everybody.
2. A **messaging template**: other values for one or several groups.
3. The **user**: one setting changed for one person. The rest still follows the template.

A messaging template mostly contains collaboration restrictions: file preview, download and upload, animated images, previews of shared links. If a user inherits several messaging templates, the one with the best rank applies. Rank 1 is the highest. The rank is separate for each kind of template: the first messaging template says nothing about the meeting templates (chapter 55).

A change can take several hours to reach the users. Wait before you conclude that a policy doesn't work.

> **Exam tip.** External communication, internal communication and retention are settings of the organization, not of a template. "Change the messaging template" is a wrong answer to "keep messages for a shorter time".

<!-- section: external | objectives: 5.6.1 -->
## Messaging with other organizations

A Webex user can share a space with people of other companies. **External Communication** controls this with a list of domains:

| Policy | Who can be reached | When to use it |
| --- | --- | --- |
| **Allow all external messaging** | Everybody | No restriction needed |
| **Allow all domains except the blocked domains** | Everybody, minus a list | A few known competitors to exclude |
| **Allow selected domains only** | Only the domains of the list | A few known partners |

An **empty** list reverses the intuition:

| Policy | List | Result |
| --- | --- | --- |
| All except blocked | Empty | Nothing is blocked |
| Selected only | Empty | **Everything** external is blocked |

To block all external messaging, choose **Allow selected domains only**, and leave the list empty.

The list can apply to all users except some groups, or only to some groups. Check this second list as carefully as the first: a block list limited to selected groups, with no group selected, affects nobody.

When you add an allowed domain, Control Hub shows its status. **Claimed** means that one organization controls it. **Verified** means that an organization has proved that it owns it. **Unverified** means that nobody has proved it yet: it isn't forbidden, but check the spelling. A CSV import adds domains to the list and never removes any.

**What happens to the spaces that already exist?** This is the classic question.

| Situation after the restriction | Effect |
| --- | --- |
| New space with a forbidden domain | Refused |
| Adding a new forbidden person to an existing space | Refused |
| Forbidden person who is already a member | **Stays**, and can still write |
| Member who leaves the space, then wants to return | May be refused: the policy is checked when a person joins |
| Bot | Not concerned by this policy |

> **Exam trap.** An administrator blocks a domain in the morning, and in the afternoon a user still talks to that company. The policy works: it doesn't remove members from existing spaces. To end the conversation, someone must remove the external people from the space.

Another control prevents users from being invited to **group spaces owned by another organization**. Its aim is compliance: the company then owns all the group spaces in which its employees write.

<!-- section: internal | objectives: 5.6.1 -->
## Separating two departments of the same company

Some rules require a wall inside a company, for example between research and trading in a bank. External Communication can't do it, since both departments use the same domain. **Internal Communication** can. It works with groups synchronized from Active Directory (chapter 58).

| Policy | Effect |
| --- | --- |
| **Allow internal communication** | No restriction. This is the default |
| **Two-way restriction** | A primary group and its policy groups can't communicate with each other, in either direction |
| **Block list and allow list** | A blocked group communicates only inside itself. An allowed group can reach the others, blocked groups included |

Unlike External Communication, this policy can act on existing members. When a person is added to a space, or changes groups, Webex typically removes the people who break the rule from group spaces, and makes direct spaces read-only. **Public spaces**, which any user of the organization can find and join, don't work with this policy.

A user must not be in several groups of these policies. The trading group is on the block list, for example, and the compliance team on the allow list: traders write only to each other, and compliance can write to everybody.

<!-- section: files | objectives: 5.6.1 -->
## Controlling files

Allowing a conversation doesn't mean allowing every file. The restrictions answer different questions, and can be combined:

| Question | Restriction |
| --- | --- |
| Who? | Your users in spaces owned by others; external users in your group spaces; the members of one group |
| With which client? | Web client, desktop app, mobile app, bots |
| Which action? | Preview, download, upload: three separate choices |
| Which file? | An allow list of extensions, and a maximum size |
| From where? | Only from the networks of the company, given by their addresses |

Read each word of the requirement.

- "Employees may read files on a phone, but not keep them": block the **download** on mobile apps, and leave the preview.
- "No file in the spaces of our partners": restrict **internal users in externally-owned spaces**.
- "Partners may talk with us but not take our files": restrict **external users in internal group spaces**. This choice doesn't apply to direct spaces with an external user.
- "Only PDF and Word files": **allow** the extensions. What isn't in the list is refused.

For the restriction by network, Control Hub needs the addresses that Webex sees, so the **public** addresses of the company. A list of private ranges such as 10.0.0.0/8 is a mistake: the address translation replaces them before the traffic reaches Webex.

> **Exam trap.** The file settings of Messaging don't apply to meetings. If a user can still send a file during a meeting, look at the meeting settings (chapter 55).

<!-- section: compliance | objectives: 5.6.1 -->
## Retention, legal hold and search

**Retention** defines how long Webex keeps messages, files and whiteboards. Control Hub has one value for **direct** messages and one for **group** messages. It applies to what already exists, not only to what is written tomorrow. When the period ends, the content is destroyed and can't be recovered.

What happens when a **user** deletes a message? It disappears from the space, but the system keeps it until the end of the retention period.

| Need | Tool | Who uses it |
| --- | --- | --- |
| Remove old content for everybody | Retention policy | Administrator |
| Find messages, deleted ones included | **eDiscovery** search | **Compliance officer** |
| Keep the content of some people during a trial | **Legal hold** | Compliance officer |
| Check messages and files continuously, or archive them | External software that reads the **Events API** | An integration authorized by a compliance officer |

The compliance officer is a role to give explicitly. In Control Hub, an administrator without it can't run a search in the messages of users. Full administrators can't give it to themselves: another one must do it. In a group space created by another company, the search returns only what your own people wrote. Each search is recorded for audit.

A **legal hold** suspends the destruction for the people named in a **matter**. While the matter is active, the content of their spaces that belong to your company is kept, even if the retention period has ended, including the spaces that they join or leave later. When the matter is released, the ordinary retention policy applies again. A hold can be placed on an active user, not on a user who has already been deleted: place it before the account is removed.

> **Exam trap.** Don't lengthen the retention of the whole company for a trial that concerns three people. This keeps the content of everybody, and exposes it. The legal hold is the answer.

The Events API is the base of **data loss prevention** (DLP): external software reads the events, finds a card number in a message, and deletes the message. The Events API reports what has already happened; file restrictions act before. Chapter 57 explains tokens and scopes.

<!-- section: diagnosis | objectives: 5.6.1 -->
## Case and diagnosis

The pharmaceutical company configures this:

```text
External Communication    Allow selected domains only: lab.example
Applies to                All users except selected groups (none selected)
Files                     External users in internal group spaces: download blocked
Retention                 Direct messages 90 days, group messages 360 days
```

| Observation | Explanation |
| --- | --- |
| A user can't create a space with `anna@clinic.example` | The domain isn't on the list |
| The same user still writes to `paul@clinic.example`, in a space of last year | Existing members keep their right |
| A partner of `lab.example` downloads a file received in a direct message | The restriction covers group spaces only |
| A group message of four months ago is visible, a direct one of the same day is gone | Two retention values |
| A researcher deleted a message last week, and the lawyers read it | It stays until the end of the retention period |
| A message is missing from a space created by `lab.example` | The policy of the owner applies there |

Ask the questions in this order: who **owns** the space, when did the person **join**, which **policy** concerns the user, and has the change had time to apply?

<!-- section: key-points -->
## Key points

- A group space belongs to the organization of its creator. The owner's retention policy applies.
- Settings: organization, then messaging template by group, then user. Rank 1 wins.
- An empty allow list blocks all external messaging; an empty block list blocks nothing.
- **External Communication** is checked when people join. It doesn't remove existing members, and doesn't concern bots.
- **Internal Communication** separates groups of one company, and can remove existing members.
- File rules distinguish preview, download and upload, user, client, type and network.
- Retention destroys, legal hold suspends the destruction, eDiscovery finds. The last two need the compliance officer role.
