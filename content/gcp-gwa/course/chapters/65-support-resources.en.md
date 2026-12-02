When local troubleshooting does not solve a problem, a Workspace administrator either finds that Google already knows about it (an outage, a known issue, a feature rolling out) or opens a support case with everything Google needs to act quickly. The exam tests that sequence: check the status and release sources first, reproduce and document, collect the right log for the product, then open the case with the right priority. This chapter covers each step.

<!-- section: document-repro | objectives: 6.4.1 -->
## Documenting how the user reproduces the issue

A case that support can reproduce is solved faster. Before collecting logs, capture these facts from the user:

| Item | Why | Example |
| --- | --- | --- |
| Exact steps, in order | Support replays them | "Open Drive, right-click the folder, choose Share, add the partner address, click Send" |
| Expected vs actual result, with the exact error text | Distinguishes a bug from a policy | "Error: Sharing failed, the item could not be shared" |
| Date, time **and time zone** of each occurrence | Lets support match internal logs and you match audit logs | "2026-11-27 09:42 CET" |
| Who is affected | Decides scope and priority | One user, one OU, all users, external users only |
| Environment | Isolates the client | Browser and version, OS, app (web, mobile, Drive for desktop), network (office, VPN, home) |
| Frequency | Intermittent problems need timestamps of several occurrences | "Every morning since Monday" |
| What was already tried | Avoids repeating checks | Incognito window, other browser, other network, other user |
| Identifiers | Point to the exact object | Message ID, meeting code, file ID or URL, device name |

Quick isolation tests to run with the user, and what they prove:

| Test | If the problem disappears |
| --- | --- |
| Incognito or private window | Extension, cache or cookie issue on the profile |
| Another browser or device | Client issue on the first device |
| Another network (off VPN, mobile hotspot) | Network, proxy or firewall issue |
| Another user in the same OU | Specific to the user (account, license, personal setting) |
| A user in another OU | Policy of the first OU |

> **Exam tip.** Google support keeps some internal logs only briefly and may ask for more recent data: document and collect while the problem is happening, and send fresh information when asked.

<!-- section: log-types | objectives: 6.4.2 -->
## Collecting the right log for the product

| Problem | Log or artifact to collect | How |
| --- | --- | --- |
| Web app misbehaves in the browser (Admin console page fails, Drive web errors, Calendar does not load) | **HAR file** | Browser developer tools, Network tab, export HAR |
| Delivery, spam or authentication of a message | **Full message headers** | In Gmail, More > Show original; analyze with the Admin Toolbox Messageheader |
| Message never arrived, or a bounce | **Email Log Search** result for the message (message ID, timestamp) | Reporting > Email Log Search, 30-day retention |
| Drive for desktop sync or sign-in | **Drive for desktop diagnostics ZIP** | Shift-click Settings > Generate Diagnostic Info, or `diagnostic_tool` |
| Meet call quality | Meeting code, date and time, affected participants, Meet quality tool findings | Meet quality tool |
| Admin or user action to prove | **Audit log export** | Reporting > Audit and investigation, filter, export to Sheets or CSV |
| Directory synchronization (GCDS) | GCDS sync logs and the configuration file | GCDS Configuration Manager, simulate sync |
| SAML SSO failure | SAML log events, and the IdP error or a HAR of the sign-in | Reporting > Audit and investigation > SAML log events |

The Google Admin Toolbox (`toolbox.googleapps.com`) helps analyze several of them before sending: **Messageheader** (delay per hop, SPF, DKIM, DMARC results), **Log Analyzer** (Drive for desktop and other client logs, choose Autodetect or the product), **HAR Analyzer** (view and sanitize a HAR), **Check MX** and **Dig** (DNS).

> **Exam trap.** A HAR file shows what the **browser** sent and received. It is useless for a Drive for desktop sync problem (collect the diagnostics ZIP) or a mail delivery problem (collect headers or the Email Log Search result).

<!-- section: status-known-issues | objectives: 6.4.3 -->
## Checking service status and known issues

Before changing settings or opening a case for a problem that suddenly affects many users, check whether Google already reports it.

| Source | Use it for |
| --- | --- |
| **Google Workspace Status Dashboard** (`www.google.com/appsstatus`) | Current and past incidents and outages per service (Gmail, Drive, Meet, Calendar, Admin console...), their updates and history; its **RSS feed** is the fastest way to be told of outages (a JSON history feed also exists) |
| Administrator Help Center | Known issues and troubleshooting articles for each product |
| Google Workspace Updates blog | Whether the "new behaviour" is a feature launch or a change rolling out |
| Admin Community and the `@askworkspace` account on X | Other admins' reports, official answers |
| Alert center | Alerts about your own organization (security, rules) and, through the system-defined **Apps outage alert** rule, new, updated and resolved Google Workspace outages |

Decision flow when users suddenly report a failure:

1. Is it on the Status Dashboard? If yes, wait for updates and inform users; no case is needed unless your impact differs.
2. Is it a recent change? Check the Updates blog and your release track (Rapid or Scheduled).
3. Is it scoped to an OU, a group or a network? Check settings changes in Admin log events, then run isolation tests.
4. Still unexplained: document, collect logs, open a case.

> **Exam trap.** To be notified of outages, Google recommends the Status Dashboard **RSS feed** as the fastest channel. Outage alerts in the alert center (or by email) come from editing the **system-defined** rule **Apps outage alert** on the **Rules** page (filter Rule type = System defined, Edit rule, choose alert center and/or email recipients): you don't create a new activity rule, and these alerts can arrive more slowly than the RSS feed (email alerts may be delayed if Gmail itself is affected).

