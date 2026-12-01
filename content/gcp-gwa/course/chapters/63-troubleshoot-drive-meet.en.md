Drive and Meet tickets reach the administrator as symptoms: "my partner cannot open the file", "Drive for desktop stopped syncing", "I emptied my trash by mistake", "I can't edit offline on the plane", "the video froze in every call from the Lyon office", "the customer cannot join our meeting". Exam questions give one of these symptoms plus a constraint (the file owner's OU, the date the trash was emptied, the browser, the meeting code) and ask for the first or the right action. This chapter maps each symptom to the setting, tool or log that resolves it.

<!-- section: drive-sharing | objectives: 6.2.8 -->
## Troubleshooting Drive sharing and permissions

Start from the error the user sees and the type of drive that holds the file.

| Symptom | Most likely cause | Where to fix or check |
| --- | --- | --- |
| External recipient gets "You need access" although the file was shared with them | Sharing outside the organization is off, or limited to allowlisted domains, for the **owner's** OU | Apps > Google Workspace > Drive and Docs > Sharing settings, on the owner's OU |
| Internal user cannot share a file outside even though a colleague can | The two users are in different OUs (or groups) with different sharing settings | Compare the effective sharing settings of both OUs; group settings override OU settings |
| "Anyone with the link" option missing in the share dialog | Link sharing to anyone is not allowed for the owner's OU, or a target audience replaces it | Sharing settings and target audiences of the owner's OU |
| User cannot add a person to a shared drive file | The shared drive does not allow non-members to be added to files, or the user's shared drive role is too low | Shared drive settings (Manage shared drives) and the user's membership role |

How sharing is evaluated:

- A **My Drive** file follows the sharing settings of its **owner**, not of the person trying to open it. Moving the recipient to another OU changes nothing; the owner's OU is what matters.
- A **shared drive** file follows the settings of the shared drive itself (shared drive settings, plus the policy of the OU in which the shared drive is placed). Files in a shared drive belong to the organization, not to a person: they survive the departure of the uploader.
- Shared drive roles, from least to most: Viewer, Commenter, Contributor, Content manager, Manager. Only Managers change membership and shared drive settings; Content managers can move and delete files.

Investigating who changed what: **Drive log events** record views, edits, downloads, sharing changes (visibility change, ACL change), moves and deletions, with the actor, the document and the owner. Drive events appear in near real time and are kept 6 months.

Ownership problems:

| Requirement | Action |
| --- | --- |
| A leaver owns files that the team still needs, before deleting the account | Admin console > Apps > Google Workspace > Drive and Docs > Transfer ownership (from the leaver to a new owner), or transfer during user deletion |
| Team content must never depend on one person | Store it in a shared drive |

> **Exam trap.** An external partner cannot open a file shared by a user in the Sales OU, while files from the Marketing OU open fine. The fix is the external sharing setting of the **Sales** OU (the owner's OU), not a setting on the partner side and not a trust rule on Marketing.

> **Exam tip.** "Find who made the file public" or "who removed the partner's access" is answered with Drive log events (or the investigation tool where the edition includes it), not with the Storage page or the Accounts report.

<!-- section: drive-desktop | objectives: 6.2.9 -->
## Resolving Drive for desktop problems

Drive for desktop streams or mirrors My Drive and shared drives to Windows and macOS.

| Symptom | Check first |
| --- | --- |
| User cannot sign in, or the app says it is not allowed | Drive for desktop must be allowed for the user's OU (Apps > Google Workspace > Drive and Docs > Google Drive for desktop); if access is restricted to authorized devices, the computer must meet the endpoint requirement |
| Sync stalls behind a corporate proxy or firewall | The Drive and Sites firewall and proxy settings (allowed Google domains, no TLS inspection of Google traffic breaking authentication) |
| App crashes, files missing, sync errors | Collect diagnostic logs and open a case |

Collecting logs, in the order Google recommends:

1. **In the app**: click the Drive for desktop icon, hold **Shift**, click **Settings**, choose **Generate Diagnostic Info**. A ZIP is saved on the desktop; send it to support.
2. **App will not open, or for sign-in/sign-out events** (version 103 or later): run the diagnostic tool that ships with the app. The ZIP is named `Google Drive Diagnostics - <DATETIME>.zip`.
3. **Raw logs**: zip the `Logs` folder from the DriveFS profile folder.

| OS | Diagnostic tool | Logs folder |
| --- | --- | --- |
| Windows | `%PROGRAMFILES%\Google\Drive File Stream\diagnostic_tool.exe` | `%USERPROFILE%\AppData\Local\Google\DriveFS\Logs` |
| macOS | `/Applications/Google Drive.app/Contents/MacOS/diagnostic_tool` | `~/Library/Application Support/Google/DriveFS/Logs` |

**Verbose logging** only when Google Workspace support asks for it: Shift-click Settings > **Enable verbose logging**, reproduce the issue quickly and note the time, Shift-click Settings > **Generate Diagnostic Info**, then **Disable verbose logging**. Fine logs are large and overwrite older useful data if left on. If the app does not start, the same level is set from the command line:

```text
"C:\Program Files\Google\Drive File Stream\X.X.X.X\GoogleDriveFS.exe" --module_log_level="*:LOG_FINE"
/Applications/Google\ Drive.app/Contents/MacOS/Google\ Drive --module_log_level="*:LOG_FINE"
```

> **Exam trap.** Drive for desktop is not controlled by the Docs **Offline** setting. Turning on offline access for Docs, Sheets and Slides does not fix a Drive for desktop sync problem, and blocking browser offline access does not block Drive for desktop.

<!-- section: recover-deleted | objectives: 6.2.10 -->
## Recovering deleted Drive files and Gmail messages

The timeline decides the tool.

| Situation | Who recovers | How |
| --- | --- | --- |
| Item in the user's Drive or Gmail **trash** (under 30 days) | The user | Restore from Trash; items stay in trash 30 days, then are permanently deleted |
| User **emptied the trash** (or the 30 days passed) less than **25 days** ago | An administrator | Directory > Users > user > More options > **Restore data**, choose the date range and **Drive** or **Gmail** |
| Deleted more than 25 days ago, but covered by a Vault retention rule or hold | A Vault user | Search and export in Vault; Vault cannot put the data back into the user's Drive or mailbox |
| The **user account** was deleted | An administrator | Restore the user (within 20 days of deletion), then restore data; Drive files of a deleted account can be restored within 20 days |

Restore data rules (Drive):

- Choose a **date range** that includes the day the item was emptied from the trash.
- The restore brings back **everything** removed in that range: individual files or folders cannot be picked.
- Restored items return to their original location in the user's Drive; the user must **reshare** them.
- Only one restoration runs at a time; large restores can take several days; the restore stops if the user or organization runs out of storage.
- Not restorable: data in the user's current trash (the user restores it), data deleted more than 25 days ago, Google My Maps files, Fusion Tables.
- For Gmail, the same Restore data flow (Gmail data type) covers messages permanently deleted within the last 25 days; deleted drafts, labels and messages deleted from Spam are not restored, and a started restore can't be stopped.

> **Exam trap.** "Restore a single file deleted from trash 40 days ago" has no Restore data answer: the window is 25 days. Only Vault (if a retention rule or hold covered it) can still **export** it, and it cannot restore it in place.

<!-- section: drive-offline | objectives: 6.2.11 -->
## Troubleshooting Drive offline access

Offline access for Docs, Sheets and Slides in the browser is an organization setting plus a user (and device) action.

**Admin side**: Apps > Google Workspace > Drive and Docs > **Features and Applications** > **Offline** (Drive & Docs administrator privilege). Applies to an OU.

| Option | Behaviour |
| --- | --- |
| Allow users to turn on (enable) offline access (recommended) | Users turn offline on themselves; recent files sync to the computer and the computers they trust |
| Use policies to control offline access from computers | Pushes managed Chrome or Edge policies (Allowed domains for Google Docs Offline support, optionally Auto enabled domains) to each Windows, Mac or Linux computer, with ADMX/ADML templates or a macOS configuration profile |

If an admin selects the device-policy option **before** the policies are deployed, users who already had offline access **lose it after 24 hours**. The device-policy option does not apply to ChromeOS or to phones and tablets.

**User side checklist** when one person "cannot work offline":

1. Supported browser: Google Chrome or Microsoft Edge (not a private or incognito window).
2. The Google Docs Offline extension is installed and on.
3. Offline is turned on in Drive settings on **that** computer (it is a per-device choice); files needed on the plane were marked **Available offline**.
4. Enough free disk space.
5. The OU of the user still allows offline (or the device has the managed policy for the domain).

| Requirement | Answer |
| --- | --- |
| Only company-managed laptops may store Docs offline | Use policies to control offline access from computers |
| Users must be able to choose offline themselves | Allow users to turn on (enable) offline access |
| Files must be available offline in Windows Explorer or macOS Finder | Drive for desktop (stream with files available offline, or mirror), not the Docs Offline setting |

> **Exam trap.** Switching the Offline setting to device policies "to tighten security" without deploying the browser policies first breaks offline access for everyone in that OU after 24 hours.

<!-- section: meet-quality-tool | objectives: 6.2.12 -->
## Diagnosing call quality with the Meet quality tool

**Access**: Apps > Google Workspace > Google Meet > **Meet quality tool**, or directly `admin.google.com/ac/meet/quality`. Privilege: **Admin quality dashboard access** (a super admin can put it in a custom role for help desk staff; those users open the tool with the direct link). From any admin page, search for a **meeting code**, an **organizer** or a **participant**.

| Property | Value |
| --- | --- |
| Purpose | Troubleshooting after (or during) a call, not real-time monitoring |
| Lag | Near real time (a couple of minutes) |
| Retention | 30 days; meetings older than 28 days are not shown in the Admin console |
| Views | Meetings, Participants, Google meeting room hardware, Suggestions |
| Statistics | Network congestion, packet loss, jitter, round-trip time, microphone and received audio levels, CPU, feedback score (rating the user gave after the call) |

Reading the results:

| Pattern | Conclusion | Action |
| --- | --- | --- |
| Everyone saw poor video from one participant | Sender side | Check that participant's CPU, camera and uplink |
| One receiver sees poor video from everyone | Receiver side | Measure bandwidth and latency at that receiver's location |
| All participants of one office show congestion and packet loss | Site network | Network team: bandwidth, Wi-Fi, path to Google |
| Audio drops for long periods | Unstable network; if muting others fixes it, audio peripherals | Network or headset checks |

Network guidance from Google: video quality is best with round-trip latency to Google **under 100 ms** and degrades at **300 ms or more**. Measure by pinging `lens.meet.l.google.com` for at least 4 hours, then run a traceroute (tracepath on Chromebooks) to check the path is short.

> **Exam trap.** "Users complain that yesterday's all-hands call was choppy; identify whether the problem was the network of the Paris office" is the Meet quality tool (search the meeting code, compare participants by location). Meet audit log events and the Status Dashboard do not show per-participant packet loss or jitter.

<!-- section: meet-access | objectives: 6.2.13 -->
## Troubleshooting Meet access problems

| Symptom | Cause to check | Setting or action |
| --- | --- | --- |
| Meet button missing in Calendar or Gmail, or "Meet is not available" | Meet turned off for the user's OU, or the user has no license that includes Meet | Apps > Google Workspace > Google Meet service status for the OU; license assignment |
| Users cannot start video meetings but can join | Video calling setting for the OU (Meet video settings) | Meet video settings, OU or group |
| External guests cannot join meetings created by your users | **Domain** safety setting restricts who can join meetings created by your organization | Meet safety settings > Domain |
| Your users cannot join a customer's or a personal-account meeting | **Access** safety setting restricts which meetings your users can join | Meet safety settings > Access |
| Guests wait in the lobby, or cannot join before the host | **Access Type** default, or "Host must join before anyone else can join" | Meet safety settings > Access Type; users can change these for their own meetings |

Meet settings are applied per OU (Override, Inherit) or per group (group settings override OU settings), and changes can take **up to 24 hours**.

> **Exam trap.** If external customers cannot join meetings organized by one team, change the **Domain** setting of that team's OU (meetings created by your organization). The **Access** setting controls the opposite direction: which outside meetings your own users may join.

<!-- section: key-points -->
## Key points

- Drive sharing follows the **file owner's** OU (My Drive) or the shared drive's settings and OU; group settings override OU settings.
- Drive log events show who shared, moved or deleted a file; retention 6 months.
- Drive for desktop logs: Shift-click Settings > Generate Diagnostic Info; `diagnostic_tool` when the app won't open; verbose logging only on support's request.
- Trash keeps items 30 days; admins Restore data for Drive or Gmail within **25 days** after the trash is emptied, whole date range only, user reshares; older data only via Vault export.
- Docs offline: Chrome or Edge, Docs Offline extension, per-device user choice; the device-policy option removes offline after 24 hours if policies are not deployed; Drive for desktop is separate.
- Meet quality tool: `admin.google.com/ac/meet/quality`, Admin quality dashboard access privilege, 30-day retention (28 days visible), search by meeting code, organizer or participant.
- Meet latency target under 100 ms, poor at 300 ms; Domain = who joins your meetings, Access = which meetings your users join.
