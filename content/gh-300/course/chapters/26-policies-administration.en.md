With Copilot Business or Copilot Enterprise, administrators decide which features exist for whom, check who changed what and manage the seats. Exam questions usually present a user governed by two organizations, a log that lacks an expected entry or a script that receives an error.

<!-- section: set-policies | objectives: 2.6.1 -->
## Setting policies and who they govern

A **policy** controls the availability of a Copilot feature, a client or a model. It isn't a preference: a user can't reverse it in the editor.

| Level | Where | Who |
| --- | --- | --- |
| Enterprise | Enterprise page, **AI controls** | Enterprise owner, or a custom role that manages AI controls |
| Organization | **Settings > Copilot > Policies**, and **Models** for the models | Organization owner, or a member with the matching custom permission |

For most policies, the enterprise can choose *enabled*, *disabled* or **let organizations decide**. If the enterprise has decided, the organization can't change the value. Users who received their license directly from the enterprise have no organization to decide for them: a separate setting for enterprise-assigned users gives the default.

**Whom does a policy govern?** In general, the people who hold a **seat from that organization or enterprise**, wherever they work. A few policies cover everyone in the repositories instead, for instance blocking Copilot in the cloud in the enterprise's repositories; their description says so.

> **Exam trap.** An individual subscriber who contributes to your repository isn't governed by your organization's MCP or chat policies. Being a member without a seat isn't enough either.

There is no conflict between a personal plan and a company seat: when someone receives a Copilot Business or Copilot Enterprise seat, their personal plan is canceled automatically and the company's policies apply.

**Features that nobody configured.** In an enterprise, the **Default policy for new features and clients** decides whether generally available features start enabled or disabled. A company with strict rules disables it, then approves features one by one. It doesn't apply to previews. A similar policy exists for models.

Two values are worth remembering: **MCP servers in Copilot** is documented as disabled by default, and code review for members without a license is off by default.

<!-- section: conflicting-policies | objectives: 2.6.1 -->
## Working out which policy applies

A user can hold seats from several organizations of the **same enterprise**, with different settings. The rule depends on the policy:

| Rule | Meaning | Applies to |
| --- | --- | --- |
| **Least restrictive** (the usual rule) | Enabled in one organization: enabled for the user everywhere | Chat in the IDE, agent mode, Copilot CLI, code review, Copilot in the cloud, MCP servers, web search, editor preview features |
| **Most restrictive** (the exceptions) | Disabled in one organization: disabled for the user everywhere | Suggestions matching public code, Copilot Metrics API, code review for members without a license, semantic indexing of repositories outside GitHub |

If the licenses come from **different enterprises**, the most restrictive value almost always applies.

Method for an exam question:

1. Does the user have a seat, and from which organizations?
2. Has the enterprise decided? If so, stop: that is the answer.
3. Same enterprise: least restrictive, unless the policy is one of the exceptions.
4. Different enterprises: most restrictive.

Worked example. Sam has a seat from organizations A and B, in one enterprise that lets organizations decide.

| Policy | A | B | Result for Sam |
| --- | --- | --- | --- |
| Copilot CLI | Disabled | Enabled | Enabled, including for work in A's repositories |
| Suggestions matching public code | Allowed | Blocked | Blocked |
| MCP servers in Copilot | Enabled | Disabled | Enabled |

> **Exam trap.** To make sure that nobody uses a feature, disabling it in one organization isn't enough: another organization can enable it for the same person. Set the policy at the **enterprise** level.

<!-- section: feature-policies | objectives: 2.6.2 -->
## Features by policy and by surface

Each large feature has its own switch: chat in the IDE, agent mode in the IDE, Copilot CLI, the GitHub Copilot app, Copilot in the cloud (with a child policy for GitHub Mobile) and Copilot code review. If a feature is missing for a whole team while others work, look here before you reinstall an extension.

**Enabling code review for an organization**

1. Open **Settings > Copilot > Policies**.
2. Set **Copilot code review** to *Enabled*. Members with a seat can now request reviews. This setting concerns reviews on GitHub.com and in GitHub Mobile.
3. For members without a license, also enable **paid usage of AI credits** and the option that allows reviews without a Copilot license. These reviews work on GitHub.com, not in the IDE.
4. To start reviews without a request, create a **ruleset** with **Automatically request Copilot code review**.

> **Exam trap.** The policy makes code review *available*. The ruleset makes it *automatic*. "The policy is enabled, but pull requests are only reviewed when someone asks" means that nobody has configured automatic reviews.

Other policies adjust behavior, and they don't reach every surface:

| Policy | IDEs | Copilot CLI and the GitHub Copilot app | Cloud, on GitHub Actions | Cloud sandbox | Code review |
| --- | --- | --- | --- | --- | --- |
| MCP servers in Copilot | Yes | Yes | Yes | Yes | Yes |
| Content exclusion | Yes, varies by IDE | Yes | Yes | Yes | Yes |
| Choice of models | Yes | Yes | Yes | Yes | No |
| Suggestions matching public code | Yes | No | Partly | No | No |
| Copilot can search the web | Yes | No | No | Yes | No |
| MCP limited to a registry | Yes | Yes | No | No | No |
| Editor preview features | Yes | No | No | No | No |

Three consequences:

- Disabling a model doesn't stop **code review** from using it: code review relies on its own set of models.
- Blocking public code matches in the IDE says nothing about Copilot CLI. Review the output there with other means.
- *Editor preview features* covers editors. The separate option **Opt in to preview features** covers previews of Copilot on GitHub.com.

