Calendar questions combine resource booking, sharing levels and offboarding: who can book the boardroom, what colleagues and partners see of a calendar, how an assistant manages an executive's agenda, and what happens to the meetings of an employee who leaves. Most Calendar settings are under **Menu > Apps > Google Workspace > Calendar** and require the **Calendar** administrator privilege; resources themselves are created under Directory (chapter 15).

<!-- section: resource-calendars | objectives: 2.3.1 -->
## Resource calendars for rooms and equipment

Each room or piece of equipment created in **Directory > Buildings and resources > Resources** (category, building, floor, capacity, features; see chapter 15) gets its own **resource calendar** with a generated address ending in `@resource.calendar.google.com`. Users book a resource by adding it to an event as a room, and the resource calendar records the booking.

Managing a resource calendar is done from the calendar side:

| Task | Where |
| --- | --- |
| Create, rename, delete a resource; edit building, capacity, features | Admin console: Directory > Buildings and resources |
| Sharing (who can see or book) and auto-accept behavior | Google Calendar, signed in as an admin with the Calendar privilege: add the resource to **My calendars**, then **More > Settings and sharing** |
| Release rooms booked by a departed user | Admin console: Calendar > Event and Secondary calendar management (section on transfers below) |

> **Exam trap.** A resource is not a user: it needs no license and can't sign in. Don't create a "room" user account to get a bookable calendar.

<!-- section: booking-policies | objectives: 2.3.2 -->
## Booking policies for resources

Who can book a resource, and how conflicts are handled, are set on the resource calendar. Google's admin help documents no separate booking-rules feature (maximum duration, booking window): booking policy means the calendar's sharing level, the free/busy booking setting and the auto-accept behavior.

**Sharing level (who can book and what they see)**

| Permission | Effect |
| --- | --- |
| See only free/busy (hide details) | Users can book, without seeing event names or details, **if** free/busy booking is allowed (below) |
| See all event details | Users can book and see details; they can't edit the resource calendar or other people's events |
| Make changes to events | Sees everything, including private events, and can modify any event. Only for specific people or groups |
| Make changes and manage sharing | As above, plus changes sharing. Only for specific people or groups |

If no internal sharing is set on a new resource, it inherits the organization's default sharing option for **secondary** calendars. To make the resource bookable organization-wide, check **Make available for your organization**; to restrict booking to a team, uncheck it and share the resource with a **Google Group** under **Share with specific people**.

**Admin setting for free/busy resources**: **Calendar > General settings > Resource booking permissions > Allow users to book resources that are shared as "See only free/busy"**. When it is off, a resource shared only as free/busy can't be booked: share it at least as See all event details. **Super administrators can book every resource** whatever the sharing.

**Conflict handling (auto-accept)**

| Option | Behavior |
| --- | --- |
| Auto-accept invitations that do not conflict | Accepts free slots, **declines** conflicting bookings and declines users without the needed permission. For recurring events, accepts only if no more than 8 instances and no more than half of the instances conflict |
| Automatically add all invitations | Adds every booking, so a room can be **double-booked** |

