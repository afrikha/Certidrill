# C-clhct-1 — course chapters 00 and 11 to 13 (getting started, SSO, directory synchronization, Hybrid Calendar)

Date: 2026-12-23. English only, all in `content/clhct/course/chapters/`.

| File | Objectives | Words (`wc -w`) |
|---|---|---|
| `00-getting-started.en.md` | none | 2,155 |
| `11-sso-saml.en.md` | 1.1.1 | 2,075 |
| `12-directory-synchronization.en.md` | 1.2.1 | 2,011 |
| `13-hybrid-calendar.en.md` | 1.3.1 | 2,070 |

Check: `npx tsx factory/check-cert.ts clhct 00-getting-started 11-sso-saml 12-directory-synchronization 13-hybrid-calendar` → 0 problem for these chapters.
Figures of the dry-run exhibit (chapter 12), recomputed: 386 + 26 = 412, 386 + 12 = 398, 12 deletions above a threshold of 10.

## Pages read (references for `course.yaml`, not edited here)

`WX/` = `https://help.webex.com/en-us/article/`. "Saved" = the copy fetched earlier the same day by A-clhct or R-cisco-31, reread in full or in the relevant part; the others were fetched by this task with `curl` (200).

| Chapter | Title | URL | How |
|---|---|---|---|
| 11 | Single Sign-On Integration in Control Hub | `WX/lfu88u` | saved |
| 11 | Manage single sign-on integration in Control Hub | `WX/nstvmyo` | saved |
| 11 | Configure single sign-on in Control Hub with Microsoft Entra ID | `WX/mfu88u` | fetched |
| 11 | SSO with multiple IdPs in Webex | `WX/ngp4sr8` | fetched |
| 11 | SAML Auto Account Creation and Update for Control Hub | `WX/nsjpi6h` | fetched |
| 12 | Deployment Guide for Directory Connector | `WX/zqvufbb` | saved |
| 12 | SCIM 2.0 provisioning with a custom Webex app in Entra ID | `WX/3211gv` | saved |
| 12 | Legacy SCIM provisioning with the Cisco Webex Entra ID gallery app | `WX/6ta3gz` | saved |
| 12 | Set up the Entra ID Wizard App in Control Hub | `WX/heauzeb` | saved |
| 11, 12 | Ways to add users to your Control Hub organization | `WX/nj34yk2` | saved |
| 11, 12 | Manage your domains | `WX/cd6d84` | saved |
| 12 | Users list in Control Hub | `WX/nikzbgy` | fetched |
| 13 | Deployment guide for Hybrid Calendar | `WX/n6cwujdb` | saved |
| 13 | Hybrid Calendar Service with Microsoft 365 integration reference | `WX/niqovwv` | fetched |
| 13 | Hybrid Calendar Service with Google Calendar integration reference | `WX/m2az0i` | fetched |
| 13 | Known Issues with Hybrid Calendar Service | `WX/qtrehbb` | saved, address checked |

Chapter 00: exam facts from `R-cisco-31.md` and `blueprint.yaml`; the survivability example from `WX/d68vi1` (saved); the lines of the table of pairs from A-clhct's points and its saved pages, spot-checked by keyword only (each chapter must confirm its own line).

## Doubts (no question may depend on them)

**SSO (11)**
- Creation of accounts without JIT: `nj34yk2` describes a self-registering user of a *claimed* domain, created by Webex and then sent to the IdP. So "SSO never creates a user" is too strong. Safe: the assertion creates or updates a user only with JIT on; the stem says how accounts are created.
- JIT asks for both claimed domains and self-registration enabled. Both are preconditions on the page: don't build a question on this pair.
- `nstvmyo` still carries a notice about SSO trust anchors removed on May 22, 2026. Left out (dated event).
- Alerts at 60, 45, 30 and 15 days before expiry, "up to 24 hours" for a new IdP certificate, "five years" for the self-signed Webex certificate: true on the pages, left out as figures.
- An SP certificate shown with usage `None`: one paragraph says that no alert is sent, another tells what to do if you receive one. No question.
- Whether an administrator with an open session still reaches Control Hub during an SSO failure isn't documented. Self recovery is the documented way.

**Directory synchronization (12)**
- Default interval of incremental runs: "every 30 minutes (3.4 and earlier) or every 4 hours (3.5 and later)" in two places, "every 30 minutes" in a third. No question on the interval.
- Groups in Directory Connector: one passage says all groups that are not critical system objects are synchronized by default, another that groups aren't synchronized by default for new customers. The troubleshooting section then wants `isCriticalSystemObject` set to TRUE. No question on any of the three (chapter 21 too).
- Groups with SCIM 2.0: the table of `3211gv` says Yes for the custom application; the text of the same page says that Webex can't synchronize individual groups outside the wizard. Safe: the wizard synchronizes group objects when **Sync group objects** is on; SCIM 1.1 doesn't.
- Default delete threshold: 20 on the page. The exhibit gives its own value; questions do the same.
- Status of a synchronized user who hasn't signed in, with SSO, verified domain and suppressed emails: "Verified", "Active" or "Pending" depending on the page. Don't ask the name of the status.
- Tenant URL: the table of `3211gv` gives `webexapis.com`, the example under it `api.ciscospark.com`. The chapter uses the table.
- Life of the bearer token: 365 days for the manual method; the chapter says only that it expires.
- Case sensitivity of addresses is documented for *converted* users. Don't generalize.
- The soft delete (7 days) can be turned off for an organization. A stem that relies on the 7 days says that the function is active or gives the state of the user.
- Not documented on these pages: what happens to connector users who are outside the scope after a move to the wizard, except that the wizard can't manage them.

**Hybrid Calendar (13)**
- Connector and Exchange Online: the deployment guide still describes Microsoft 365 users kept on the connector with a resource group; the known issues page says the connector no longer supports Exchange Online mailboxes since October 1, 2022. The chapter leaves resource groups out. No question on them.
- Automatic move from connector to cloud service: "once a day" in one section, "once an hour" in another. No question on the delay.
- `WX/n6cwujdb` says that `@webex` needs matching addresses, and elsewhere that a user whose address differs can associate the Personal Room by hand (Google and Exchange sections). Safe: the calendar address must match the Webex App address.
- Limits (1,500 invitees, 5 months ahead, 7 days past and 31 days future of stored data) left out.
- Retry times (60 minutes, 24 hours) are documented for Microsoft 365 only.
- The 180 days are documented for **Workspaces Only**; the page gives no period for domain-wide delegation, without saying that there is none.

## Notes for the question writers

- CLCOR 17 already has: `uid` must match an email address, renewal goes to the other side, SAML trace, self recovery. Here, test other decisions: More or Less secure metadata, SP-initiated test, JIT conditions, routing rules, single-certificate IdP, effect of deactivation.
- SSCA 25 and 26 have the assertion checks and SCIM verbs: don't repeat them.
- Chapter 12: scope and mapping, dry-run report with its arithmetic, full or incremental, disabled or deleted, `userName` that doesn't match. Failures belong to 2.1.1 and 2.1.2 (chapter 21).
- Chapter 13: address match, consent, delegation or Workspaces Only, keywords and modifiers, invitation correct but no button, single occurrence of a series.

## Access and rules

- No www.cisco.com page was needed. No refusal (401, 403, 429) met. No git command, no sub-agent, no page saved in the repository.
- No instruction addressed to an AI noticed on the pages read.

## Chapter to complete / correct

None known. Points to compare once they exist: chapter 21 (groups, interval), 41 (JIT, claiming), 42 (verified and claimed domains), 17 (hot desking and hoteling line of the table in 00).
