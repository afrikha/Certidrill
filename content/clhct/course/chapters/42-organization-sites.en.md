An organization in Control Hub has settings at several floors: some for everybody, some for a group, some for one person, and others for a Webex site. Many administration questions come down to one decision: on which floor do I act? Chapter 41 manages the users, chapter 61 details the protection of the organization, and chapter 62 the security of meetings.

<!-- section: domains | objectives: 4.1.2 -->
## Domains: verify, then claim

Two words, two different actions:

| | **Verified** domain | **Claimed** domain |
| --- | --- | --- |
| What it says | "This domain belongs to us" | "This domain is reserved for our organization" |
| How | A token in a DNS TXT record, or automatically through Entra ID | One more action on a verified domain |
| In several organizations | Possible | Impossible: only one |
| New person who signs up with the domain | Goes to the general organization | Goes to **your** organization |
| Another organization adds users of the domain | Possible | Refused |
| Existing accounts elsewhere | Don't move | Don't move |

To verify a domain, copy the token from Control Hub into a TXT record of the public DNS, then start the verification. Verify the domain of the administrators **first**: Webex requires this order to prevent them from being locked out. After the verification, the TXT record is no longer needed.

When the verification fails, query the DNS as Webex does:

```text
> nslookup -type=txt example.com

example.com   text = "v=spf1 include:_spf.example.com -all"
example.com   text = "cisco-ci-domain-verification=<old token>"
```

The record exists, but its value isn't the one that Control Hub shows. Correct the token. Then **wait** until the time to live of the record has passed: the DNS server keeps the failed answer in its cache, and an immediate new attempt fails too.

With **Add with Entra ID**, no TXT record is needed, because the identity provider already proves the ownership. This choice requires the Entra ID Wizard App, configured first.

> **Exam trap.** "The domain is verified, but employees still create accounts in the free organization." Normal: verifying doesn't capture anybody. **Claim** the domain for the future, and claim the existing *users* separately (chapter 41). Bring them in before you claim the domain.

<!-- section: domain-risks | objectives: 4.1.2 -->
## When claiming is a mistake

A claimed domain directs the sign-in and registration requests of all its addresses to one organization. So it can hurt others:

- **Two companies share a domain**, for example after a split. If company A claims it, the registration of company B's users may fail. Leave the domain verified on both sides, and claimed by nobody.
- **A service provider** manages the organizations of its customers. It claims only the domain of its own employees, never those of the customers.
- **The domain is verified in two organizations** of the same group. Neither can claim it until the other one removes it.

The way back has two steps. **Release** a claimed domain: it becomes simply verified again. The existing users stay; new people can again join another organization. **Remove** a verified domain: it disappears from the organization. To give a domain to another organization after a sale, do both, in this order.

<!-- section: settings-priority | objectives: 4.1.2 -->
## Settings: which floor wins

The same setting can exist at three levels, and the most precise one wins:

```text
Organization setting   <   Settings template (group or location)   <   User override
```

A **settings template** carries the values of one service, such as messaging, meetings or calling, or the general settings. You apply it to groups or to a location. A group or a location accepts only one template of each type.

A person can be in several groups. Then the **rank** decides: rank 1 is the highest. The values of two templates of the same type aren't mixed.

An example, for the chat in meetings, on a site that allows it:

| Level | Value |
| --- | --- |
| Organization | Allowed |
| Template "Traders", rank 1 | Not allowed |
| Template "Paris office", rank 2 | Allowed |
| User override for Ana | None |
| User override for Karim | Allowed |

Ana and Karim belong to both groups. Ana has no chat: rank 1 wins over rank 2, and a template wins over the organization. Karim has it: the user override wins over both templates.

A user override concerns *that setting only*. The rest of the settings of the user continue to follow the template.

For meetings, the site and the session type act as additional limits; CLCOR (chapter 55) explains this combination.

> **Exam trap.** The administrator changes a setting for the whole organization, and one team doesn't move. The organization setting isn't broken: a template covers this team. If only one person doesn't move, look for a user override. And give a change some time: it can take hours to reach the users.

A licence and a setting are different things. A template never gives a service. If the user has no calling licence, a calling template changes nothing.

<!-- section: org-security | objectives: 4.1.2 -->
## Security and identity settings of the organization

Chapter 61 teaches how to protect an organization. Here, know what each setting covers:

| Requirement | Setting |
| --- | --- |
| Administrators must be signed out of Control Hub when they do nothing | **Idle timeout** of Control Hub. It doesn't concern the Webex App, and work in another browser tab doesn't count as activity |
| Block one type of client, for example mobile | The policy for app access |
| Prevent people from creating accounts with our domain | Self-registration turned off; needs a claimed domain |
| Send users to our own help page | **Redirect user support**, in the settings for branding and support |
| No automatic invitation to new users | Automatic emails turned off |

One decision can't be changed later: the **data residency**. The country chosen when the organization is created sets the region where identities, encryption keys and messages are kept. There is no migration from one region to another. Choose the country where most users work, even if the business address is elsewhere.

The messages of a space with several companies are kept in the region of the organization that **owns** the space, not in the region of each participant. A space created inside a team belongs to the organization of the team's creator. A space moved into a team keeps its owner.

> **Exam tip.** The data of Webex Meetings follows the *site*, and the time zone chosen at its creation decides the data center. "Our organization is in Europe, so our recordings are too" isn't a safe conclusion.