For settings that users must not override in their clients, such as an MCP allowlist, enterprises deploy a `managed-settings.json` file in addition to policies.

<!-- section: audit-log | objectives: 2.6.3 -->
## Finding Copilot changes in the audit log

The audit log records administrative events. For the enterprise: **Settings > Audit log**. An organization has its own log in its settings.

| You are looking for | Search |
| --- | --- |
| Every event of the Copilot plan | `action:copilot` |
| A seat assigned to a user or a team | `action:copilot.cfb_seat_assignment_created` |
| A seat assignment removed | `action:copilot.cfb_seat_assignment_unassigned` |
| A change of the organization's Copilot settings | `action:copilot.cfb_org_settings_changed` |
| A change of the excluded paths | `action:copilot.content_exclusion_changed` |
| The work of agents on GitHub | `actor:Copilot` |

For agent events, `actor_is_agent` is true, `user` names the person who started the work, and `agent_session_id` links the event to the session.

**What it doesn't contain**

- The **prompts** that people type in their editor or in the CLI, and the answers they receive. To keep them, a company needs its own solution, such as hooks that send events to a logging service.
- Events older than **180 days**. To keep more history or to raise alerts, stream the log to a SIEM.
- Statistics of use. Adoption and activity are in the usage metrics and in the activity report.

> **Exam trap.** "Find out who asked Copilot about the payment module in the IDE last week" can't be answered with the audit log. "Find out who removed the exclusion on the payment folder" can.

A detail that misleads investigators: when someone joins a team that already has Copilot, the `copilot.cfb_seat_added` event names the person who originally gave access to the team, not the one who added the member. Look at `team.add_member` for that.

<!-- section: seats | objectives: 2.6.4 -->
## Assigning and removing seats

A **seat** is a license for one account. An organization owner assigns seats under **Settings > Copilot > Access**: to all members, present and future, or to selected members and teams. A CSV file adds many users at once.

| Event | Effect |
| --- | --- |
| Seat added during the cycle | Access starts, and the cost is prorated |
| Seat removed | *Pending cancellation*: the user keeps access until the **end of the billing cycle** |
| Same person, seats in two organizations of one enterprise | Billed once |
| Copilot Business and Copilot Enterprise seats together | The Copilot Enterprise seat counts |
| User removed from the organization | The access given by that organization is revoked |
| All assigned seats removed | The organization's Copilot plan is canceled |

To identify seats that aren't used, sort the list by last activity or download the activity report. The date can lag by a day, and activity in an IDE is only recorded if **telemetry** is enabled there: an old date isn't proof of inactivity.

<!-- section: seats-api | objectives: 2.6.4 -->
## Managing seats with the REST API

The API does the same work from a script. GitHub marks these endpoints as **public preview**, but the exam outline names them.

| Task | Request |
| --- | --- |
| Read the seat totals and the main policies | `GET /orgs/{org}/copilot/billing` |
| List the seats, with the last activity | `GET /orgs/{org}/copilot/billing/seats` |
| Read the seat of one member | `GET /orgs/{org}/members/{username}/copilot` |
| Add users | `POST /orgs/{org}/copilot/billing/selected_users` |
| Remove users | `DELETE /orgs/{org}/copilot/billing/selected_users` |
| Add or remove teams | `POST` or `DELETE /orgs/{org}/copilot/billing/selected_teams` |

**Role and scopes.** Only **organization owners** can use them. With a classic personal access token or an OAuth app token:

| Operation | Scope: one of |
| --- | --- |
| Read | `manage_billing:copilot` or `read:org` |
| Add or remove | `manage_billing:copilot` or `admin:org` |

`manage_billing:copilot` works for both and is narrower than `admin:org`: prefer it for a script that changes seats.

```bash
# Give a seat to two members
curl -L -X POST \
  -H "Accept: application/vnd.github+json" \
  -H "Authorization: Bearer $GH_TOKEN" \
  https://api.github.com/orgs/example-org/copilot/billing/selected_users \
  -d '{"selected_usernames":["dev-ana","dev-lee"]}'

# List the seats, 100 per page (50 by default)
curl -L \
  -H "Accept: application/vnd.github+json" \
  -H "Authorization: Bearer $GH_TOKEN" \
  "https://api.github.com/orgs/example-org/copilot/billing/seats?per_page=100&page=1"
```

A successful `POST` returns `201` with `seats_created`. A successful `DELETE` returns `200` with `seats_cancelled`; access ends with the billing cycle, as in the interface.

| Result | Likely cause |
| --- | --- |
| `403` | The token lacks the scope, or its owner isn't an organization owner |
| `422` when adding | Copilot or its billing isn't set up, no policy is chosen for suggestions matching public code, or access is set to *all members* |
| `422` when removing one user | One more possible cause: the seat comes from a **team**. Remove the person from the team, or remove the team |

> **Exam trap.** The `selected_users` and `selected_teams` endpoints need the access setting *selected members*. If Copilot is enabled for the whole organization, there is nothing to select, and the request fails with `422`.

<!-- section: key-points -->
## Key points

- A policy follows the seat. The enterprise decides first, or lets organizations decide.
- Several organizations in one enterprise: least restrictive, except public code matching, the Metrics API, code review without a license and indexing outside GitHub. Several enterprises: most restrictive.
- The code review policy makes the feature available; a ruleset makes it automatic.
- Policies don't reach every surface: check the IDE, the CLI and the cloud separately.
- `action:copilot` finds plan changes and `actor:Copilot` finds agent activity: 180 days, no local prompts.
- Seats: organization owner, `manage_billing:copilot`; a removal takes effect at the end of the cycle.
