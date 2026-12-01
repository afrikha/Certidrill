This chapter covers the support tickets an administrator handles every week: a user who can't sign in or can't open a service, an email that never arrived or landed in spam, a message that fails authentication, forwarding or filters that don't behave, and calendars that don't sync, can't be shared or don't show free/busy. For each, the exam expects the first diagnostic step and the setting that fixes it, using Admin console tools (user pages, Email Log Search, Admin Toolbox) rather than guesswork.

<!-- section: account-access | objectives: 6.2.1 -->
## Accounts, passwords, 2-Step Verification and service access

Start on the user's page (**Directory > Users >** user) and in **User log events**.

| Symptom | Likely cause | Fix |
| --- | --- | --- |
| User forgot the password | Password lost | **Reset password**, optionally "Ask for a password change at the next sign-in" |
| Sessions still open on a lost laptop after a password reset | Existing sessions persist | **Security > Sign-in cookies > Reset** to sign the user out everywhere |
| Account shows as suspended | Suspended by an admin, or automatically by Google (for example suspicious activity or sending limits exceeded) | Investigate the cause in the logs, then restore the user |
| User is asked for a verification they can't complete (new location, no phone) | Google login challenge | **Security > Login challenge > Turn off for 10 minutes** (super administrators only, one user at a time, never for the whole organization), then the user signs in |
| User lost the phone or security key used for 2SV | No second factor available | Generate **backup verification codes** on the user's Security page (2-Step Verification) and give one to the user, who then enrolls a new factor |
| New users are locked out because 2SV is enforced | Enforcement without enrollment period | Set a **new user enrollment period** in the 2SV settings, or place new users in an OU or group where enforcement starts later |
| User sees that a service "is not available for your account" | Service OFF for the user's OU or group, or the license doesn't include it | Turn the service ON for that OU/group, or assign the right license; allow up to 24 hours |
| SSO users can't sign in to Google | Problem on the identity provider side (certificate, URLs) | Check SAML settings and the IdP; resetting the Google password doesn't help SSO users |

> **Exam trap.** When a third-party IdP handles sign-in, the Google password is not used for web sign-in. "Reset the user's password in the Admin console" doesn't fix an SSO sign-in failure; check the SSO profile, its certificate and the IdP.

> **Exam trap.** Backup codes help a user who lost a second factor. They don't help a user who forgot the password: that's a password reset.

<!-- section: email-log-search | objectives: 6.2.2 -->
## Troubleshooting delivery with Email Log Search

**Reporting > Email Log Search** (Gmail Settings privilege) traces a message through Google's servers. It never shows message contents.

Search criteria: a **date** (today, since yesterday, last 7 days, a range within the past 30 days, or older than 30 days), **sender**, **recipient** (partial searches need at least 3 characters, no wildcards), **sender IP**, **recipient IP** (full addresses), **subject** and **message ID** (the message ID search ignores the date range). For messages older than 30 days you must enter the recipient's full address **and** the message ID, and only post-delivery status is shown. A search returns up to 1,000 messages (and up to 15,000 log entries per message) and can take from a minute to an hour. Group addresses can't be used to search messages older than 30 days.

Statuses to recognize:

| Status | Meaning and next step |
| --- | --- |
| Delivered to Gmail inbox | Delivered normally; if the user can't find it, it was deleted, archived, labeled or filtered (check post-delivery details: labels, location) |
| Delivered to an SMTP server | Handed to another server (routing, split delivery); the problem is downstream |
| Marked spam | Gmail classified it as spam; check the spam reason and authentication |
| Bypassed spam | Classified as spam but delivered because of a spam setting (allowlist, approved senders) |
| Quarantined | Held by a setting; review it in **Admin quarantine** (released or rejected from quarantine afterwards) |
| Bounced | Failed: blocked IP, sending or receiving limits, or a compliance or routing rule |
| Rejected | Outbound spam filtering marked it as spam |
| Sent for moderation | Waiting in a Google Groups moderation queue |

Post-delivery details include labels, location, whether the recipient marked it as spam, whether it was opened and whether it was deleted after delivery.

> **Exam trap.** "Delivered to Gmail inbox" but the user says the message is missing: the delivery worked, so look at the user's filters, labels, archive and trash (or ask for the message to be searched with `in:anywhere`), not at MX records.

> **Exam tip.** If a user forwards the message ID from the headers, search by message ID: it's the most precise criterion and ignores the date range.

<!-- section: headers-toolbox | objectives: 6.2.3 -->
## Message headers, SPF, DKIM, DMARC and the Admin Toolbox

When a message reached the recipient but was marked as spam or flagged as unauthenticated, ask the user for the **full message header** (Gmail: **Show original**). The `Authentication-Results` line gives the three verdicts:

