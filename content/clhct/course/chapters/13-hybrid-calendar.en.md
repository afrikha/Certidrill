Hybrid Calendar connects the company's calendar to Webex. A user types a keyword in the location of an invitation, and the join details appear in it. The meeting shows in the meetings list of the Webex App, and room devices display a **Join** button at the right time. No plug-in is installed in Outlook or in the browser. This chapter configures the service with the two cloud mail services of the exam topic, Microsoft 365 and Google Calendar: the permission, the users, the rooms, the keywords, then what fails.

<!-- section: how-it-works | objectives: 1.3.1 -->
## What happens after Save

1. The user creates a meeting and types `@webex` in the **Location** field.
2. The calendar system notifies Hybrid Calendar, which has subscribed to the changes of this user's calendar.
3. Hybrid Calendar obtains an encryption key and encrypts the meeting information.
4. It validates the meeting and the invitees, and creates a Webex space if the keyword asks for one.
5. It retrieves the join details, for example those of the user's Personal Room.
6. It writes them into the invitation. The organizer and the invitees receive the updated meeting.

The service works in the cloud, with the programming interface of the calendar system. It reads and writes the **organizer's calendar**, so it needs a permission in the mail system. This is the heart of the configuration.

Users also gain a presence status: when they turn on automatic replies in Microsoft 365, or the vacation responder at Google, their picture in Webex shows that they are out of the office.

<!-- section: which-variant | objectives: 1.3.1 -->
## Which variant for which mailbox

| Mailboxes | Variant | On the premises |
| --- | --- | --- |
| Microsoft 365 (Exchange Online) | Cloud-based Hybrid Calendar with Microsoft 365 | Nothing |
| Google Calendar | Cloud-based Hybrid Calendar with Google Calendar | Nothing |
| Exchange servers of the company | Calendar Connector | Connector on an Expressway-C |

The third line is outside this exam topic, and it serves as contrast: a stem that says "cloud mail" never needs an Expressway. During a move from Exchange to Microsoft 365, the connector and the cloud service can run together: the connector serves the mailboxes that are still on the company's servers, and the cloud service takes the users of Microsoft 365.

> **Exam trap.** Google Calendar and Microsoft 365 can't both be used with the cloud-based service in one Webex organization. After a merger, one of the two must be chosen. *Several tenants* of Microsoft 365, on the other hand, can be added to one organization.

<!-- section: prerequisites | objectives: 1.3.1 -->
## Prerequisites common to both

| Prerequisite | Why |
| --- | --- |
| The calendar's **primary email address** equals the user's address in Webex | It is the only link between the two accounts |
| Activated Webex account | The user has signed in to the Webex App once, or the administrator has **verified** the email domain. Claiming it isn't necessary |
| Licensed mailbox or account | Hybrid Calendar can't work on a mailbox that doesn't exist |
| **Personal Room** enabled for the site and for the user | `@webex` uses it by default |
| Right Webex site known | The default site is used unless the user's Personal Room setting names another one. For many users, set `preferredWebExSite` by CSV file |

Each user has one address and one calendar integration. Meetings that arrive in a second mailbox aren't processed.

A company where people sign in as `alopez@corp.example.com` but receive mail as `ana.lopez@example.com` must keep the second one as the **primary** address in Webex. The first can be an alternative address, for sign-in only (chapters 11 and 12).

<!-- section: microsoft-365 | objectives: 1.3.1 -->
## Configuring Microsoft 365

Webex is an application registered in Microsoft Entra ID. The company **consents** to its permissions once for the tenant, and Webex then receives OAuth tokens. It never sees or stores the administrator's password.

1. In Control Hub, open the Hybrid Calendar card for Microsoft 365 and add a **tenant**.
2. Sign in to Microsoft 365 with an account that can authorize such an application, for example a **Global Administrator** or a **Privileged Role Administrator**, and accept the permissions.
3. Enter the address of a mailbox for the **test**. Webex tries to create an event in its calendar.
4. If rooms must schedule meetings, enter the address of a **workspace scheduling account**. It becomes the organizer of these meetings.
5. Choose the default Webex site for `@webex`.
6. Enable the users.

| Permission requested | Used for |
| --- | --- |
| Read and write calendars in all mailboxes | Read the meeting, add the join details |
| Read and write mailbox settings | Language of the user, out-of-office status |
| Read domains | Find the right tenant |
| Read directory role settings | Check that the person who consents is a Global Administrator |

Two security questions come back often. "Can Webex read all the calendars?" The permission covers the whole tenant, but the service accesses only the users that you **enable** in Control Hub. "We want a technical limit too." Microsoft's settings can restrict the application to chosen mailboxes, before or after the setup.

For the workspace scheduling account, use a licensed **user** mailbox, not a room mailbox, and don't assign it to a Webex account. In a large company it receives very many events: give it a retention policy and watch its size.

> **Exam trap.** A full administrator of Control Hub isn't enough. If the wizard stops at the Microsoft page, the missing right is in the **Microsoft 365 tenant**. If the consent is later revoked there, use **Authorize** on the tenant in Control Hub to grant it again.

<!-- section: google | objectives: 1.3.1 -->
## Configuring Google Calendar

Google offers two forms of permission:

