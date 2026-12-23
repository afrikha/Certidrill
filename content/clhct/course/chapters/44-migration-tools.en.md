A migration from Unified CM to Webex Calling moves hundreds of small objects: users, numbers, phones, lines, groups. Control Hub has several tools for this, and their names look alike. One only reads and reports, another gives calling to the users, a third changes the firmware of the phones. This chapter says what each tool does, what it needs, and what it leaves for you to do. The order of the whole project is in chapter 52.

<!-- section: tool-map | objectives: 4.3.1 -->
## Which tool does what

| Step | Tool | What it does | What it doesn't do |
| --- | --- | --- | --- |
| Assess | **Migration Insights** | Reads an export of Unified CM and produces reports | Moves nothing, creates nothing |
| Provision people | **Migrate Unified CM to Webex Calling** | Gives calling to users: location, number, licence, phone | Doesn't create the Webex users |
| Provision features | **Migrate features from Unified CM** | Converts hunt groups, lines, auto attendants and others to files for Webex Calling | Doesn't import everything itself |
| Convert phones | **Migrate enterprise phone to Webex Calling phone firmware** | Checks the phones, produces the firmware licence, adds the phones | Doesn't move numbers or features |
| Contacts | **User/Contact Sync** | Brings users or contacts from Unified CM to the Webex directory | Doesn't give calling |

The first three start from the same input: a `.tar` file exported with the **Bulk Administration Tool (BAT)** of Unified CM. Cisco also names two other kinds of help: certified migration partners with their own software, and the Webex Setup Assist service.

> **Exam trap.** "Assess before you decide" means **Migration Insights**. A stem that asks which phones can be reused, before any purchase, wants the report, not a migration task.

<!-- section: migration-insights | objectives: 4.3.1 -->
## Assess: Migration Insights

You upload the BAT export. You can add a second file with the **call detail records (CDR)** of the cluster, prepared with Cisco's script. The answer is a set of CSV files:

| Question | File in the result | Needs CDR? |
| --- | --- | --- |
| Which phones can go to Webex Calling? | `DeviceEligibility.csv` | No |
| Which people must move together? | `HuntGroup_CallQueue_CallPark_CallPickUpGroups.csv` and `SharedlineGroupMigrationReport.csv` | No |
| Which features are really used, and when last? | `FeatureUsageWithLastUsageDateReport.csv` | **Yes** |
| Does a phone use a feature that Webex doesn't support? | `FeatureUsageBasedDeviceEligibilityReport.csv` | **Yes** |
| Which users and workspaces no longer call? | `UserWorkspaceLastUsage.csv` | **Yes** |
| Which direct numbers are still used? | `DIDUsageReport.csv` | **Yes** |

The configuration says what exists. The call records say what is used. In the report on shared lines, the column `lineSharedGroup` gives the same identifier to the lines that must move together.

**Case.** A regional hospital wants to know which of its hunt groups received calls this year. The administrator uploads the `.tar` file, and the usage reports are missing. The export is good, but the call records weren't supplied.

The eligibility of a device has more than two values:

| Status | Meaning for the plan |
| --- | --- |
| Eligible | The phone can be used with Webex Calling |
| Ineligible | It must be replaced, or its user stays on Unified CM |
| Unknown | The tool can't decide with the data it has. Check the model and the MAC address. In the report based on the call records, it means that a feature not supported by Webex was used: contact Cisco support |

<!-- section: migrate-users | objectives: 4.3.1 -->
## Provision: users, numbers and phones in one task

**Migrate Unified CM to Webex Calling** moves a group of users. Prepare four things first:

- a Webex Calling subscription and an administrator who can manage it;
- **the users already exist in Webex**, through directory synchronization or another method (chapters 12 and 41);
- the BAT export;
- phones that run a recent enterprise load: upgrade the old ones on Unified CM first.

Import the export, or a CSV list of users, then create a **migration task**:

1. **Map the device pools to locations.** A pool can stay undefined and be decided later.
2. **Resolve the warnings.** The same device in two locations blocks you: choose one. The warnings about the length of extensions are only information.
3. **Numbers.** Add the numbers to the location, or export the list, correct it and import it again.
4. **Assign users and workspaces.** The user of Unified CM is matched with the Webex user by **email address**. A phone without a person can be declared a workspace.
5. **Call settings**: licence and calling permissions.
6. **Device eligibility**: eligible and unknown phones can continue, ineligible phones can't.
7. **Prepare to migrate.** Webex creates the profiles and the phone licences, and generates the file for BAT.

The buttons for numbers depend on the PSTN of the locations in the task:

| PSTN of the locations | Button available |
| --- | --- |
| All premises-based | **Add numbers to location** |
| All cloud | **Auto assign numbers** |
| A mix of both | None. Both are grey |

To keep the buttons, make one task for each kind of PSTN. **Auto assign numbers** takes any available number of the location: the user doesn't keep the old one.

After the preparation, the status decides:

| Status | Can you complete? |
| --- | --- |
| **Ready for migration** | Yes |
| **Ready with Errors** | Yes: the good records go, the others must be corrected |
| **In-progress**, **Draft**, **Review Errors** | No |

**Complete migration** gives you a file with the MAC addresses of the phones. The phones haven't moved yet. You import this file in Unified CM and run a **custom-file** update job in BAT. The job gives the phones the new load. If the cluster is connected with **Cloud-Connected UC** (chapter 51), the tool can do this last part itself.

> **Exam trap.** The task is complete in Control Hub, but the phones still register to Unified CM, and Cloud-Connected UC isn't deployed. The missing step is the BAT job on Unified CM.

**Case.** In the import, a user has the address `a.lopez@corp.example.com` on Unified CM. In Webex, the same person is `ana.lopez@example.com`. The tool finds no Webex user for this record. Correct the address, then import again. Don't create a second Webex user: the person would have two accounts.

<!-- section: migrate-features | objectives: 4.3.1 -->
## Provision: the features

**Migrate features from Unified CM** covers what surrounds the user: auto attendants, call queues, hunt groups, call park extensions, virtual lines, configured lines on devices, the layout of the keys, and user settings such as call forwarding and monitoring.

The logic is always **export, correct, import**.

1. Upload the BAT export. For auto attendants, add the export of the call handlers of Unity Connection.
2. Choose the features and create the task. The tool translates them into CSV files in the format of Webex Calling.
3. Download the files. Read the columns **Errors** and **Notes**, complete the empty fields, then remove both columns.
4. Import.

The last step isn't the same for all:

| File | How it enters Webex Calling |
| --- | --- |
| Configured lines and device layout (shared lines, speed dials) | **Import Config**, in the tool itself |
| Hunt groups, call queues, auto attendants, virtual lines and the other features | The **bulk import of each feature**, in its own page of Control Hub |

With optional files, a hunt group of Unified CM can become a **call queue** (`CallQueueBulkCsvFromUCMHuntGroup.csv`), and a hunt pilot a **virtual line** (`VirtualLineBulkFromUCMHuntPilot.csv`).

Typical errors in the files:

| Message or symptom | Cause | Correction |
| --- | --- | --- |
| Number of the hunt pilot already assigned | The number is used by another object in Webex Calling | Free it, or choose another |
| Location, language or time zone empty | The tool couldn't derive it from the export | Fill it in the CSV |
| "User isn't present in CI" | The person has no Webex account (CI is the Webex identity service) | Synchronize or create the user |
| "Device isn't eligible" | Webex Calling doesn't support this phone | Replace the phone |

Provision the users **before** the groups that contain them. Cisco also publishes a script that completes the tool: it keeps only the users of a list, finds the group members who are missing from the list, and prepares files for call park groups and call pickup groups.

Two things aren't in the tool:

- **Voice messages and recorded greetings** of Unity Connection. There's no native way to move them. Some partner tools can move a part of this data.
- **Partitions, calling search spaces and route patterns.** You redesign the dial plan (chapters 33, 34 and 53).

> **Exam trap.** After the export, all the queues are in a CSV file, and no queue is visible in Control Hub. The tool has converted the queues; you still have to import the file in the page of the queues.

