Beyond sharing, the exam tests the Drive and Docs settings that shape daily use: the custom template gallery, storage limits, Drive for desktop, classification labels (formerly Drive labels) and offline access. Each one is a per-OU setting with a specific path, and questions usually hinge on which setting to change and what it does to existing users.

<!-- section: templates | objectives: 2.2.5 -->
## Custom Docs templates

The organization can publish its own templates (proposal, invoice, slide master) in the **template gallery** of Docs, Sheets, Slides and Forms, next to Google's public templates.

Path: **Menu > Apps > Google Workspace > Drive and Docs > Templates** (Drive & Docs administrator privilege). Editions (as Google's templates page lists them): Business, Enterprise, Education, Enterprise Essentials Plus and Nonprofits.

| Setting | Effect |
| --- | --- |
| Template Gallery settings > Enable custom templates for your organization | Off: users can't submit or use custom templates, but they still see Google's standard gallery |
| Categories (Add a new category, Remove) | Templates of a removed category without a new category become "Uncategorized" |
| Template Gallery submission settings | Open, Moderated or Restricted (below) |

| Submission mode | Who adds templates |
| --- | --- |
| Open | Anyone in the organization adds or removes templates without approval |
| Moderated | Users submit; admins with the **Docs Templates** privilege receive an email for each request; any of those admins' responses closes the request; a rejected template can be resubmitted |
| Restricted | Only admins with the Docs Templates privilege submit templates |

Users can edit and remove templates they created; Google's own templates can't be removed. Templates can be paired with add-ons, which must be enabled for the editors; in Moderated mode, review the paired add-ons before approving.

> **Exam trap.** "Only approved templates may appear in the gallery, but employees should be able to propose new ones" → **Moderated**, not Restricted. Restricted means users can't propose at all.

> **Exam tip.** To let a communications team approve templates without making them Drive admins, create a custom admin role with the **Docs Templates** privilege.

<!-- section: storage-limits | objectives: 2.2.7 -->
## Storage limits for users and OUs

Most current editions use **pooled storage**: the licenses add storage to one pool that every user consumes. To keep one team from using most of the pool, set **storage limits**.

Path: **Menu > Apps > Storage**, then **Manage** in the Storage settings section (Storage administrator privilege). You set a per-user limit, in GB, on an **OU** or a **configuration group**:

| Situation | What to do |
| --- | --- |
| Limit every user of an OU | Set the limit on the OU (child OUs inherit, or override) |
| Limit one user | Put the user in a configuration group (or an OU) and set the limit there; there is no direct per-user field |
| Exception for a few users in a limited OU | Group with a different limit: **group settings override OU settings**. Make the group a **filtering group** first and wait 24–48 hours before setting its limit |
| Remove a limit | Inherit (OU) or Unset (group) |
| Limit a shared drive | Separate setting: storage limits for **shared drives**, applied by the shared drive's OU |

When a user reaches the limit, they can't add files or images to Drive or create Docs, Sheets, Slides, Drawings or Forms files, and can't edit or copy affected files until they free space; Gmail and Google Photos are affected too. A new limit applies in Drive when the user next adds or edits a file, and can take **up to 24 hours** in Gmail and Google Photos.

> **Exam trap.** Business Starter customers can't set limits above **30 GB** per user until the organization moves to pooled storage. Shared drives are capped with their own setting (storage limits for shared drives), not with the user limit.

> **Exam tip.** The Storage page (Apps > Storage) also shows who uses the most storage. "Find the users consuming the pool, then cap the OU" is the expected order.

<!-- section: drive-for-desktop | objectives: 2.2.8 -->
## Allowing or blocking Google Drive for desktop

**Google Drive for desktop** streams or mirrors My Drive and shared drives on Windows and macOS. It is controlled per OU or group in **Menu > Apps > Google Workspace > Drive and Docs > Google Drive for desktop**:

| Requirement | Setting |
| --- | --- |
| Users of an OU may not install or use Drive for desktop | Uncheck **Allow Google Drive for desktop in your organization** on that OU |
| Drive for desktop only on corporate computers | Check **Only allow Google Drive for desktop on authorized devices** |
| Everyone may use it | Allow (the default) |

When Drive for desktop isn't allowed, users can still upload and download files on the web and use the Docs editors, and files synced earlier in **mirror** mode stay on the computer but no longer sync: blocking the app doesn't remove local copies. The same page also offers **Allow users to mirror My Drive** and **Show Google Drive for desktop download link**.

"Authorized devices" means devices in the **company-owned device inventory** (Devices > Mobile & endpoints > company-owned inventory, imported by serial number). A device that isn't in the inventory, or whose serial number doesn't match, is blocked. Personal devices that already run Drive for desktop lose access after a restart or a compliance check, **at most 3 hours** later. The authorized-devices option needs Business Standard or higher (Business Standard and Plus, Enterprise Standard and Plus, Enterprise Essentials and several Education, Frontline and Nonprofit editions).

> **Exam trap.** Blocking Drive for desktop doesn't block Drive on the **web** or the mobile apps. To restrict all access from unmanaged devices, the answer is context-aware access (chapter 41), not this setting.

> **Exam tip.** "Users may sync files only on laptops issued by the company" → upload the serial numbers to the company-owned inventory, then turn on **Only allow Google Drive for desktop on authorized devices** for the OU.

<!-- section: classification-labels | objectives: 2.2.10 -->
## Managing Drive labels (classification labels)

Drive labels are now called **classification labels**, because the same labels can be applied to Drive files and to Gmail messages. They store metadata on a file (sensitivity, department, project status) that users can search, and that DLP and Vault rules can use.

Path: **Menu > Security > Access and data control > Label manager**. It requires the classification labels admin privilege (Google's help pages name it **Manage Labels** or **Manage Classification Labels**).

| Concept | Detail |
| --- | --- |
| Fields | Badge list, Options list (single or multi-select), Number, Date, Text, Person |
| Badged label | A label with a **Badge list** field: colored badge shown prominently on the file; one Badge list field per label, up to 200 options |
| Limits | Up to 150 labels per organization, up to 10 fields per label, options lists up to 200 options |
| Gmail | Supports only badge and single-select options fields (not multi-select, Number, Date, Text, Person) |
| Life cycle | New label = **draft**; preview, then **publish**. Edits are drafts again until republished. After publishing, a field type can't change. Required fields are highlighted to users but not enforced. A label's settings are locked while it is used by default classification, AI classification, DLP or Vault retention |
| Permissions | By default everyone in the organization can view and apply. Levels: Can apply labels and set values, Can view this label, Restricted access (specific users and groups) |

Ways a label gets applied:

| Method | Applies to |
| --- | --- |
| Users manually | Files they can edit |
| **Default classification** (by owner's OU or group) | New files, and files whose ownership changes, not existing files |
| **DLP rules** | New and existing files matching conditions (badged or single-select labels only) |
| AI classification | New and existing files after training (at least 100 files per option, one options list of 2 to 7 values) |

When several mechanisms set a value, **DLP** wins over AI classification, which wins over default classification.

> **Exam trap.** A label used by a **DLP rule** or a **Vault retention rule** can't be disabled or deleted. Remove it from the rule first. Labels can only be applied to items owned by users with a supported license or to shared drive items.

> **Exam tip.** "Mark every new file of the legal OU as Confidential automatically" → default classification on the legal OU. "Mark every existing file that contains card numbers" → DLP rule that applies the label. Chapter 33 covers labels with trust rules.

<!-- section: offline-access | objectives: 2.2.11 -->
## Enabling and disabling offline access

Offline access lets users open and edit Docs, Sheets and Slides files without a connection in Chrome or Microsoft Edge; recent files are synced to the computer.

Path: **Menu > Apps > Google Workspace > Drive and Docs > Features and Applications > Offline** (Drive & Docs privilege). Supported in all editions.

| Option | Effect |
| --- | --- |
| Allow users to turn on (enable) offline access (recommended) | Default. Each user can turn offline on or off for their account in Drive settings |
| Off (unchecked) | Users can't enable offline access for Docs editors files |
| Use policies to control offline access from computers | Offline is allowed only on Windows, Mac or Linux computers where you push browser policies (Chrome or Edge): "Allowed domains" for Google Docs Offline leaves offline editing off by default, "Auto enabled domains" turns it on |

Device policies are pushed to managed computers (Windows Group Policy ADMX templates, macOS configuration profiles). They aren't available for ChromeOS or mobile devices. If you switch to device policies **before** deploying them, users who had offline access lose it after **24 hours**.

> **Exam trap.** The offline setting covers the Docs editors in the browser. It **doesn't** apply to Google Drive for desktop, which has its own setting (previous section).

> **Exam tip.** "Offline only on managed corporate computers, never on personal ones" → Use policies to control offline access from computers, and push the allowed-domains policy only to managed computers.

<!-- section: key-points -->
## Key points

- Templates: Drive and Docs > Templates; enable custom templates; submission modes Open, Moderated (Docs Templates privilege approves), Restricted.
- Storage limits: Apps > Storage > Manage, per OU or configuration group (group overrides OU), per-user GB limit; shared drives have their own limits; Business Starter is capped at 30 GB until pooled storage.
- Drive for desktop: allow or not per OU; "only on authorized devices" requires the company-owned inventory; personal devices are cut within 3 hours.
- Classification labels: Security > Access and data control > Label manager; draft then publish; badged labels; default classification for new files, DLP for existing files; labels used by DLP or Vault can't be deleted.
- Offline: Features and Applications > Offline; allowed by default; device policies restrict it to managed computers; doesn't affect Drive for desktop.