```text
Authentication-Results: mx.google.com;
       dkim=pass header.i=@example.com header.s=google header.b=Xyz123;
       spf=fail (google.com: domain of news@example.com does not designate 203.0.113.25 as permitted sender) smtp.mailfrom=news@example.com;
       dmarc=fail (p=QUARANTINE sp=QUARANTINE dis=QUARANTINE) header.from=example.com
```

How to read it:

| Result | Meaning | Usual fix |
| --- | --- | --- |
| `spf=fail` or `softfail` | The sending IP isn't in the SPF record of the envelope sender's domain | Add the sending service to the SPF TXT record (`include:` or `ip4:`) |
| `dkim=fail` or no DKIM signature | Message modified in transit, wrong key, or DKIM not turned on | Generate the DKIM key in **Apps > Google Workspace > Gmail > Authenticate email**, publish the TXT record, then **Start authentication** |
| `dmarc=fail` | Neither an aligned SPF pass nor an aligned DKIM pass for the From domain | Make SPF or DKIM pass **and** align with the visible From domain |
| `dmarc=pass` | At least one aligned mechanism passed | Look elsewhere (content, reputation, user spam reports) |

```text
example.com.                   TXT  "v=spf1 include:_spf.google.com ~all"
google._domainkey.example.com. TXT  "v=DKIM1; k=rsa; p=MIIBIjANBgkqh..."
_dmarc.example.com.            TXT  "v=DMARC1; p=quarantine; rua=mailto:dmarc-reports@example.com"
```

The **Google Admin Toolbox** (`toolbox.googleapps.com`) has the tools for this objective:

| Tool | Use |
| --- | --- |
| Messageheader | Paste a full header: shows each hop, the delay between hops and the SPF/DKIM/DMARC results |
| Check MX | Checks the domain's DNS configuration for Workspace (MX, SPF, DMARC and related records) |
| Dig | Queries a specific DNS record (MX, TXT, CNAME) to confirm what is published |

> **Exam trap.** A message forwarded by another server often fails SPF (the forwarder's IP isn't in your SPF record) but can still pass DKIM if it wasn't modified. If DMARC fails only for forwarded or mailing-list mail, the fix is on the forwarder side (or relying on DKIM), not adding every forwarder to your SPF record.

> **Exam trap.** DKIM order: generate the key in the Admin console first, publish the TXT record at the selector name (default `google`), wait for DNS propagation, then click **Start authentication**. Clicking start before the record exists fails.

<!-- section: forwarding-filters-labels | objectives: 6.2.4 -->
## Forwarding, filters and labels

Users create forwarding, filters and labels in Gmail settings; administrators control what is allowed and diagnose the effect.

| Symptom | Check | Fix |
| --- | --- | --- |
| User can't set up automatic forwarding to an external address | **Apps > Google Workspace > Gmail > End user access > Automatic forwarding** is off for the user's OU, or allowed to **internal addresses only** | Allow forwarding to any address for that OU, or use an admin routing rule if forwarding must stay controlled |
| Forwarding is set but nothing arrives at the other address | The forwarding address wasn't confirmed by its owner, or a filter archives/deletes the message first; Email Log Search shows the forwarded copy and its status | Confirm the forwarding address, review filters |
| Messages "disappear" from the inbox | A filter with "Skip the Inbox", "Delete it" or "Apply the label" | Ask the user to review **Settings > Filters and Blocked Addresses**; Email Log Search post-delivery details show the labels applied |
| A label is missing on mobile or in another client | Label hidden in the client or IMAP settings ("Show in IMAP") | Adjust label visibility for that client |
| All mail of a leaver must go to the manager | Admin-side need, not user forwarding | Use a routing setting or an address map/recipient change, or delegate the mailbox |

Admins can't open a user's filters from the Admin console; use Email Log Search (labels, location) and, if appropriate, mail delegation set up by the user or admin to see the mailbox.

> **Exam trap.** If an organization policy forbids users to forward mail outside, turning off **Automatic forwarding** is the control. An admin-defined routing rule can still copy mail where the organization needs it, independently of users.

<!-- section: calendar-sync | objectives: 6.2.5 -->
## Calendar events not syncing or displaying correctly

| Client | How it syncs | Typical problem and fix |
| --- | --- | --- |
| Apple Calendar (Mac) | Google account added in Calendar **Accounts** | Shared or secondary calendars missing: only "My calendars" and Birthdays sync automatically; select the other calendars on the sync page (`www.google.com/calendar/syncselect`), then refresh. Turn off the old Apple **Delegation** settings if they were used |
| iPhone and iPad | Google account added in iOS settings | Same sync selection page for shared calendars; check that Calendar is switched on for the account |
| Microsoft Outlook | Google Workspace Sync for Microsoft Outlook (GWSMO) | Users can't create a GWSMO profile: allow it in **Apps > Google Workspace > Gmail > End user access > Google Workspace Sync** ("Enable Google Workspace Sync for Microsoft Outlook for my users"); Calendar must be ON for the user |
| Google Calendar app | Native | Follow the Calendar app's sync fixes (sync on, connectivity, app updated) |

