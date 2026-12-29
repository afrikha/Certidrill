Power BI security answers four separate questions: who can work in the workspace, who can open an item, who can query the semantic model, and which rows each person sees. Sensitivity labels add a fifth: how confidential is this content once it leaves Power BI. Exam questions name a user and a need, then ask for the **least privilege** that covers it. The usual mistake is to give a role where a permission is enough, or to rely on row-level security for people whom it doesn't filter.

<!-- section: workspace-roles | objectives: 4.2.1 -->
## Assign workspace roles

A role applies to **every item** in the workspace, present and future.

| Capability | Admin | Member | Contributor | Viewer |
| --- | --- | --- | --- | --- |
| Update or delete the workspace, change or remove any user | Yes | No | No | No |
| Add users with the Member role or a lower one | Yes | Yes | No | No |
| Publish an app and change who has access to it | Yes | Yes | No | No |
| Share items and let others reshare them | Yes | Yes | No | No |
| Manage the permissions of a semantic model | Yes | Yes | No | No |
| Create, edit, publish and delete content | Yes | Yes | Yes | No |
| Schedule a refresh, subscribe other people | Yes | Yes | Yes | No |
| Update the workspace app | Yes | Yes | If allowed | No |
| View and interact with content, subscribe yourself | Yes | Yes | Yes | Yes |

- You can assign roles to users, security groups, Microsoft 365 groups and distribution lists. Everybody in the group gets the role.
- A user with several roles through several groups gets the **highest** one.
- A role in one workspace gives nothing in another.

| Need | Least privileged role |
| --- | --- |
| Read reports, with row-level security applied | Viewer |
| Publish reports from Power BI Desktop | Contributor |
| Publish the app and give colleagues access | Member |
| Remove a user, or delete the workspace | Admin |

> **Exam trap.** A Member can add people but can't change or remove existing users. When the scenario says "remove" or "change the role", the answer is Admin.

<!-- section: item-access | objectives: 4.2.2 -->
## Give access to a single item

A workspace role is too broad when somebody needs only one report. **Share** the report or dashboard instead: the recipient can read it, but gets no role and sees nothing else in the workspace.

| Method | Works for | Notes |
| --- | --- | --- |
| Sharing link | Reports | For people in your organization, specific people, or people who already have access |
| Direct access | Reports and dashboards | You name users or security groups on the Manage permissions page |
| App audience | Groups of readers, several items | Easier to maintain than many individual shares |

Two extra permissions can be included when you share:

| Permission | Effect | Report link: default |
| --- | --- | --- |
| Reshare | The recipient can share the item with others | Included |
| Build | The recipient can create content on the underlying semantic model | Not included |

Dashboards are shared by direct access only, and both permissions are included by default: clear them if the reader must only read.

To review or withdraw access, open **Manage permissions** on the item. When you remove somebody from a report, also check their access to the related semantic model, because the two permissions are separate. Access that comes from a **workspace role** can't be removed on that page: change the role.

> **Exam trap.** Sharing a report also gives read access to its semantic model. Hiding a page, a visual or a column doesn't protect the data. Use row-level security, or remove the data from the model.

> **Exam trap.** A recipient of a shared report can't edit it. If the need is "edit this report", assign the Contributor role.

<!-- section: semantic-model-access | objectives: 4.2.3 -->
## Configure access to semantic models

A semantic model has its own permissions, separate from those of the reports built on it.

| Permission | What it allows |
| --- | --- |
| Read | Open and use reports that read the model |
| Build | Create new reports and dashboards on the model, use Analyze in Excel, export underlying data |
| Reshare | Give other people access to the model |
| Write | Republish and modify the model |

Workspace roles include some of them:

| | Admin | Member | Contributor | Viewer |
| --- | --- | --- | --- | --- |
| Read | Yes | Yes | Yes | Yes |
| Build | Yes | Yes | Yes | No |
| Reshare | Yes | Yes | No | No |
| Write | Yes | Yes | Yes | No |

You can grant **Build** without any role, in one of these ways:

- **Share** the semantic model and select the option that lets recipients build content with its data. If you clear every option, they get Read only.
- Add it in **Manage permissions**, a page that requires the Admin or Member role.
- Select the option in the **audience** settings of a workspace app, for all its users.
- Include it in a report sharing link.

A report can sit in one workspace and use a semantic model in another. Its readers then need access to **both**. Setting credentials and the refresh schedule is different again: only the **owner** of the model can do it.

| Need | Answer |
| --- | --- |
| Analysts create their own reports from the certified sales model, without editing it | Build permission on the model |
| A Viewer wants to use Analyze in Excel | Add Build for this user |
| A user must update the model itself | Contributor role, or Write on the model |

> **Exam trap.** Removing a person from an app doesn't remove the Build or Reshare permission they already have on the semantic model. Remove it on the model's Manage permissions page.

<!-- section: row-level-security | objectives: 4.2.4 -->
## Implement row-level security roles

Row-level security (RLS) filters the **rows** that a person can read. It takes four steps:

1. In Power BI Desktop, select **Modeling > Manage roles**, create a role, choose a table and write the filter.
2. Test it with **View as** in Desktop.
3. Publish the semantic model.
4. In the service, open **More options > Security** on the semantic model and add the members. **Test as role** checks the result there.

| Type | Filter | Use it when |
| --- | --- | --- |
| Static | `[Region] = "West"` | There are a few fixed groups, with one role each |
| Dynamic | `[UserEmail] = USERPRINCIPALNAME()` | There are many users: a single role and a mapping table of users and regions |

