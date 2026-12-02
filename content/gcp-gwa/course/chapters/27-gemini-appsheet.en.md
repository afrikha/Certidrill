Google Workspace now ships generative AI in two forms: Gemini inside the Workspace apps (Gmail, Docs, Drive, Meet, Chat...) and the standalone Gemini app (gemini.google.com, the mobile apps, Gemini in Chrome). The exam expects an administrator to know which control in the Admin console governs which one, how the controls are scoped to organizational units and groups, how organization data stays protected, and where Gemini usage is reported. The chapter ends with AppSheet and Apps Script: when each one fits, and how AppSheet is turned on for part of the organization.

<!-- section: gemini-data-protection | objectives: 2.6.1 -->
## Keeping organization data private with Gemini

Gemini for Google Workspace is covered by the same enterprise terms as the rest of Workspace. The commitments the exam relies on, from the Generative AI in Google Workspace Privacy Hub:

| Concern | What Google commits to |
| --- | --- |
| Model training | Customer content (prompts included) is not used to train generative AI models outside your domain without permission |
| Human review | Content is not reviewed by humans for model training outside your domain without permission |
| Access | Gemini retrieves only content the signed-in user already has permission to access; a user cannot reach a document through Gemini that they could not open directly |
| Conversations | A user's Gemini conversations are visible only to that user, even in shared files |
| DLP | Existing data protection (DLP) rules apply to Gemini output inserted into covered services such as Gmail, Drive and Docs |
| IRM and labels | If information rights management blocks download, copy or print for a user, Gemini does not retrieve those files for that user; classification labels applied by DLP or AI classification can enforce those restrictions |
| Client-side encryption | No Google system can read client-side encrypted content, so Gemini cannot use it |
| Retention | Gemini app conversations are covered by Vault retention rules and holds; admins choose the conversation history auto-delete period |

The practical consequence: Gemini does not create a new data exposure path, it amplifies the existing one. If Gemini summarizes a confidential file for the wrong person, the root cause is the file's sharing, not Gemini. Fix oversharing with Drive sharing settings, trust rules, DLP and classification labels.

**Core service vs additional service.** Users whose edition includes the Gemini app as a **core service** (most Business, Enterprise, Essentials, Frontline and Education editions) get the enterprise-grade protections above. Users who reach Gemini as an **additional Google service** (for example Cloud Identity or other editions without a qualifying license) use it under Google's consumer terms: their chats may be reviewed by humans and used to improve products, and they cannot use Workspace apps in Gemini. Tell those users not to enter confidential data, or keep the Gemini app off for them.

**Controls that keep data private**, from the most to the least drastic:

| Requirement | Control |
| --- | --- |
| A department must not use generative AI at all | Turn the Gemini app off and turn Gemini features off in each Workspace service for its OU or group |
| Gemini may be used but must never read mailbox or Drive content from the Gemini app | Gemini app > Apps > turn off **Workspace apps** |
| Highly sensitive files must stay out of Gemini's reach | Client-side encryption, or IRM restrictions (no download/copy/print) applied by DLP or classification labels |
| Chats must not be kept longer than 3 months | Conversation history auto-delete set to 3 months |
| Legal must be able to preserve AI chats | Vault retention rules and holds on Gemini app conversations |

> **Exam trap.** "Our data might train Google's public model" is not a reason to turn Gemini off for licensed Workspace users: the terms already exclude it. The real risks are oversharing of existing files and users on consumer terms (additional service).

<!-- section: gemini-on-off | objectives: 2.6.2 -->
## Turning Gemini on or off for the organization or OUs

Gemini settings live under **Generative AI** in the Admin console and need the **Gemini Settings** administrator privilege. There are two independent switches:

| Setting | Admin console path | What it governs |
| --- | --- | --- |
| Gemini app | Generative AI > Gemini app > Service status | gemini.google.com, the Gemini mobile apps and Gemini in Chrome |
| Gemini in Workspace services | Generative AI > Gemini for Workspace > Feature access | Gemini features and the side panel in Gmail, Calendar, Drive/Docs/Sheets/Slides/Forms/Drawings/Vids, Meet, Chat and Workspace Studio, one setting per service |

Behavior to remember:

- **Defaults.** The Gemini app is on as a core service, for licensed users over 18 by default. Gemini features in Workspace services are on by default.
- **Scope.** Both settings can be set for the whole organization, an organizational unit, or a **configuration group**. As for other Admin console services, a child OU inherits its parent's value until it is overridden, and **group settings override OU settings**.
- **Independence.** Turning the Gemini app off does not turn off Gemini in Gmail or Docs, and the reverse. Turning Gemini off for one service does not hide that service's data from Gemini elsewhere: a user with Gemini in Gmail can still ask about a Drive file even when Gemini is off for Drive.
- **Edition.** The per-service Feature access panel is offered with Enterprise Standard and Enterprise Plus (and some Education offerings); check the edition when a stem says the option is missing.
- **User side.** Users must have smart features and personalization turned on to use Gemini in Workspace services.
- **Propagation.** Gemini app on/off and access changes can take up to 24 hours; conversation history changes up to 72 hours.

**Gemini app options you may meet in a stem:**

- **User access**: lets all users reach the app regardless of license, optionally per OU or group.
- **Conversation history**: on by default, only admins can change it. Auto-delete after 3, 18 (default) or 36 months. With history off, conversations are not kept for the user (Google may store them up to 72 hours to provide the service), and Workspace apps stop working in Gemini.

| Requirement | Answer |
| --- | --- |
| Pilot Gemini in Gmail for the Sales OU only, Enterprise Standard | Feature access: Gmail off at the top-level OU, Gmail on for the Sales OU (override) |
| Pilot for a cross-department team that spans several OUs | Create a configuration group and turn the setting on for that group |
| Block gemini.google.com for interns, keep Gemini in Docs | Gemini app Service status off for the interns OU; leave Feature access unchanged |
| Contractors on Cloud Identity must not paste confidential data into Gemini | Keep the Gemini app off for them: they would use it as an additional service under consumer terms |

> **Exam trap.** "Turn off the Gemini app" does not remove the Gemini side panel from Gmail and Docs. Two settings, two places: Gemini app vs Gemini for Workspace feature access.

<!-- section: gemini-workspace-apps | objectives: 2.6.3 -->
## Workspace apps in the Gemini app (formerly extensions)

The exam guide calls them "Google Workspace extensions for the Gemini app"; the current Admin console calls them **apps**. They let the Gemini app find and act on information in Gmail, Drive, Docs, Calendar, Keep, Tasks and (Education) Classroom.

Path: **Generative AI > Gemini app > Apps**, three settings:

| Setting | Apps | Notes |
| --- | --- | --- |
| Workspace apps | Calendar, Docs, Drive, Gmail, Keep, Tasks (the current page also lists Classroom here) | On by default; most Workspace-licensed users |
| Classroom app | Classroom | On by default only for Education customers, users 18 or older |
| Other Google apps | Maps, YouTube (and YouTube Music), Hotels, Flights | Used under the Google Terms of Service |

Non-Google apps (for example Gemini for GitHub) are managed separately through the Marketplace app allowlist.

Prerequisites when a user says the apps do not work:

1. The Gemini app is on for the user (Service status), and the user reaches it as a core service: users on the additional service cannot use Workspace apps.
2. **Conversation history is on**: Workspace apps require it.
3. The underlying Workspace service is on: if Gmail is off for the OU, the Gmail app is unavailable in Gemini.
4. The change has propagated (usually minutes, up to 24 hours).

Also: when a prompt needs several apps and one of them is off, none of the actions complete. When Workspace apps are turned off, existing chats stay visible but Gemini cannot read Workspace data again until the setting is back on.

> **Exam trap.** A user cannot get Gmail answers from the Gemini app even though Workspace apps are on: check conversation history first. Turning history off is a common privacy choice that silently disables Workspace apps.

<!-- section: gemini-reports | objectives: 2.6.4 -->
## Gemini usage reports

Gemini reports answer "who uses Gemini, in which app, and who has hit the AI limits". Path: **Generative AI > Gemini reports**.

| Report | Content | Time range | Export |
| --- | --- | --- | --- |
| Org-level usage | Active Gemini users and % of eligible users, eligible users (at least one license that includes Gemini), users at their AI limit in the last 28 days, daily usage, adoption per app (including Gemini app chats), usage per feature, advanced features (image and video generation) | Last 7, 28 (default) or 90 days | Download to a spreadsheet |
| User-level usage | Per user: overall usage level (High, Medium, Low, Zero), active days, days at limit, usage level by app | Fixed: past 28 days | Download table, or Download usage counts |

Details tested:

- Both reports filter by **OU and group**. OU hierarchy changes take up to 72 hours to show, and newly allowlisted groups up to 5 days; data in general lags **2–3 days**.
- Only **active usage** counts: generating content, submitting a prompt, accepting a suggestion. Feature usage counts uses, not unique documents.
- Users at their limit can be upgraded to **AI Expanded Access** from the reports.
- For automation or a SIEM, Gemini audit data is available through the Reporting API (Admin SDK).

