Issues and pull requests say what must be done; projects show how the work advances. This chapter covers the planning tools of GitHub: projects with their views, fields, workflows and charts, then labels, milestones, assignees and saved replies.

<!-- section: projects-layouts | objectives: 5.1.1 -->
## Projects and their three layouts

A **project** gathers issues, pull requests and draft ideas in one place. It belongs to a **personal account or an organization**, not to a repository, so it can follow work across many repositories.

The link with the items works in both directions: change an assignee in the project and the issue changes too; close the issue and the project shows it.

| Layout | Shows | Choose it to |
| --- | --- | --- |
| **Table** | Dense rows and columns, as in a spreadsheet | Review and edit many items and fields at once |
| **Board** | Cards in columns, as on a kanban board | Follow work from one status to the next, and drag cards |
| **Roadmap** | Items on a timeline | See what happens when, and move dates |

The columns of a board come from **Status**, another single select field or an iteration field. Dragging a card into a column changes the value of that field. A column can show a limit, but the limit is only a signal: nobody is prevented from adding more cards.

A roadmap needs a date or iteration field to place items on the timeline.

<!-- section: project-setup | objectives: 5.1.2 -->
## Setting up a project

**Items.** Paste an address, search with `#`, add in bulk from a repository, or let a workflow do it. A **draft issue** captures an idea that exists only in the project: it has no repository, no labels and no milestone, and it notifies nobody until you convert it into an issue. A project holds up to 50,000 items, archived ones included.

**Fields.** Besides the built-in fields (assignees, labels, milestone...), you create your own:

| Need | Custom field |
| --- | --- |
| Priority: low, medium or high | Single select |
| Estimated effort, to add up | Number |
| Target delivery day | Date |
| Two-week sprints, with breaks | **Iteration** |
| A short remark | Text |

A project accepts up to 50 fields, built-in ones included. Filters understand `@current`, `@next` and `@previous` for iterations.

**Views.** A view is a saved combination of layout, filter, grouping and sorting, shown as a tab. Changes that you don't save stay visible to you alone.

**Visibility and access.** A project is public or private, and people receive the **Read**, **Write** or **Admin** role on it. In an organization, a base role can apply to all members; an outside collaborator needs an individual invitation.

> **Exam trap.** Access to a project and access to a repository are separate. In a public project, visitors still can't see the items that come from a private repository they have no access to.

An organization can also turn a project into a **template** that others start from.

<!-- section: labels-milestones | objectives: 5.1.3 -->
## Labels and milestones

Both are created **in a repository** and apply to its own issues and pull requests.

| | Label | Milestone |
| --- | --- | --- |
| Question it answers | What kind of work is it? | What is it part of, and for when? |
| Contains | Name, description, color | Title, description, due date |
| Per item | Several | One |
| Shows progress | No | Yes, a completion percentage |
| Example | `bug`, `documentation` | "Version 2.0", due on 30 June |

New repositories start with default labels such as `bug`, `enhancement`, `good first issue` and `help wanted`. The Triage role is enough to **apply** a label; the Write role also lets you create, edit and delete them. Organization owners can change the default labels, but only repositories created later receive them. Labels can also classify discussions.

Deleting a label removes it from the items that carry it. Deleting a milestone leaves its issues and pull requests in place.

> **Exam trap.** Milestone or iteration? A milestone groups the work of **one repository** towards a goal. An iteration is a repeating block of time in a **project**, which can span repositories.

<!-- section: project-workflows | objectives: 5.1.4 -->
## Built-in workflows

Projects contain ready-made workflows that need no code:

| Workflow | Effect | On by default |
| --- | --- | --- |
| Item closed | Status becomes **Done** | Yes |
| Pull request merged | Status becomes **Done** | Yes |
| Item added to project | Sets a status, for example **Todo** | No |
| Auto-close issue | Closes the issue when its status reaches the chosen value | No |
| Auto-add to project | Adds items of a repository that match a filter | No |
| Auto-archive items | Archives items that match a filter, such as closed and not updated recently | No |

- **Auto-add ignores existing items**: it acts when a matching item is created or updated. The number of auto-add workflows depends on the plan.
- **Auto-archive does act on existing items** that already match.
- An archived item leaves the views but keeps its field values, and you can restore it. Deleting removes it from the project.

For anything more elaborate, use GitHub Actions or the API.

<!-- section: replies-assignees | objectives: 5.1.5 -->
## Saved replies and assignees

A **saved reply** is a text that you write once and insert in comments on issues, pull requests and discussions. It belongs to **your personal account**: you can use it in every repository, but your colleagues don't see it. You can keep up to 100.

An **assignee** is a person who works on an issue or a pull request. Each one accepts up to 10. You can assign yourself, people with write access, organization members with read access, and anyone who has commented on the item.

| Need | Answer |
| --- | --- |
| Give the same answer to frequent requests | Saved reply |
| Collect the same information from every reporter | Issue template or form |
| Show who does the work | Assignee |
| Ask someone to examine a change | Reviewer |

<!-- section: project-charts | objectives: 5.1.6 -->
## Charts in a project

**Insights** builds charts from the items of the project. You choose a filter, a type of chart and what each axis shows. Everyone who can see the project can see its charts.

| | Current chart | Historical chart |
| --- | --- | --- |
| Answers | How are the items distributed now? | How has the work evolved? |
| X-axis | A field: assignee, status, iteration... | **Time** |
| Example | Open items per person | **Burn up**: completed work against remaining work |

The Y-axis counts items, or calculates the sum, average, minimum or maximum of a number field, such as effort.

> **Exam trap.** Charts ignore archived and deleted items. A total that drops suddenly may come from automatic archiving, not from lost work.

Repository **Insights** (Pulse, contributors, traffic) is something else: it describes activity on the code, not the plan.

> **Exam tip.** To tell people how the project is going in words, publish a **status update** such as "On track" or "At risk", with dates and a message.

<!-- section: key-points -->
## Key points

- A project belongs to a person or an organization and can span repositories; its items stay synchronized with the issues.
- Table to edit in bulk, board to follow a status, roadmap to see dates.
- Custom fields: text, number, date, single select, iteration. Draft issues live only in the project.
- Labels classify; a milestone groups the work of one repository towards a date and shows a percentage.
- Closed and merged items become Done by default; adding and archiving automatically must be configured.
- Saved replies are personal; an item has up to 10 assignees.
- A historical chart has Time on its X-axis; charts leave out archived items.