<!-- section: integrations-bots | objectives: 4.1.2 -->
## Integrations and bots

Two kinds of applications come from the Webex App Hub, and each has its own policy:

| | **Integration** | **Bot** |
| --- | --- | --- |
| Acts as | The user who authorized it | Itself, with an address ending in `@webex.bot` |
| Sees in a group space | What the user may see, within the permissions given | Only the messages that mention it |
| By default | All allowed, for all users | Depends on the global policy: **Allowed** or **Denied** |
| Finer control | One integration for some users | An allow list of bots |

Know the consequences of a change:

- **One integration for the finance team only**: keep the global policy on **Allow**, open this integration, and give access to specific users.
- **Only two approved bots**: set the global policy to **Denied**, *then* add the two bots to the allow list. A list without the Denied policy restricts nothing.
- **Denied** doesn't clean up. Bots that are already in spaces stay there: somebody must remove them.

**Force Reset** erases all the exceptions of the integration policy, and nothing restores them. Never use it to correct one integration.

> **Exam trap.** The security team wants to stop an application that reads messages *with the rights of the users*. That is an integration. Changing the policy of the bots has no effect on it. Chapter 71 describes the types of applications.

<!-- section: sites-create | objectives: 4.1.3 -->
## Several Webex sites

A **Webex site** hosts the meetings, at an address such as `example.webex.com`. A second site makes sense for another region, another brand, or a population that needs different meeting rules.

When you add a site, you choose:

1. The **subscription** that pays for it.
2. The **name**: letters, digits and hyphens, unique in all of Webex. `example_eu` is refused because of the underscore, `example-eu` is accepted if it is free.
3. The **time zone** where most of the users are.
4. Where the users are managed: Control Hub or Site Administration.
5. The **distribution of the licences** between the sites.

A new site doesn't bring new licences. The company Norvane has 200 host licences:

```text
Subscription: 200 host licences
                    before    after adding norvane-us
norvane                200                       140
norvane-us               -                        60
Total                  200                       200
```

If ten more hosts move to the United States later, **Redistribute** the licences: 130 and 70. This takes free licences of one site for another site of the same subscription.

A user receives a licence *for a site*. The same person can be host on `norvane` and attendee on `norvane-us`. "I can schedule meetings on one site but not on the other" is first a question of licence.

While a site is being created, renamed or deleted, the management of the sites is unavailable. Avoid changing users until the action is finished.

<!-- section: site-management-mode | objectives: 4.1.3 -->
## Control Hub or Site Administration

Older sites can still be managed in **Site Administration**. The difference decides several questions:

| | Control Hub | Site Administration |
| --- | --- | --- |
| Users | One list for all services and sites | One list for each site |
| Services covered | All of Webex | Meetings only |
| Password and SSO | One sign-in for all the sites of the organization | Set for each site, even with a different identity provider |
| Directory Connector, groups, templates | Yes | No |
| Full administrator of the organization | Has access to all these sites | Needs an access given for each site |
| Administrator without a licence | Possible, but can't host meetings | Uses a licence |

> **Exam trap.** A company wants two sites managed in Control Hub, each with separate passwords for the same people. Impossible: a user has one identity, and all these sites follow the same sign-in.

An old site can be converted to Control Hub. Claim the users first (chapter 41). The conversion fails if one of these points is missing:

- no action is pending on the subscription;
- if the site uses SSO, the organization uses SSO too;
- every active user of the site can be linked to a user of the organization. With directory synchronization, put these people in the directory first.

<!-- section: site-settings | objectives: 4.1.3 -->
## Features and common settings of a site

The settings of a site are grouped by theme. Know which group answers a request:

| Request | Where to look |
| --- | --- |
| Every meeting must have a password; nobody joins before the host | **Security**, in the common settings |
| Only signed-in users may watch recordings; no download | **Security**, recording part |
| Which page opens after sign-in, or when a meeting ends | **Site options** of the meetings |
| A mark that distinguishes internal participants | **Site options** |
| Version of the site | **Site information** |

A site setting applies to all the meetings **hosted on this site**. It doesn't follow your users to a meeting hosted by a customer. For this, use the meeting settings of the organization or a template.

**Renaming** a site changes the address of all its meetings. Choose the redirection from the old address, and do it outside working hours. The redirection is temporary, and Hybrid Calendar doesn't correct the meetings that are already in calendars. Without redirection, the old links stop working at once, and another company can take the old name. Afterwards, update the default site of Hybrid Calendar, and ask the users to update their Personal Room setting.

**Deleting** a site can't be undone. The recordings are lost, the scheduled meetings no longer work, and the licences must go to another site. A subscription keeps at least one site.

> **Exam trap.** "We merge two sites: delete the old one, its recordings will appear on the new one." No. Download the recordings first, schedule the meetings again, move the licences, and delete at the end.

<!-- section: key-points -->
## Key points

- Verify = proof by DNS TXT record. Claim = reservation, for one organization only. Neither moves existing accounts.
- After a failed verification, compare the token, then wait for the time to live.
- Don't claim a domain shared with another company or owned by a customer.
- User override wins over template, template over organization. Between templates, rank 1 wins.
- Data residency is chosen once. A space belongs to the region of its owner.
- Bots and integrations have separate policies. Denied doesn't remove the bots already present.
- A new site shares the existing licences. Control Hub sites share users and sign-in.
- Rename with redirection. Before a deletion, save the recordings.