> **Exam trap.** "Only the executive team may book the boardroom" is a **sharing** change on the resource calendar (share with the executives' group, remove organization-wide availability), not a building or feature attribute.

> **Exam tip.** "Users can see the room is busy but can't book it" → either the room is shared as free/busy only while free/busy booking is turned off, or the users aren't in the group the room is shared with.

<!-- section: delegation | objectives: 2.3.3 -->
## Delegating calendar and resource access

Delegation in Calendar is sharing with an elevated permission:

| Requirement | Share with the delegate |
| --- | --- |
| Assistant creates, edits and responds to events on the executive's calendar | **Make changes to events** on the executive's calendar |
| Assistant also manages who sees the calendar | **Make changes and manage sharing** |
| Facilities manager approves, moves or cancels room bookings | **Make changes to events** (or **Make changes and manage sharing**) on the resource calendar, granted to the person or a group |
| Colleague only needs availability | See only free/busy |

The user shares their own calendar in Calendar settings (Share with specific people or groups). The admin shares a resource calendar after adding it to My calendars with an admin account that has Calendar management privileges.

> **Exam trap.** Manager-level permissions (Make changes to events, Make changes and manage sharing) can be given only to **specific people or groups**, never to the whole organization. A delegate in the same organization is internal, so the **external** sharing ceiling doesn't limit delegation.

<!-- section: internal-sharing | objectives: 2.3.4 -->
## Default internal sharing for primary and secondary calendars

**Calendar > Sharing settings > Internal sharing options for primary calendars** sets the **default** level at which a user's primary calendar is shared with the rest of the organization:

| Option | What colleagues see by default |
| --- | --- |
| No sharing | Nothing |
| Only free/busy information (hide event details) | Busy blocks |
| Share all information | Event titles and details |

This is a **default**, not a ceiling: it applies to users who haven't customized their own calendar sharing, on new and existing calendars, and users can then change their own settings. Secondary calendars have their own default (set under **Calendar > General settings**, not per OU), and new resource calendars inherit the secondary calendar default.

> **Exam trap.** Internal sharing is a default that users can change; **external** sharing is a maximum that users can't exceed. If the question says "users must never expose details to colleagues", a default isn't enough: explain why the setting alone doesn't enforce it.

Changes can take up to 24 hours. Admins can also change primary calendar sharing at scale through the Directory and Calendar APIs, but that is outside the exam's console focus.

<!-- section: team-calendars | objectives: 2.3.5 -->
## Shared calendars for teams and groups

A team calendar (vacations, on-call, release dates) is a **secondary calendar** shared with a **Google Group**:

1. A user creates the secondary calendar (Calendar > Other calendars > Create new calendar).
2. In Settings and sharing, share it with the team's group email at the right level: See all event details for readers, Make changes to events for the editors.
3. Group membership changes then grant or remove access automatically.

Since late 2025, each secondary calendar has a **single dedicated owner**. The creator owns a new calendar; only the owner can delete it, and the owner's access can't be lowered. The owner can transfer the calendar to another user **in the same organization** in Calendar settings, and admins can transfer secondary calendar ownership in the Admin console. The calendar follows its owner's policies (for example data regions).

> **Exam trap.** Deleting the owner of a secondary calendar **deletes** that calendar and its events. Before deleting a user who owns a team calendar, transfer the calendar's ownership; the event transfer described below does **not** move secondary calendars.

> **Exam tip.** Share team calendars with **groups**, not individual users: joiners and leavers are handled by group membership.

<!-- section: external-sharing | objectives: 2.3.6 -->
## External sharing options for calendars

**Calendar > Sharing settings > External sharing options for primary calendars** sets the **maximum** that users can share with people outside the organization:

| Option | External people can |
| --- | --- |
| Only free/busy information (hide event details) | See busy blocks only |
| Share all information, but outsiders cannot change calendars | See details, read only |
| Share all information, and outsiders can change calendars | See and edit events |
| Share all information, and allow managing of calendars | See, edit and manage sharing |

- It is a **ceiling**: users can't share calendars or individual events beyond it.
- Lowering it can remove access that outsiders already had. Mobile devices that synced details earlier may keep showing them until wiped and resynced.
- The same external options exist for **secondary** calendars, set at the organization level (not per OU).
- Users can make a calendar public, but can't share it with one specific external domain only.

A separate Calendar setting controls whether users can invite **external guests** to events.

| Requirement | Setting |
| --- | --- |
| Partners may see when staff are busy, nothing more | External: Only free/busy information |
| A partner firm must read the project calendar | External: Share all information, but outsiders cannot change calendars |
| Sales OU only may show details externally | Override the external option on the sales OU |

<!-- section: event-transfer | objectives: 2.3.7 -->
## Transferring event ownership

When an organizer leaves, their meetings keep running only if someone else becomes the organizer. Without a transfer, events of a deleted user **lose their organizer**: nobody can update or cancel them, and they keep blocking guests' calendars and **rooms**.

| Method | Path | Notes |
| --- | --- | --- |
| Admin, account kept | **Calendar > Event and Secondary calendar management > Events transfer** | Transfer to a new owner, or only release resources; starts about 10 minutes later, takes up to 15 minutes |
| Admin, at deletion | Directory > Users > Delete: **Data in other apps** > Transfer to a new owner; option to release all calendar resources booked by the user | Super administrator |
| Admin, automatic cleanup | Check **Silently cancel future events of deleted users** | Cancels future events 21 days after deletion; not retroactive |
| User | Change the owner of one event in Calendar | Only for that event |

What the events transfer moves:

- Only **future**, non-private events of the **primary** calendar that have at least one guest or resource. Past events stay.
- **Private** events are canceled, not transferred.
- **Secondary** calendars aren't moved: transfer their ownership separately.
- Events of users on **litigation hold** aren't transferred.
- The new owner receives a **new secondary calendar** containing the former user's events.

Canceling instead of transferring releases booked rooms without sending notifications, and can't be undone.

> **Exam trap.** A **suspended** user keeps their events, and only super administrators can modify them. Suspending doesn't free the rooms the user booked: transfer the events or release the resources.

<!-- section: unknown-senders | objectives: 2.3.8 -->
## Preventing invitations from unknown senders

Invitations that land automatically on a calendar can be used for spam. **Calendar > Advanced settings > Add invitations to Calendar** controls which invitations are added automatically:

| Level | Invitations added to the calendar |
| --- | --- |
| Invitations from everyone | All invitations |
| Invitations from known senders | Only from known senders; others arrive by email only |
| Invitations users have responded to via email | Only after the user responds in the email |

You set two values per OU: the **least restrictive level** (the most permissive choice a user can make) and the **default value** (at or below that level). A **known sender** is someone in the user's organization, in their contacts, or someone they have already interacted with.

The change applies to new and existing calendars but only to **future** invitations; existing events stay. Calendars where the user customized the setting keep their choice within the allowed level. Propagation: up to 24 hours.

> **Exam tip.** "Stop spam events appearing on calendars, but users must still see the invitations" → least restrictive level **Invitations from known senders**: unknown senders' invitations are still delivered by email, just not added to the calendar.

<!-- section: key-points -->
## Key points

- Resources are created in Directory > Buildings and resources; their calendars (`@resource.calendar.google.com`) are shared and configured from Calendar by an admin.
- Booking: sharing level decides who can book; free/busy-only resources need the "Allow users to book resources shared as See only free/busy" setting; auto-accept declines conflicts, "add all invitations" allows double booking; super admins can book everything.
- Delegation: Make changes to events, or Make changes and manage sharing, to specific people or groups only.
- Internal sharing is a default; external sharing is a ceiling (four levels).
- Team calendars: secondary calendar shared with a group; one dedicated owner who can transfer it within the organization.
- Event transfer: Events transfer moves future, non-private primary-calendar events with guests or resources into a new secondary calendar of the new owner; secondary calendars are separate.
- Add invitations to Calendar: least restrictive level and default; known senders = same organization, contacts, past interaction.