Display issues that aren't sync issues:

- **Wrong times**: the user's Calendar time zone or the device time zone is wrong.
- **Event details hidden**: sharing permission is only free/busy, or the event is marked private.
- Some Google features don't exist in Apple Calendar (email event notifications, creating new Google calendars, Room Scheduler).

> **Exam trap.** "Calendars shared with me don't appear on my Mac" is a client sync selection issue, not a sharing permission issue: the calendars are visible on the web. Fix it on the sync selection page.

<!-- section: calendar-sharing | objectives: 6.2.6 -->
## Calendar sharing and permissions

Organization limits are set in **Apps > Google Workspace > Calendar > Sharing settings** (Calendar privilege), per OU or configuration group (group settings override OU settings):

| External sharing options for primary calendars | Effect |
| --- | --- |
| Only free/busy information (hide event details) | Outsiders see busy/free only |
| Share all information, but outsiders cannot change calendars | Details visible except private events |
| Share all information, and outsiders can change calendars | Outsiders can add and edit events |
| Share all information, and allow managing of calendars | Outsiders can also change sharing and delete the calendar |

| Internal sharing options for primary calendars | Effect |
| --- | --- |
| No sharing | Calendars aren't shared unless users share them |
| Only free/busy information (hide event details) | Colleagues see busy/free only |
| Share all information | Colleagues see details (except private events) |

The admin value is a **ceiling** for external sharing: users can't share more than it allows, and lowering it can remove outsiders' access they had before. The internal value is the default for users who haven't customized their own settings. External sharing for **secondary calendars** is set separately under Calendar **General** settings and can't be set per OU. Changes can take up to 24 hours.

| Ticket | Answer |
| --- | --- |
| User can't give an external partner "make changes to events" on the primary calendar | The OU's external sharing level is lower; raise it for that OU (or a group) |
| Assistant must create events for an executive | The executive shares the calendar with "Make changes to events" (or delegates), internal sharing allows it |
| Colleagues see only "busy" for a user | Internal default is free/busy only, or the user changed their own sharing |

> **Exam trap.** Super admins and admins with Calendar management rights can see event details regardless of sharing settings; a user's sharing choice doesn't restrict them.

<!-- section: free-busy | objectives: 6.2.7 -->
## Free/busy information issues

| Symptom | Cause | Fix |
| --- | --- | --- |
| Internal users see nothing when scheduling (no busy blocks) | Internal sharing set to **No sharing** and the user didn't share | Set internal sharing to at least free/busy for the OU |
| External partner sees no availability | External sharing level or the user's own settings; partners can only see what the user shared publicly or with them | Ensure the user shares at least free/busy with the partner (within the external ceiling) |
| Colleagues still on Microsoft Exchange can't see Google users' availability, and vice versa | Two calendar systems during a migration | Set up **Calendar Interop** (Apps > Google Workspace > Calendar > Calendar Interop management) between Google Calendar and Exchange 2016 or newer or Exchange Online; it also lets users book rooms across both systems |
| Outlook (GWSMO) users must see free/busy of Exchange users in a mixed environment | GWSMO doesn't look up Exchange availability unless configured | GWSMO's optional Exchange availability setting is the `FreeBusyURL` registry value (see the GWSMO setup guide); for availability in both directions across the organization, use Calendar Interop |

```text
HKEY_CURRENT_USER\Software\Google\Google Apps Sync\CalendarSync
  FreeBusyURL = https://calendar-connector.example.com/
```

> **Exam trap.** Free/busy between Google Calendar and Exchange during a migration is solved by **Calendar Interop**, not by sharing every calendar publicly or by syncing Outlook with GWSMO.

<!-- section: key-points -->
## Key points

- Accounts: reset password, reset sign-in cookies, login challenge off for 10 minutes, backup codes for lost 2SV factors, new user enrollment period, service ON plus license for access; SSO failures are on the IdP side.
- Email Log Search: 30 days, message ID search ignores dates, no contents, up to 1,000 results; know Delivered, Marked spam, Bypassed spam, Quarantined, Bounced, Rejected.
- Headers: `Authentication-Results` for SPF/DKIM/DMARC; DMARC needs alignment; Admin Toolbox Messageheader, Check MX, Dig.
- Automatic forwarding is an End user access setting; filters and labels explain "missing" delivered mail.
- Calendar sync: syncselect page for Apple clients, GWSMO enabled in End user access for Outlook.
- Calendar sharing settings: external ceiling, internal default, secondary calendars separate, up to 24 hours; Calendar Interop for Exchange free/busy.