<!-- section: convert-phones | objectives: 4.3.1 -->
## Convert: the firmware of the phones

The same phone can run **enterprise firmware** for Unified CM or **multiplatform (MPP) firmware** for Webex Calling.

| Phones | What to do |
| --- | --- |
| 7800 and 8800 series on enterprise firmware | Convert to MPP, with a migration licence that the tool generates. Exceptions: 8821 and 8831. Some 7800 models need a minimum hardware version, for example V04 for the 7841 |
| 9800 series and 8875 | No conversion. They run **PhoneOS** on both platforms: add them in Webex Calling, assign them, then do a factory reset |
| 6800 series on enterprise firmware | Can't be converted. Replace |

The firmware tool reads a CSV. For a **user**, the name is the email address, and the number columns stay empty: the user already has a number. For a **workspace**, you give the number, and the tool creates the workspace if it is new.

```text
Type       Username               Model  MAC address   Location   Phone number   Ext
USER       ana.lopez@example.com  8845   0050569A0101  Dallas
WORKSPACE  Reception              7841   0050569A0102  Dallas       +12125550120   0120
USER       +12125550121           8845   0050569A0103  Dallas       +12125550121   0121
```

The third row is wrong twice: the user must be identified by email address, and the number columns must be empty.

Two options decide what happens after the check:

| Option | Effect | Use it when |
| --- | --- | --- |
| **Generate device license only** | Checks the eligibility and produces the licence. The file needs only the model and the MAC address | You are still assessing. Add the phones to Webex Calling before you complete the migration |
| **Generate device license and add device** | Does the same, **and** adds the phones to their owners | The users and locations are ready |

Then the phones must receive the new load. Two ways:

- **Automatic**: Control Hub starts the change through **Cloud-Connected UC**. The cluster must be onboarded.
- **Manual**: you download the files, load them in Unified CM and run the BAT job.

In both cases, connect the phones by cable. A wireless phone must receive its Wi-Fi settings again after the conversion.

**Case.** A logistics company has 40 phones 8841, 25 phones 9851 and 6 phones 8821. Of these 71 phones, 40 need the conversion, 25 only the assignment and a factory reset, and 6 a replacement.

> **Exam trap.** A factory reset moves a 9800 phone, once it is added in Control Hub, even if DHCP still points to Unified CM. It doesn't convert a 7800 or 8800 phone, which needs the other firmware.

<!-- section: contacts | objectives: 4.3.1 -->
## Contacts and people who stay

Users in Webex must also find colleagues who are still on Unified CM. **User/Contact Sync** reads the clusters and creates users or contacts in Webex, by rules that you write. It needs the clusters onboarded to Cloud-Connected UC with the service **Deployment Insights** active.

- Choose **one** source for the users: Unified CM or LDAP, not both.
- With a **Custom** rule, the conditions describe the *contacts*, for example "no device". All the other records become users.
- If **Directory Connector** is active, the import of *users* is disabled. The import of *contacts* remains possible.

<!-- section: choose | objectives: 4.3.1 -->
## Choosing the tool from the requirement

| Requirement | Tool |
| --- | --- |
| "Before the budget, count the phones to replace" | Migration Insights, `DeviceEligibility.csv` |
| "Move the users of one site with numbers and phones" | Migrate Unified CM to Webex Calling |
| "Recreate the hunt groups as queues" | Migrate features, with the optional file, then the bulk import of queues |
| "The calling users are ready; only the phones are left" | Migrate enterprise phone firmware |
| "See the on-premises colleagues in Webex search" | User/Contact Sync, or the company directory |

<!-- section: key-points -->
## Key points

- Migration Insights only reports. The usage reports need the call records in addition to the BAT export.
- The Webex users must exist first. The Unified CM task matches them by email address and maps device pools to locations.
- The feature tool converts to CSV. Configured lines and device layout are imported in the tool; the other files, in the page of each feature.
- 7800 and 8800 phones need MPP firmware. PhoneOS phones need only an assignment and a factory reset.
- The last step on the phones is a BAT job on Unified CM, unless Cloud-Connected UC does it.
- Voice messages, greetings and the routing of Unified CM aren't moved by these tools.