In the dynamic case, the filter applies to the mapping table, and the relationships carry it to the dimension and then to the fact table:

```text
-- Role: Sales by region. Table: Region Access
[UserEmail] = USERPRINCIPALNAME()
```

The rules that decide the answers:

- RLS applies **only to people who can read without editing**: Viewers, app users and recipients of a share. Admin, Member and Contributor can edit the model, so they see **every row**, even if you add them to a role.
- A user in two roles sees the **union** of their rows. A second role never restricts the first one.
- Once a model has roles, a reader who belongs to **none** of them sees no data.
- Filter the **dimension** tables. The security filter follows the active relationships in one direction, from the one side to the many side. If it must also go the other way, select **Apply security filter in both directions** on the relationship.
- `USERPRINCIPALNAME()` returns the sign-in name, in the form of an email address. `USERNAME()` returns `DOMAIN\user` in Desktop but the sign-in name in the service, so it is less reliable in a test.
- RLS filters rows only. It hides neither columns nor measures.
- For a live connection to Analysis Services, the roles are defined in the Analysis Services model, not in Desktop.

> **Exam trap.** A manager added as a Contributor "so that they can see the reports" isn't filtered by RLS. Give them the **Viewer** role or access through the app, then add them to the RLS role.

> **Exam tip.** With dynamic RLS, Test as role in the service evaluates **your own** sign-in name. To check another person's view, use **View as** in Desktop, where you can pass another user name, or ask that person to test.

<!-- section: rls-membership | objectives: 4.2.5 -->
## Configure membership of row-level security roles

The role and its filter are defined in Desktop, or in the service when you edit the semantic model there. **Members are added in the service only**, on the Security page of the semantic model.

| Can be a member of an RLS role | Supported |
| --- | --- |
| Individual user | Yes |
| Microsoft Entra security group | Yes |
| Mail-enabled security group, distribution group | Yes |
| Microsoft 365 group | **No** |
| Service principal | No |

Prefer **security groups** to individual users. The group is added once to the role, and the administrator of the group then manages arrivals and departures in Microsoft Entra ID, without anybody touching the semantic model. To let each group see its own region, map one group to one role.

The same group doesn't work everywhere in Power BI:

| Group type | Workspace role | RLS role |
| --- | --- | --- |
| Security group | Yes | Yes |
| Distribution group | Yes | Yes |
| Microsoft 365 group | Yes | No |

- Adding a group to an RLS role **filters** its members but gives them no access. They still need the Viewer role, the app or a share.
- For external guests, membership through a group may not be evaluated correctly. Add the guest directly, and test with the guest's real account.

> **Exam trap.** If the scenario offers a Microsoft 365 group for an RLS role, create or choose a **security group** instead. The Microsoft 365 group is accepted for the workspace role, which makes this mistake easy.

<!-- section: sensitivity-labels | objectives: 4.2.6 -->
## Apply sensitivity labels

A sensitivity label, defined in Microsoft Purview, marks how confidential the content is, for example "Confidential". You can apply one to semantic models, reports, dashboards and dataflows.

| Where | How |
| --- | --- |
| Service | Item settings > Sensitivity label |
| Power BI Desktop | Home > Sensitivity, on the open file |

**Prerequisites.** The administrator turns on labels in the tenant settings, and the labels are published to the user. The user needs a Pro or PPU license and edit permission on the item.

| Behavior | What to remember |
| --- | --- |
| New report on a labeled model | It inherits the model's label |
| Label changed on a model | It can spread to the content built on it (downstream inheritance), but never replaces a label applied by hand or a more restrictive one |
| Publish a labeled .pbix file | The label goes to the semantic model and to the report |
| Export to Excel, PowerPoint, PDF or .pbix | The file carries the label, and its encryption if the label defines one |
| Export to .csv | **No label and no protection** |
| Default label policy | A label is applied automatically when the user chooses none |
| Mandatory label policy | The user can't save without a label |

In the service, applying a label normally **doesn't change who can open the item**: access still depends on roles and permissions. If the label includes encryption, it protects the file after the export: only the people whom the label allows can then open it.

> **Exam trap.** A label doesn't replace row-level security. "Each manager sees only their own region" is RLS. "The exported Excel file must stay encrypted outside Power BI" is a sensitivity label.

<!-- section: key-points -->
## Key points

- Viewer reads, Contributor creates and publishes content, Member also shares and publishes the app, Admin also removes users and deletes the workspace. The highest role wins.
- Share a single item instead of giving a role. Dashboards are shared by direct access only.
- Build lets a person create content on a semantic model without editing it. Viewer doesn't include it.
- A role's permissions can be changed only by changing the role.
- RLS: define and test the role in Desktop, publish, add members in the service. It filters neither Admin, Member nor Contributor.
- Several RLS roles add up. A reader in no role sees nothing.
- Security groups can be members of an RLS role; Microsoft 365 groups can't.
- A label follows exports to Excel, PowerPoint, PDF and .pbix, not to .csv.
- References: [Workspace roles](https://learn.microsoft.com/power-bi/collaborate-share/service-roles-new-workspaces), [Semantic model permissions](https://learn.microsoft.com/power-bi/connect-data/service-datasets-permissions), [Row-level security](https://learn.microsoft.com/fabric/security/service-admin-row-level-security), [Sensitivity labels](https://learn.microsoft.com/fabric/enterprise/powerbi/service-security-apply-data-sensitivity-labels).
