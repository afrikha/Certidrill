Few companies move to Webex Calling in one night. For weeks or years, a part of the users is on Unified CM and a part in the cloud. This chapter uses Control Hub to run such a **hybrid company**, and gives the order of the project: what comes first, who moves together, when the numbers leave the old provider, and what is removed at the end. The tools are in chapter 44, and the dial plan between the two systems in chapter 53.

<!-- section: hybrid-view | objectives: 5.1.2 -->
## A hybrid company in Control Hub

Everyone is a Webex user, but not everyone has the same calling:

| | User still on Unified CM | User moved to Webex Calling |
| --- | --- | --- |
| Account in Control Hub | Yes: messaging, meetings, directory | Yes, the same account |
| Webex Calling licence | No | Yes, with a location and a number |
| Phone registered to | Unified CM | Webex Calling |
| Calling rules | Partitions and calling search spaces | Location and user settings |
| Fault to look for | In Unified CM; Control Hub shows it through Cloud-Connected UC | In Control Hub |

Control Hub therefore holds four hybrid subjects:

- the **users**, synchronized from one company directory (chapter 12);
- the **clusters**, through Cloud-Connected UC (chapter 51);
- the **trunks, route groups and dial plans** toward the premises (chapters 34 and 53);
- the **migration tasks** (chapter 44).

> **Exam trap.** Create in Webex **all** the users at the start, including those who will stay on Unified CM. Without an account, a colleague isn't found in the search of the Webex App. An account isn't a calling licence: these users keep their phone on Unified CM.

<!-- section: approach | objectives: 5.1.2 -->
## One cutover or phases?

| Approach | What happens | Suits |
| --- | --- | --- |
| **Flash cut** | Everyone moves in one maintenance window | A small company, one site, few dependencies |
| **Phased** | Batches move one after the other. Both systems call each other through a Local Gateway | Several sites, many users, or a team that can't support all of them on one day |

A phased migration has a first stage with two call controls. This **coexistence** can be a step, or the final state for some sites. Reasons to keep a site on Unified CM: phones or applications without an equivalent in the cloud, an insufficient internet connection, or rules about where data and recordings are kept.

For the users themselves, there are also two rhythms. In **one step**, a user receives the Webex App and calling on the same day. In **two steps**, users receive the app first, while Unified CM still handles their calls, and move to Webex Calling later. On that day, they already know the app.

<!-- section: project-order | objectives: 5.1.2 -->
## The order of the project

| Phase | Result | Main activities |
| --- | --- | --- |
| **Prepare** | We know what we have and what we need | Requirements, inventory, network test, Cloud-Connected UC, Migration Insights |
| **Plan** | We know who moves when | Batches, calendar, communication, training, return plan |
| **Design** | We know the target | Region, locations, numbering, PSTN, identity, licences |
| **Implement** | Users are moved | Foundations, pilot, batches |
| **Optimize** | The old system is removed | Analytics, corrections, decommissioning |

"What we need" isn't "what we have". Copying ten years of hunt groups to the cloud is a frequent mistake. The usage reports of chapter 44 help to leave some behind.

Inside **Implement**, the order comes from the dependencies:

1. Network: firewall, bandwidth and quality of service.
2. Domains verified, then users synchronized. Filter the synchronization with one directory group made for Webex: put the test users in it, then add the departments one by one.
3. Single sign-on.
4. Licence templates, and the general settings of Webex Calling.
5. A **pilot** with representative users and the same tools as the later batches.
6. Locations, with address, PSTN, main number and voicemail number.
7. Trunks, route groups and dial plans toward Unified CM.
8. Batches of users, with their numbers, devices and features.
9. Tests, then the next batch.

The pilot is a real batch in small. It already needs a location, numbers and a trunk.

Some decisions are difficult to change later: the **region** of the organization, chosen for the shortest signaling delay of most users, and the **numbering plan**. Take them in the design phase, not with the first site.

> **Exam trap.** The company wants to stop Active Directory and Unified CM at the end of the project. Don't make Unified CM the source of the Webex users: it's going to disappear. Finish the move of the identities first, for example to Microsoft Entra ID, and then start the calling migration.

<!-- section: automatic-licence | objectives: 5.1.2 -->
## A licence that doesn't arrive

A licence template by group gives Webex Calling to every member of a directory group. Moving a batch then means adding its users to the group. The group itself must first be synchronized to Webex, like the users. Don't also assign Webex Calling at the level of the organization: every new user would receive it, before the move.

Three conditions apply to each user:

- the work phone number of the directory is in **+E.164** format;
- this number **exists** in Control Hub;
- it belongs to a **location**.

```text
User                    Group            Work phone       Number in Control Hub
ana.lopez@example.com   Webex-Calling    +12125550131     New York
b.martin@example.com    Webex-Calling    212 555 0132     New York
c.rossi@example.com     Webex-Calling    +12125550133     Not found
```

Only the first user can be activated. The second has a number in the wrong format: correct the directory. The third has a number that was never added to the location. The template is good in all three cases.

<!-- section: batches | objectives: 5.1.2 -->
## Who moves together

The Local Gateway carries **calls** between the two systems. It doesn't carry shared features. These people can't be separated:

- the members of a hunt group or call queue;
- the users of a shared line;
- a call pickup group, or users of the same call park numbers;
- those who monitor each other's lines with busy lamp keys;
- an executive and the assistant; users of an intercom.

