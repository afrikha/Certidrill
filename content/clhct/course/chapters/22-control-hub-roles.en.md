"I'm an administrator, and I can't see this page." In Control Hub, the word *administrator* describes more than ten different jobs, and even the most powerful one doesn't open everything. CLCOR (chapter 58) lists the roles and chooses one for a request. This chapter works the other way round: somebody can't do something, or can do too much, and you find which role, which combination or which delay explains it. Chapters 34 to 36 use these roles to look at calls, meetings and devices; chapter 61 protects them, and chapter 62 details compliance.

<!-- section: how-roles-work | objectives: 2.1.3 -->
## How a role reaches a person

A user who is added to the organization has **no** administrator right. A right arrives in one of three ways:

| Way | What to know when access fails |
| --- | --- |
| **Role assigned to the user** | Visible on the user's page. A user can have several roles |
| **Role assigned to a group** | All the members inherit it. A user who leaves the group loses the role |
| **External administrator** | The person belongs to another organization, such as a partner, and administers this one |

There are also three families of roles:

- **Organization roles**, ready to use: full, read-only, support, user and device, device, compliance officer, security activity administrator, advanced troubleshooting access.
- **Roles limited to a place or a service**: location administrator, Webex site administrators, contact center administrator.
- **Custom roles**, built from a list of permissions.

A change of role can take up to 10 minutes: wait a little, then try again.

<!-- section: matrix | objectives: 2.1.3 -->
## Who can do what

| Role | Users and licences | Organization settings | Analytics and reports | Troubleshooting | Administrator audit log | Content of users |
| --- | --- | --- | --- | --- | --- | --- |
| **Full administrator** | Yes | Yes | Yes | Yes | Yes | **No** |
| **Read-only administrator** | View | View | View | View | **No** | No |
| **Support administrator** | No | No | Yes | Yes | No | No |
| **User and device administrator** | Yes, individual licences | No | No | No | No | No |
| **Device administrator** | No, devices only | No | No | No | No | No |
| **Compliance officer** | No | No | No | No | No | **Yes** |
| **Security activity administrator** | No | No | No | Yes | **Yes** | No |

Three lines surprise people:

- The **full administrator** gives all the roles, but doesn't read the messages of users. Searching content and keeping it for a legal case belong to the **compliance officer**.
- The **support administrator** isn't a small full administrator. This role sees analytics, reports, the troubleshooting pages and the support cases. It doesn't open the page of a user to correct a setting.
- The **user and device administrator** adds users and devices, but **can't administer Webex Calling**. The same limit applies to the device administrator.

> **Exam trap.** A technician with the user and device administrator role adds a user and activates a phone, but can't change the user's call forwarding. Nothing is broken. Add a custom role with the Calling permissions, or a location administrator role if the work stays in one location.

<!-- section: live-meetings | objectives: 2.1.3 -->
## Advanced troubleshooting access

Finished meetings are visible to the roles that have the troubleshooting pages. A meeting **in progress** needs one more right: **Advanced troubleshooting access**.

This role is an *addition*. It is given to a full, read-only or support administrator, and opens the **Live Meeting** page. A **full** administrator who has it can also **join** the meeting to help.

And who gives it? A full administrator, but **not to themselves**: another full administrator must do it.

| Situation | Explanation |
| --- | --- |
| A full administrator sees yesterday's meetings but not the live page | The additional role is missing |
| The same administrator can't select the role on their own page | Normal: ask another full administrator |
| A support administrator with the role sees the live page but can't join | Normal: joining is for full administrators |

So have **at least two** full administrators.

<!-- section: location-administrator | objectives: 2.1.3 -->
## Location administrator: a small territory

A company has offices in Lyon and Porto. A local manager in Porto should change the greeting of the auto attendant without touching Lyon. The **location administrator** role does this: a limited Control Hub that shows only the assigned locations.

| Can do, in the assigned locations | Can't do |
| --- | --- |
| Manage features such as auto attendants, hunt groups, call queues and operating modes | Add or delete a location |
| Change the calling settings of the users of these locations | Add, delete or move users |
| Add users of these locations to hunt groups, pickup groups and other features | Add, change, delete or export phone numbers |
| Add **any** user to a call queue | Let agents of other locations join or unjoin this queue |
| | Change the PSTN connection |
| | Change call recording settings |
| | Do bulk operations, with files |

Two failures come from this design:

- **"I can't add Carla to the hunt group."** Carla belongs to Lyon, and the manager administers only Porto. An administrator of both locations, or of the organization, must do it.
- **"The role is refused."** The person already has another administrator role. Location administrator can't be combined with any other administrator role, in either order.

> **Exam trap.** A site gets twenty new phone numbers. The location administrator can't add them, although "it is their location". Numbers and PSTN stay with the central administrators.

<!-- section: custom-roles | objectives: 2.1.3 -->
## Custom roles

A **custom role** contains the permissions that you select, and nothing else. It is the answer when the request is precise: "see the call analytics, and only that".

Permissions are often in pairs, **view** and **manage** (or **configure**), and they are finer than you expect:

| The person must... | Permission family | Trap |
| --- | --- | --- |
| Change a user's calling settings | Calling: configure users | Doesn't include the **phone numbers** |
| Assign or change numbers | PSTN: configure the service | Separate from the Calling permissions |
| Follow one call | Meetings and calls troubleshooting | The advanced meeting permission is another one |
| Read detailed call records with an API | Reporting: Detailed Call History API access | Replaces an old separate role |
| Manage the devices of the organization | None that covers it all | Use the **Device administrator** role |

An example, with the evidence that decides:

```text
User          ana.lopez@example.com
Roles         custom role "Calling helpdesk"
Permissions   Calling: view and configure users
              Calling: view and configure features
Request       replace +1 555 0123 with +1 555 0147 on a user
Result        the number can't be changed
```

No permission of this role concerns numbers. Add the PSTN permission to the role, if all its holders should have it.

*If all its holders should have it* matters. Editing a custom role changes the rights of **everybody** who has it. For one person, create another role. And a custom role can't be deleted while users still have it: remove them first.

<!-- section: combinations | objectives: 2.1.3 -->
## Roles that exclude each other

You assign a role, and the person still can't work, or Control Hub refuses. Check the combinations.

| Combination | Result |
| --- | --- |
| Read-only + custom role | Not possible |
| Read-only + location administrator | Not possible |
| Location administrator + any other administrator role | Not possible |
| Full, read-only or support + advanced troubleshooting access | Designed for this |

**The hidden case is inheritance.** Bruno has a read-only role, assigned directly years ago. Today, Bruno joins the group *Calling Team*, which gives a custom role. The other members receive the new rights, but Bruno doesn't: the direct read-only role blocks the inheritance. The correction has three steps, in this order:

1. Remove the direct read-only role.
2. Remove Bruno from the group.
3. Add Bruno to the group again.

> **Exam trap.** Step 1 alone isn't the complete correction in Cisco's procedure.

Do you need "read everything, plus one action"? Don't try to add a permission to the read-only role. Build a custom role with the view permissions *and* the action.

<!-- section: sites-external | objectives: 2.1.3 -->
## Meeting sites, partners and support

**Webex site administrators.** A company can have several meeting sites and share their administration. The role is given **per site**, for sites managed in Control Hub.

| Question | Answer |
| --- | --- |
| The role is assigned, but the site refuses access | The person must **sign in to Control Hub once** after the assignment |
| The site administrator can't create a user | Normal: they manage the settings of users on the site, not the users of the organization |
| The site administrator can't host a meeting | The role gives no host licence. Assign one |
| The full administrator has no site role | Administrators of the organization have the right by default. An **external** full administrator needs the site role, and must sign in to Control Hub first |
| Somebody must retrieve the recordings and transcripts of a site | **Meeting content administrator** role |

**External administrators.** An organization can receive an administrator who belongs to another one, with a full or a read-only external role. Two rules explain the failures:

- An external administrator **can't add another external administrator**. A full administrator of the customer does it.
- The customer can't add employees of its partner by this way: the partner assigns them in its own portal.

External access also has a use in a crisis. If the single sign-on of the company fails, an external full administrator, who signs in with another organization, can still enter and repair it.

> **Exam trap.** An unknown name appears in the list of external administrators, then disappears by itself. A partner administrator or a Cisco support engineer opened this organization from their own portal, and the access is temporary. Read the **audit log** before you declare an intrusion.

<!-- section: method | objectives: 2.1.3 -->
## A method for "access denied"

Ask five questions, in this order:

1. **Which organization?** A person who administers several organizations may be in the wrong one.
2. **Which roles, and from where?** Open the user's page. Look at the direct roles and at the roles inherited from groups. The list of users can be filtered by role, and the list of administrators exported.
3. **Since when?** Some minutes ago: wait.
4. **Does the role contain this right?** Use the matrix, or read the permissions of the custom role.
5. **Is there a conflict?** Read-only, or location administrator, with something else.

If the role is right and the page is still missing, the cause may be a service that the organization doesn't have. Compare with a full administrator.

When somebody can do **too much**, the source is often a group: removing the direct role changes nothing if the group still gives it. And to know **who** changed a setting, read the audit log. It needs a full administrator or a **security activity administrator**; a read-only administrator doesn't have it.

| Request | Smallest correct role |
| --- | --- |
| An auditor reads the configuration, without changing it | Read-only administrator |
| The security team follows the actions of administrators | Security activity administrator |
| The helpdesk looks for bad calls and opens analytics | Support administrator |
| A lawyer needs the messages of a former employee | Compliance officer |
| A receptionist changes the opening hours of one office | Location administrator |
| A technician installs room devices | Device administrator |

<!-- section: key-points -->
## Key points

- New users have no administrator right. A role comes directly, from a group or from outside.
- A full administrator doesn't read content: that is the compliance officer.
- User and device administrators, and device administrators, can't administer Webex Calling.
- Live meetings need advanced troubleshooting access, given by *another* full administrator.
- A location administrator doesn't touch numbers, PSTN or the creation of users, and has no other administrator role.
- Calling permissions of a custom role don't include phone numbers.
- A direct read-only role blocks a custom or location role inherited from a group: remove it, leave the group, enter again.
- A site administrator signs in to Control Hub once before using the site.
- A change of role can take some minutes.