| Requirement | Answer |
| --- | --- |
| Show leadership the adoption trend of Gemini per app over the last quarter | Org-level usage, 90-day range |
| Find which users in the Finance OU never use Gemini to reassign training | User-level usage filtered on the Finance OU, usage level Zero |

<!-- section: appsheet-apps-script | objectives: 2.7.1 -->
## Use cases for AppSheet and Apps Script

Both are Google's tools for building on Workspace; the exam asks which one fits a scenario.

| | AppSheet | Apps Script |
| --- | --- | --- |
| Approach | No-code: build apps and automations from data (Sheets, databases), with an optional Gemini-assisted app creator | Low-code: JavaScript run on Google's servers, with built-in services for Gmail, Calendar, Drive, Docs, Sheets, Forms |
| Typical users | Business users ("citizen developers") | Users comfortable with code, IT staff |
| Typical outputs | Mobile and web apps with forms, views and offline use; approval workflows; bots that react to data changes or schedules | Custom menus and functions in Sheets/Docs, time-driven and event triggers, scripts that send mail or create events, Workspace add-ons, web apps |
| Governance | Admin console service, AppSheet licensing (Core included in most editions) | Runs with the permissions of the user who authorizes it; OAuth scopes appear in the consent screen |

| Requirement | Answer |
| --- | --- |
| Field technicians need a mobile app to log inspections with photos and GPS, offline, data stored in a Sheet, no developers available | AppSheet |
| An approval workflow on purchase requests, built by the operations team without code | AppSheet (automation bot) |
| Every Monday, email a summary of a Sheet to managers | Apps Script with a time-driven trigger |
| Add a custom menu and a custom function to a shared spreadsheet | Apps Script (container-bound script) |
| Extend the Gmail or Docs interface with a custom sidebar for the whole organization | Apps Script, published as a Workspace add-on |

> **Exam tip.** Task automation inside Workspace files and services (triggers, scheduled emails, document generation) points to Apps Script; an app with screens and forms built by non-developers points to AppSheet.

<!-- section: appsheet-enable | objectives: 2.7.2 -->
## Enabling AppSheet for the organization or OUs

Path: **Apps > Google Workspace > AppSheet**, privilege **AppSheet administrator**.

- **Service status**: On for everyone or Off for everyone at the top level.
- **Per OU**: select the OU, set On or Off. An OU shows **Inherited** until you click **Override**; **Inherit** reverts to the parent value.
- **Per access group**: turn AppSheet on for a group of users that spans or sits inside OUs.

Effects of turning it off: users cannot sign in to AppSheet or use apps that require sign-in, and apps **owned** by those users are blocked too. Public apps that require no sign-in remain reachable.

Licensing: **AppSheet Core** is included in most Workspace editions; for editions without it, buy AppSheet subscriptions in the Admin console. Without a paid license, the free version allows prototyping with 10 or fewer users, including the creator. Gemini features in AppSheet (Gemini for app creation, Gemini in AppSheet solutions) are separate on/off settings.

| Requirement | Answer |
| --- | --- |
| Only the Operations OU may build AppSheet apps | AppSheet off at the top-level OU, Operations OU overridden to On |
| A pilot team drawn from three OUs needs AppSheet | Access group with AppSheet on |
| A departed employee's AppSheet apps stopped working for everyone | Apps are blocked when their owner loses access: transfer the apps to an active owner before turning AppSheet off or deleting the account |

> **Exam trap.** Turning AppSheet off for a creator blocks the apps that creator owns, not just their editing rights. Plan ownership before restricting the service.

<!-- section: key-points -->
## Key points

- Gemini only sees what the user can already open; Workspace content is not used to train models outside the domain nor human-reviewed without permission. Oversharing, consumer-terms users and CSE/IRM are the real levers.
- Two switches: Gemini app (Generative AI > Gemini app) and Gemini in Workspace services (Generative AI > Gemini for Workspace > Feature access). Both per OU or configuration group; groups override OUs.
- Workspace apps in the Gemini app (the guide's "extensions") need the Gemini app on as a core service, conversation history on, and the underlying service on.
- Gemini reports: org-level (7/28/90 days, downloadable) and user-level (28 days); filter by OU and group; 2–3 days of lag.
- AppSheet = no-code apps and workflows; Apps Script = JavaScript automation, triggers, add-ons.
- AppSheet: Apps > Google Workspace > AppSheet, per OU (override/inherit) or access group; turning it off blocks the apps those users own.