| Option | Scope | Point to watch |
| --- | --- | --- |
| **Domain-wide Delegation** | Calendars of users and rooms | An administrator copies the **Client ID** and the **scopes** from Control Hub into the Google Admin console |
| **Workspaces Only** | Room calendars only | A Google super administrator account authorizes it, and the authorization expires every **180 days** |

With domain-wide delegation:

1. In the Google Admin console, add an API client with the Client ID and the scopes shown in Control Hub.
2. Back in Control Hub, enter a licensed test account.
3. For rooms, give an account that may manage the room calendars. The domain of its address must be verified in Control Hub.
4. Choose the default Webex site.
5. Enable the users one by one or in bulk.

The room addresses have a special form. In Control Hub, enter the resource address that Google generated, not a friendly name:

```text
c_0123456789012345678901@resource.calendar.google.com
example.com__3130313639353739333032@resource.calendar.google.com
```

The second, older form starts with a domain: this domain must be verified in Control Hub.

Google can also add its own video link to each new event. Turn this option off in the Google calendar settings, so that the invitation contains only the Webex details.

> **Exam trap.** "The rooms lost their Join button after about six months, and nothing was changed." With **Workspaces Only**, the authorization has expired. Click **Reauthorize**. Domain-wide delegation has no such period in the documentation.

<!-- section: users-rooms | objectives: 1.3.1 -->
## Enabling users and rooms

Authorizing the tenant enables nobody. Turn on **Calendar** for each user, individually or with a CSV file, and select the right provider. The status goes from **Pending Activation** to **Activated**.

| Status or event | Meaning |
| --- | --- |
| Activated | The subscription to the calendar works |
| Error | Hybrid Calendar couldn't validate the user. With Microsoft 365, it retries after 60 minutes, and after 24 hours if it fails several times |
| Mailbox just moved from Exchange to Microsoft 365 | The user passes through Error, then becomes active. Allow time before you change anything |

For a room device to show the **Join** button, called *One Button to Push* (OBTP), three conditions must be met:

- the workspace of the device has the **Calendar** option turned on, with the right provider and the address of the room mailbox or resource;
- the organizer invites this **room**, not only the people;
- for Personal Room meetings, the organizer's Personal Room is associated with their Webex account.

The **User Status Report** lists the users in error with the details.

<!-- section: keywords | objectives: 1.3.1 -->
## Keywords

| In the Location field | Default result |
| --- | --- |
| `@webex` | Join details of the organizer's **Personal Room** |
| `@meet` | Join details of a **Webex space**, created with the invitees |
| `@webex:space`, `@meet:space` | A space, whatever the default is |
| `@webex:myroom`, `@meet:myroom` | The Personal Room, whatever the default is |
| `@webex:onetime`, `@meet:onetime` | A one-time Webex meeting |

An administrator can change what `@webex` and `@meet` do without a modifier. The choice applies to all the calendar environments of the organization. With Microsoft 365, a supported video address in the body of the meeting also works, without a keyword.

The language of the added text follows the organizer's calendar settings. The option **Default Language** imposes one language on everybody, for future meetings only.

> **Exam tip.** The modifier wins over the default. If the administrator changed `@webex` to create a space, a user who wants the Personal Room types `@webex:myroom`.

<!-- section: what-fails | objectives: 1.3.1 -->
## What fails, and why

| Symptom | Documented cause | Action |
| --- | --- | --- |
| No join details for one user, status Error | Address different from the Webex one, no licensed mailbox, or account not activated | Correct the account; the service tries again |
| No join details in one meeting only | The invitation already contained Webex links | Delete the old links |
| Same | The keyword was added to **one occurrence** of a series | Add it to the whole series |
| Same | The meeting is in a **shared or group calendar** | Create it in the user's own calendar. A delegate may do it there |
| Same | The meeting is in the past | None: it isn't processed |
| People of a distribution list aren't in the space created by `@meet` | Lists aren't expanded for the space | Expand the list before sending |
| Join button irregular on a room, invitation correct | The room mailbox deletes the text of invitations | Keep it, as below |
| Button missing after another tool rewrote the invitation | The original links were replaced | Don't let the tool change them |

The setting for the room mailbox, in Exchange PowerShell:

```powershell
Set-CalendarProcessing -Identity "room-paris" -DeleteComments $false
```

To diagnose, ask two questions. Does the **invitation** contain the join details? If not, look at the user, the permission or the keyword. If it does, but the device shows nothing, look at the **room** first: is it invited, is its calendar option on, is its address exact? For a Personal Room meeting, then check that the organizer's Personal Room is associated with their account.

A last check is a test with one pilot user: a meeting with a keyword, two invitees and a room. Look at the invitation, at the meetings list in the Webex App and at the button on the device.

<!-- section: key-points -->
## Key points

- Microsoft 365 and Google need nothing on the premises, and exclude each other in one organization.
- The calendar's primary address must equal the Webex address; the account must be activated or its domain verified.
- Microsoft 365: consent by a Global Administrator or Privileged Role Administrator, for the tenant. Google: Client ID and scopes for domain-wide delegation.
- **Workspaces Only** at Google covers rooms only and must be authorized again every 180 days.
- The permission covers the tenant; the service uses only the calendars of enabled users.
- `@webex` gives the Personal Room, `@meet` a space, `:onetime` a single meeting.
- Rooms need the calendar option, the exact address and an invitation.
- Details in the invitation but no button: look at the room first.