A person in two groups joins them. A regional hospital finds this in its reports:

```text
Reception queue      u01 u02 u03 u04 u05 u06
Pickup group ER      u06 u07 u08 u09
Shared line DIR      u09 u10
Hunt group LAB       u11 u12 u13 u14 u15
```

`u06` joins the reception to the emergency room, and `u09` joins the emergency room to the management. The first batch has **10 users**, u01 to u10. The laboratory, with 5 users, is independent. If ten is too many, change the features before the migration, for example by removing u06 from the pickup group. Don't cut the queue in two.

If possible, a batch is also a complete site. Then nobody needs extension dialing between two systems inside the same building (chapter 53), and one visit is enough for the phones.

> **Exam trap.** "We have a Local Gateway, so half of the hunt group can move this week." Wrong: calls cross the gateway, but the group exists on one system only.

<!-- section: batch-steps | objectives: 5.1.2 -->
## The steps of a batch

1. Identify the group with the reports.
2. Check that the users are in Control Hub.
3. Check that their numbers exist in the location, and the format in the directory.
4. Prepare the licences, the settings and the features.
5. Give calling to the users, and move the phones.
6. **Remove the old directory numbers from Unified CM**, or put them where no calling search space finds them.
7. Test with some of the users.

Step 6 is the one that is forgotten. As long as the directory number stays active on Unified CM, it is the best match there. Colleagues on Unified CM still call the **old** line, and the new phone never rings. Calls from Webex users work, so the fault looks strange.

| Test after a batch | What it proves |
| --- | --- |
| Webex user → Unified CM user, and the return call | Dial plan and caller ID in both directions |
| Unified CM user → moved user | The old directory number is removed |
| Outgoing call to the PSTN | PSTN choice of the location, and the displayed number |
| Incoming call from the PSTN | The path of the number, before or after the port |
| Queue, voicemail, transfer | The features moved with the users |
| Emergency number, with the agreed procedure | Address and callback number of the location |

<!-- section: numbers | objectives: 5.1.2 -->
## When do the numbers move?

Moving a **user** and moving a **number** to another provider are two different events. Between the two, the path of an incoming call is longer:

```text
Before the port   PSTN -> old gateway -> Unified CM -> Local Gateway -> Webex Calling
After the port    PSTN -> cloud PSTN of the location -> Webex Calling
```

Two orders are common:

| | PSTN stays until the end | PSTN moves first |
| --- | --- | --- |
| PSTN of the locations | Premises-based, through the Local Gateway | Cloud Connected PSTN |
| Users on Unified CM | Keep their gateway | Reach the cloud PSTN through the Local Gateway, with **route lists** |
| Port of the numbers | At the end. Cisco's guide moves the numbers of all the locations together | At the start |
| Advantage | The provider's calendar doesn't delay the batches | The old contract ends early |

If the PSTN stays, the port can also follow the users, location by location. This needs more coordination with the providers.

A **route list** contains the numbers of a cloud PSTN location that aren't assigned to a Webex user, and points to a route group. Calls to these numbers go to the trunk, then to the user on Unified CM. In the other direction, the caller is accepted for the PSTN because the number is in the list. This function needs its own licence. (The Preferred Architecture of August 2025 reserves route lists for Dedicated Instance; the more recent help page opens them to any on-premises system.) When the user moves, the number leaves the list and is assigned.

Rules for the port:

- A location has **one** PSTN choice. Users of the same site who need two different ones need two locations.
- With Cisco's own PSTN, order and port from Control Hub. With another cloud provider, or premises-based PSTN, make the order with the provider, then add the numbers in Control Hub.
- Add the numbers early, as **inactive**. They don't take part in the routing until you activate them.
- Ask the provider about partial ports. Some don't divide a block of numbers, or limit the requests that run at the same time.
- Test the cloud PSTN with a test location first. On the day of the port, change the PSTN choice of the locations too, and test both directions.

> **Exam trap.** The users moved on Monday and the port is on Friday. In between, Unified CM must still send the calls of these numbers to Webex. Removing the directory numbers is right; removing the **route** toward the Local Gateway cuts all the incoming calls.

<!-- section: decommission | objectives: 5.1.2 -->
## The end: optimize and remove

When the last user has moved and the last number is ported, remove:

1. The references that attract devices to the old system: DHCP options 66 and 150, and the DNS SRV records of the premises.
2. The dial peers, trunks and dial plans toward Unified CM.
3. The servers: Unified CM, Unity Connection and the others.
4. The PSTN gateways and the Local Gateways, **only if** no location still uses premises-based PSTN.

The last condition is a classic. A company without a single Unified CM phone can still need its Local Gateway, because its provider arrives there.

After that, Control Hub Analytics replaces the reports of the clusters. Compare the call quality with the measurements taken before the project.

<!-- section: key-points -->
## Key points

- All the users have a Webex account from the start. Only the moved users have a calling licence.
- Order: network, identity, licences, pilot, locations and PSTN, trunks and dial plans, batches, tests.
- The Local Gateway carries calls, not shared features. People who share a feature move on the same day.
- A licence by group needs a +E.164 work number that already exists in a location.
- After a batch, remove the old directory numbers from Unified CM and keep the route to Webex until the port.
- With PSTN moved first, route lists serve the users who are still on Unified CM.
- The Local Gateway stays as long as one location uses premises-based PSTN.