<!-- section: har-files | objectives: 6.4.4 -->
## Generating HAR files

A HAR (HTTP Archive) file records the browser's network requests and responses during the reproduction.

| Browser | Steps |
| --- | --- |
| Chrome | Right-click the page > Inspect > **Network** tab (recording starts) > check **Preserve log** > Clear network log > reproduce the issue > **Export HAR (sanitized)** |
| Edge | Same as Chrome; the button is **Export HAR** |
| Firefox | Inspect > Network > Settings > **Persist Logs** > Clear > reproduce > Settings > **Save All As HAR** |
| Safari | Enable the developer tools > Develop > Show Web Inspector > Network > **Preserve Log** > reload > Clear Network Items > reproduce > **Export** |

Rules:

- Turn on **Preserve log** before reproducing: without it, a redirect or page reload (typical in sign-in and SSO flows) erases the earlier requests.
- Clear the log first, then reproduce only the failing action, so the file is small and focused.
- A HAR can contain **sensitive data**: cookies and data submitted in forms. Redact it in a text editor or with the HAR sanitizer (HAR Analyzer in the Admin Toolbox) before sending it.
- Note the time of the failure and the URL, and send them with the file.

> **Exam trap.** Starting the capture after the error appeared, or without Preserve log for a sign-in flow that redirects through the IdP, produces a HAR that does not contain the failing request.

<!-- section: open-case | objectives: 6.4.5 -->
## Opening a case with Google Support

**Who**: an administrator with the **Support** privilege (super admins have it). Essentials Starter has no support: the organization must move to Enterprise Essentials.

**How**: sign in to the Admin console > **Get help** (top right) > optionally select the product and describe the issue > enter "Contact support" > pick an existing case or **This is a new issue** > choose **Chat** or **Email** (phone uses a support PIN).

**Priority** (cases are worked by priority, then submission time; the initial response usually comes within one business day or less):

| Priority | Definition | Example |
| --- | --- | --- |
| **P1** | Critical issue with access to a service, **more than one user**, no workaround | No one in the company can receive mail |
| **P2** | Critical service access issue for **one user**, or collaboration is hindered, no feasible workaround | The CEO cannot sign in |
| **P3** | Product does not work as expected, but a **workaround exists** | Calendar sync fails in one client, web works |
| **P4** | Product does not work as desired but functions, no workaround needed | A question or a cosmetic issue |

Google-recommended practices:

- Search the Help Center and the Status Dashboard first.
- One issue per case; reuse the existing case for the same problem.
- Give the exact steps to reproduce, what was already tried, the affected users, and timestamps with time zone.
- Attach the product's logs (HAR, headers, diagnostics ZIP) and add more recent data when support asks.
- Choose the priority by business impact honestly; do not open a P1 for a single-user cosmetic issue.

> **Exam trap.** "Several users cannot access Gmail and there is no workaround" is **P1**; the same symptom for one user is **P2**. A working workaround always drops the case to P3.

<!-- section: releases | objectives: 6.4.6 -->
## Tracking releases and disruptions

| Source | Answers |
| --- | --- |
| **Google Workspace Updates blog** (`workspaceupdates.googleblog.com`) | What launched, for which editions, the rollout date and pace for each release track, admin controls |
| **Release calendar** (`workspace.google.com/whatsnew/calendar`) | When upcoming user-facing launches reach Rapid and Scheduled Release domains |
| **Status Dashboard** (`www.google.com/appsstatus`) | Ongoing incidents and outages |
| What's new in Google Workspace | Summaries of recent and upcoming changes |

**Release tracks** (Account > Account settings > Preferences > Release preferences > New features; Domain settings privilege; up to 24 hours):

| Track | Behaviour |
| --- | --- |
| **Rapid Release** | Users get new features first, including early GA features |
| **Scheduled Release** | Users get new features **at least one week** after Rapid Release domains, giving admins time to prepare |

- The track is set for the whole account: it cannot be set on a domain alias, a secondary domain, a child OU or a group. To test features early, Google suggests a separate Workspace account on another domain on Rapid Release.
- Tracks cover significant user-facing changes in Core Services; admin-only features and features admins must turn on are usually not tied to them.
- Rollout paces announced on the blog: **full rollout** (1–3 days for visibility), **gradual rollout** (up to 15 days), **extended rollout** (more than 15 days).
- Switching from Rapid to Scheduled can remove features users already have.

> **Exam trap.** "Users in one domain see a new Gmail layout and others don't" is often a gradual rollout or a release track difference, not a fault: check the Updates blog before opening a case.

<!-- section: key-points -->
## Key points

- Document steps, exact error, timestamps with time zone, scope, environment, identifiers, and isolation tests already run.
- Match the log to the product: HAR (browser), headers and Email Log Search (mail), diagnostics ZIP (Drive for desktop), audit log export (actions).
- HAR: Network tab, Preserve log, clear, reproduce, Export HAR (sanitized); redact cookies and form data.
- Check the Status Dashboard and the Updates blog before opening a case; outage notifications: RSS feed (fastest) or the system-defined Apps outage alert rule (alert center and/or email).
- Support case: Admin console > Get help > Contact support, Chat or Email; P1 = many users no workaround, P2 = one user, P3 = workaround, P4 = works.
- Release tracks: Rapid vs Scheduled (at least one week later), account-wide, up to 24 hours; rollouts full (1–3 days), gradual (up to 15 days), extended.
